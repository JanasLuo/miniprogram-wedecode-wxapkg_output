$gwx85_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx85_XC_54 || [];
function gz$gwx85_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx85_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx85_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx85_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx85_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx85_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx85_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx85_XC_54=true;
var x=['./ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx85_XC_54_1()
var lUS=_n('slot')
_(r,lUS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx85_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx85_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.wxml'] = [$gwx85_XC_54, './ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.wxml'] = $gwx85_XC_54( './ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.js";define("ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{style:"",imageUrl:"",imageMode:"aspectFill",imageLoadStatus:!1},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},leftGap:{type:Number,value:0},rightGap:{type:Number,value:0},topGap:{type:Number,value:0},bottomGap:{type:Number,value:0},checkVisibilityMode:{type:String,value:"corner"},visibleThreshold:{type:Number,value:70}},lifetimes:{ready:function(){this.initIntersectionObserver()},detached:function(){this._observer.disconnect()}},observers:{"leftGap, rightGap, topGap, bottomGap, checkVisibilityMode, visibleThreshold":function(){this.initIntersectionObserver()}},options:{styleIsolation:"apply-shared"},methods:{initIntersectionObserver:function(){var e=this,t=this.properties,i=t.leftGap,r=t.rightGap,s=t.topGap,o=t.bottomGap,a=t.checkVisibilityMode,n=t.visibleThreshold,l={},p=(!n||n<0||n>100?70:n)/100,h={corner:0,full:1,threshold:p,windowThreshold:p},c=h[a]&&0!==h[a]?[0,h[a]]:[0];l.thresholds=c,this._observer=wx.createIntersectionObserver(this,l),this._observer.relativeToViewport({left:i,right:r,top:s,bottom:o}).observe(".max-sensor-view",(function(t){c.length>1?t.intersectionRatio>=c[1]?e.isVisible||(e.triggerEvent("Appear",t),e.isVisible=!0):t.intersectionRatio===c[0]&&e.isVisible&&(e.triggerEvent("Disappear",t),e.isVisible=!1):e.isVisible?(e.triggerEvent("Disappear",t),e.isVisible=!1):(e.triggerEvent("Appear",t),e.isVisible=!0)}))},measureInWindow:function(e){var t=this.createSelectorQuery();t.select(".max-sensor-view").boundingClientRect(),t.exec((function(t){var i,r,s,o,a;t&&Array.isArray(t)&&t[0]&&(r=(i=t[0]).top,s=i.left,o=i.width,a=i.height,e&&e(s,r,o,a))}))},measure:function(){}}});
},{isPage:false,isComponent:true,currentFile:'ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.js'});require("ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index.js");