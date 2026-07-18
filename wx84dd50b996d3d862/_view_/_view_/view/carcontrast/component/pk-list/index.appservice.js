$gwx3_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_20 || [];
function gz$gwx3_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_20=true;
var x=['./view/carcontrast/component/pk-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_20_1()
var tUG=_v()
_(r,tUG)
if(_oz(z,0,e,s,gg)){tUG.wxVkey=1
}
tUG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/carcontrast/component/pk-list/index.wxml'] = [$gwx3_XC_20, './view/carcontrast/component/pk-list/index.wxml'];else __wxAppCode__['view/carcontrast/component/pk-list/index.wxml'] = $gwx3_XC_20( './view/carcontrast/component/pk-list/index.wxml' );
	;__wxRoute = "view/carcontrast/component/pk-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/carcontrast/component/pk-list/index.js";define("view/carcontrast/component/pk-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{hideArrow:{type:Boolean,value:!1},slide:{type:Boolean,value:!1},items:Array},data:{},methods:{touchstart:function(t){var e=t.changedTouches[0],a=e.clientX,i=e.clientY;this.data.startX=a,this.data.startY=i},touchmove:function(t){var e=this.data,a=e.slide,i=e.startX,n=e.startY;if(a){var r=t.currentTarget.dataset.index,s=t.changedTouches[0].clientX,c=t.changedTouches[0].clientY,o=this.angle({X:i,Y:n},{X:s,Y:c});this.data.items.forEach((function(t,e){t.isTouchMove=!1,Math.abs(o)>30||e==r&&(t.isTouchMove=!(s>i))})),this.setData({items:this.data.items})}},angle:function(t,e){var a=e.X-t.X,i=e.Y-t.Y;return 360*Math.atan(i/a)/(2*Math.PI)},delClick:function(e){var a=e.currentTarget.dataset,i=a.item,n=a.index;this.triggerEvent("del",t(t({},i),{},{index:n}))},contentClick:function(e){var a=this.data.items;if(a.filter((function(t){return t.isTouchMove})).length>0)this.setData({items:a.map((function(e){return t(t({},e),{},{isTouchMove:!1})}))});else{var i=e.currentTarget.dataset,n=i.item,r=i.index;this.triggerEvent("sel",t(t({},n),{},{index:r}))}},toSpecIndex:function(t){var e=t.currentTarget.dataset.item;wx.navigateTo({url:"/car-package/pages/spec/index?seriesid=".concat(e.seriesid,"&specid=").concat(e.specid)})}}});
},{isPage:false,isComponent:true,currentFile:'view/carcontrast/component/pk-list/index.js'});require("view/carcontrast/component/pk-list/index.js");