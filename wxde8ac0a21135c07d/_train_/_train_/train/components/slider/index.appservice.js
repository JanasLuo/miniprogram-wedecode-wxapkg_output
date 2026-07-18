$gwx97_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_10 || [];
function gz$gwx97_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_10=true;
var x=['./train/components/slider/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/slider/index.wxml'] = [$gwx97_XC_10, './train/components/slider/index.wxml'];else __wxAppCode__['train/components/slider/index.wxml'] = $gwx97_XC_10( './train/components/slider/index.wxml' );
	;__wxRoute = "train/components/slider/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/slider/index.js";define("train/components/slider/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({behaviors:[],properties:{value:{type:Number,value:0,observer:function(t){var e=this;t!==this.data.innerValue&&this.rect&&this.getRect().then((function(){var a=e.data,i=a.max,r=a.min;e.setData({innerValue:t,trackWidth:(t-r)/(i-r)*e.rect.width})})).catch((function(t){return t}))}},max:{type:Number,value:100},min:{type:Number,value:0},step:{type:Number,value:0},backgroundColor:{type:String,value:""}},data:{innerValue:0,trackWidth:"",thumbIsActive:!1},rect:{},startX:0,startValue:0,methods:{getRect:function(){var e=this;return new Promise((function(a){e.rect&&e.rect.width?a(e.rect):t.createSelectorQuery().in(e).select("#track").boundingClientRect((function(t){e.rect=t,a(t)})).exec()}))},handleTrackTap:function(){},handleThumbTouchStart:function(e){var a=this;t.createSelectorQuery().in(this).select("#track").boundingClientRect((function(t){a.rect=t})).exec();var i=e.touches[0].clientX;this.startX=i,this.startValue=this.data.value,this.setData({thumbIsActive:!0})},handletThumbTouchMove:function(t){var e=t.touches[0].clientX-this.startX,a=this.rect.width,i=this.data,r=i.max,n=i.min,c=i.step,h=Math.max(Math.min(this.startValue+e/a*(r-n),r),n),u=(h-n)/(r-n)*a;if(c>0&&(h=Math.round(h/c)*c),u!==this.data.trackWidth){var s=this.data.value;this.setData({innerValue:h,trackWidth:u}),h!==s&&this.triggerEvent("input",h)}},handleThumbTouchEnd:function(){var t=this.data,e=t.min,a=t.max,i=t.value;this.setData({thumbIsActive:!1,trackWidth:(i-e)/(a-e)*this.rect.width}),this.triggerEvent("change",i)}},attached:function(){var t=this;this.getRect().then((function(){var e=t.data,a=e.min,i=e.max,r=e.value;t.setData({trackWidth:(r-a)/(i-a)*t.rect.width})}))}});
},{isPage:false,isComponent:true,currentFile:'train/components/slider/index.js'});require("train/components/slider/index.js");