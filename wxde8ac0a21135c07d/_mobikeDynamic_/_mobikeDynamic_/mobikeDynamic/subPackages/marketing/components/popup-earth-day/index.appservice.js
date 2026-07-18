$gwx37_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_43 || [];
function gz$gwx37_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_43=true;
var x=['./mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_43_1()
var oV5=_v()
_(r,oV5)
if(_oz(z,0,e,s,gg)){oV5.wxVkey=1
}
oV5.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_43";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.wxml'] = [$gwx37_XC_43, './mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.wxml'] = $gwx37_XC_43( './mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/marketing/components/popup-earth-day/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.js";define("mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,n=require("../../../../utils/main"),c=require("../../utils/main"),p=require("../../../../consts/const");require("../../../../app"),e=[["https://p0.meituan.net/travelcube/567f985ebef0aa323b52f5942145281022017.png","https://p0.meituan.net/travelcube/78f935df7287a533c49adadcf249553822472.png","https://p0.meituan.net/travelcube/7a17535839047031360a1df5aeb4589221857.png","https://p1.meituan.net/travelcube/4af4bc0fbd1113909a1a8e316bea918b22366.png","https://p0.meituan.net/travelcube/22264658bfac41ffa95a414431d1f6f422137.png","https://p0.meituan.net/travelcube/a745c94508a210a2f2fc1352f76f57f922413.png","https://p0.meituan.net/travelcube/586148d79c1d1e5dac2fa3c2254fd51d22574.png","https://p0.meituan.net/travelcube/a891148dd2b42e9b7d6adb881129fec322363.png","https://p0.meituan.net/travelcube/c81bdeb90c76f883efffad2dbb92679c22639.png","https://p0.meituan.net/travelcube/8d5488839f2325842aeec36afdc1b5d622323.png","https://p0.meituan.net/travelcube/084d4e26bd04d9e2f94e7db8dd46d82621782.png","https://p1.meituan.net/travelcube/029b52a13db8c6bcd9a6a46d5e83f1d422442.png","https://p0.meituan.net/travelcube/452dace98c241924f67897ddab163bbd22577.png","https://p1.meituan.net/travelcube/92ab17cfc166e926ba0a24eeadd1f1fe22081.png","https://p0.meituan.net/travelcube/1e33ca6a9c58cc195322108c275a6e4422277.png"],["https://p0.meituan.net/travelcube/2286ff1bed2388cd201f7815d75b703326117.png","https://p0.meituan.net/travelcube/b4867ad40090bb78231bb07d86c7d1fb26267.png","https://p0.meituan.net/travelcube/ec5986a82cd213091b6040aff93a055e25794.png","https://p0.meituan.net/travelcube/bf53043d239982f7fd97e1939f2a1abb25986.png","https://p1.meituan.net/travelcube/97ec4eb128aca670fc933b728936c58525626.png","https://p1.meituan.net/travelcube/dc42bc638d30011d6e6b6a6ace59a59325961.png","https://p0.meituan.net/travelcube/6af652c13d26a89a9ea0aaf228008b8c25953.png","https://p0.meituan.net/travelcube/4bb096673d446ca13176798ee219c95725850.png","https://p0.meituan.net/travelcube/769f7a3dbdbeab6cbeb62c698e29677125866.png","https://p1.meituan.net/travelcube/a842be95a8d9387e99be7bd0146a0e0f25969.png","https://p0.meituan.net/travelcube/934a71fceb0e08ef7d7989c1259f691f25737.png","https://p1.meituan.net/travelcube/95b70063e02b6ae3eb5b15d886573be925754.png","https://p0.meituan.net/travelcube/70fcf26db90ec829b30506c28d47e64d25708.png","https://p1.meituan.net/travelcube/5ac3df2304ff50a8b3705407cb42d9cd25560.png","https://p0.meituan.net/travelcube/2286ff1bed2388cd201f7815d75b703326117.png"],["https://p0.meituan.net/travelcube/34efcda8bb330527bae4191a27b1669e28738.png","https://p0.meituan.net/travelcube/d13a9476ec0a6b93631609c62c3bd1a128532.png","https://p0.meituan.net/travelcube/1073c3c77873b5c85b800c90cefa546c28371.png","https://p0.meituan.net/travelcube/c0fbfbd31c594fb418c4565850084e1e28558.png","https://p0.meituan.net/travelcube/457288ea4a47585b9e1a95bb3b821a3228480.png","https://p0.meituan.net/travelcube/8d4118a05bc9e8c2662da2e514883ba828354.png","https://p0.meituan.net/travelcube/10e4049bfdc78348e7d9d69dd618284a28457.png","https://p0.meituan.net/travelcube/716cbca928365e36ca3afb2b8a91032e28456.png","https://p0.meituan.net/travelcube/aab417b63877e3895570e5c58e4267ce28567.png","https://p0.meituan.net/travelcube/efd4f542a31935827093c53dda25470128350.png","https://p0.meituan.net/travelcube/2d9436c61d28cdbbb646e01cf94db18c28334.png","https://p0.meituan.net/travelcube/71fb8b199344ea2d34504d3fb8f62cab27948.png","https://p0.meituan.net/travelcube/32c5aa88c6e505dc7f66c914043dbf4d28363.png","https://p0.meituan.net/travelcube/143e0d27ea274247fae8545b8cba294b28430.png","https://p0.meituan.net/travelcube/34efcda8bb330527bae4191a27b1669e28738.png"],[]],t=null,(0,n.MComponent)({properties:{popInfo:{type:Object,value:{},observer:function(t){var a,n,p,b=this;t&&(a=null!=t&&t.certificate?t.certificateId:3,n=this.data.popImagesData[a]||{},p=e[a],this.setData({popId:a,popImg:n}),n&&p.length&&this.initAnimation(p),this.setData({showPage:!!n},(function(){if(b.data.showPage){var e=t.certificate?"b_mobaidanche_wp1km800_mv":"b_mobaidanche_54bw70uv_mv";c.ticker.order.mxTrackingLog("MV",e,{id:a})}})))}}},data:{showPage:!1,popImagesData:[{img:"https://p0.meituan.net/travelcube/9873f9b5530ed90b991beb2a3ffa13ca75482.png",color:"#59b82b"},{img:"https://p0.meituan.net/travelcube/29ac1fe7bda04ce119a46bc1ddb9dc7552461.png",color:"#1cac5d"},{img:"https://p0.meituan.net/travelcube/a3cddef4a78eefcb8b80b6b309113f4056137.png",color:"#0eb18a"},{img:"https://p0.meituan.net/travelcube/8cdec2f4a18924169f030ce029d1d60d778738.png",color:"#fff"}],popImg:{},popId:0,animationIndex:0},detached:function(){this.clearTimer()},methods:{close:function(){var e=this;this.clearTimer(),setTimeout((function(){e.triggerEvent("closeChallengeDialog")}),500)},closePop:function(){var e=this;setTimeout((function(){e.close()}),300)},toDetail:function(){var e,t,a=null===(e=this.properties)||void 0===e||null===(t=e.popInfo)||void 0===t?void 0:t.url;c.ticker.order.mxTrackingLog("MC","b_mobaidanche_ag53mddf_mc"),this.closePop(),a&&(0,n.superNavigate)(a)},goShare:function(){c.ticker.order.mxTrackingLog("MC","b_mobaidanche_1omd4db6_mc"),this.closePop();var e=p.WEBVIEW_CONFIG.active_422share.url;(0,n.superNavigate)(e,!1,!1,{params:{certificateId:this.data.popId}})},loadImg:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return new Promise((function(a,n){var c=e.canvas.createImage();c.onload=function(){a(c)},c.onerror=function(e){n(e)},c.src=t}))},initAnimation:function(){var e,n=this,c=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];null!==(e=this.createSelectorQuery)&&void 0!==e&&e.call(this)&&this.createSelectorQuery().select("#newCanvas").fields({size:!0,node:!0}).exec((function(e){var p,b,i=n.data.popId,d=null===(p=e[0])||void 0===p?void 0:p.node;d&&(b=0===i?280:350,d.width=b,d.height=320,n.canvas=d,n.context=d.getContext("2d"),a.createAnimation&&(n.animation=a.createAnimation({duration:100}),t=setInterval((function(){var e,t=n.data.animationIndex+1;n.setData({animationIndex:t}),e=c[t%(null==c?void 0:c.length)],n.loadImg(e).then((function(e){n.context.clearRect(0,0,b,320),n.context.drawImage(e,0,0,b,320)}))}),100)))}))},clearTimer:function(){t&&clearInterval(t),t=null}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.js'});require("mobikeDynamic/subPackages/marketing/components/popup-earth-day/index.js");