/// <reference path="pc.js" />

/**
 * Third-person camera control following the player.
 */
pc.script.create("camera", {
    // distance behind the player
    distance: 10,

    // height above the player
    height: 3,

    // smooth follow speed
    speed: 6,

    // minimum and maximum polar angles (in radians)
    minPolar: 0.5,
    maxPolar: 3,

    minAzimuth: -Math.PI,
    maxAzimuth: Math.PI,

    init: function() {
        // find the player entity - will be set externally
        this.player = null;
    },

    setPlayer: function(entity) {
        this.player = entity;
    },

    update: function(dt) {
        if (!this.player) return;

        var pos = this.player.getLocalPosition();

        // calculate desired position using polar coordinates around the player
        var pitch = this.pitch || 0;
        var yaw = this.yaw || 0;

        // compute position on a sphere around the player
        var dx = Math.sin(yaw) * Math.cos(pitch) * this.distance;
        var dy = Math.sin(pitch) * this.distance;
        var dz = Math.cos(yaw) * Math.cos(pitch) * this.distance;

        var target = new pc.Vec3(pos.x + dx, pos.y + dy, pos.z + dz);

        // smooth interpolation
        this.entity.setPosition(
            this.entity.getPosition().lerp(target, dt * this.speed)
        );

        // keep camera looking at player
        this.entity.lookAt(pos, true);
    }
});
