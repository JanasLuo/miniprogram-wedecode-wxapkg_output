$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChange'])
Z([3,'onTouchEnd'])
Z([3,'slider_view_content'])
Z([3,'100'])
Z([3,'horizontal'])
Z([[7],[3,'disabled']])
Z([[7],[3,'x']])
Z([3,'content'])
Z([3,'btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./components/slider-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
var b7D=_mz(z,'movable-view',['bind:change',0,'bind:touchend',1,'class',1,'damping',2,'direction',3,'disabled',4,'x',5],[],e,s,gg)
var o8D=_n('slot')
_rz(z,o8D,'name',7,e,s,gg)
_(b7D,o8D)
var x9D=_n('slot')
_rz(z,x9D,'name',8,e,s,gg)
_(b7D,x9D)
_(r,b7D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/slider-view/index.wxml'] = [$gwx_XC_1, './components/slider-view/index.wxml'];else __wxAppCode__['components/slider-view/index.wxml'] = $gwx_XC_1( './components/slider-view/index.wxml' );
	;__wxRoute = "components/slider-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/slider-view/index.js";define("components/slider-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../bases/component"),e=getApp().systemInfo.screenWidth,a=(void 0===e?375:e)/750;new t.JDComponent({options:{multipleSlots:!0},properties:{pixels:{type:String,value:"px"},moveMax:{type:Number,value:0,observer:function(t){if("px"==this.data.pixels||"rpx"==this.data.pixels){var e="rpx"==this.data.pixels?Math.ceil(t*a):t;this.setData({x:e,btnWidth:e,currentX:e,moveThreshold:.4*e})}else console.error("参数错误，pixels只支持px、rpx，实际传入的值为：",this.data.pixels)}},open:{type:Boolean,value:!1,observer:function(t){this.setData({x:t?0:this.data.btnWidth}),this.triggerEvent("change",{open:t})}},disabled:Boolean},data:{x:0,btnWidth:0,currentX:0,moveInstance:0,moveThreshold:0},methods:{onChange:function(t){var e=t.detail.x;this.data.moveInstance=this.data.btnWidth-e,this.data.currentX=e},onTouchEnd:function(t){if(0===this.data.currentX)return this.setData({open:!0}),void this.triggerEvent("open",t);this.data.currentX!==this.data.btnWidth?this.data.open&&this.data.currentX>0?this.setData({open:!1}):this.data.moveInstance<this.data.moveThreshold?this.setData({open:!1,x:this.data.btnWidth}):(this.setData({open:!0}),this.triggerEvent("open",t)):this.setData({open:!1})},onRemove:function(t){var e=this;this.setData({open:!1},function(){e.triggerEvent("remove",t)})},onFavorite:function(t){var e=this;this.setData({open:!1},function(){e.triggerEvent("fav",t)})}}});
},{isPage:false,isComponent:true,currentFile:'components/slider-view/index.js'});require("components/slider-view/index.js");