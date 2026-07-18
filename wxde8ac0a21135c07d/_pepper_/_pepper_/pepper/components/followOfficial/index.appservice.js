$gwx46_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_13 || [];
function gz$gwx46_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSlot']])
Z([3,'slotTap'])
Z([3,'follow-slot'])
Z([[2,'&&'],[[7],[3,'isLogin']],[[2,'==='],[[7],[3,'isFollow']],[1,false]]])
Z(z[3])
Z([[7],[3,'keyframes']])
Z([3,'logo'])
Z([[7],[3,'logo']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_13=true;
var x=['./pepper/components/followOfficial/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_13_1()
var a4D=_v()
_(r,a4D)
if(_oz(z,0,e,s,gg)){a4D.wxVkey=1
var t5D=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,3,e,s,gg)){e6D.wxVkey=1
var b7D=_n('slot')
_(e6D,b7D)
}
e6D.wxXCkey=1
_(a4D,t5D)
}
else{a4D.wxVkey=2
var o8D=_mz(z,'anim-show',['isShow',4,'keyframes',1],[],e,s,gg)
var x9D=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(o8D,x9D)
_(a4D,o8D)
}
a4D.wxXCkey=1
a4D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/followOfficial/index.wxml'] = [$gwx46_XC_13, './pepper/components/followOfficial/index.wxml'];else __wxAppCode__['pepper/components/followOfficial/index.wxml'] = $gwx46_XC_13( './pepper/components/followOfficial/index.wxml' );
	;__wxRoute = "pepper/components/followOfficial/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/followOfficial/index.js";define("pepper/components/followOfficial/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,n=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../config/index")),o=require("../../utils/pepperGetApp"),s=require("../../utils/utils"),u=require("../../utils/path"),c=n(require("../../utils/event")),l=t(require("../../services/index")),p=t(require("../../services/user")),f=require("../../router/const"),h=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),d=(0,s.psCache)((function(e){return e.getBaseInfo()})),g=null,v=null;Component({properties:{isLogin:{type:Boolean,value:!1,observer:function(e,t){g=null,e!==t&&(this.setData({isFollow:null}),this.init())}},isSlot:{type:Boolean,value:!1},isActiveAction:{type:Boolean,value:!1},title:{type:String,value:"关注“美团圈圈”公众号\n获得更多一手信息！"},btnText:{type:String,value:"去关注"},followSuccessToast:{type:String,value:"关注成功"}},data:{isFollow:null,logo:a.MP_LOGO_IMG,keyframes:[{opacity:0,translateY:400,ease:"ease-out"},{opacity:1,translateY:0,ease:"ease-out"}],isIphoneX:!1},attached:function(){this.cityListener(),this.init();var e=null,t=(e=null!=e?e:(0,o.getPepperApp)()).globalData.systemInfo.isIphoneX||e.globalData.systemInfo.statusBarHeight>30;this.setData({isIphoneX:t}),c.default.on(c.EventNames.followOfficialEventTrigger,(function(){g=null}))},pageLifetimes:{show:function(){var e=this;return i(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.init();case 1:case"end":return t.stop()}}),t)})))()}},detached:function(){var t;null===(t=this.removeCityListener)||void 0===t||t.call(this),e&&e()},methods:{checkBasiInfo:d,init:function(){var e=this;return i(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!g){t.next=3;break}return null===e.data.isFollow&&e.updateFollow(g),t.abrupt("return");case 3:return t.next=5,e.checkNowCityInfo();case 5:if(t.sent){t.next=8;break}return t.abrupt("return");case 8:e.checkBasiInfo(e).then((function(t){t&&(g=t,e.updateFollow(t))})).catch((function(){}));case 9:case"end":return t.stop()}}),t)})))()},updateFollow:function(e){if(e.isFollowed&&this.isWebPageBack){var t=(0,o.getPepperApp)(),n=t.globalData.userInfo,r=this.properties,i=r.followSuccessToast,a=r.isActiveAction;this.isWebPageBack=!1,a&&(e=(0,s.talentStatusHandle)(e),t._talentInfoHandle(n,e),t.globalData.userInfo=n,c.default.emit(c.EventNames.login,n)),(0,s.showToast)(i),(0,s.triggerEvent)(this,"followSuccess",{isFollow:!0})}null!==this.data.isFollow||e.isFollowed||(0,s.triggerEvent)(this,"onShow"),this.setData({isFollow:!!e.isFollowed})},cityListener:function(){var e=this;this.removeCityListener=c.default.on(c.EventNames.cityChange,(function(){g=null,setTimeout((function(){e.checkNowCityInfo()}))}))},toFollow:function(){var t=this;e=c.default.on(c.EventNames.officialUIShow,(function(){t.init()})),this.getOfficialInfo().catch((function(e){console.error(e),(0,u.checkIsCurrentPage)("pages/user/index")||h.navigateBack()})),(0,s.triggerEvent)(this,"onClick")},getBaseInfo:function(){var e=(0,o.getPepperApp)(),t=e.globalData,n=t.userInfo,r=t.selectCity;return n?e.getOpenId().then((function(e){var t={token:n.token,cityId:r.id,appletOpenId:e};return p.default.getUserInfo(t)})):Promise.reject("no login")},getAppIds:function(e){return i(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!v){t.next=2;break}return t.abrupt("return",v);case 2:return v=l.default.getOfficalInfo(e).then((function(e){return e||Promise.reject(new Error("config is null"))})).finally((function(){v=null})),t.abrupt("return",v);case 4:case"end":return t.stop()}}),t)})))()},getNowCityInfo:function(){var e=this;return i(r().mark((function t(){var n,i,a,u;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=(0,o.getPepperApp)(),t.next=3,n.getUserSelectCity();case 3:return i=t.sent,a=i.id,t.next=7,(0,s.psRetry)((function(){return e.getAppIds(a)}),3);case 7:if(t.t0=t.sent,t.t0){t.next=10;break}t.t0={};case 10:return u=t.t0,t.abrupt("return",u);case 12:case"end":return t.stop()}}),t)})))()},checkNowCityInfo:function(){var e=this;return i(r().mark((function t(){var n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.getNowCityInfo();case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:if((n=t.t0).jumpUrl&&n.appId){t.next=11;break}return g=null,e.setData({isFollow:null}),t.abrupt("return",!1);case 11:t.next=18;break;case 13:return t.prev=13,t.t1=t.catch(0),g=null,e.setData({isFollow:null}),t.abrupt("return",!1);case 18:return t.abrupt("return",!0);case 19:case"end":return t.stop()}}),t,null,[[0,13]])})))()},getOfficialInfo:function(){var e=this;return i(r().mark((function t(){var n,i,c,l,p,h;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=(0,o.getPepperApp)(),t.next=3,n.login();case 3:return t.next=5,e.getNowCityInfo();case 5:if((i=t.sent)&&(c=i.appId,l=i.jumpUrl?encodeURIComponent(i.jumpUrl.replace("https://mp.weixin.qq.com","")):null),c&&l){t.next=10;break}return(0,s.showToast)("当前城市未配置公众号数据，无法关注"),t.abrupt("return",Promise.reject());case 10:return p={artPath:l,action:"redirectTo",path:encodeURIComponent((0,u.getUrlParams)(f.Routes.web,{officialCityId:i.cityId}))},h=encodeURIComponent((0,u.getUrlParams)(a.GET_OFFICAl_OPENID_URL,p)),e.isWebPageBack=!0,g=null,t.next=16,(0,u.goWebview)("https://open.weixin.qq.com/connect/oauth2/authorize?appid=".concat(c,"&redirect_uri=").concat(h,"&response_type=code&scope=snsapi_base&component_appid=").concat(a.default.MANTA_APPID,"&state=1#wechat_redirect"),{isNeedLogin:!1,openOnWechat:!1});case 16:case"end":return t.stop()}}),t)})))()},slotTap:function(){this.toFollow()}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/followOfficial/index.js'});require("pepper/components/followOfficial/index.js");