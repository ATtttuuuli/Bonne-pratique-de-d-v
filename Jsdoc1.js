const fs = require('fs/promises');
/**
 * Player structure
 * @typedef {Object} Player
 * @property {number} id - Player ID
 * @property {string} name - Player name
 * @property {number} matches - Number of matches played
 * @property {number} wins - Number of matches won
 * @property {number} hoursPlayed - Total hours played
 */

/**
 * Player statistices
 * @typedef {Object} PlayerStats
 * @property {number} id - Player ID
 * @property {string} name - Player name
 * @property {number} winRate - Win rate percentage
 * @property {number} avgHours - Average hours played per week
 */

/**
 * Global report structure
 * @typedef {Object} GlobalReport
 * @property {number} averageWinRate - Average win rate across all players
 * @property {number} averageHours - Average hours played across all players
 * @property {string} mostActivePlayer - Name of the most active player
 */
/**
 * loasd players from JSON file
 * @async
 * @returns {Promise<Player[]>} - Array of players
 * @example
 *  const players = await loadPlayers();
 */
async function loadPlayers() {
  const data = await fs.readFile('./players.json', 'utf-8');
  return JSON.parse(data);
}
/**
 * calculate win rate for a player
 * @param {*} player the player obect
 *
 * @returns {number} - Win rate percentage
 * @throws {Error} - Throws error if player data is invalid
 * @example
 *  const winRate = calculateWinRate(player);
 * // returns 60 win if 30 win in 50 matches 
 */
function calculateWinRate(player) {
  if (!player || typeof player.matches !== 'number' || typeof player.wins !== 'number') {
    throw new Error('Invalid player data');
  }
  return player.matches === 0 ? 0 : (player.wins / player.matches) * 100;
}
/**
 * calculate average hours played per week
 * @param {*} player the player object
 * @param {*} totalWeeks number of week
 * @returns {number} - Average hours per week
 * * @throws {Error} - Throws error if total week is invalid
 * @example
 *  const avgHours = calculateAverageHours(player, 10);
 
 
 */

function calculateAverageHours(player, totalWeeks) {
  if (typeof totalWeeks !== 'number' || totalWeeks <= 0) throw new Error('Invalid number of weeks');
  return player.hoursPlayed / totalWeeks;
}
/**
 * Analyse stats of all players
 * @async
 * @param } {number} [totalWeeks=12] - Total number of week to calculate average hour
 * @returns {Promise<PlayerStats[]>} - Array of player stats
 * @example
 *  const stats = await analyzePlayerStats(10);
 */

async function analyzePlayerStats(totalWeeks = 12) {
  const players = await loadPlayers();

  return players.map(p => ({
    id: p.id,
    name: p.name,
    winRate: calculateWinRate(p),
    avgHours: calculateAverageHours(p, totalWeeks)
  }));
}
/**
 * fidn the top player based on win rate
 * @async
 * @returns {Promise<PlayerStats>} - The best player stats
 * @example
 *  const topPlayer = await findTopPlayer();
 */

async function findTopPlayer() {
  const stats = await analyzePlayerStats();
  return stats.reduce((best, current) => current.winRate > best.winRate ? current : best);
}
/**
 * Generate a global report with average 
 * @async
 * @returns {Promise<GlobalReport>} - The global report object
 * @example
 *  const report = await generateGlobalReport();
 */
async function generateGlobalReport() {
  const stats = await analyzePlayerStats();
  const totalWinRate = stats.reduce((sum, p) => sum + p.winRate, 0);
  const totalHours = stats.reduce((sum, p) => sum + p.avgHours, 0);
  const mostActive = stats.reduce((a, b) => (a.avgHours > b.avgHours ? a : b));

  return {
    averageWinRate: totalWinRate / stats.length,
    averageHours: totalHours / stats.length,
    mostActivePlayer: mostActive.name
  };
}

/**
 * Save the report to a JSON file
 * @async
 * @param {Object} report - The report object to save
 * @returns {Promise<boolean>} - Returns true if the file was saved successfully
 * @example
 *  await saveReport(report);
 */

async function saveReport(report) {
  const output = JSON.stringify(report, null, 2);
  await fs.writeFile('./report.json', output, 'utf-8');
  return true;
}

/**
 * Main function to execute the analyses  and generate stats, find top player and save the report
 * @async
 * @returns {Promise<void>}
 * @example
 *  main();
 */


async function main() {
  const stats = await analyzePlayerStats(10);
  const top = await findTopPlayer();
  const report = await generateGlobalReport();
  await saveReport({ stats, topPlayer: top, global: report });

  console.log('📊 Rapport généré avec succès !');
  console.log(`🏆 Joueur du mois : ${top.name} (${top.winRate.toFixed(1)}% de victoires)`);
  console.log(`📈 Taux de victoire moyen : ${report.averageWinRate.toFixed(2)}%`);
  console.log(`🕹️ Joueur le plus actif : ${report.mostActivePlayer}`);
}

main();