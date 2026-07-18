$gwx13_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_15 || [];
function gz$gwx13_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_15=true;
var x=['./index/pages/h5/traffic-act/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var t7B=_v()
_(r,t7B)
if(_oz(z,0,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(r,e8B)
if(_oz(z,1,e,s,gg)){e8B.wxVkey=1
var b9B=_n('mt-back')
_(e8B,b9B)
}
else if(_oz(z,2,e,s,gg)){e8B.wxVkey=2
}
var o0B=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,o0B)
t7B.wxXCkey=1
e8B.wxXCkey=1
e8B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/traffic-act/h5.wxml'] = [$gwx13_XC_15, './index/pages/h5/traffic-act/h5.wxml'];else __wxAppCode__['index/pages/h5/traffic-act/h5.wxml'] = $gwx13_XC_15( './index/pages/h5/traffic-act/h5.wxml' );
	;__wxRoute = "index/pages/h5/traffic-act/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/traffic-act/h5.js";define("index/pages/h5/traffic-act/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),s=require("../../../../npm/@mtfe/mt-weapp-url/url.js"),l=require("../../../../utils/util.js"),u=require("../h5-common.js"),c=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),d=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,p=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js"),f={onLoad:!0,onShow:!0,onHide:!0,onShareAppMessage:!0,getMessage:!0,parseConfig:!0},h={},g=new l.Defer;d(o(o({},(0,u.createH5BaseObj)(h,g,f,"traffic-act")),{},{data:{url:"",_needFreshAfterShare:!1,_redirectUrlAfterShare:"",canIUseWebView:!0},listenBackCount:0,onLoad:function(e){var r=this;return n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u.showReLoadPage.showLoadError=function(){r.setData({isNetError:!0}),r.init=l.reLoadPage.bind(r,(function(){return(0,u.loadDependentPackage)("traffic-act",h,g,u.showReLoadPage)}))},h.packageLoaded){t.next=4;break}return t.next=4,g.promise;case 4:r.pageLoadStart=Date.now(),r.setData(o({},h.data)),(0,l.filterCommonH5Params)(h,f,r),h.onLoad&&h.onLoad.call(r,e),i.default.on("".concat(r.pageLoadStart),function(){var e=n(a().mark((function e(t){var n,i,s;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("switchPage res",t),null==t||!t.url){e.next=8;break}return r.setData({showWebview:!1}),i=o(o({},r.options),{},{weburl:null==t?void 0:t.url}),e.next=6,r.parseConfig(i);case 6:s=e.sent,r.setData({url:s,showWebview:!0});case 8:(null==t||null===(n=t.reOpenUrl)||void 0===n?void 0:n.length)>0&&setTimeout((function(){for(var e=0;e<(null==t?void 0:t.reOpenUrl.length);e++){var r=null==t?void 0:t.reOpenUrl[e];r&&r.url&&/^\/.*/.test(r.url)?c.navigateTo({url:r.url}):console.log("重新跳转的页面url格式错误")}}),500);case 9:case"end":return e.stop()}}),e)})));return function(r){return e.apply(this,arguments)}}());case 9:case"end":return t.stop()}}),t)})))()},onShow:function(){var e=this;return n(a().mark((function r(){var t,n,o,i;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(h.packageLoaded){r.next=3;break}return r.next=3,g.promise;case 3:h.onShow&&(console.log("我是自己的onShow",e.options),n=e,h.onShow.apply(n),e.data.url&&e.listenBackCount&&"1"===(null===(t=e.options)||void 0===t?void 0:t.f_listenBack)&&(o=e.data.url,i=e.addOrUpdateHashValue(o,"listenBackCount",e.listenBackCount),e.setData({url:i}),console.log("newUrl",e.data.url)),e.listenBackCount++);case 4:case"end":return r.stop()}}),r)})))()},addOrUpdateHashValue:function(e,r,a){for(var n=(0,s.urlParse)(e),o=n.hash.split("&"),i=[],l=!1,u=0;u<o.length;u++){var c=o[u].split("="),d=t(c,1)[0];d===r?(l=!0,i.push("".concat(d,"=").concat(a))):d&&i.push(o[u])}return l||i.push("".concat(r,"=").concat(a)),n.hash=i.join("&"),n.format()},parseConfig:function(e){var r;return null===(r=h.parseConfig)||void 0===r?void 0:r.apply(this,[e]).then((function(r){var t,a,n=(0,s.urlParse)(r),o="enable"===c.getStorageSync("debug");if(console.log("appmock mockMode:",p,o),0===(null==p||null===(t=p.config)||void 0===t?void 0:t.portmToken.indexOf("appmock"))&&Object.assign(n.query,{_trafficMock_:1}),o&&Object.assign(n.query,{vconsole:1}),"1"===(null==e?void 0:e.f_getStackInfo)){var i=(getCurrentPages()||[]).map((function(e){var r,t,a=(null==e||null===(r=e.options)||void 0===r?void 0:r.weburl)||"";return{route:null==e?void 0:e.route,weburl:a&&(null===(t=(0,s.urlParse)(a))||void 0===t?void 0:t.pathname)||"",containerIdTimeStamp:String(e.pageLoadStart||"")}}));Object.assign(n.query,{listContainers:JSON.stringify(i)})}return a=n.format(),console.log("最终打开的H5页面url",a),a}))},onShareAppMessage:function(e){var r=this,t=h.onShareAppMessage&&h.onShareAppMessage.call(this,e);return r.data._redirectUrlAfterShare&&r.data._needFreshAfterShare&&r.setData({_needFreshAfterShare:!1,showWebview:!1},(function(){setTimeout((function(){r.setData({url:r.data._redirectUrlAfterShare,showWebview:!0})}),300)})),t},getMessage:function(e){var t=e.detail.data;console.log("getMessage",t),h.getMessage&&h.getMessage.call(this,e);var a,n=r(t);try{for(n.s();!(a=n.n()).done;){var o=a.value;"share"===o.type&&o.data.redirectUrlAfterShare&&this.setData({_needFreshAfterShare:!0,_redirectUrlAfterShare:o.data.redirectUrlAfterShare}),"switch_page_with_h5_emit"===o.type&&o.data.miniProgramPageId&&(console.log("emit",i.default),i.default.emit("".concat(o.data.miniProgramPageId),null==o?void 0:o.data))}}catch(e){n.e(e)}finally{n.f()}if("function"==typeof this.getOpenerEventChannel){var s=this.getOpenerEventChannel();"function"==typeof s.emit&&s.emit("acceptDataFromOpenedPage",{type:"confirm",data:t})}},getWxUserInfo:function(){return Promise.resolve({})}}));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/traffic-act/h5.js'});require("index/pages/h5/traffic-act/h5.js");