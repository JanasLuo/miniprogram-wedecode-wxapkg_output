$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'news-card data-v-143666b4'])
Z([3,'__e'])
Z([3,'NewsCard data-v-143666b4'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'linkNews']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'padding:'],[[7],[3,'padding']]],[1,';']])
Z([3,'img data-v-143666b4'])
Z([[2,'+'],[[2,'+'],[1,'background-image:'],[[2,'+'],[[2,'+'],[1,'url('],[[6],[[7],[3,'card']],[3,'thumbnail']]],[1,')']]],[1,';']])
Z([[2,'==='],[[6],[[7],[3,'card']],[3,'contentType']],[1,'video']])
Z(z[7])
Z([3,'__l'])
Z([3,'data-v-143666b4'])
Z([3,'56e20c22-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./components/NewsCard/NewsCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var aPD=_n('view')
_rz(z,aPD,'class',0,e,s,gg)
var tQD=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var eRD=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,7,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,8,e,s,gg)){oTD.wxVkey=1
}
bSD.wxXCkey=1
oTD.wxXCkey=1
_(tQD,eRD)
_(aPD,tQD)
var xUD=_mz(z,'divider',['bind:__l',9,'class',1,'vueId',2],[],e,s,gg)
_(aPD,xUD)
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/NewsCard/NewsCard.wxml'] = [$gwx_XC_16, './components/NewsCard/NewsCard.wxml'];else __wxAppCode__['components/NewsCard/NewsCard.wxml'] = $gwx_XC_16( './components/NewsCard/NewsCard.wxml' );
	;__wxRoute = "components/NewsCard/NewsCard";__wxRouteBegin = true;__wxAppCurrentFile__="components/NewsCard/NewsCard.js";define("components/NewsCard/NewsCard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["components/NewsCard/NewsCard"],{"01d5":function(e,t,n){n.r(t);var o=n("5b69"),r=n("1f02");for(var i in r)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(i);n("4b58");var a=n("f0c5"),c=Object(a.a)(r.default,o.b,o.c,!1,null,"143666b4",null,!1,o.a,void 0);t.default=c.exports},"1f02":function(e,t,n){n.r(t);var o=n("5ec2"),r=n.n(o);for(var i in o)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(i);t.default=r.a},"4b58":function(e,t,n){var o=n("8cf0");n.n(o).a},"5b69":function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return i})),n.d(t,"a",(function(){return o}));var o={Divider:function(){return n.e("components/Divider/Divider").then(n.bind(null,"b10c"))}},r=function(){var e=this,t=(e.$createElement,e._self._c,e.timeStr(e.card.createTime)),n="video"===e.card.contentType?e.getVideoContent(e.card):null;e.$mp.data=Object.assign({},{$root:{m0:t,m1:n}})},i=[]},"5ec2":function(t,n,o){(function(t){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var i=o("9ab4"),a=o("60a3"),c=o("a5be"),u=o("a3cc"),f=o("4bb5"),s=o("0b42");function p(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function d(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,l(o.key),o)}}function l(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function y(e,t,n){return t=b(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],b(e).constructor):t.apply(e,n))}function b(e){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function m(e,t){return(m=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var v=(0,f.namespace)("news"),h=function(e){function n(){var e;return p(this,n),(e=y(this,n,arguments)).EEngeryTask=u.EEngeryTask,e.PLAY=s.PLAY,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&m(e,t)}(n,e),function(e,t,n){t&&d(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(n,[{key:"getVideoContent",get:function(){return function(e){var n=e.content,o=JSON.parse(n),r=(o.alipayVideo,o.wechatVideo);return o.appVideo,t.getSystemInfoSync().mPaaS||t.getSystemInfoSync().platformType,r}}},{key:"timeStr",get:function(){return function(e){var t=(0,c.dayjs)().date()===(0,c.dayjs)(e).date(),n=(0,c.dayjs)().year()===(0,c.dayjs)(e).year();return t?(0,c.dayjs)(e).format("HH:mm"):n?(0,c.dayjs)(e).format("MM-DD"):(0,c.dayjs)(e).format("YYYY-MM-DD")}}},{key:"linkNews",value:function(){if(this.biz.trackEvent("Home_News_C",{name:this.card.title}),"video"===this.card.contentType){var e=this.getVideoContent(this.card);"oss"===e.type?this.$skip("/packagePages/VideoPage/VideoPage?contentId=".concat(this.card.id),"inside_mini"):"h5_url"===e.type?this.$skip(e.videoUrl,"h5_url",{openType:"webview"}):"ouside_app_link"===e.type&&this.$skip(e.videoUrl,"ouside_app_link")}else this.setSingleState(["curNews",this.card]),t.getSystemInfoSync().mPaaS||t.getSystemInfoSync().platformType,this.$skip(this.card.content,this.card.contentType,{openType:"webview"})}},{key:"mounted",value:function(){}}]),n}(a.Vue);(0,i.__decorate)([(0,a.Prop)({type:Object})],h.prototype,"card",void 0),(0,i.__decorate)([(0,a.Prop)({default:"28rpx"})],h.prototype,"padding",void 0),(0,i.__decorate)([v.Mutation("setSingleState")],h.prototype,"setSingleState",void 0),h=(0,i.__decorate)([(0,a.Component)({components:{Divider:function(){o.e("components/Divider/Divider").then(function(){return resolve(o("b10c"))}.bind(null,o)).catch(o.oe)}}})],h),n.default=h}).call(this,o("543d").default)},"8cf0":function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/NewsCard/NewsCard-create-component",{"components/NewsCard/NewsCard-create-component":function(e,t,n){n("543d").createComponent(n("01d5"))}},[["components/NewsCard/NewsCard-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/NewsCard/NewsCard.js'});require("components/NewsCard/NewsCard.js");