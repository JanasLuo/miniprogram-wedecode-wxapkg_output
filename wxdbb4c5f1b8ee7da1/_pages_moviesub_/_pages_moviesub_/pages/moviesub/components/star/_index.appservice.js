$gwx23_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_1 || [];
function gz$gwx23_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'starDynamics']])
Z([[7],[3,'simpleStar']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_1=true;
var x=['./pages/moviesub/components/star/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_1_1()
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(r,oPB)
if(_oz(z,1,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/components/star/_index.wxml'] = [$gwx23_XC_1, './pages/moviesub/components/star/_index.wxml'];else __wxAppCode__['pages/moviesub/components/star/_index.wxml'] = $gwx23_XC_1( './pages/moviesub/components/star/_index.wxml' );
	;__wxRoute = "pages/moviesub/components/star/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/components/star/_index.js";define("pages/moviesub/components/star/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var a=t.apply(this,arguments);return new Promise((function(t,r){return function n(e,s){try{var i=a[e](s),o=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(o).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(o)}("next")}))}}var a=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},r=getApp();r.MovieComponent({properties:{starSt:{type:Boolean,value:!1},positionOffset:{type:Number,value:0}},data:{starDynamics:!1,starDynamicsData:{startX:0,startY:0,num:0},isLongTab:!1,simpleStar:!1,ranNum:["o1","red2","f1","g4","b5","y6","f4","g3","red5"]},created:function(){},ready:function(){},detached:function(){},methods:{longTabStar:function(n){var e=this;return t(regeneratorRuntime.mark((function s(){return regeneratorRuntime.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:r.checkLogin({warn:"点赞请先登录",ignoreLogin:!0,success:function(){var r=t(regeneratorRuntime.mark((function t(){var r,s,i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.detail.x,s=n.detail.y+e.data.positionOffset,i=a({},e.data.starDynamicsData,{startX:r,startY:s}),t.next=5,e.setData({starDynamicsData:i,starDynamics:!0});case 5:o=setInterval((function(){wx.vibrateShort({}),e.data.starDynamics?(e.data.starDynamicsData.num<999?i=a({},e.data.starDynamicsData,{num:e.data.starDynamicsData.num+1}):(i=a({},e.data.starDynamicsData,{num:"999+"}),clearInterval(o)),e.setData({starDynamicsData:i})):clearInterval(o)}),100);case 6:case"end":return t.stop()}}),t,e)})));return function(){return r.apply(this,arguments)}}()});case 1:case"end":return s.stop()}}),s,e)})))()},touchEnd:function(){this.data.starDynamics&&this.setData({starDynamics:!1,isLongTab:!0})},starVideo:function(n){var e=this;return t(regeneratorRuntime.mark((function s(){var i,o,c,u,f;return regeneratorRuntime.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:return(i=r.page())&&i.singlePageToast(),o=e.data.starSt,c=n.detail.x,u=n.detail.y+e.data.positionOffset,f=a({},e.data.starDynamicsData,{startX:c,startY:u}),s.next=8,e.setData({starDynamicsData:f});case 8:r.checkLogin({warn:"点赞请先登录",ignoreLogin:!0,success:function(){var r=t(regeneratorRuntime.mark((function t(){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.setData({isLogin:!0}),e.data.isLongTab?(e.setData({isLongTab:!1}),o||e.triggerEvent("postStar",{})):o?(r=a({},e.data.starDynamicsData,{num:0}),e.setData({starDynamicsData:r}),e.triggerEvent("deleteStar",{})):(e.createAni2(),wx.vibrateShort({}),e.triggerEvent("postStar",{}));case 2:case"end":return t.stop()}}),t,e)})));return function(){return r.apply(this,arguments)}}()});case 9:case"end":return s.stop()}}),s,e)})))()},createAni2:function(){for(var t=this,a=[],r=["red","b","f","g","y","o"],n=0;n<9;n++)a.push(""+r[Math.floor(6*Math.random())]+(Math.floor(6*Math.random())+1));this.setData({simpleStar:!0,ranNum:a},(function(){setTimeout((function(){t.setData({simpleStar:!1})}),500)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/moviesub/components/star/_index.js'});require("pages/moviesub/components/star/_index.js");