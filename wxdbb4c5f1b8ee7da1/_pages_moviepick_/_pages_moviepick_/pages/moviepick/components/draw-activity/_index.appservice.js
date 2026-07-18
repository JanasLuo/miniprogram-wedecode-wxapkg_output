$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./pages/moviepick/components/draw-activity/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/draw-activity/_index.wxml'] = [$gwx6_XC_1, './pages/moviepick/components/draw-activity/_index.wxml'];else __wxAppCode__['pages/moviepick/components/draw-activity/_index.wxml'] = $gwx6_XC_1( './pages/moviepick/components/draw-activity/_index.wxml' );
	;__wxRoute = "pages/moviepick/components/draw-activity/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviepick/components/draw-activity/_index.js";define("pages/moviepick/components/draw-activity/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({data:{color:[0,0,0,0,0,0,0],canDraw:!0,leftDrawCount:0,couponMap:{}},properties:{subAssistInfo:{type:Object,value:{leftDrawCount:0},observer:"subAssistInfo"},couponList:{type:Array,value:[],observer:"couponListUpdate"},activityStatus:{type:Number,value:2}},attached:function(){this.loadAnimation()},methods:{couponListUpdate:function(t){if(t&&t.length){var a={};t.forEach((function(t,o){a[t]=o})),this.setData({couponMap:a})}},subAssistInfo:function(t){t&&this.setData({leftDrawCount:t.leftDrawCount})},loadAnimation:function(t){var a=[0,0,0,0,0,0,0];void 0!==t?a[t]=1:a[0]=1,this.setData({color:a})},clickLuck:function(){try{this.stats("b_movie_rk0ypmgj_mc")}catch(t){}this.triggerEvent("showSubscribe");var t=this.properties,a=t.subAssistInfo,o=t.activityStatus,s=this.data,e=s.leftDrawCount,n=s.canDraw;!this.data.leftDrawCount||!n||a.leftDrawCount<=0||2!==o||(this.setData({canDraw:!1,color:[1,0,0,0,0,0,0],leftDrawCount:e-1}),this.triggerEvent("draw"))},setStop:function(t,a){var o=this;if(a)this.setData({canDraw:!0,leftDrawCount:this.data.leftDrawCount+1});else{var s=this.data.couponMap[t];setTimeout((function(){o.stop(s)}),0)}},stop:function(t){clearInterval(null);for(var a=-1,o=this.data.color,s=0;s<o.length;s++)1===o[s]&&(a=s);var e=a+1;this.stopLuck(t,e,100,10)},stopLuck:function(t,a,o,s){var e=this,n=this.data.color;setTimeout((function(){a>7?(a=0,n[7]=0):0!=a&&(n[a-1]=0),n[a]=1,e.setData({color:n}),o<400||a!=t?(s++,o+=s,a++,e.stopLuck(t,a,o,s)):setTimeout((function(){e.triggerEvent("showResult"),e.setData({canDraw:!0})}),1e3)}),o)},reset:function(){this.setData({canDraw:!0})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/moviepick/components/draw-activity/_index.js'});require("pages/moviepick/components/draw-activity/_index.js");