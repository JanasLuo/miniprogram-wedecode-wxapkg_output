$gwx30_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_20 || [];
function gz$gwx30_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOpen']])
Z([3,'noop'])
Z([a,[3,'drawer '],[[2,'?:'],[[7],[3,'isDrawDown']],[1,'drawer-down'],[1,'']]])
Z([a,[3,'top:'],[[7],[3,'top']],[3,'px;z-index:'],[[7],[3,'zIndex']],[3,';']])
Z([3,'warper'])
Z([3,'default'])
Z([3,'cover'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_20=true;
var x=['./pages/async-packages/common-comps/components/drawer/drawer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_20_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'view',['catchtouchmove',1,'class',1,'style',2],[],e,s,gg)
var cEE=_n('view')
_rz(z,cEE,'class',4,e,s,gg)
var oFE=_n('slot')
_rz(z,oFE,'name',5,e,s,gg)
_(cEE,oFE)
var lGE=_n('slot')
_rz(z,lGE,'name',6,e,s,gg)
_(cEE,lGE)
_(oDE,cEE)
_(hCE,oDE)
}
hCE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/drawer/drawer.wxml'] = [$gwx30_XC_20, './pages/async-packages/common-comps/components/drawer/drawer.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/drawer/drawer.wxml'] = $gwx30_XC_20( './pages/async-packages/common-comps/components/drawer/drawer.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/drawer/drawer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/drawer/drawer.js";define("pages/async-packages/common-comps/components/drawer/drawer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../../utils/util.js");Component({externalClasses:["custom-class"],options:{multipleSlots:!0},properties:{show:{type:Boolean,value:!1},top:{type:Number,value:0},zIndex:{type:Number,value:30},duration:{type:Number,value:350},tapMaskClosable:{type:Boolean,value:!1}},data:{isOpen:!1,isDrawDown:!1,transitioning:!1,transitionDuration:350,positionTop:0},observers:{top:function(){this.setPositionTop()},duration:function(t){var i=parseInt(t,10),n=Number.isNaN(i)?350:i;this.setData({transitionDuration:n})},show:function(t){t?this.open():this.close()}},lifetimes:{attached:function(){this.setPositionTop(),this.triggerEvent("attached")}},methods:{noop:function(){},open:function(){var t=this,i=function(){t.setData({isDrawDown:!0,transitioning:!0}),t.transitionEnd().then((function(){t.setData({transitioning:!1}),t.triggerEvent("opened")}))};this.setData({isOpen:!0,transitioning:!0},(function(){Promise.resolve().then(i)})),this.triggerEvent("open")},close:function(){var t=this;this.data.isDrawDown&&(this.setData({isDrawDown:!1,transitioning:!0}),this.triggerEvent("close"),this.transitionEnd().then((function(){t.setData({isOpen:!1,transitioning:!1}),t.triggerEvent("closed")})))},setPositionTop:function(){var t=this.properties.top,n=/^\d+rpx$/.test(t)?(0,i.rpx2px)(t):parseInt(t,10);this.setData({positionTop:Number.isNaN(n)?0:n})},transitionEnd:function(){var n=(0,i.usePromise)(),e=t(n,2),s=e[0],o=e[1],a=setTimeout((function(){Promise.resolve().then((function(){return o(a)}))}),this.data.transitionDuration);return s},onTapMask:function(){this.properties.tapMaskClosable&&this.triggerEvent("tapMask")}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/drawer/drawer.js'});require("pages/async-packages/common-comps/components/drawer/drawer.js");