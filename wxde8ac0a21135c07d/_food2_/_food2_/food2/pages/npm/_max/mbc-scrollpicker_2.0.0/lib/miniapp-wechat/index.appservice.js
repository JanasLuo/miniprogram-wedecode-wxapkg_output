$gwx54_XC_222=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_222 || [];
function gz$gwx54_XC_222_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_222_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_222_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_222_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_222_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_222_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_222=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_222=true;
var x=['./food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_222_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_222";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_222();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.wxml'] = [$gwx54_XC_222, './food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.wxml'] = $gwx54_XC_222( './food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.js";define("food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./utils");Component({data:{value:[]},properties:{list:{type:Array,value:[]},value:{type:Array,value:[]},cascade:{type:Boolean,value:!1},indicatorStyle:{type:Object,value:{height:"48px",lineHeight:"48px"}},indicatorClass:{type:String,value:""},styleSheet:{type:String,value:""},itemHeight:{type:Number,value:48},customItemStyle:{type:Object,value:{}},customItemClass:{type:String,value:""},maskStyle:{type:Object,value:{}},maskClass:{type:String,value:""},hasIndicatorLine:{type:Boolean,value:!0}},lifetimes:{attached:function(){this.initData()}},options:{styleIsolation:"apply-shared"},methods:{initData:function(){var t=this.properties.value||[],e=this.getFormatData(t),a=this.getSelectValueIndexArr(t,e);this.setData({value:a,listData:this.getFormatData(t)})},getFormatData:function(e){return this.properties.cascade?(0,t.getCascadeList)(this.properties.list,e).cascadelistArray:this.properties.list},getCascadeList:function(e,a){return(0,t.getCascadeList)(e,a).cascadelistArray},getSelectValueArr:function(t){var e=this;return t.map((function(t,a){var i,s,r;return null==(i=e.data.listData)||null==(s=i[a])||null==(r=s[t])?void 0:r.value}))},getSelectValueIndexArr:function(e,a){return e.map((function(e,i){return(0,t.findIndex)(a[i],e)}))},bindChange:function(e){var a,i,s,r,l=this,n=e.detail.value,u=this.getSelectValueArr(n);this.properties.cascade?(i=(a=(0,t.getCascadeList)(this.properties.list,u)).cascadelistArray,s=a.cascadeValue,r=this.getSelectValueIndexArr(s,i),this.setData({value:r,listData:i},(function(){l.triggerEvent("onChange",s)}))):this.setData({value:n},(function(){l.triggerEvent("onChange",u)}))}}});
},{isPage:false,isComponent:true,currentFile:'food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.js'});require("food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index.js");