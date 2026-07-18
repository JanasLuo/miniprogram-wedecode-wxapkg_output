$gwx104_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_1 || [];
function gz$gwx104_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bannerInfo']])
Z([3,'goToLanding'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_1=true;
var x=['./minsu-advertisement/detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_1_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
var oJ=_mz(z,'minsu-ad-card',['bind:goToLanding',1,'info',1],[],e,s,gg)
_(cI,oJ)
}
cI.wxXCkey=1
cI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/detail/index.wxml'] = [$gwx104_XC_1, './minsu-advertisement/detail/index.wxml'];else __wxAppCode__['minsu-advertisement/detail/index.wxml'] = $gwx104_XC_1( './minsu-advertisement/detail/index.wxml' );
	;__wxRoute = "minsu-advertisement/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/detail/index.js";define("minsu-advertisement/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}var t=require("../common/helpers"),a=t.getHotelDetailBannerInfo,n=t.navigateToMinsuAdLanding,r=t.reportError,i=t.lxModuleView,o=t.lxModuleClick,l=t.lxSetTag,d=t.getWakeUpType,c=t.getValidDate;Component({properties:{hotelParams:{type:Object,observer:function(e){var t=this;this.timerId&&clearTimeout(this.timerId),this.timerId=setTimeout((function(){t.queryHotelDetailBannerInfo(e)}),500)}}},data:{bannerInfo:null},methods:{queryHotelDetailBannerInfo:function(t){var n=this,o=t||this.properties.hotelParams,l=this.getFinalParams(o);console.log("[民宿]酒店详情原生广告参数",l,o),this.isInvalidFinalParams(l)?r({sec_category:"[民宿]酒店详情推荐列表原生广告-参数缺失",level:"warn",content:JSON.stringify({finalParams:l,hotelParams:o})}):a(l).then((function(t){if(console.log("[民宿]酒店详情原生广告接口结果",t),t&&t.coverUrl){var a=t.url?t.url.replace(/phx_wake_up_type=[^&]+/,"phx_wake_up_type="+d()):t.url;n.setData({bannerInfo:e({},t,{url:a,cityId:l.cityId})}),i("b_airbnb_1cj9d47v_mv",{jumpUrl:n.data.bannerInfo.url,phx_recommend_info:"-999"},null,{cid:"c_airbnb_euacfdjy"}),t.title&&i("b_airbnb_ietgx76s_mv",{jumpUrl:n.data.bannerInfo.url,title:n.data.bannerInfo.title,adStrategy:n.data.bannerInfo.adStrategy,adSelectScene:n.data.bannerInfo.adSelectScene,scene_info:n.data.bannerInfo.adStrategy||"-999"},null,{cid:"c_airbnb_euacfdjy"})}else n.setData({bannerInfo:null}),r({sec_category:"[民宿]酒店详情推荐列表原生广告-返回空数据",level:"info",content:JSON.stringify({finalParams:l,res:t})})})).catch((function(e){!e||e.errMsg&&e.errMsg.indexOf("request:fail")>=0||(e.data&&"number"==typeof e.data.status&&[0,200,401,40102,1001].indexOf(e.data.status)<0?r({category:"ajaxError",sec_category:"[民宿]AJAX_ERROR: "+e.data.status+" | getHotelDetailBannerInfo",content:JSON.stringify({request:{method:"POST",data:l,url:"getHotelDetailBannerInfo"},response:{data:e.data,statusCode:e.statusCode}}),level:e.data.status<2e3?"error":"warn"}):r({sec_category:"[民宿]getHotelDetailBannerInfo 请求处理异常",content:JSON.stringify(e||{}),level:"error"}))}))},getFinalParams:function(t){if(t&&t.cityId&&t.checkInDate&&t.checkOutDate&&t.poiId&&t.poiLatitude&&t.poiLongitude){var a=e({cityId:t.cityId,poiId:t.poiId,poiDoubleLatitude:t.poiLatitude,poiDoubleLongitude:t.poiLongitude},c(t.checkInDate,t.checkOutDate));return t.poiName&&(a.poiName=t.poiName),t.goodsMinPrice&&(a.goodsMinPrice=t.goodsMinPrice),a}},isInvalidFinalParams:function(e){return!e||!(e.cityId&&e.dateBegin&&e.dateEnd&&e.poiId&&e.poiDoubleLatitude&&e.poiDoubleLongitude)},goToLanding:function(e){var t=(e&&e.detail||{}).url,a={c_airbnb_euacfdjy:{bid:"b_airbnb_1cj9d47v_mc",title:this.data.bannerInfo.title,adStrategy:this.data.bannerInfo.adStrategy,adSelectScene:this.data.bannerInfo.adSelectScene,jumpUrl:t}};l(a),o("b_airbnb_1cj9d47v_mc",{jumpUrl:this.data.bannerInfo.url},null,{cid:"c_airbnb_euacfdjy"}),n(t,this.properties.hotelParams,a)}}});
},{isPage:false,isComponent:true,currentFile:'minsu-advertisement/detail/index.js'});require("minsu-advertisement/detail/index.js");