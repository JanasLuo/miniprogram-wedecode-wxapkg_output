$gwx61_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_108 || [];
function gz$gwx61_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'coverView']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_108=true;
var x=['./maicai/pages/h5Container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_108_1()
var oFSB=_v()
_(r,oFSB)
if(_oz(z,0,e,s,gg)){oFSB.wxVkey=1
}
oFSB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/h5Container/index.wxml'] = [$gwx61_XC_108, './maicai/pages/h5Container/index.wxml'];else __wxAppCode__['maicai/pages/h5Container/index.wxml'] = $gwx61_XC_108( './maicai/pages/h5Container/index.wxml' );
	;__wxRoute = "maicai/pages/h5Container/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/h5Container/index.js";define("maicai/pages/h5Container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../mt-app-adaptor").getApp,r=require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,i=r(require("../../npm/@babel/runtime/regenerator/index.js")),a=r(require("../../npm/@babel/runtime/helpers/asyncToGenerator.js")),n=r(require("../../npm/@analytics/wechat-sdk/lib/index.js")),l=require("../../faker/wmfe-metrics-wxapp.js"),s=require("../../config.js"),o=require("../../utils/constants/index.js"),u=require("../../utils/logger.js"),c=require("../../lib/url/url.js"),d=r(require("../base.js")),h=require("./generateParam.js"),m=r(require("../../eventbus/index.js")),f=require("../../utils/wx-api.js"),p=t();(0,d.default)({data:{h5Url:"",coverView:!1},onLoad:function(e){var t=s.h5Uri+"/404.html?";if(e){var r=e.title?decodeURIComponent(e.title):"小象超市";f.setNavigationBarTitle({title:r}),t=e.url?decodeURIComponent(e.url):"",this.params=e.params?decodeURIComponent(e.params):"";var i=e.type;if(i&&!t){var a=o.H5_PROTOCOL.filter((function(e){return e.type===i}))[0];a&&(r=a.title,t=s.h5Uri+"/"+a.pathname+".html?")}}this.url=t,this._originPath=this.genOriginPath(e),this.loading(!0),f.hideShareMenu(),this.isH5PageOnLoaded=!1},onUnload:function(){var e,t;-1!==(null===(e=this.data)||void 0===e||null===(t=e.h5Url)||void 0===t?void 0:t.indexOf("seckillv2/index.html"))&&m.default.emit("seckillUnload",{})},genOriginPath:function(e){var t="/"+(this.route||"pages/h5Container/index"),r="",i=Object.keys(e||{});return i.length&&(r=r+"?"+i.map((function(t){return t+"="+e[t]})).join("&")),""+t+r},h5PageOnload:function(e){this.checkShareMenu(e.detail.src||this.url),this.isH5PageOnLoaded||(l.metrics.addWebview("load",{url:e.detail.src}),this.isH5PageOnLoaded=!0)},h5Error:function(e){var t;u.log.error((null===(t=e.detail)||void 0===t?void 0:t.errMsg)?"h5容器："+e.detail.errMsg:"h5容器错误","\n",e,"\n",{sourceUrl:this.url,targetUrl:this.data.h5Url,params:this.normalParams})},checkShareMenu:function(e){var t=!1,r=(0,c.parse)(e).hostname,i=void 0===r?"":r;(t=i&&["dpurl.cn"].some((function(e){return e===i})))||(t=["activity/","subject/detail","hfe/block","navigate","group.html","seckillv2.html","seasonal-skus.html","subsidy.html","ssr/mall-fe-c-ssr/group/index.html","ssr/mall-fe-c-ssr/seckillv2/index.html","ssr/mall-fe-c-ssr/cashback/index.html"].some((function(t){return e.indexOf(t)>=0}))),t?f.showShareMenu():f.hideShareMenu()},onShow:function(){var e=this;return(0,a.default)(i.default.mark((function t(){var r,a,l,o,d,m,v,g,x,b,U,k,y,O,w,j;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=[s.kfUrl],d=["meituan.com","dianping.com","sankuai.com","dpurl.cn","baobaoaichi.cn"],m={},t.prev=3,t.next=6,null==p||null===(v=p.$hornConfig)||void 0===v?void 0:v.getHornConfig();case 6:if(t.t0=t.sent,t.t0){t.next=9;break}t.t0={};case 9:m=t.t0,t.next=15;break;case 12:t.prev=12,t.t1=t.catch(3),m={};case 15:g=[s.payUrl,"wenjuan.meituan.com"].concat((null===(r=m)||void 0===r?void 0:r.h5ParamsBlackList)||[]),x=(null===(a=p.$poi)||void 0===a||null===(l=a.poiInfo)||void 0===l?void 0:l.defaultDeliveryType)||0,e.url.indexOf("defaultDeliveryType")<0&&(e.url=e.url+(e.url.indexOf("?")>-1?"&":"?")+"defaultDeliveryType="+x),b=e.url,o.some((function(t){return t&&e.url.indexOf(t)>-1}))?((U=p.getModule("user").getToken())&&(b=e.url+(e.url.indexOf("?")>-1?"&":"?")+"token="+U),(k=n.default&&n.default.setURLEnv&&n.default.setURLEnv()||"")&&(b=b+(b.indexOf("?")>-1?"&":"?")+"__lxsdk_params="+k)):d.some((function(t){return e.url.indexOf(t)>-1}))&&g.every((function(t){return e.url.indexOf(t)<0}))&&(e.normalParams=(0,h.genParams)(e.url),b=e.url+(e.url.indexOf("?")>-1?"":"?")+e.normalParams+"#wechat_redirect"),y=p.getModule("env").getSwimlane(),O=p.getModule("env").getEnv(),w=(0,c.parse)(b),["mall.meituan.com","mall.dianping.com","maicai.meituan.com","maicai.baobaoaichi.cn","consumer.mall.test.sankuai.com"].indexOf(w.host)>-1&&("test"===O?w.host=(y?y+"-sl-":"")+"consumer.mall.test.sankuai.com":"staging"===O&&(w.host="consumer.mall.st.sankuai.com"),b=(0,c.format)(w)),(j=p.getModule("env"))&&"test"===j.env&&j.getTestEnvHttps()&&(b=b.replace("http://","https://")),/\/ssr\/mall-fe-c-ssr/.test(b)&&(b=e.ssrSwitch(b)),e._mcLastH5Url&&e._mcLastH5Url!==b?e._originPath&&f.redirectTo({url:e._originPath,fail:function(e){u.log.error("[h5-redirectTo error]",e)}}):(e._mcLastH5Url=b,u.log.info("setData h5Url: ",b),e.setData({h5Url:b},(function(){e.judgeCoverView()}))),f.hideNavigationBarLoading();case 30:case"end":return t.stop()}}),t,null,[[3,12]])})))()},receiveMessage:function(e){var t=e.detail.data,r=t[t.length-1];if(r&&"share"===r.type&&"invite/receive"===r.pageName){var i=r.params||{};this.title=""+(i.title||"邀请有礼"),this.imageUrl=""+(i.image||""),this.path="pages/index/index?inviteCode="+i.code+"&action=invited&poiId="+(p.$module.getModule("activity")&&p.$module.getModule("activity").invite.invitePoi)}else if(r&&"share"===r.type){var a=r.params||{};a.title&&(this.title=a.title),a.url&&(this.path=a.url),a.image&&(this.imageUrl=a.image)}},onShareAppMessage:function(){var t=this;return{title:""+(this.title||"小象超市"),path:""+(this.path||"pages/index/index"),imageUrl:""+(this.imageUrl||""),success:function(){p.$lxLog.mc("b_d6l4wsy3")},fail:function(){p.$lxLog.mc("b_a3wdibav"),u.log.error("h5分享失败",e(t.path),t.path)}}},judgeCoverView:function(){if(1069===(null==p?void 0:p.$scene)&&f.canIUse("cover-view")){var e=(0,c.parse)(this.url);(null==e?void 0:e.query)&&-1!==e.query.indexOf("from_app=tencent_video")&&this.setData({coverView:!0})}},launchAppError:function(e){u.log.error("[launchAppError]",e)},ssrSwitch:function(e){var t=e,r=f.getStorageSync("SSR_SWITCH_FLAG")||"";return"initiative"===r?t=e.replace("/ssr/","/csr/"):"event"===r&&(t+=-1!==e.indexOf("?")?"&mcSSRError=1":"?mcSSRError=1"),u.log.info("降级开关h5 ssr url:",t),t}});
},{isPage:true,isComponent:true,currentFile:'maicai/pages/h5Container/index.js'});require("maicai/pages/h5Container/index.js");