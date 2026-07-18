$gwx14_XC_165=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_165 || [];
function gz$gwx14_XC_165_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_165_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_165_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_165_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_165_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_165_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_165=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_165=true;
var x=['./pages/showsubs/webview/webview.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_165_1()
var h5CC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
h5CC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_165";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_165();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/webview/webview.wxml'] = [$gwx14_XC_165, './pages/showsubs/webview/webview.wxml'];else __wxAppCode__['pages/showsubs/webview/webview.wxml'] = $gwx14_XC_165( './pages/showsubs/webview/webview.wxml' );
	;__wxRoute = "pages/showsubs/webview/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/webview/webview.js";define("pages/showsubs/webview/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t,i,a){var o="prod"===u.getApiEnv(),n="staging"===u.getApiEnv();!o&&g.test(e)&&(e=e.replace(g,n?"staging-h5.51ping.com":"h5.51ping.com"));var d=e,l=(t.locationCity,wx.getStorageSync("stats_uuid"));o&&(d=d.replace(/^https?/,"https")),d=(d=d.replace(/[&?]adTitle=[^?&]*/,"")).replace(/[&?]adSubTitle=[^?&]*/,"");var c=s.default.parseUrl(d),m=c.uri,f=c.query,v=c.hash;return f._from="miniProgram_movieshow",f.__lxsdk_params=""+r.default.setURLEnv(),h&&(f.isshowgray=!0),p&&(f.isshow2gray=!0),i.openId&&(f._openId=i.openId),i.userId&&(f._userId=i.userId),i.token&&(f._token=i.token),t.city&&t.city.id&&(f._cityId=t.city.id,f.cityId=t.city.id,f.ci=t.city.id),t&&t.latitude&&(f._lat=t.latitude,f.lat=t.latitude),t&&t.longitude&&(f._lng=t.longitude,f.lng=t.longitude),u.$uuidV2&&(f._uuid=u.$uuidV2),l&&(f.uuid=l),a&&(f.messageFromH5=a),s.default.stringify(m,f,v)}var i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},a=e(require("../scripts/location")),o=e(require("../../../scripts/utils")),r=e(require("../../../scripts/analytics")),n=require("../../../config/show/showConfig"),s=e(require("../scripts/url")),d=require("../../../scripts/config"),u=getApp(),l=/[?&]pre_login/,c=["hideShare","movieshoworder/select-seats","movieshoworder/seat-area"],g=/h5\.dianping\.com/,h=!!u.$debug&&(0,d.getIsGray)(),p=!!u.$debug&&(0,d.getIsGray2)();u.MoviePage({data:{url:"",adTitle:"",adSubTitle:"",imgUrl:"",messageFromH5:""},onLoad:function(e){this.setCopyUrlCallback(e.url)},setCopyUrlCallback:function(e){var t=this;wx.onCopyUrl((function(){var e=s.default.parseUrl(t.data.path),i=e.uri,a=e.query,o=e.hash,r=u.getPropSafely("$user.userId",u,0),n=t.data.path;return i&&(i.includes("cube.meituan.com")||i.includes("cube.dianping.com"))&&r&&(a.utm_source="userid"+r,n=s.default.stringify(i,a,o)),{query:"url="+encodeURIComponent(n)}}))},onShow:function(){var e=getCurrentPages(),t=e[e.length-1],i={};for(var a in t.options)try{i[a]=decodeURIComponent(t.options[a])}catch(e){i[a]=t.options[a]}this.init(i)},onHide:function(){},init:function(e){var t=this,a=e.url,r=e.messageFromH5,s=void 0===r?"":r,d=e.scene;if(a&&a.includes("musicfestival"))wx.redirectTo({url:"/pages/webview/webview?url="+encodeURIComponent(a)});else{var g=decodeURIComponent(a),h=g.split("?"),p=h.length>1?o.default.parseQuery(h[1]):{},m=p.adTitle,f=void 0===m?"":m,v=p.adSubTitle,y=void 0===v?"":v;if(d){var w=o.default.parseQuery(decodeURIComponent(d)),I=w.pg,U=w.cId;if("showCom"===I){var b=(0,n.getYanchuUrlPrefix)()+"/comments/detail/"+U;u.silentLogin().then((function(e){t.goH5({url:b})})).catch((function(e){t.goH5({url:b})}))}}else!u.$user.token&&l.test(g)?this.goToLogin({currentTarget:{dataset:{}}}):this.goH5(i({adTitle:f,adSubTitle:y,messageFromH5:s},e));a&&~c.findIndex((function(e){return~g.indexOf(e)}))&&wx.hideShareMenu&&wx.hideShareMenu()}},goH5:function(e){var i=e.url,o=e.adTitle,r=void 0===o?"":o,n=e.adSubTitle,s=void 0===n?"":n,d=e.messageFromH5,l=void 0===d?"":d,c=e.imgUrl,g=void 0===c?"":c;(0,a.default)(this,(function(){var e=this.data.url;t(decodeURIComponent(i),u.$location,u.$user,l)!==e&&this.setData({path:i,url:t(decodeURIComponent(i),u.$location,u.$user,l),adTitle:"无需配置"===r?"":r,adSubTitle:"无需配置"===s?"":s,imgUrl:g,messageFromH5:l})}))},message:function(e){var t=(this.data.path,e.detail.data[e.detail.data.length-1]);t.detailPageShouldReload&&u.store.set("detailPageShouldReload",!0),t=JSON.stringify(t),this.setData({messageFromH5:t});var i=e.detail.data,a=i[i.length-1];a&&"onWishChange"===a.action&&u.emit("search-show-wish-status",a.changeData)},onShareAppMessage:function(){var e=this.data,t=e.path,i=e.adTitle,a=e.adSubTitle,o=e.imgUrl,r=e.messageFromH5,n="/pages/showsubs/webview/webview?url="+encodeURIComponent(t),s=new Set;i&&(n+="&adTitle="+i,s.add(i)),a&&(n+="&adSubTitle="+a,s.add(a)),o&&(n+="&imgUrl="+encodeURIComponent(o)),r&&(n+="&messageFromH5="+encodeURIComponent(r));var d={title:Array.from(s).join(" | "),desc:a,path:n};return o&&Object.assign(d,{imageUrl:o}),d}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/webview/webview.js'});require("pages/showsubs/webview/webview.js");