$gwx9_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_47 || [];
function gz$gwx9_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_47=true;
var x=['./car-package/pages/moto-series/components/rotate-pics/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_47_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/moto-series/components/rotate-pics/index.wxml'] = [$gwx9_XC_47, './car-package/pages/moto-series/components/rotate-pics/index.wxml'];else __wxAppCode__['car-package/pages/moto-series/components/rotate-pics/index.wxml'] = $gwx9_XC_47( './car-package/pages/moto-series/components/rotate-pics/index.wxml' );
	;__wxRoute = "car-package/pages/moto-series/components/rotate-pics/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/moto-series/components/rotate-pics/index.js";define("car-package/pages/moto-series/components/rotate-pics/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=(t=require("../../../../../utils/dayjs"))&&t.__esModule?t:{default:t};function i(t,a){return(t%=a)==a-1?0:t+1}function e(t,a){return 0==(t%=a)?a-1:t-1}Component({properties:{list:{type:Array,value:[],observer:"load"}},data:{isShow:!1,current:0,picTotal:0},methods:{load:function(t){t.length},imageLoad:function(){var t=this,a=this.data.list.length;if(this.data.picTotal+=1,!(this.data.picTotal<a||this.data.isShow)){this.data.isShow=!0;for(var e=function(e){setTimeout((function(){t.setData({current:i(e,a)})}),40*e)},n=0;n<a;n++)e(n)}},touchstart:function(t){this.data.touchBegin=this.data.bindBegin=t.changedTouches[0],this.data.timeEnd=this.data.bindTime=(0,a.default)()},touchmove:function(t){var i=this.data,e=i.touchBegin,n=i.timeEnd;(0,a.default)().diff(n)>20&&(this.getDirect(e,t.changedTouches[0]),this.data.touchBegin=t.changedTouches[0])},touchend:function(t){var i=this.data,e=i.bindBegin,n=i.bindTime,s=(i.isimg,t.changedTouches[0]),h=Math.abs(s.x-e.x),c=Math.abs(s.y-e.y);h>30||c>30||((0,a.default)().diff(n)>300||this.triggerEvent("click",{}))},getDirect:function(t,n){var s=n.clientX-t.clientX,h=n.clientY-t.clientY;Math.abs(s)>Math.abs(h)&&s>0?(this.data.timeEnd=(0,a.default)(),this.setData({current:i(this.data.current,this.data.list.length)})):Math.abs(s)>Math.abs(h)&&s<0&&(this.data.timeEnd=(0,a.default)(),this.setData({current:e(this.data.current,this.data.list.length)}))},clickIm:function(t){this.triggerEvent("click")}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/moto-series/components/rotate-pics/index.js'});require("car-package/pages/moto-series/components/rotate-pics/index.js");