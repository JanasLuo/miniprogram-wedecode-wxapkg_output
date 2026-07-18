$gwx_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_45 || [];
function gz$gwx_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMap']])
Z([[2,'&&'],[[7],[3,'currentMark']],[[6],[[7],[3,'currentMark']],[3,'id']]])
Z([3,'alert-info'])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z([[6],[[7],[3,'$root']],[3,'g1']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'currentMark']],[3,'siteImgs']])
Z(z[5])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_45=true;
var x=['./pages/index/venue.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_45_1()
var oXM=_n('view')
var cYM=_v()
_(oXM,cYM)
if(_oz(z,0,e,s,gg)){cYM.wxVkey=1
}
var oZM=_v()
_(oXM,oZM)
if(_oz(z,1,e,s,gg)){oZM.wxVkey=1
var l1M=_n('view')
_rz(z,l1M,'class',2,e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,3,e,s,gg)){a2M.wxVkey=1
}
var t3M=_v()
_(l1M,t3M)
if(_oz(z,4,e,s,gg)){t3M.wxVkey=1
var e4M=_v()
_(t3M,e4M)
var b5M=function(x7M,o6M,o8M,gg){
var c0M=_v()
_(o8M,c0M)
if(_oz(z,9,x7M,o6M,gg)){c0M.wxVkey=1
}
c0M.wxXCkey=1
return o8M
}
e4M.wxXCkey=2
_2z(z,7,b5M,e,s,gg,e4M,'item','index','index')
}
a2M.wxXCkey=1
t3M.wxXCkey=1
_(oZM,l1M)
}
cYM.wxXCkey=1
oZM.wxXCkey=1
_(r,oXM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/venue.wxml'] = [$gwx_XC_45, './pages/index/venue.wxml'];else __wxAppCode__['pages/index/venue.wxml'] = $gwx_XC_45( './pages/index/venue.wxml' );
	;__wxRoute = "pages/index/venue";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/venue.js";define("pages/index/venue.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/index/venue"],{11:function(t,n,e){e.r(n);var o=e(12);for(var a in o)["default"].indexOf(a)<0&&function(t){e.d(n,t,(function(){return o[t]}))}(a);e(34);var i=e(36),r=Object(i.default)(o.default,void 0,void 0,!1,null,null,null,!1,void 0,void 0);r.options.__file="App.vue",n.default=r.exports},12:function(t,n,e){e.r(n);var o=e(13),a=e.n(o);for(var i in o)["default"].indexOf(i)<0&&function(t){e.d(n,t,(function(){return o[t]}))}(i);n.default=a.a},13:function(t,n,e){(function(t,o){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0,i(e(14));var a=i(e(16));function i(t){return t&&t.__esModule?t:{default:t}}var r={data:function(){},onLaunch:function(){if(t.canIUse("getUpdateManager")){var n=t.getUpdateManager();n.onCheckForUpdate((function(e){e.hasUpdate&&(n.onUpdateReady((function(){t.showModal({title:"更新提示",content:"新版本已经准备好，是否重启应用？",success:function(t){t.confirm&&n.applyUpdate()}})})),n.onUpdateFailed((function(){t.showModal({title:"已经有新版本",content:"新版本已经上线，请您删除当前小程序，重新搜索打开"})})))}))}else t.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试"});o.addInterceptor("navigateTo",{invoke:function(n){console.log("----------invoke------------"),console.log(n);var e=getApp().globalData.userInfo;if(e){var o=e.member;if(o&&"1"==o.delFlag)return t.showModal({title:"账号提示",content:"检测你的账号异常，无法正常使用",success:function(t){t.confirm&&a.default.redirectTo("/pages/login")}}),!1}return!0},success:function(t){},fail:function(t){console.log("interceptor-fail",t)},complete:function(t){console.log("interceptor-complete",t)}});try{o.getLocale("zh-Hans")}catch(t){}},onShow:function(){o.getStorageSync("phone")&&(this.globalData.loginPhone=o.getStorageSync("phone")),o.getStorageSync("UserInfo")&&(this.globalData.userInfo=o.getStorageSync("UserInfo")),o.getStorageSync("token")&&(this.globalData.token=o.getStorageSync("token")),o.getStorageSync("getConed")&&o.setStorageSync("getConed","0"),o.getStorageSync("sonGetConed")&&o.setStorageSync("sonGetConed","0"),console.log("App Show:"+JSON.stringify(this.globalData)),o.setStorageSync("remind_close",!1),o.removeStorageSync("message_dot")},onHide:function(){console.log("App Hide")},globalData:{loginPhone:"",userInfo:"",token:"",showLicense:!1,locationInfo:{latitude:0,longitude:0,time:0},photoInfo:"",needRequestSubscribeOrder:!1,template:""}};n.default=r}).call(this,e(1).default,e(2).default)},212:function(t,n,e){(function(t,n){e(6),e(7),a(e(5));var o=a(e(213));function a(t){return t&&t.__esModule?t:{default:t}}t.__webpack_require_UNI_MP_PLUGIN__=e,n(o.default)}).call(this,e(1).default,e(2).createPage)},213:function(t,n,e){e.r(n);var o=e(214),a=e(216);for(var i in a)["default"].indexOf(i)<0&&function(t){e.d(n,t,(function(){return a[t]}))}(i);e(218);var r=e(36),l=Object(r.default)(a.default,o.render,o.staticRenderFns,!1,null,null,null,!1,o.components,void 0);l.options.__file="pages/index/venue.vue",n.default=l.exports},214:function(t,n,e){e.r(n);var o=e(215);e.d(n,"render",(function(){return o.render})),e.d(n,"staticRenderFns",(function(){return o.staticRenderFns})),e.d(n,"recyclableRender",(function(){return o.recyclableRender})),e.d(n,"components",(function(){return o.components}))},215:function(t,n,e){e.r(n),e.d(n,"render",(function(){return o})),e.d(n,"staticRenderFns",(function(){return i})),e.d(n,"recyclableRender",(function(){return a})),e.d(n,"components",(function(){}));var o=function(){var t=this,n=(t.$createElement,t._self._c,t.currentMark&&t.currentMark.id?t.currentMark.siteTags&&t.currentMark.siteTags.length>0:null),e=t.currentMark&&t.currentMark.id?t.currentMark.siteImgs&&t.currentMark.siteImgs.length>0:null,o=t.currentMark&&t.currentMark.id?t.distance1():null;t.$mp.data=Object.assign({},{$root:{g0:n,g1:e,m0:o}})},a=!1,i=[];o._withStripped=!0},216:function(t,n,e){e.r(n);var o=e(217),a=e.n(o);for(var i in o)["default"].indexOf(i)<0&&function(t){e.d(n,t,(function(){return o[t]}))}(i);n.default=a.a},217:function(t,n,e){(function(t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=l(e(16)),a=l(e(14)),i=l(e(182)),r=l(e(183));function l(t){return t&&t.__esModule?t:{default:t}}function c(t,n,e){return n in t?Object.defineProperty(t,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[n]=e,t}var u={mixins:[i.default,r.default],data:function(){return{latitude:39.979422,longitude:116.352105,covers:[],showMap:!0,map_Scale:12,neting:!1,currentMark:{id:"",status:1,siteName:"",openTime:"",address:"",contactPhone:"",location:"",siteTags:[],activitySiteImgs:[],locationInfo:!1},region:"全部",regions:[{name:"全部",lat:30.59,lng:114.3},{name:"江岸区",lat:30.6,lng:114.31},{name:"江汉区",lat:30.6,lng:114.27},{name:"硚口区",lat:30.58,lng:114.21},{name:"汉阳区",lat:30.55,lng:114.22},{name:"武昌区",lat:30.44,lng:114.32},{name:"青山区",lat:30.64,lng:114.39},{name:"洪山区",lat:30.5,lng:114.34},{name:"蔡甸区",lat:30.54,lng:114.09},{name:"江夏区",lat:30.38,lng:114.32},{name:"黄陂区",lat:30.88,lng:114.38},{name:"新洲区",lat:30.84,lng:114.8},{name:"东西湖区",lat:30.62,lng:114.14},{name:"汉南区",lat:30.31,lng:114.08},{name:"东湖高新区",lat:30.36,lng:114.42}]}},computed:{distance:function(){if(null!=this.locationInfo&&0!=this.locationInfo.latitude&&0!=this.locationInfo.longitude&&this.currentMark&&this.currentMark.longitude&&this.currentMark.latitude){var t=this.currentMark.longitude,n=this.currentMark.latitude;if(0!=t&&0!=n){var e=o.default.getDistance(this.locationInfo.latitude,this.locationInfo.longitude,n,t);return console.log("----------------------"+e),e}}return"--"}},onReady:function(){t.getStorageSync("token")&&(o.default.userHasLogin(),this.locationInfo=getApp().globalData.locationInfo)},onShow:function(){t.getStorageSync("token")&&(this.getMapList(),this.location())},methods:{changeLocation:function(t){var n=t.detail.value;if(-1!=n){var e=this.regions[n].lat,o=this.regions[n].lng;this.region=this.regions[n].name,this.latitude=e,this.longitude=o,this.map_Scale=11}},location:function(){var t=this;this.authorization({success:function(){t.locationInfo=getApp().globalData.locationInfo,console.log(getApp().globalData.locationInfo),console.log("定位成功")}})},distance1:function(){if(null!=this.locationInfo&&0!=this.locationInfo.latitude&&0!=this.locationInfo.longitude&&this.currentMark&&this.currentMark.longitude&&this.currentMark.latitude){var t=this.currentMark.longitude,n=this.currentMark.latitude;if(0!=t&&0!=n){var e=o.default.getDistance(this.locationInfo.latitude,this.locationInfo.longitude,n,t);return console.log("----------------------"+e),e}}return"--"},imageShow:function(n){if(this.currentMark&&this.currentMark.siteImgs){var e=this.currentMark.siteImgs.map((function(t){return t.activityImg}));t.previewImage({urls:e,current:n})}},refreshMap:function(){var n=this;console.log("----------------------------------------"),t.showLoading({title:"刷新地图"}),this.showMap=!1,setTimeout((function(){t.hideLoading(),n.$nextTick((function(){n.showMap=!0}))}),500)},openLocation:function(){if(this.currentMark&&this.currentMark.longitude&&this.currentMark.latitude){var n=this.currentMark.longitude,e=this.currentMark.latitude;t.openLocation({latitude:Number(e),longitude:Number(n),name:this.currentMark.address,success:function(){console.log("success")},fail:function(t){console.log(t)}})}},showPhone:function(){if(this.currentMark&&this.currentMark.contactPhone){for(var n=this.currentMark.contactPhone.split(/[,_;；或]/),e=[],a=0;a<n.length&&!(n[a]&&(e.push(n[a].trim()),e.length>2));a++);if(1==e.length)this.callPhone(e[0]);else if(e.length>1){var i=this;t.showActionSheet({itemList:e,success:function(t){i.callPhone(e[t.tapIndex])},fail:function(t){console.log(t.errMsg)}})}}else o.default.showNoneToast("暂未录入手机号~")},callPhone:function(n){t.makePhoneCall({phoneNumber:n,success:function(t){console.log("拨打电话成功",t)},fail:function(t){console.log("拨打电话失败","err")}})},callouttapMark:function(t){var n=this;this.location();var e=t.detail.markerId;if(console.log("-------callouttapMark----------"+e),this.covers&&this.covers.length>0)for(var o=0;o<this.covers.length;o++){var a=this.covers[o];if(a.id==e)return void(this.currentMark&&this.currentMark.id&&this.currentMark.id==e||this.$nextTick((function(){n.setCurrentMark(a)})))}},closeInfo:function(){this.setCurrentMark("")},setCurrentMark:function(n){var e=this;console.log("-------------------"+n.id+"   "+n.siteName),this.currentMark=n,n&&(this.latitude=n.latitude,this.longitude=n.longitude,!this.currentMark.siteImgs||0==this.currentMark.siteImgs.length)&&(this.currentMark.id,a.default.getSiteInfo(this.currentMark.id).then((function(n){if(t.hideLoading(),200==n.data.code){console.log(n.data);var o=n.data.data;o&&o.activitySiteImgs&&(e.currentMark.siteImgs=o.activitySiteImgs)}})).catch((function(t){})).finally((function(){})))},mapUpdated:function(t){console.log("---------------------------------------"),console.log(t)},getMapList:function(){var t=this;if(this.neting)return!1;if(this.listData&&this.listData.length>0)return!1;this.neting=!0;a.default.getSitelist({}).then((function(n){if(200==n.data.code){console.log(n.data);var e=n.data.data||[];if(0==e.length)o.default.showNoneToast("没有场地数据哦~");else{var a=e.map((function(t){var n,e=t.location.split(","),o=[];try{t.siteTags&&(o=t.siteTags.split(/[,_;；-]/))}catch(t){}return c(n={latitude:Number(e[1]),longitude:Number(e[0]),name:t.siteName,id:t.id,status:t.status,width:5,height:5,iconPath:"../../static/home/sport-dot.png",alpha:1,customCallout:{anchorX:0,anchorY:0,display:"ALWAYS"},siteName:t.siteName,openTime:t.openTime,address:t.address,contactPhone:t.contactPhone,siteTags:o,siteImgs:t.siteImgs},"status",1),c(n,"joinCluster",!0),n}));console.log("-----------------------------"),console.log(JSON.stringify(a)),t.covers=a,t.covers.length>0&&t.$nextTick((function(){t.latitude=t.covers[0].latitude,t.longitude=t.covers[0].longitude}))}}else o.default.showNoneToast("未发现场地")})).catch((function(t){console.log(t),o.default.showNoneToast("获取场地数据失败")})).finally((function(){t.neting=!1}))}}};n.default=u}).call(this,e(2).default)},218:function(t,n,e){e.r(n);var o=e(219),a=e.n(o);for(var i in o)["default"].indexOf(i)<0&&function(t){e.d(n,t,(function(){return o[t]}))}(i);n.default=a.a},219:function(t,n,e){},34:function(t,n,e){e.r(n);var o=e(35),a=e.n(o);for(var i in o)["default"].indexOf(i)<0&&function(t){e.d(n,t,(function(){return o[t]}))}(i);n.default=a.a},35:function(t,n,e){}},[[212,"common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/index/venue.js'});require("pages/index/venue.js");