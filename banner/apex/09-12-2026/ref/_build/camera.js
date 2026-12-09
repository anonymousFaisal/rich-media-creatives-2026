/* =========================================================
   APEX ref · shared 3D camera + world (metres, y up, z = towards the hoop)
   The placeholder plate, hoop and character sheets were drawn through this
   same camera, so art and gameplay line up exactly.
   ========================================================= */
(function (root) {
  "use strict";
  var CAM = {};

  var WORLD = {
    player: { x: 0, z: 0 },             // shooter's feet
    hold: { x: 0.06, y: 2.05, z: 0.16 }, // ball centre held above the head
    rim: { x: 0, y: 3.05, z: 4.3, R: 0.255 },
    boardZ: 4.7, boardW: 1.8, boardBot: 2.9, boardTop: 3.95,
    poleZ: 5.55,
    ballR: 0.12,
    defender: { x: 0.32, z: 1.15 },
    rival: { x: -1.35, z: 2.05 },
    slide: 0.9                           // A: hoop slides ± this many metres sideways
  };

  function view(x, y, z) {
    var dx = x - CAM.x, dy = y - CAM.y, dz = z - CAM.z;
    var cy = Math.cos(CAM.yaw), sy = Math.sin(CAM.yaw), cp = Math.cos(CAM.pitch), sp = Math.sin(CAM.pitch);
    var x1 = dx * cy - dz * sy, z1 = dx * sy + dz * cy;
    var y2 = dy * cp - z1 * sp, z2 = dy * sp + z1 * cp;
    return { x: x1, y: y2, z: z2 };
  }
  function project(x, y, z) {
    var v = view(x, y, z);
    return { x: CAM.cx + CAM.F * v.x / v.z, y: CAM.cy - CAM.F * v.y / v.z, s: CAM.F / v.z, d: v.z };
  }

  // Fitted so the shooter's feet land at (68,244), the held ball at (78,64) and the rim centre at (236,80),
  // the same composition as the Bata plate. Camera stands on the shooter's right, 38deg off the shot line.
  CAM.x = 2.55; CAM.y = 1.0; CAM.z = -1.0;
  CAM.yaw = -38 * Math.PI / 180; CAM.pitch = -4 * Math.PI / 180;
  CAM.F = 209.946; CAM.cx = 188.794; CAM.cy = 171.887;

  var API = { CAM: CAM, WORLD: WORLD, project: project, view: view };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.APEX3D = API;
})(this);
