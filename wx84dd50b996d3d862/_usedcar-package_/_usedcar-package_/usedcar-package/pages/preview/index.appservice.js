$gwx13_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_12 || [];
function gz$gwx13_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,''])
Z([3,'#fff;'])
Z(z[0])
Z([3,'white'])
Z(z[0])
Z([3,'1'])
Z([[6],[[7],[3,'carInfo']],[3,'seriesname']])
Z([[7],[3,'carInfo']])
Z([3,'usedInquiry'])
Z([[7],[3,'infoid']])
Z([[7],[3,'linkid']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_12=true;
var x=['./usedcar-package/pages/preview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_12_1()
var cMD=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'share',4,'textOpacity',5,'title',6],[],e,s,gg)
_(r,cMD)
var oND=_mz(z,'used-inquiry',['carInfo',8,'id',1,'infoid',2,'linkid',3],[],e,s,gg)
_(r,oND)
var lOD=_mz(z,'app-privacy-setting',['bind:agree',12,'id',1],[],e,s,gg)
_(r,lOD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/preview/index.wxml'] = [$gwx13_XC_12, './usedcar-package/pages/preview/index.wxml'];else __wxAppCode__['usedcar-package/pages/preview/index.wxml'] = $gwx13_XC_12( './usedcar-package/pages/preview/index.wxml' );
	;__wxRoute = "usedcar-package/pages/preview/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/preview/index.js";define("usedcar-package/pages/preview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=u(require("../../../utils/cache/cacheutil.js")),n=u(require("../../../utils/throttle.js")),r=u(require("../../../requests/request.js")),s=u(require("../../../utils/dayjs.js")),o=u(require("../../../service/getWxPhone")),c=require("../../../utils/usedcarStaParam.js");function u(e){return e&&e.__esModule?e:{default:e}}var d,l=require("../../../utils/util.js");Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,windowHeight:getApp().globalData.windowHeight,scrollTopNow:0,showBackTop:!1,scrollTop:0,tabActiveIndex:1,carInfo:{},recommendList:[],imageList:[],linkid:"xs_wxapp_9999999999_WXQCZJESCTPYXJ_0000_c235ox3E",tabBlockTopValue:[],tabClickStatus:!1,myPhone:"",myPhoneAuth:!1},onLoad:function(e){getApp().ah_stat().Event.stat("evt","pv","auto_mini_usedcar_picture_pv",{seriesid:e.seriesid||0,objectid:e.id}),this.__scrollTo=(0,n.default)(this._scrollTo,150,{}),this.options=e,this.setData({swiperCurrent:e.current,infoid:e.id}),this.getUsedInfo(e.id),this.getPhoneNumber(e.id),o.default.init(),getApp().ah_stat().Event.stat("evt","show","ershouche_tupian_show")},onReady:function(){},onShow:function(){getApp().ah_stat().pvBegin("ershouche_tupian_pv")},onHide:function(){var e=this.data.carInfo.id;getApp().ah_stat().pvEnd("ershouche_tupian_pv",{infoid:e})},onUnload:function(){var e=this.data.carInfo.id;getApp().ah_stat().pvEnd("ershouche_tupian_pv",{infoid:e}),wx.removeStorage({key:"usedCarFeedList"})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareTimeline:function(){var e=this.options,t=this.data,a=t.imageList,i=t.swiperCurrent,n=l.setQueryParam(e).replace("?","");return{imageUrl:a[i],title:"汽车之家-海量二手车源，致力为消费者提供及时、全面、准确的价格信息",query:n}},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/usedcar-package/pages/preview/index?id=".concat(this.options.id,"&current=").concat(this.data.swiperCurrent,"&linkid=").concat(this.options.linkid)})},swiperChange:function(e){var t=e.detail.current;this.setData({swiperCurrent:t})},openInquiryDialog:function(e){var t=this,a=e.currentTarget.dataset.eventid,i=this.data.linkid;a&&getApp().ah_stat().Event.stat("evt","click",a),this.setData({linkid:i},(function(){t.selectComponent("#usedInquiry").showClick()}))},getUsedInfo:function(e){var t=this,a={data:{info_id:e}};r.default.getUsedCarInfo(a).then((function(a){if(a&&0==a.returncode){var i=a.result,n=i.car_info,r=void 0===n?{}:n,s=i.newcarprice,o=void 0===s?{}:s,c=i.usedcarassess,u=void 0===c?{}:c,d=(i.dealerinfo,i.pics),l=void 0===d?{}:d,p=[];1===r.isnewcar&&p.push("2年4万公里"),0===r.transfercount&&p.push("0次过户"),1===r.istop&&p.push("顶级配置"),r.isbrandcar&&r.isbrandcar>0&&p.push("4S店直卖"),1==r.haswarranty&&p.push("原厂质保期内"),1==r.extrepair&&p.push("延长质保期内"),1===r.islatestcar&&p.push("新上车源");var h={carname:r.carname,price:r.price,newcarprice:o.newcarprice,iscontainfe:r.iscontainfe,referenceprice:u.referenceprice,tags:p,firstregdate:r.firstregdate,mileage:r.mileage,environmental:r.environmental,displacement:r.displacement,gearbox:r.gearbox,transfercount:r.transfercount,countyname:r.countyname,publicdate:r.publicdate,caraddress:r.caraddress,seriesid:r.seriesid,seriesname:r.seriesname,specid:r.specid,specname:r.specname||r.carname,cname:r.cname,linktype:r.linktype,salename:r.salename,cid:r.cid,dealerid:r.dealerid,id:e,imageurl:r.imageurl};t.setData({carInfo:h,imageList:l.list},(function(){t.observerInquiry()}))}})).catch((function(e){wx.hideToast()}))},getPhoneNumber:function(e){var t=this,a=wx.getStorageSync(i.default.USERPHONE);if(a&&a.data)this.setData({myPhone:a.data});else{var n=wx.getStorageSync("getWxUserPhoneAuth");(0,s.default)().isSame(n,"day")&&this.setData({myPhone:1})}r.default.getSwitchStatusForUsedCar({data:{}}).then((function(e){0===e.returncode&&t.setData({myPhoneAuth:e.result.wxAuthorization})}))},callDealerPhone:(d=a(e().mark((function a(){var i,n,s=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.data.carInfo,e.next=3,(0,c.staParam)();case 3:n=e.sent,r.default.getUsedCarPhoneNumber({data:t({_appid:"2scapp.ios",fromtype:"6",adfrom:"0",uniqueid:getApp().globalData.openid,sessionid:getApp().globalData.openid,infoid:i.id,sourceid:102,detailpageurl:"usedcar-package/pages/preview/index?sourcename=auto_wxapp"},n)}).then((function(e){if(0===e.returncode){var t=e.result.xnumber;s.callAction(t)}else wx.showToast({icon:"none",title:"获取失败，请重新获取！"})})).catch((function(e){wx.hideLoading(),wx.showToast({icon:"none",title:"获取失败，请重新获取！"})}));case 5:case"end":return e.stop()}}),a,this)}))),function(){return d.apply(this,arguments)}),callAction:function(i){var n,s=this.data,o=s.carInfo,u=s.myPhone;getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):wx.makePhoneCall({phoneNumber:i,success:(n=a(e().mark((function a(n){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{getApp().ah_stat().Event.stat("evt","click","ershouche_tupian_call_click",{infoId:o.id||0,cityId:o.cid||0,seriesId:o.seriesid||0,specId:o.specid||0,carName:o.carname||"",dealerId:o.dealerid||0,dealerPhone:i||0,userName:"客户",userPhone:1===u?0:u})}catch(e){console.warn(e)}return e.next=3,(0,c.staParam)();case 3:s=e.sent,r.default.callRecordCallback({data:t({infoid:o.id||0},s)});case 5:case"end":return e.stop()}}),a)}))),function(e){return n.apply(this,arguments)}),fail:function(e){try{getApp().ah_stat().Event.stat("evt","click","ershouche_tupian_call_click")}catch(e){console.warn(e)}}})},bindgetphonenumber:function(e){var t=this;if(e.detail.iv){!function(e){try{wx.setStorageSync("getWxUserPhoneAuth",(0,s.default)())}catch(e){console.warn(e)}e.setData({myPhone:1})}(this),wx.showLoading();var a={data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}};o.default.getMobileNumber(a).then((function(e){wx.hideLoading(),t.setData({myPhone:e},(function(){t.callDealerPhone(),i.default.put(i.default.USERPHONE,e,-1)}))})).catch((function(e){wx.hideLoading(),t.callDealerPhone()}))}else;},observerInquiry:function(){var e=this.data,t=e.carInfo,a=t.seriesid,i=t.specid,n=e.linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:n,seriesid:a,specid:i})}});
},{isPage:true,isComponent:true,currentFile:'usedcar-package/pages/preview/index.js'});require("usedcar-package/pages/preview/index.js");