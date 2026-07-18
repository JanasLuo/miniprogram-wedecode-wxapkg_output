$gwx9_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_55 || [];
function gz$gwx9_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'changeSwiper'])
Z([3,'pic-swiper'])
Z([[7],[3,'swiperCurrent']])
Z([[7],[3,'duration']])
Z([3,'linear'])
Z([[7],[3,'swiperList']])
Z([3,'imgId'])
Z([3,'changeSpec'])
Z([3,'clickImg'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_55=true;
var x=['./car-package/pages/pic/components/pic-swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_55_1()
var tAT=_mz(z,'swiper',['bindchange',0,'class',1,'current',1,'duration',2,'easingFunction',3],[],e,s,gg)
var eBT=_v()
_(tAT,eBT)
var bCT=function(xET,oDT,oFT,gg){
var cHT=_mz(z,'pic-swiper-image',['bind:changeSpec',7,'bind:clickimg',1,'item',2],[],xET,oDT,gg)
_(oFT,cHT)
return oFT
}
eBT.wxXCkey=4
_2z(z,5,bCT,e,s,gg,eBT,'item','index','imgId')
_(r,tAT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/pic/components/pic-swiper/index.wxml'] = [$gwx9_XC_55, './car-package/pages/pic/components/pic-swiper/index.wxml'];else __wxAppCode__['car-package/pages/pic/components/pic-swiper/index.wxml'] = $gwx9_XC_55( './car-package/pages/pic/components/pic-swiper/index.wxml' );
	;__wxRoute = "car-package/pages/pic/components/pic-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/pic/components/pic-swiper/index.js";define("car-package/pages/pic/components/pic-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2");Component({options:{pureDataPattern:/^_/},properties:{current:{type:Number,value:0},list:{type:Array,value:[],observer:"picsChange"},currentImgTotal:{type:Number,value:0},classId:{type:Number},seriesname:{type:String,value:""},activityInfo:{type:Object,value:null},initCurrentIndex:{type:Number,value:1}},data:{__timer:0,currentObj:null,duration:0,saveLayerShow:!1,swiperCurrent:0,swiperList:[]},lifetimes:{detached:function(){this.data.__timer&&(clearTimeout(this.data.__timer),this.data.__timer=0)}},methods:{picsChange:function(e,r){var i=this;if(this.data.__timer&&(clearTimeout(this.data.__timer),this.data.__timer=0),e.length){var a=this.data,n=a.currentObj,s=a.current,u=a.list,c=a.classId,h=a.initCurrentIndex;if(0===r.length)this.data.currentObj=u[s],this.setData({currentObj:u[s],swiperList:u,swiperCurrent:s<0||s>u.length-1?0:s}),this.data.__timer=setTimeout((function(){clearTimeout(i.data.__timer),i.data.__timer=0,i.data.currentObj&&i.triggerEvent("change",t(t({},i.data.currentObj),{},{type:"no-touch"}));var e=0;0===s&&(e=300,i.triggerEvent("last")),s>=u.filter((function(t){return t.classId==c})).length-1&&setTimeout((function(){i.triggerEvent("next")}),e)}),100);else if(n){var g=JSON.stringify(n),o=u.map((function(t){return JSON.stringify(t)})).indexOf(g),l=o<0||o>u.length-1?0:o;0==h&&(l=0),this.setData({swiperList:u,swiperCurrent:l},(function(){i.data.__timer=setTimeout((function(){clearTimeout(i.data.__timer),i.data.__timer=0,i.triggerEvent("change",t(t({},n),{},{type:"no-touch"}))}),500)}))}}},changeSwiper:function(t){var e=this;this.data.__timer&&(clearTimeout(this.data.__timer),this.data.__timer=0);var r=this.data.list,i=t.detail,a=i.current;"touch"==i.source&&(this.setData({swiperCurrent:a,currentObj:r[a]},(function(){e.data.currentObj&&e.triggerEvent("change",e.data.currentObj)})),0===a&&this.triggerEvent("last"),a+1===r.length&&this.triggerEvent("next"))},clickImg:function(){this.triggerEvent("clickimg")},changeSpec:function(t){this.triggerEvent("changeSpec",t.detail)},handleMortgage:function(){this.data.activityInfo?this.triggerEvent("activity"):this.triggerEvent("finance")}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/pic/components/pic-swiper/index.js'});require("car-package/pages/pic/components/pic-swiper/index.js");