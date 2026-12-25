// ../core-plan/src/athlete/poses.ts
var e = {
	nearArm: 1,
	farArm: 1,
	nearLeg: -1,
	farLeg: -1
}, t = (t) => ({
	tilt: 0,
	...t,
	bend: {
		...e,
		...t.bend
	}
}), n = (e, t) => ({
	...e,
	...t,
	bend: {
		...e.bend,
		...t.bend
	}
}), r = (e, t, n, r = []) => {
	let i = { ...e };
	for (let [a, o] of Object.entries(e)) Array.isArray(o) && !a.endsWith("Toe") && !r.includes(a) && (i[a] = [o[0] + t, o[1] + n]);
	return i;
}, i = t({
	shoulder: [150, 60],
	hip: [148, 115],
	head: [155, 27],
	tilt: 3,
	nearHand: [154, 117],
	farHand: [160, 116],
	nearFoot: [142, 190],
	farFoot: [160, 190]
}), a = t({
	shoulder: [150, 58],
	hip: [150, 113],
	head: [152, 24],
	nearHand: [130, 112],
	farHand: [170, 112],
	nearFoot: [140, 190],
	farFoot: [160, 190],
	bend: {
		nearLeg: 1,
		farLeg: -1,
		nearArm: 1,
		farArm: -1
	}
}), o = t({
	shoulder: [112, 138],
	hip: [168, 141],
	head: [79, 132],
	tilt: -84,
	nearHand: [116, 82],
	farHand: [122, 82],
	nearFoot: [212, 190],
	farFoot: [204, 190],
	bend: {
		nearArm: 1,
		farArm: 1
	}
}), s = t({
	shoulder: [170, 86],
	hip: [122, 115],
	head: [200, 70],
	tilt: 28,
	nearHand: [160, 143],
	farHand: [166, 143],
	nearFoot: [126, 190],
	farFoot: [138, 190]
}), c = t({
	shoulder: [140, 100],
	hip: [136, 155],
	head: [146, 67],
	tilt: 2,
	nearHand: [172, 138],
	farHand: [176, 136],
	nearFoot: [186, 190],
	farFoot: [194, 190],
	bend: {
		nearArm: -1,
		farArm: -1
	}
}), l = t({
	...a,
	shoulder: [150, 56],
	hip: [150, 111],
	head: [153, 22],
	nearHand: [130, -2],
	farHand: [174, -2],
	nearElbow: [121, 30],
	farElbow: [182, 30]
}), u = t({
	shoulder: [196, 154],
	hip: [142, 164],
	head: [228, 140],
	tilt: 30,
	nearHand: [222, 190],
	farHand: [226, 190],
	nearElbow: [196, 184],
	farElbow: [200, 184],
	nearFoot: [62, 184],
	farFoot: [66, 184],
	nearToe: [.2, 1],
	farToe: [.2, 1],
	bend: {
		nearLeg: 1,
		farLeg: 1
	}
}), d = t({
	shoulder: [196, 138],
	hip: [144, 156],
	head: [229, 126],
	tilt: 28,
	nearHand: [200, 192],
	farHand: [204, 192],
	nearFoot: [66, 184],
	farFoot: [70, 184],
	nearToe: [.2, 1],
	farToe: [.2, 1],
	bend: {
		nearLeg: 1,
		farLeg: 1
	}
}), f = [
	{
		line: [[80, 154], [80, 196]],
		width: 7,
		tone: "frame"
	},
	{
		line: [[168, 154], [168, 196]],
		width: 7,
		tone: "frame"
	},
	{
		line: [[60, 154], [186, 154]],
		width: 11,
		tone: "pad"
	}
], p = [
	{
		line: [[118, 174], [118, 196]],
		width: 7,
		tone: "frame"
	},
	{
		line: [[152, 174], [152, 196]],
		width: 7,
		tone: "frame"
	},
	{
		line: [[104, 172], [166, 172]],
		width: 11,
		tone: "pad"
	}
], m = t({
	shoulder: [160, 62],
	hip: [146, 116],
	head: [172, 31],
	tilt: 10,
	nearHand: [134, 88],
	nearElbow: [136, 72],
	farHand: [202, 72],
	farElbow: [178, 86],
	nearFoot: [176, 168],
	farFoot: [88, 150],
	nearKnee: [181, 131],
	farKnee: [127, 152],
	nearToe: [1, 0],
	farToe: [-.3, 1]
}), h = n(m, {
	nearHand: [202, 72],
	nearElbow: [178, 86],
	farHand: [134, 88],
	farElbow: [136, 72],
	nearFoot: [88, 150],
	farFoot: [176, 168],
	nearKnee: [127, 152],
	farKnee: [181, 131],
	nearToe: [-.3, 1],
	farToe: [1, 0]
}), g = n(i, {
	nearKnee: [188, 110],
	nearFoot: [182, 150],
	farKnee: [152, 152],
	farFoot: [148, 190],
	nearToe: [.9, .5],
	nearElbow: [130, 82],
	nearHand: [150, 100],
	farElbow: [172, 80],
	farHand: [184, 56]
}), _ = n(g, {
	nearKnee: [152, 152],
	nearFoot: [148, 190],
	farKnee: [188, 110],
	farFoot: [182, 150],
	nearToe: [1, 0],
	farToe: [.9, .5],
	nearElbow: [172, 80],
	nearHand: [184, 56],
	farElbow: [130, 82],
	farHand: [150, 100]
}), v = n(g, {
	nearKnee: [152, 155],
	nearFoot: [114, 144],
	nearToe: [-.2, 1],
	farToe: [1, 0]
}), y = n(_, {
	farKnee: [152, 155],
	farFoot: [114, 144],
	farToe: [-.2, 1],
	nearToe: [1, 0]
}), b = (e) => {
	let n = (e) => [150 + 15 * Math.cos(e * Math.PI / 180), 160 + 15 * Math.sin(e * Math.PI / 180)];
	return t({
		shoulder: [168, 66],
		hip: [122, 96],
		head: [190, 40],
		tilt: 14,
		nearHand: [204, 104],
		farHand: [208, 104],
		nearFoot: n(e),
		farFoot: n(e + 180),
		bend: {
			nearArm: 1,
			farArm: 1
		}
	});
}, x = [n(i, {
	nearHand: [160, 114],
	farHand: [166, 114]
}), n(i, {
	nearHand: [178, 72],
	farHand: [184, 74]
})], S = (() => {
	let e = t({
		shoulder: [146, 62],
		hip: [142, 118],
		head: [152, 29],
		tilt: 4,
		nearHand: [148, 118],
		farHand: [156, 118],
		nearFoot: [180, 190],
		farFoot: [100, 184],
		farToe: [.6, .8]
	});
	return [e, n(e, {
		shoulder: [142, 86],
		hip: [138, 142],
		head: [148, 53],
		nearHand: [144, 142],
		farHand: [152, 142]
	})];
})(), C = {
	"side-plank": {
		beat: 1500,
		frames: (() => {
			let e = t({
				shoulder: [92, 150],
				hip: [144, 170],
				head: [62, 134],
				tilt: -62,
				nearHand: [64, 190],
				nearElbow: [92, 184],
				farHand: [98, 94],
				nearFoot: [224, 186],
				farFoot: [222, 180],
				nearToe: [.2, -1]
			});
			return [e, n(e, {
				hip: [144, 166],
				farHand: [100, 93]
			})];
		})()
	},
	"curl-up": {
		beat: 1400,
		frames: (() => {
			let e = t({
				shoulder: [94, 178],
				hip: [150, 180],
				head: [62, 174],
				tilt: -86,
				nearHand: [126, 188],
				farHand: [130, 188],
				nearFoot: [192, 190],
				farFoot: [231, 186],
				farToe: [.3, -1],
				bend: {
					nearArm: -1,
					farArm: -1
				}
			});
			return [e, n(e, {
				shoulder: [96, 171],
				head: [67, 158],
				tilt: -70
			})];
		})()
	},
	"bird-dog": {
		beat: 1500,
		frames: (() => {
			let e = t({
				shoulder: [178, 140],
				hip: [122, 146],
				head: [208, 122],
				tilt: 20,
				nearHand: [184, 194],
				farHand: [178, 194],
				nearKnee: [126, 186],
				nearFoot: [88, 190],
				farKnee: [122, 186],
				farFoot: [84, 190],
				nearToe: [-1, .1],
				farToe: [-1, .1],
				bend: { farArm: 1 }
			});
			return [e, n(e, {
				nearHand: [236, 128],
				nearKnee: [82, 140],
				nearFoot: [42, 134],
				nearToe: [-.2, 1]
			})];
		})()
	},
	"down-dog": {
		beat: 1e3,
		frames: (() => {
			let e = t({
				shoulder: [194, 138],
				hip: [150, 108],
				head: [190, 172],
				tilt: 128,
				nearHand: [216, 190],
				farHand: [220, 190],
				nearFoot: [120, 184],
				farFoot: [124, 188],
				nearToe: [.5, .8],
				bend: {
					nearLeg: -1,
					farLeg: -1
				}
			});
			return [e, n(e, {
				nearFoot: [118, 188],
				nearToe: [1, 0],
				farFoot: [128, 183],
				farToe: [.5, .8]
			})];
		})()
	},
	"inch-worm": {
		beat: 1500,
		frames: [t({
			shoulder: [116, 142],
			hip: [72, 112],
			head: [122, 176],
			tilt: 125,
			nearHand: [128, 190],
			farHand: [132, 190],
			nearFoot: [66, 188],
			farFoot: [70, 188],
			bend: {
				nearLeg: -1,
				farLeg: -1
			}
		}), d]
	},
	band: {
		beat: 1100,
		gear: { kind: "band" },
		frames: [
			n(i, {
				nearHand: [206, 74],
				farHand: [208, 62]
			}),
			n(i, {
				nearHand: [160, 3],
				farHand: [172, 5]
			}),
			n(i, {
				nearHand: [106, 22],
				farHand: [116, 14]
			})
		]
	},
	roller: {
		beat: 1300,
		ball: [106, 187],
		frames: (() => {
			let e = t({
				shoulder: [96, 164],
				hip: [150, 176],
				head: [66, 154],
				tilt: -76,
				nearHand: [124, 144],
				farHand: [128, 146],
				nearFoot: [194, 190],
				farFoot: [204, 190],
				bend: {
					nearArm: -1,
					farArm: -1
				}
			});
			return [e, n(e, {
				shoulder: [96, 170],
				head: [64, 166],
				tilt: -92,
				hip: [150, 172]
			})];
		})()
	},
	forearm: {
		beat: 1e3,
		ball: [172, 130],
		props: [
			...p,
			{
				line: [[196, 142], [196, 196]],
				width: 7,
				tone: "frame"
			},
			{
				line: [[150, 142], [240, 142]],
				width: 9,
				tone: "pad"
			}
		],
		frames: [n(c, {
			shoulder: [134, 98],
			hip: [130, 154],
			head: [141, 65],
			nearElbow: [152, 120],
			nearHand: [180, 122],
			farHand: [158, 138],
			nearFoot: [176, 190],
			farFoot: [184, 190]
		}), n(c, {
			shoulder: [142, 98],
			hip: [130, 154],
			head: [150, 66],
			nearElbow: [168, 119],
			nearHand: [196, 122],
			farHand: [160, 138],
			nearFoot: [176, 190],
			farFoot: [184, 190]
		})]
	},
	hurdle: {
		beat: 1700,
		frames: (() => {
			let e = t({
				shoulder: [116, 118],
				hip: [108, 172],
				head: [123, 85],
				tilt: 4,
				nearHand: [160, 156],
				farHand: [164, 156],
				nearFoot: [190, 184],
				farKnee: [142, 176],
				farFoot: [116, 190],
				nearToe: [.3, -1],
				bend: {
					nearArm: 1,
					farArm: 1
				}
			});
			return [e, n(e, {
				shoulder: [146, 134],
				head: [172, 113],
				tilt: 34,
				nearHand: [192, 166],
				farHand: [196, 166]
			})];
		})()
	},
	bench: {
		beat: 1200,
		gear: { kind: "plate" },
		props: f,
		frames: [o, n(o, {
			nearHand: [118, 116],
			farHand: [124, 116],
			bend: {
				nearArm: -1,
				farArm: -1
			}
		})]
	},
	skullcrusher: {
		beat: 1200,
		gear: { kind: "dumbbell" },
		props: f,
		frames: [n(o, {
			nearElbow: [114, 109],
			farElbow: [120, 109],
			nearHand: [114, 81],
			farHand: [120, 81]
		}), n(o, {
			nearElbow: [112, 108],
			farElbow: [118, 108],
			nearHand: [84, 100],
			farHand: [90, 100]
		})]
	},
	incline: {
		beat: 1200,
		gear: { kind: "dumbbell" },
		props: [{
			line: [[132, 168], [132, 196]],
			width: 7,
			tone: "frame"
		}, {
			line: [
				[92, 100],
				[130, 160],
				[184, 160]
			],
			width: 11,
			tone: "pad"
		}],
		frames: (() => {
			let e = t({
				shoulder: [116, 98],
				hip: [146, 144],
				head: [96, 70],
				tilt: -36,
				nearHand: [140, 46],
				farHand: [146, 48],
				nearFoot: [204, 190],
				farFoot: [212, 190]
			});
			return [e, n(e, {
				nearHand: [132, 84],
				farHand: [138, 86],
				bend: {
					nearArm: -1,
					farArm: -1
				}
			})];
		})()
	},
	"bent-row": {
		beat: 1200,
		gear: { kind: "plate" },
		frames: [s, n(s, {
			nearHand: [146, 116],
			farHand: [152, 116]
		})]
	},
	"seated-row": {
		beat: 1200,
		gear: {
			kind: "cable",
			to: [262, 116]
		},
		props: [
			{
				line: [[112, 172], [112, 196]],
				width: 7,
				tone: "frame"
			},
			{
				line: [[88, 170], [146, 170]],
				width: 11,
				tone: "pad"
			},
			{
				line: [[206, 140], [206, 196]],
				width: 7,
				tone: "frame"
			},
			{
				line: [[262, 60], [262, 196]],
				width: 8,
				tone: "frame"
			}
		],
		frames: (() => {
			let e = t({
				shoulder: [126, 98],
				hip: [116, 152],
				head: [134, 65],
				tilt: 4,
				nearHand: [180, 114],
				farHand: [182, 112],
				nearFoot: [194, 166],
				farFoot: [196, 160],
				nearToe: [.5, -.9],
				farToe: [.5, -.9]
			});
			return [e, n(e, {
				shoulder: [116, 97],
				head: [122, 64],
				tilt: 0,
				nearHand: [140, 118],
				farHand: [142, 116]
			})];
		})()
	},
	pulldown: {
		beat: 1200,
		gear: {
			kind: "cable",
			to: [160, -26]
		},
		props: p,
		frames: [n(c, {
			nearHand: [156, 46],
			farHand: [164, 46],
			bend: {
				nearArm: 1,
				farArm: 1
			}
		}), n(c, {
			nearHand: [160, 86],
			farHand: [168, 86],
			bend: {
				nearArm: 1,
				farArm: 1
			}
		})]
	},
	"straight-arm": {
		beat: 1200,
		gear: {
			kind: "cable",
			to: [236, -18]
		},
		props: [{
			line: [[236, -18], [236, 196]],
			width: 8,
			tone: "frame"
		}],
		frames: (() => {
			let e = n(i, {
				shoulder: [152, 66],
				hip: [136, 118],
				head: [164, 35],
				tilt: 12,
				nearFoot: [134, 190],
				farFoot: [150, 190],
				nearHand: [207, 48],
				farHand: [207, 52]
			});
			return [
				e,
				n(e, {
					nearHand: [200, 98],
					farHand: [200, 98]
				}),
				n(e, {
					nearHand: [170, 120],
					farHand: [172, 118]
				})
			];
		})()
	},
	overhead: {
		beat: 1200,
		gear: {
			kind: "barbell",
			half: 60
		},
		frames: [l, n(l, {
			nearHand: [128, 40],
			farHand: [176, 40],
			nearElbow: [122, 68],
			farElbow: [182, 68]
		})]
	},
	"single-press": {
		beat: 1200,
		gear: { kind: "dumbbell" },
		frames: [n(l, {
			nearHand: [138, -2],
			nearElbow: [128, 28],
			farHand: [168, 108],
			farElbow: [182, 82]
		}), n(l, {
			nearHand: [124, 40],
			nearElbow: [122, 70],
			farHand: [168, 108],
			farElbow: [182, 82]
		})]
	},
	lateral: {
		beat: 1200,
		gear: { kind: "dumbbell" },
		frames: [a, n(a, {
			nearHand: [94, 62],
			farHand: [206, 62]
		})]
	},
	"front-raise": {
		beat: 1e3,
		gear: { kind: "dumbbell" },
		frames: [
			n(a, {
				nearHand: [94, 64],
				farHand: [206, 64]
			}),
			a,
			n(a, {
				nearHand: [200, 66],
				farHand: [206, 62]
			})
		]
	},
	curl: {
		beat: 1200,
		gear: { kind: "dumbbell" },
		frames: x
	},
	"barbell-curl": {
		beat: 1200,
		gear: { kind: "plate" },
		frames: x
	},
	kickback: {
		beat: 1100,
		gear: { kind: "dumbbell" },
		frames: [n(s, {
			nearElbow: [140, 92],
			nearHand: [146, 119],
			farHand: [150, 134]
		}), n(s, {
			nearElbow: [140, 92],
			nearHand: [113, 86],
			farHand: [150, 134]
		})]
	},
	shrug: {
		beat: 900,
		gear: { kind: "dumbbell" },
		frames: [a, n(a, {
			shoulder: [150, 50],
			nearHand: [130, 103],
			farHand: [170, 103]
		})]
	},
	"back-extension": {
		beat: 1400,
		props: [
			{
				line: [[152, 130], [128, 196]],
				width: 8,
				tone: "frame"
			},
			{
				line: [[62, 184], [108, 196]],
				width: 8,
				tone: "frame"
			},
			{
				line: [[132, 134], [160, 116]],
				width: 14,
				tone: "pad"
			}
		],
		frames: (() => {
			let e = t({
				shoulder: [180, 70],
				hip: [140, 108],
				head: [202, 45],
				tilt: 38,
				nearHand: [172, 92],
				farHand: [176, 94],
				nearFoot: [84, 166],
				farFoot: [90, 168],
				nearToe: [.8, .8],
				farToe: [.8, .8],
				bend: {
					nearArm: 1,
					farArm: 1,
					nearLeg: 1,
					farLeg: 1
				}
			});
			return [e, n(e, {
				shoulder: [192, 126],
				head: [217, 148],
				tilt: 104,
				nearHand: [174, 134],
				farHand: [176, 138]
			})];
		})()
	},
	sumo: {
		beat: 1300,
		gear: { kind: "dumbbell" },
		frames: (() => {
			let e = n(a, {
				nearFoot: [112, 190],
				farFoot: [188, 190],
				nearKnee: [124, 150],
				farKnee: [176, 150],
				nearToe: [-1, .1],
				farToe: [1, .1],
				nearHand: [150, 113],
				farHand: [154, 113]
			});
			return [e, n(e, {
				shoulder: [150, 86],
				hip: [150, 140],
				head: [152, 52],
				nearKnee: [111, 149],
				farKnee: [189, 149],
				nearHand: [150, 141],
				farHand: [154, 141]
			})];
		})()
	},
	"leg-curl": {
		beat: 1200,
		props: [{
			line: [[126, 170], [126, 196]],
			width: 8,
			tone: "frame"
		}, {
			line: [
				[96, 92],
				[106, 166],
				[166, 166]
			],
			width: 12,
			tone: "pad"
		}],
		frames: (() => {
			let e = t({
				shoulder: [120, 96],
				hip: [126, 148],
				head: [122, 62],
				tilt: -2,
				nearHand: [156, 136],
				farHand: [160, 134],
				nearKnee: [167, 148],
				farKnee: [171, 148],
				nearFoot: [206, 140],
				farFoot: [210, 140],
				nearToe: [.3, -1],
				farToe: [.3, -1],
				bend: {
					nearArm: -1,
					farArm: -1
				}
			});
			return [e, n(e, {
				nearFoot: [180, 186],
				farFoot: [184, 186],
				nearToe: [1, .2],
				farToe: [1, .2]
			})];
		})()
	},
	"wrist-curl": {
		beat: 800,
		gear: { kind: "dumbbell" },
		props: p,
		frames: (() => {
			let e = n(c, {
				shoulder: [146, 104],
				head: [158, 73],
				tilt: 14,
				nearElbow: [160, 131],
				farElbow: [164, 131],
				nearHand: [186, 142],
				farHand: [190, 142]
			});
			return [e, n(e, {
				nearHand: [187, 128],
				farHand: [191, 128]
			})];
		})()
	},
	abductor: {
		beat: 1200,
		props: [
			{
				line: [[150, 176], [150, 196]],
				width: 8,
				tone: "frame"
			},
			{
				line: [[150, 70], [150, 168]],
				width: 44,
				tone: "pad"
			},
			{
				line: [[122, 170], [178, 170]],
				width: 12,
				tone: "pad"
			}
		],
		frames: (() => {
			let e = n(a, {
				shoulder: [150, 96],
				hip: [150, 150],
				head: [152, 62],
				nearHand: [122, 146],
				farHand: [178, 146],
				nearKnee: [138, 160],
				farKnee: [162, 160],
				nearFoot: [138, 192],
				farFoot: [162, 192],
				nearToe: [-.6, .6],
				farToe: [.6, .6]
			});
			return [e, n(e, {
				nearKnee: [112, 158],
				farKnee: [188, 158],
				nearFoot: [106, 192],
				farFoot: [194, 192]
			})];
		})()
	},
	deadlift: {
		beat: 1400,
		gear: { kind: "plate" },
		frames: [n(i, {
			nearHand: [160, 116],
			farHand: [166, 116]
		}), n(s, {
			shoulder: [172, 104],
			hip: [124, 130],
			head: [202, 88],
			nearHand: [168, 162],
			farHand: [174, 162],
			nearFoot: [142, 190],
			farFoot: [154, 190]
		})]
	},
	"hack-squat": {
		beat: 1400,
		props: [
			{
				line: [[44, 50], [146, 190]],
				width: 9,
				tone: "frame"
			},
			{
				line: [[176, 190], [214, 158]],
				width: 10,
				tone: "pad"
			},
			{
				line: [[60, 194], [226, 194]],
				width: 7,
				tone: "frame"
			}
		],
		frames: (() => {
			let e = t({
				shoulder: [90, 84],
				hip: [124, 126],
				head: [72, 54],
				tilt: -30,
				nearHand: [112, 72],
				farHand: [116, 74],
				nearFoot: [188, 170],
				farFoot: [196, 164],
				nearToe: [.7, -.6],
				farToe: [.7, -.6],
				bend: {
					nearArm: -1,
					farArm: -1
				}
			});
			return [e, r(e, 18, 24, ["nearFoot", "farFoot"])];
		})()
	},
	"hip-thrust": {
		beat: 1200,
		gear: { kind: "plate" },
		props: [
			{
				line: [[66, 146], [66, 196]],
				width: 7,
				tone: "frame"
			},
			{
				line: [[102, 146], [102, 196]],
				width: 7,
				tone: "frame"
			},
			{
				line: [[52, 142], [112, 142]],
				width: 13,
				tone: "pad"
			}
		],
		frames: (() => {
			let e = t({
				shoulder: [100, 126],
				hip: [148, 128],
				head: [68, 114],
				tilt: -72,
				nearHand: [150, 108],
				farHand: [154, 110],
				nearFoot: [194, 190],
				farFoot: [202, 190],
				bend: {
					nearArm: 1,
					farArm: 1
				}
			});
			return [e, n(e, {
				shoulder: [100, 124],
				hip: [134, 166],
				head: [76, 98],
				tilt: -40,
				nearHand: [140, 146],
				farHand: [144, 148]
			})];
		})()
	},
	calf: {
		beat: 1e3,
		props: [{
			line: [[190, 20], [190, 196]],
			width: 8,
			tone: "frame"
		}, {
			line: [[132, 197], [172, 197]],
			width: 10,
			tone: "pad"
		}],
		frames: (() => {
			let e = n(i, {
				nearHand: [184, 78],
				farHand: [186, 74],
				nearFoot: [142, 186],
				farFoot: [150, 186],
				nearToe: [1, .05],
				farToe: [1, .05]
			});
			return [e, n(r(e, 2, -12, ["nearHand", "farHand"]), {
				nearFoot: [144, 176],
				farFoot: [152, 176],
				nearToe: [.7, .8],
				farToe: [.7, .8]
			})];
		})()
	},
	plank: {
		beat: 1500,
		frames: [u, n(u, {
			hip: [142, 160],
			shoulder: [196, 152],
			head: [228, 138]
		})]
	},
	run: {
		beat: 300,
		frames: [m, h]
	},
	walk: {
		beat: 520,
		frames: [n(i, {
			nearFoot: [174, 188],
			farFoot: [122, 186],
			nearHand: [130, 106],
			farHand: [178, 104]
		}), n(i, {
			nearFoot: [122, 186],
			farFoot: [174, 188],
			nearHand: [178, 104],
			farHand: [130, 106]
		})]
	},
	bike: {
		beat: 170,
		loop: !0,
		frames: [
			0,
			60,
			120,
			180,
			240,
			300
		].map(b),
		wheels: [{
			at: [92, 168],
			r: 28
		}, {
			at: [220, 168],
			r: 28
		}],
		props: [
			{
				line: [
					[92, 168],
					[122, 116],
					[198, 114],
					[220, 168]
				],
				width: 5,
				tone: "frame"
			},
			{
				line: [
					[92, 168],
					[150, 160],
					[122, 116]
				],
				width: 5,
				tone: "frame"
			},
			{
				line: [
					[150, 160],
					[198, 114],
					[206, 104]
				],
				width: 5,
				tone: "frame"
			},
			{
				line: [[110, 112], [136, 112]],
				width: 8,
				tone: "pad"
			}
		]
	},
	"high-knees": {
		beat: 330,
		frames: [g, _]
	},
	"butt-kick": {
		beat: 330,
		frames: [v, y]
	},
	"wall-squat": {
		beat: 1500,
		props: [{
			line: [[98, 20], [98, 196]],
			width: 8,
			tone: "frame"
		}],
		frames: (() => {
			let e = t({
				shoulder: [120, 90],
				hip: [122, 146],
				head: [126, 57],
				nearHand: [152, 136],
				farHand: [156, 134],
				nearKnee: [163, 148],
				farKnee: [167, 148],
				nearFoot: [163, 189],
				farFoot: [169, 189],
				bend: {
					nearArm: -1,
					farArm: -1
				}
			});
			return [e, n(e, {
				shoulder: [120, 88],
				head: [126, 54]
			})];
		})()
	},
	lunge: {
		beat: 1300,
		gear: { kind: "dumbbell" },
		frames: S
	},
	"free-lunge": {
		beat: 1e3,
		frames: S
	},
	jack: {
		beat: 330,
		frames: [
			n(a, {
				nearFoot: [144, 190],
				farFoot: [156, 190]
			}),
			n(a, {
				nearHand: [92, 58],
				farHand: [208, 58],
				nearFoot: [130, 189],
				farFoot: [170, 189]
			}),
			n(a, {
				nearHand: [118, 8],
				farHand: [184, 8],
				nearFoot: [116, 188],
				farFoot: [184, 188],
				nearToe: [-1, .1]
			})
		]
	},
	rest: {
		beat: 2200,
		props: p,
		frames: [c, n(c, {
			shoulder: [139, 97],
			head: [145, 63],
			tilt: -1
		})]
	}
}, 
// ../core-plan/src/athlete/draw.ts
w = "#d59a6d", T = "#ab7650", E = "#050606", D = [30, 28], O = [41, 41], k = (e) => Math.round(e * 10) / 10, A = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
function j(e, t, [n, r], i) {
	let a = t[0] - e[0], o = t[1] - e[1], s = Math.hypot(a, o) || 1, c = n + r - .5, l = t;
	s > c && (l = [e[0] + a / s * c, e[1] + o / s * c], a = l[0] - e[0], o = l[1] - e[1], s = c);
	let u = (n * n - r * r + s * s) / (2 * s), d = Math.sqrt(Math.max(0, n * n - u * u)) * i;
	return [[e[0] + a / s * u - o / s * d, e[1] + o / s * u + a / s * d], l];
}
function M(e, t, n) {
	let r = (e, t) => e && t ? A(e, t, n) : void 0, i = (e = [1, 0], t = [1, 0]) => A(e, t, n), a = (e, t) => e + (t - e) * n;
	return {
		shoulder: A(e.shoulder, t.shoulder, n),
		hip: A(e.hip, t.hip, n),
		head: A(e.head, t.head, n),
		tilt: a(e.tilt, t.tilt),
		nearHand: A(e.nearHand, t.nearHand, n),
		farHand: A(e.farHand, t.farHand, n),
		nearElbow: r(e.nearElbow, t.nearElbow),
		farElbow: r(e.farElbow, t.farElbow),
		nearFoot: A(e.nearFoot, t.nearFoot, n),
		farFoot: A(e.farFoot, t.farFoot, n),
		nearKnee: r(e.nearKnee, t.nearKnee),
		farKnee: r(e.farKnee, t.farKnee),
		nearToe: i(e.nearToe, t.nearToe),
		farToe: i(e.farToe, t.farToe),
		bend: {
			nearArm: a(e.bend.nearArm, t.bend.nearArm),
			farArm: a(e.bend.farArm, t.bend.farArm),
			nearLeg: a(e.bend.nearLeg, t.bend.nearLeg),
			farLeg: a(e.bend.farLeg, t.bend.farLeg)
		}
	};
}
var N = (e, t, n) => `<path d="M${e.map(([e, t]) => `${k(e)} ${k(t)}`).join("L")}" stroke="${n}" stroke-width="${t}"/>`;
function P(e, t, n, r, i, a) {
	let [o, s] = n ? [n, t] : j(e.shoulder, t, D, r);
	return N([
		e.shoulder,
		o,
		s
	], 11, i) + N([e.shoulder, A(e.shoulder, o, .62)], 15, a) + `<circle cx="${k(s[0])}" cy="${k(s[1])}" r="6.5" fill="${i}"/>`;
}
function F(e, t, n, r, i, a, o, s, c) {
	let [l, u] = n ? [n, t] : j(e.hip, t, O, r), d = Math.hypot(...i) || 1, [f, p] = [i[0] / d, i[1] / d];
	return N([
		e.hip,
		l,
		u
	], 14, a) + N([A(l, u, .72), u], 13, c) + N([e.hip, A(e.hip, l, .72)], 21, o) + N([[u[0] - f * 3, u[1] - p * 3], [u[0] + f * 15, u[1] + p * 15]], 12, s);
}
function I([e, t], n) {
	let r = `cx="${k(e)}" cy="${k(t)}"`;
	return `<circle ${r} r="23" fill="${n.plate}"/><circle ${r} r="14" stroke="${n.frame}" stroke-width="3"/><circle ${r} r="5" fill="${n.frame}"/>`;
}
function L([e, t], n) {
	return N([[e - 13, t], [e + 13, t]], 5, n.frame) + N([[e - 13, t - 7], [e - 13, t + 7]], 9, n.plate) + N([[e + 13, t - 7], [e + 13, t + 7]], 9, n.plate);
}
var R = [
	"lateral",
	"front-raise",
	"shrug"
];
function z(e, t, n) {
	let r = C[e], i = r.gear, a = t.nearElbow ? t.nearHand : j(t.shoulder, t.nearHand, D, t.bend.nearArm)[1], o = t.farElbow ? t.farHand : j(t.shoulder, t.farHand, D, t.bend.farArm)[1], s = "";
	for (let e of r.wheels ?? []) s += `<circle cx="${e.at[0]}" cy="${e.at[1]}" r="${e.r}" stroke="${n.frame}" stroke-width="5"/>`;
	for (let e of r.props ?? []) s += N(e.line, e.width, e.tone === "pad" ? n.pad : n.frame);
	r.ball && (s += `<circle cx="${r.ball[0]}" cy="${r.ball[1]}" r="8" fill="#ffcf5c"/>`), i?.kind === "cable" && (s += N([a, i.to], 3, n.frame)), i?.kind === "dumbbell" && R.includes(e) && (s += L(o, n));
	let c = P(t, t.farHand, t.farElbow, t.bend.farArm, T, n.shirtFar) + F(t, t.farFoot, t.farKnee, t.bend.farLeg, t.farToe ?? [1, 0], T, n.shortsFar, n.shoesFar, n.socks), [l, u] = t.shoulder, [d, f] = t.hip, p = Math.hypot(l - d, u - f) || 1, [m, h] = [(l - d) / p, (u - f) / p], g = ([e, t], n, r) => `${k(e + m * n - h * r)} ${k(t + h * n + m * r)}`, _ = N([t.shoulder, A(t.shoulder, t.head, .55)], 11, T) + `<path d="M${g(t.shoulder, 2, -12)}L${g(t.shoulder, 2, 12)}L${g(t.hip, 0, 8.5)}L${g(t.hip, 0, -8.5)}Z" fill="${n.shirt}" stroke="${n.shirt}" stroke-width="9"/>`, v = F(t, t.nearFoot, t.nearKnee, t.bend.nearLeg, t.nearToe ?? [1, 0], w, n.shorts, n.shoes, n.socks), y = P(t, t.nearHand, t.nearElbow, t.bend.nearArm, w, n.shirt), b = "", x = "";
	if (i?.kind === "dumbbell" && (b = L(a, n)), i?.kind === "plate" && (x = I(a, n)), i?.kind === "cable" && (x = N([[a[0], a[1] - 7], [a[0], a[1] + 7]], 6, n.plate)), i?.kind === "band" && (x = N([a, o], 5, "#ffcf5c")), i?.kind === "barbell") {
		let e = a[1] - 5, t = (a[0] + o[0]) / 2;
		x = N([[t - i.half - 12, e], [t + i.half + 12, e]], 5, n.frame) + I([t - i.half, e], n) + I([t + i.half, e], n);
	}
	return s + c + _ + v + `<g transform="translate(${k(t.head[0])} ${k(t.head[1])}) rotate(${k(t.tilt)})">
<path d="M-18 2C-18-12-8-19 2-19C13-19 19-11 19-1L22.5 5C23 7 21 8 19 8C18 15 12 20 3 20C-9 20-18 14-18 2Z" fill="${w}"/>
<path d="M-9 6C-7 13-1 12 5 11C9 9.5 14 9.5 18.5 11C17 17 11 21 3 21C-9 21-17 15-18 4L-10 0Z" fill="${E}"/>
<path d="M9 14.500C12 16 14.5 15.5 16 14" stroke="#fff" stroke-width="2.2"/>
<path d="M-19 4C-23-8-19-20-9-22C-5-27 6-27 10-23C17-23 21-17 19-10C12-13 4-13-4-12C-7-7-8-2-10 3C-13 1-16 1-19 4Z" fill="${E}"/>
<path d="M-19.5-7C-8-13 6-14 19.5-10" stroke="${n.band}" stroke-width="6" stroke-linecap="butt"/>
<circle cx="-9" cy="3" r="4.5" fill="${T}"/><circle cx="11" cy="0" r="2.5" fill="#1a1a22"/><path d="M7-5.500L15-5" stroke="${E}" stroke-width="2.6"/></g>` + b + y + x;
}
function B(e) {
	let t = C[e], [n, r, i, a] = [
		1e400,
		1e400,
		-1e400,
		-1e400
	], o = ([e, t], o) => {
		n = Math.min(n, e - o), r = Math.min(r, t - o), i = Math.max(i, e + o), a = Math.max(a, t + o);
	}, s = t.gear?.kind === "plate" ? 25 : t.gear?.kind === "dumbbell" ? 20 : 8;
	for (let n of t.frames) {
		o(n.head, 26), o(n.shoulder, 18), o(n.hip, 14), o(n.nearElbow ? n.nearHand : j(n.shoulder, n.nearHand, D, 1)[1], s), o(n.farElbow ? n.farHand : j(n.shoulder, n.farHand, D, 1)[1], R.includes(e) ? 20 : 8);
		for (let [e, t] of [[n.nearFoot, n.nearToe], [n.farFoot, n.farToe]]) {
			let [n, r] = t ?? [1, 0], i = Math.hypot(n, r) || 1;
			o([e[0] + n / i * 15, e[1] + r / i * 15], 7), o(e, 9);
		}
		for (let e of [
			n.nearKnee,
			n.farKnee,
			n.nearElbow,
			n.farElbow
		]) e && o(e, 10);
		if (t.gear?.kind === "barbell") {
			let e = (n.nearHand[0] + n.farHand[0]) / 2;
			o([e - t.gear.half, n.nearHand[1] - 5], 25), o([e + t.gear.half, n.nearHand[1] - 5], 25);
		}
	}
	for (let e of t.props ?? []) for (let t of e.line) o(t, e.width / 2);
	for (let e of t.wheels ?? []) o(e.at, e.r + 3);
	return `${k(n - 4)} ${k(r - 4)} ${k(i - n + 8)} ${k(a - r + 8)}`;
}
export { C as FIGURES, M as blend, z as drawFigure, B as viewBoxOf };
