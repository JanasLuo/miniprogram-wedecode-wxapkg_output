$gwx27_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_10 || [];
function gz$gwx27_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_10=true;
var x=['./pages/query/order-detail/components/gradient-line/gradient-line.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/components/gradient-line/gradient-line.wxml'] = [$gwx27_XC_10, './pages/query/order-detail/components/gradient-line/gradient-line.wxml'];else __wxAppCode__['pages/query/order-detail/components/gradient-line/gradient-line.wxml'] = $gwx27_XC_10( './pages/query/order-detail/components/gradient-line/gradient-line.wxml' );
	;__wxRoute = "pages/query/order-detail/components/gradient-line/gradient-line";__wxRouteBegin = true;__wxAppCurrentFile__="pages/query/order-detail/components/gradient-line/gradient-line.js";define("pages/query/order-detail/components/gradient-line/gradient-line.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../.../../../../utils/util.js");Component({externalClasses:["custom-class"],properties:{width:{type:Number,optionalTypes:[String],value:"4rpx"},color:{type:String,optionalTypes:[Array],value:"#d8d8d8"},offset:{type:Number,optionalTypes:[String],value:"14rpx"}},data:{canvasWidth:2,isReady:!1},observers:{width:function(){this.updateCanvasWidth(),this.drawLine()},"color, offset":function(){this.drawLine()}},lifetimes:{ready:function(){this.setData({isReady:!0}),this.updateCanvasWidth(),this.drawLine()}},methods:{updateCanvasWidth:function(){var t=this.properties.width,e=this.toPx(t);this.setData({canvasWidth:e})},toPx:function(t){var r=parseFloat(t);return/rpx$/i.test(t)?(0,e.rpx2px)(r):r},drawCircle:function(t,e,r,i){t.moveTo(e,r),t.beginPath(),t.arc(e,r,i,0,2*Math.PI,!1),t.fill()},drawLine:function(){this.data.isReady&&this.getCanvasNode().then(this.drawDashLine.bind(this)).catch((function(){return null}))},drawDashLine:function(t){var e=this;if(t&&t.node){var r=this.getDpr(),i=function(t){return e.toPx(t)*r},n=this.properties,a=n.width,o=n.color,s=n.offset,u=t.height,d=t.node,c=d.getContext("2d"),h=i(a),l=i(u),f=i(s),p=h/2,v=o;Array.isArray(o)&&(v=this.getLinearGradient(c,o,p,0,p,l)),d.width=h,d.height=l,c.fillStyle=v;for(var y=p;y+p<l;)this.drawCircle(c,p,y,p),y+=2*p+f}},getLinearGradient:function(e,r){for(var i=arguments.length,n=new Array(i>2?i-2:0),a=2;a<i;a++)n[a-2]=arguments[a];var o=e.createLinearGradient.apply(e,n);return r.reduce((function(e,r){var i=Array.isArray(r)?r:[],n=t(i,2),a=n[0],o=void 0===a?0:a,s=n[1],u=void 0===s?"#000000":s;return e.addColorStop(o,u),e}),o)},getDpr:function(){try{var t=wx.getSystemInfoSync();return parseFloat(t.pixelRatio)||1}catch(t){return 1}},getCanvasNode:function(){return this.getNodeRect(".el-canvas",!0)},getNodeRect:function(e,r){var i=this,n=Date.now(),a=!1;return function o(){var s=i.usePromise(),u=t(s,3),d=u[0],c=u[1],h=u[2];return i.createSelectorQuery().select(e).fields({rect:!0,size:!0,node:!0}).exec((function(t){var i=t&&t[0]?t[0]:null;return Date.now()-n>=1e4?h(new Error("Query Node<".concat(e,"> Timeout."))):i?r?i.height?(a=!0,c(i)):void c(i):c(i):h(new Error("Node<".concat(e,"> Not Found.")))})),d.then((function(t){return a?t:i.delay(30).then(o)}))}()},delay:function(e){var r=this.usePromise(),i=t(r,2),n=i[0],a=i[1];return setTimeout(a,e)&&n},usePromise:function(){var t=null,e=null;return[new Promise((function(r,i){t=r,e=i})),t,e]}}});
},{isPage:false,isComponent:true,currentFile:'pages/query/order-detail/components/gradient-line/gradient-line.js'});require("pages/query/order-detail/components/gradient-line/gradient-line.js");