$gwx5_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_13 || [];
function gz$gwx5_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([1,true])
Z([3,'dialog-box'])
Z([[7],[3,'maskVisible']])
Z([[7],[3,'canShowAnimationDialogBackground']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_13=true;
var x=['./sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_13_1()
var c0F=_mz(z,'view',['bind:tap',0,'catch:touchmove',1,'class',1],[],e,s,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,3,e,s,gg)){hAG.wxVkey=1
var oBG=_v()
_(hAG,oBG)
if(_oz(z,4,e,s,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
}
hAG.wxXCkey=1
_(r,c0F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'] = [$gwx5_XC_13, './sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'];else __wxAppCode__['sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml'] = $gwx5_XC_13( './sub-activity-inner/new-user-coupon/components/animation-dialog/index.wxml' );
	;__wxRoute = "sub-activity-inner/new-user-coupon/components/animation-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/new-user-coupon/components/animation-dialog/index.js";define("sub-activity-inner/new-user-coupon/components/animation-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/throttle.js")),i=e(require("../../view_click.js")),a=e(require("../../../../utils/mix.js")),n={properties:{displayPop:Object,scrollNumberPosition:Object,Lxparams:Object,canShowAnimationDialogBackground:Boolean},data:{num:3,redPacketStyle:"",maskVisible:!0},attached:function(){var e=this,t=((this.properties||{}).displayPop||{}).key,i=this.getPopType(t);this._lxViewClick("view","b_waimai_nve4s7bf_mv",{pop_type:i}),this.t=setTimeout((function(){e.interval=setInterval((function(){if(e.data.num<=0)return e.setData({num:0}),void e.onClick();e.setData({num:e.data.num-1})}),1e3),clearTimeout(e.t)}),1e3)},methods:{getPopType:function(e){switch(e){case"firstShare":return"share";case"entranceTask":return"kingkong";case"firstVisitor":return"order";default:return"-999"}},playRedPacketAnimation:function(){var e=this;this.createSelectorQuery().select("#red-packet-icon").boundingClientRect((function(t){if(t){var i=t.top,a=t.left,n=e.properties.scrollNumberPosition,r=n.top,o=n.left;e.setData({redPacketStyle:"--startX:".concat(a,"px;--startY:").concat(i,"px;--endX:").concat(o,"px;--endY:").concat(r,"px"),maskVisible:!1})}})).exec()},onClick:(0,t.default)((function(e){clearTimeout(this.t),clearInterval(this.interval);var t=((this.properties||{}).displayPop||{}).key,i=this.getPopType(t);e&&this._lxViewClick("click",e,{pop_type:i}),this.triggerEvent("closeAnimationDialog",{key:t})}),50),onCloseBtnClick:function(){this.onClick("b_waimai_z4tg9070_mc")},onRedPacketClick:function(){this.onClick("b_waimai_nve4s7bf_mc")}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,a.default)(n,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/new-user-coupon/components/animation-dialog/index.js'});require("sub-activity-inner/new-user-coupon/components/animation-dialog/index.js");