$gwx45_XC_155=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_155 || [];
function gz$gwx45_XC_155_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_155_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_155_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_155_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isCatchTouchMove']],[1,'handleTouchMove'],[1,'']])
Z([a,[3,'bitc-pop bitc-pop--'],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'bitc-pop--show'],[1,'']]])
Z([[7],[3,'showMask']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isIpx']],[[7],[3,'show']]],[[2,'==='],[[7],[3,'type']],[1,'bottom']]],[[7],[3,'isShowIpxBar']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_155_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_155_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_155=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_155=true;
var x=['./youxuan-sub-2/caee.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_155_1()
var oNWB=_mz(z,'view',['catch:touchmove',0,'class',1],[],e,s,gg)
var xOWB=_v()
_(oNWB,xOWB)
if(_oz(z,2,e,s,gg)){xOWB.wxVkey=1
}
var oPWB=_n('slot')
_(oNWB,oPWB)
xOWB.wxXCkey=1
_(r,oNWB)
var bMWB=_v()
_(r,bMWB)
if(_oz(z,3,e,s,gg)){bMWB.wxVkey=1
}
bMWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_155";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_155();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/caee.wxml'] = [$gwx45_XC_155, './youxuan-sub-2/caee.wxml'];else __wxAppCode__['youxuan-sub-2/caee.wxml'] = $gwx45_XC_155( './youxuan-sub-2/caee.wxml' );
	;__wxRoute = "youxuan-sub-2/caee";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/caee.js";define("youxuan-sub-2/caee.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,a=require("./0809.js"),o=require("./bcc0.js"),n=(e().yx_req("./b8a1.js")(t),e());(0,o.defineComponent)({properties:{show:{type:Boolean,value:!1,observer:function(e){var t,a;(null===(t=n.$event)||void 0===t?void 0:t.emit)&&(null===(a=n.$event)||void 0===a?void 0:a.CONTANTS)&&(e?n.$event.emit(n.$event.CONTANTS.POPUP_SHOW):n.$event.emit(n.$event.CONTANTS.POPUP_HIDE))}},showMask:{type:Boolean,value:!0},showOverlay:{type:Boolean,value:!0},isCatchTouchMove:{type:Boolean,value:!1},type:{type:String,value:"center"},isFullScreen:{type:Boolean,value:!1},zIndex:{type:Number,value:100},isShowIpxBar:{type:Boolean,value:!0},customIpxBarColor:{type:String,value:"#fff"},containerStyle:{type:String,value:""},maskStyle:{type:String,value:""},isShowTabBarBlock:{type:Boolean,value:!1}},data:{isIpx:!1},ready:function(){var e=(0,a.isIpx)();e!==this.data.isIpx&&this.setData({isIpx:e})},methods:{handleMaskClick:function(){this.triggerEvent("maskclick",{})},handleTouchMove:function(){}}},t);
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/caee.js'});require("youxuan-sub-2/caee.js");