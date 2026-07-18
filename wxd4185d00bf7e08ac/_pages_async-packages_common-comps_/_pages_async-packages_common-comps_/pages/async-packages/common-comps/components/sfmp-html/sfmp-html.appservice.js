$gwx30_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_39 || [];
function gz$gwx30_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'emit'])
Z(z[0])
Z([3,'onTapLink'])
Z(z[0])
Z(z[0])
Z(z[0])
Z([[7],[3,'containerInlineStyle']])
Z([[7],[3,'content']])
Z([1,false])
Z([[7],[3,'errorImg']])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'loadingImg']])
Z([[7],[3,'pauseVideo']])
Z([[7],[3,'previewImg']])
Z([[7],[3,'scrollTable']])
Z([[7],[3,'selectable']])
Z([[7],[3,'setTitle']])
Z([[7],[3,'tagStyleConfig']])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_39=true;
var x=['./pages/async-packages/common-comps/components/sfmp-html/sfmp-html.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_39_1()
var oNJ=_mz(z,'mp-html',['bind:error',0,'bind:imgtap',1,'bind:linktap',1,'bind:load',2,'bind:play',3,'bind:ready',4,'containerStyle',5,'content',6,'copyLink',7,'errorImg',8,'lazyLoad',9,'loadingImg',10,'pauseVideo',11,'previewImg',12,'scrollTable',13,'selectable',14,'setTitle',15,'tagStyle',16,'useAnchor',17],[],e,s,gg)
_(r,oNJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/sfmp-html/sfmp-html.wxml'] = [$gwx30_XC_39, './pages/async-packages/common-comps/components/sfmp-html/sfmp-html.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/sfmp-html/sfmp-html.wxml'] = $gwx30_XC_39( './pages/async-packages/common-comps/components/sfmp-html/sfmp-html.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/sfmp-html/sfmp-html";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/sfmp-html/sfmp-html.js";define("pages/async-packages/common-comps/components/sfmp-html/sfmp-html.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../../@babel/runtime/helpers/typeof"),r=require("./default-style.js"),i=require("../../../../../utils/util.js");Component({externalClasses:["custom-class"],properties:{inline:{type:Boolean,value:!1},pagePattern:{type:String,value:"^\\/?pages\\/"},webviewPage:{type:String,value:"/pages/common/web-view/web-view"},html:{type:String,value:""},containerStyle:{type:Object,optionalTypes:[String],value:r.defaultContainerStyle},errorImg:{type:String,value:""},loadingImg:{type:String,value:""},lazyLoad:{type:Boolean,value:!1},pauseVideo:{type:Boolean,value:!0},previewImg:{type:Boolean,value:!1},scrollTable:{type:Boolean,value:!1},selectable:{type:Boolean,value:!1},setTitle:{type:Boolean,value:!1},showImgMenu:{type:Boolean,value:!1},tagStyle:{type:Object,value:{}}},data:{content:"",containerInlineStyle:"",tagStyleConfig:{}},observers:{"html,tagStyle.**":function(){this.setTagStyle(this.properties.tagStyle),this.setContent(this.properties.html)},containerStyle:function(){this.setContainerInlineStyle(this.properties.containerStyle)}},lifetimes:{attached:function(){var t=this.properties,e=t.containerStyle,n=t.tagStyle,r=t.html;this.setContainerInlineStyle(e),this.setTagStyle(n),this.setContent(r)}},methods:{emit:function(t){this.triggerEvent(t.type,t.detail)},isObject:function(t){return null!==t&&"object"===n(t)},isHttpLink:function(t){if("string"!=typeof t)return!1;return/^https?:\/\//i.test(t.trim())},isMiniProgramPagePath:function(t){if("string"!=typeof t)return!1;try{return new RegExp(this.properties.pagePattern).test(t.trim())}catch(t){return!1}},styleToCssText:function(t){if("string"==typeof t)return t;if(!this.isObject(t))return"";return Object.keys(t).map((function(e){return"".concat((0,i.kebabCase)(e),":").concat(t[e],";")})).join("")},cssTextToStyle:function(t){return"string"!=typeof t?{}:t.split(";").reduce((function(t,n){var r=n.indexOf(":"),i=n.slice(0,r).trim(),a=n.slice(r+1).trim();return i?Object.assign(t,e({},i,a)):t}),{})},formatTagStyleConfig:function(t){var n=this,a=function(t){var r=n.isObject(t)?t:n.cssTextToStyle(t);return Object.keys(r).reduce((function(t,n){var a=(0,i.kebabCase)(n);return Object.assign(t,e({},a,r[n]))}),{})},o=this.genConfig(this.isObject(t)?t:{});return Object.keys(r.defaultTagStyle).forEach((function(t){var e,n,s,u;(0,i.hasOwnKey)(o,t)?o[t]=(e=r.defaultTagStyle[t],n=o[t],s=a(e),u=a(n),Object.assign({},s,u)):o[t]=a(r.defaultTagStyle[t])})),Object.keys(o).reduce((function(t,r){var i=n.styleToCssText(o[r]);return Object.assign(t,e({},r,i))}),this.genConfig())},formatDataset:function(t){var n=this.genConfig();if(!this.isObject(t))return n;return Object.keys(t).reduce((function(n,r){return Object.assign(n,function(n){var r=/^(data-)/,a=r.test(n)?(0,i.camelCase)(n.replace(r,"")):n;return e({},a,t[n])}(r))}),n)},formatUrl:function(t){if("string"!=typeof t)return"";var e=t.trim();return this.isMiniProgramPagePath(e)?this.formatMiniProgramPagePath(e):e},formatMiniProgramPagePath:function(t){return"string"==typeof t?t.trim().replace(/^\/?/,"/"):""},genConfig:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return Object.assign.apply(Object,[Object.create(null)].concat(e))},genConfigWidthUrl:function(t){if(this.isObject(t)){var e=this.formatUrl(t.url);return this.genConfig(t,{url:e})}if("string"==typeof t){var n=this.formatUrl(t);return this.genConfig({url:n})}return this.genConfig({url:""})},genMiniProgramNavMethodOptions:function(t){var e=this,n=function(t){var n=e.formatUrl(t.url);return e.genConfig({url:n})},r={switchTab:{method:"switchTab",getOptions:n},reLaunch:{method:"reLaunch",getOptions:n},redirectTo:{method:"redirectTo",getOptions:n},navigateTo:{method:"navigateTo",getOptions:function(t){var e=n(t);return(0,i.hasOwnKey)(t,"routeType")&&(e.routeType=t.routeType),e}},navigateBack:{method:"navigateBack",getOptions:function(t){var n=parseInt(t.delta);return n=Number.isNaN(n)||n<1?1:n,e.genConfig({delta:n})}}},a=r.navigateTo;return r[String(t)]||a},setTagStyle:function(t){var e=this.formatTagStyleConfig(t);this.setData({tagStyleConfig:e})},setContainerInlineStyle:function(t){var e=this.styleToCssText(t);this.setData({containerInlineStyle:e})},setContent:function(t){var e="string"==typeof t?t:"";this.setData({content:e})},onTapLink:function(t){var e=!1,n=this.formatDataset(t.detail);n.url=this.formatUrl(n.href),delete n.href,this.triggerEvent(t.type,this.genConfig(t.detail,{preventDefault:function(){e=!0}})),!e&&this.open(n)},open:function(t){var e=this.genConfigWidthUrl(t);return this.isHttpLink(e.url)?this.openH5(e):this.openCurrentMiniProgramPage(e)},openH5:function(t){var e=this.genConfigWidthUrl(t),n={href:e.url};"YES"===e.supportShare&&(n.supportShare="YES");var r=(0,i.genUrl)(this.properties.webviewPage,n);return this.openCurrentMiniProgramPage(this.genConfig(e,{url:r}))},openCurrentMiniProgramPage:function(e){try{var n=(0,i.usePromise)(),r=t(n,3),a=r[0],o=r[1],s=r[2],u=this.genConfigWidthUrl(e),l=this.genMiniProgramNavMethodOptions(u.method),g=l.method,c=l.getOptions,f=this.genConfig(c(u),{success:o,fail:s});return wx[g].call(wx,f),a}catch(t){return Promise.reject(t)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/sfmp-html/sfmp-html.js'});require("pages/async-packages/common-comps/components/sfmp-html/sfmp-html.js");