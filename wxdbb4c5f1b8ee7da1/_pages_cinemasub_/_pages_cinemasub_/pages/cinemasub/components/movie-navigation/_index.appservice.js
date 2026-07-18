$gwx28_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_4 || [];
function gz$gwx28_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie-navigation-wrap'])
Z([[7],[3,'posterImage']])
Z([[7],[3,'showBackImage']])
Z([3,'back'])
Z([3,'back-container'])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'navigtaionHeight']],[1,8]],[3,'px']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_4=true;
var x=['./pages/cinemasub/components/movie-navigation/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_4_1()
var h5E=_n('view')
_rz(z,h5E,'class',0,e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,1,e,s,gg)){o6E.wxVkey=1
}
var c7E=_v()
_(h5E,c7E)
if(_oz(z,2,e,s,gg)){c7E.wxVkey=1
var o8E=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,6,e,s,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
_(c7E,o8E)
}
o6E.wxXCkey=1
c7E.wxXCkey=1
_(r,h5E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/movie-navigation/_index.wxml'] = [$gwx28_XC_4, './pages/cinemasub/components/movie-navigation/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/movie-navigation/_index.wxml'] = $gwx28_XC_4( './pages/cinemasub/components/movie-navigation/_index.wxml' );
	;__wxRoute = "pages/cinemasub/components/movie-navigation/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/components/movie-navigation/_index.js";define("pages/cinemasub/components/movie-navigation/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({externalClasses:["custom-navigtaion-class"],properties:{navigationText:String,navigationDesc:String,beforeBackHooks:null,customBack:null,showBackImage:Boolean,navBgColor:{type:String,value:""},posterImage:{type:String,value:""},navType:Number,navOpacity:Number,darkBack:Boolean},attached:function(){var t=e.systemInfoSync();e.isIphone||wx.hideShareMenu(),this.setData({showBackImage:getCurrentPages().length>1||this.data.showBackImage,navigtaionFontSize:t.fontSizeSetting,navigtaionHeight:t.statusBarHeight,isIphone:e.isIphone})},methods:{back:function(){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function a(r,i){try{var o=t[r](i),c=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(c).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function n(){var a,r,i,o;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(t.stats("b_movie_l3834ie8_mc"),!t.clicked){n.next=3;break}return n.abrupt("return");case 3:if(a=t.data,r=a.beforeBackHooks,!(i=a.customBack)||"function"!=typeof i){n.next=10;break}return t.clicked=!0,n.next=8,i();case 8:return t.clicked=!1,n.abrupt("return");case 10:if(o=getCurrentPages().length>1?-1:"/pages/movie/index",!r||"function"!=typeof r){n.next=23;break}return t.clicked=!0,n.prev=13,n.next=16,r();case 16:n.next=20;break;case 18:n.prev=18,n.t0=n.catch(13);case 20:e.goto(o),n.next=24;break;case 23:e.goto(o);case 24:t.clicked=!1;case 25:case"end":return n.stop()}}),n,t,[[13,18]])})))()},setNavigationHide:function(e){this.setData({hide:e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/components/movie-navigation/_index.js'});require("pages/cinemasub/components/movie-navigation/_index.js");