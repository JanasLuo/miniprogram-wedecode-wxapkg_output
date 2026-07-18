$gwx104_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_4 || [];
function gz$gwx104_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bannerInfo']])
Z([3,'goToLanding'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_4=true;
var x=['./minsu-advertisement/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_4_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
var o4=_mz(z,'minsu-ad-card',['bind:goToLanding',1,'info',1],[],e,s,gg)
_(b3,o4)
}
b3.wxXCkey=1
b3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/list/index.wxml'] = [$gwx104_XC_4, './minsu-advertisement/list/index.wxml'];else __wxAppCode__['minsu-advertisement/list/index.wxml'] = $gwx104_XC_4( './minsu-advertisement/list/index.wxml' );
	;__wxRoute = "minsu-advertisement/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/list/index.js";define("minsu-advertisement/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e}).apply(this,arguments)}var t=require("../common/helpers"),n=t.getHotelListBannerInfo,a=t.navigateToMinsuAdLanding,r=t.reportError,o=t.lxModuleView,i=t.lxModuleClick,s=t.lxSetTag,c=t.getWakeUpType,l=t.getValidDate;Component({properties:{hotelParams:{type:Object,observer:function(e){var t=this;this.timerId&&clearTimeout(this.timerId),this.timerId=setTimeout((function(){t.queryHotelListBannerInfo(e)}),500)}}},data:{bannerInfo:null},methods:{queryHotelListBannerInfo:function(t){var a=this,i=t||this.properties.hotelParams,s=this.getFinalParams(i);console.log("[民宿]酒店列表原生广告参数",s,i),this.isInvalidFinalParams(s)?r({sec_category:"[民宿]酒店列表原生广告-参数缺失",level:"warn",content:JSON.stringify({finalParams:s,hotelParams:i})}):n(s).then((function(t){if(console.log("[民宿]酒店列表原生广告接口结果",t),t&&t.coverUrl){var n=t.url?t.url.replace(/phx_wake_up_type=[^&]+/,"phx_wake_up_type="+c()):t.url;a.setData({bannerInfo:e({},t,{url:n,cityId:s.cityId,phoenixRecommendInfo:s.phoenixRecommendInfo})}),o("b_airbnb_1cj9d47v_mv",{jumpUrl:a.data.bannerInfo.url,phx_recommend_info:s.phoenixRecommendInfo},null,{cid:"c_airbnb_fs9bhxq7"}),t.title&&o("b_airbnb_ietgx76s_mv",{jumpUrl:a.data.bannerInfo.url,title:a.data.bannerInfo.title,adStrategy:a.data.bannerInfo.adStrategy,adSelectScene:a.data.bannerInfo.adSelectScene,scene_info:a.data.bannerInfo.adStrategy||"-999"},null,{cid:"c_airbnb_fs9bhxq7"})}else a.setData({bannerInfo:null}),!t.ignoreError&&r({sec_category:"[民宿]酒店列表原生广告-返回空数据",level:"info",content:JSON.stringify({finalParams:s,res:t})})})).catch((function(e){!e||e.errMsg&&e.errMsg.indexOf("request:fail")>=0||(e.data&&"number"==typeof e.data.status&&[0,200,401,40102,1001].indexOf(e.data.status)<0?r({category:"ajaxError",sec_category:"[民宿]AJAX_ERROR: "+e.data.status+" | getHotelListBannerInfo",content:JSON.stringify({request:{method:"POST",data:s,url:"getHotelListBannerInfo"},response:{data:e.data,statusCode:e.statusCode}}),level:e.data.status<2e3?"error":"warn"}):r({sec_category:"[民宿]getHotelListBannerInfo 请求处理异常",content:JSON.stringify(e||{}),level:"error"}))}))},getLocationInfo:function(e){var t=(e||{}).intentionLocation;if(t&&t.location&&/,/.test(t.location)){var n=t.location.split(",");return{locationName:t.name||"",locationLatitude:n[0],locationLongitude:n[1]}}return{}},getFinalParams:function(t){if(t&&t.cityId&&t.checkInDate&&t.checkOutDate){var n=t.searchQuery||{},a=e({cityId:t.cityId,isLandmarkIntention:t.isLandMarkIntention||!1,newParams:n},l(t.checkInDate,t.checkOutDate),this.getLocationInfo(t));if(t.phoenixRecommendInfo&&(a.phoenixRecommendInfo=t.phoenixRecommendInfo),t.query&&(a.queryString=t.query),t.price){var r=t.price.split("~");isNaN(Number(r[0]))||isNaN(Number(r[1]))||(a.minPrice=r[0],a.maxPrice=r[1])}return t.hotelAreaIdList&&(a.hotelAreaIdList=t.hotelAreaIdList),t.districtIdList&&(a.districtIdList=t.districtIdList),t.areaNameList&&(a.areaNameList=t.areaNameList),n.hotel_type_poi&&(a.hotelTypePoi=n.hotel_type_poi),n.room_type_goods&&(a.roomTypeGoods=n.room_type_goods),n.unique_feature_poi&&(a.uniqueFeaturePoi=n.unique_feature_poi),n.breakfast_info_goods&&(a.breakfastInfoGoods=n.breakfast_info_goods),n.sort&&(a.sort=n.sort),a}},isInvalidFinalParams:function(e){return!e||!(e.cityId&&e.dateBegin&&e.dateEnd)},goToLanding:function(e){var t=(e&&e.detail||{}).url,n={c_airbnb_fs9bhxq7:{bid:"b_airbnb_1cj9d47v_mc",phx_recommend_info:this.data.bannerInfo.phoenixRecommendInfo,title:this.data.bannerInfo.title,adStrategy:this.data.bannerInfo.adStrategy,adSelectScene:this.data.bannerInfo.adSelectScene,jumpUrl:t}};s(n),i("b_airbnb_1cj9d47v_mc",{jumpUrl:this.data.bannerInfo.url},null,{cid:"c_airbnb_fs9bhxq7"}),a(t,this.properties.hotelParams,n)}}});
},{isPage:false,isComponent:true,currentFile:'minsu-advertisement/list/index.js'});require("minsu-advertisement/list/index.js");