$gwx43_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_1 || [];
function gz$gwx43_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab_phone_input_wrap'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'phonenum']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'isShowDesc']]]])
Z([[2,'=='],[[7],[3,'isUserDefaultMobile']],[1,1]])
Z([[2,'&&'],[[7],[3,'isShowDesc']],[[2,'=='],[[6],[[7],[3,'phonenum']],[3,'length']],[1,13]]])
Z(z[3])
Z([[7],[3,'isNumInorrect']])
Z([[2,'!'],[[7],[3,'phonenum']]])
Z([3,'changephonenum'])
Z([[7],[3,'phonenum']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_1=true;
var x=['./pages/data_station/extract/components/phone-tab/phone-tab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_1_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var oH=_v()
_(fE,oH)
if(_oz(z,3,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
else{fE.wxVkey=2
var cI=_v()
_(fE,cI)
if(_oz(z,4,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var oJ=_mz(z,'phonenum',['bindphonenumevent',7,'phonenum',1],[],e,s,gg)
_(xC,oJ)
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/data_station/extract/components/phone-tab/phone-tab.wxml'] = [$gwx43_XC_1, './pages/data_station/extract/components/phone-tab/phone-tab.wxml'];else __wxAppCode__['pages/data_station/extract/components/phone-tab/phone-tab.wxml'] = $gwx43_XC_1( './pages/data_station/extract/components/phone-tab/phone-tab.wxml' );
	;__wxRoute = "pages/data_station/extract/components/phone-tab/phone-tab";__wxRouteBegin = true;__wxAppCurrentFile__="pages/data_station/extract/components/phone-tab/phone-tab.js";define("pages/data_station/extract/components/phone-tab/phone-tab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}function a(e){if(Array.isArray(e)){for(var a=0,t=Array(e.length);a<e.length;a++)t[a]=e[a];return t}return Array.from(e)}var t=require("../../../../../bases/component.js"),n=require("../../../../../common/login/login.js"),o=require("../../../../../common/rsa/wq-rsa"),u=require("../../../../../common/request/request.js"),i=e(require("../../../../../common/modal/modal")),s=e(require("../../../../../common/toast/toast")),c=e(require("../../../../../common/localStorage.js")),r=function(e){return(0,o.getRSAContent)(e).then(function(a){return a?{rsaText:a.rsaText,keyId:a.keyId}:{rsaText:e,keyId:""}})};new t.JDComponent({properties:{selectCouponId:{type:String,observer:function(e){this.updateCoupon()}},maxData:{type:Number}},data:{list:[{productCode:"200100271668",faceAmount:100,salePrice:950,selectable:!1},{productCode:"200100268161",faceAmount:200,salePrice:1425,selectable:!1},{productCode:"200104441471",faceAmount:300,salePrice:1900,selectable:!1}],isTop:!1,isDisable:!0,isBeans:!1,canpay:!1,phonenum:"",realphonenum:"",selectedItem:{},productLimitRules:{},isUserDefaultMobile:0,isFirstLoad:!0,focusFlag:!1,clearOff:!1,isNumInorrect:!1,isShowDesc:!1,tabRectTop:0,realList:[{productCode:"200100271668",faceAmount:100,salePrice:950,selectable:!1},{productCode:"200100268161",faceAmount:200,salePrice:1425,selectable:!1},{productCode:"200104441471",faceAmount:300,salePrice:1900,selectable:!1}],msg:"请输入正确的手机号码",orderinfo:{},quandouinfo:{quanStatus:1,couponPay:0,couponType:"",jingdouPay:0,couponIdList:"",todayUsedJingdouCount:"",useQuan:!1,useDou:!1,couponCount:0,beansnum:0,canusebean:0,beans:[],index:0,canuseQuan:[],cannotuseQuan:[]},curSelectDetail:{faceprice:""},showPassword:!1,password:{shortflag:0,longflag:0,short:"",long:""},orderpause:!1,pauseListFlag:!1,priceinfo:{defaultprice:-1,realprice:-1},globleCache:{phonenum:{},zichan:{}}},attached:function(){var e=this,a=this;c.get("data_station_phonenum_list",null).then(function(t){t?(t=JSON.parse(t),Array.isArray(t)&&t.length>0&&(t=t.sort(function(e,a){return a.time-e.time}),e.setData({phonenum:a.splitphonenum(t[0].num),realphonenum:t[0].num.replace(/\s+/g,"")})),e.confirmPhone()):e.confirmPhone()}),(0,u.request)({url:"https://wq.jd.com/datawallet/GetProductLimitRules"}).then(function(a){var t=a.body;t&&t.data&&e.setData({productLimitRules:t.data})},function(){})},methods:{bindPhoneInput:function(e){var a=e.detail.value,t=a.substr(0,1),n=Number(a.replace(/\s+/g,"")),o=!isNaN(n);return!a||"1"==a.substr(0,1)&&o?this.setData({isNumInorrect:!1}):this.setData({msg:"请输入正确的手机号码",isNumInorrect:!0}),console.log("------这里是输入",a,a.length),a=this.splitphonenum(a),a=a.substr(0,13),this.setData({phonenum:a}),console.log("------这里是调整后输入",a,a.length),13==a.length&&"1"==t&&o?(this.setData({focusFlag:!1,realphonenum:a.replace(/\s+/g,"")}),this.confirmPhone()):(this.toDefault(),this.setData({isDisable:!0,isShowDesc:!1,realphonenum:a.replace(/\s+/g,"")})),a},phonenumblur:function(e){if(this.data.realphonenum.length>0&&11!=this.data.realphonenum.length)this.setData({msg:"请输入正确的手机号码",isNumInorrect:!0});else{var a=this.splitphonenum(this.data.realphonenum);this.setData({phonenum:a})}},phonenumfocus:function(e){this.setData({isShowDesc:!1})},changephonenum:function(e){console.log("-----回传之后",e.detail.phonenum,this.data.phonenum);var a=e.detail.showLayer;this.triggerEvent("setfixflag",{flag:a});var t=e.detail.phonenum;console.log("-----根据长度",t.length),11==t.length?(t=this.splitphonenum(t),this.setData({isNumInorrect:!1,phonenum:t,realphonenum:t.replace(/\s+/g,"")}),this.confirmPhone()):this.toDefault()},updateList:function(){var e={};this.data.realphonenum&&!this.data.isNumInorrect||(e.realList=[].concat(a(this.data.list)),this.setData(e))},updateCoupon:function(){var e=this,a="",t={};t.quandouinfo=e.data.quandouinfo,e.data.selectCouponId&&(a=e.data.quandouinfo.canuseQuan.filter(function(a,t){return a.couponId==e.data.selectCouponId})),a.length?(t.quandouinfo.couponPay=(a[0].discount/100).toFixed(2),t.quandouinfo.couponType=a[0].couponType,t.quandouinfo.couponIdList=e.data.selectCouponId,t.quandouinfo.quanStatus=3):(t.quandouinfo.couponPay=0,t.quandouinfo.couponType="",t.quandouinfo.couponIdList="",t.quandouinfo.quanStatus=t.quandouinfo.couponCount>0?"2":"0"),t.showPassword=!1,t.password=e.data.password,t.password.short="",t.password.long="",this.setData(t),this.getprice()},splitphonenum:function(e){return e.length>3&&e.length<8&&(e=e.replace(/\s+/g,"").replace(/(.{3})/,"$1 ")),e.length>8&&e.length<13&&(e=e.replace(/\s+/g,"").replace(/(.{3})/,"$1 ").replace(/(.{8})/,"$1 ")),e},toDefault:function(){var e={};e.realList=[].concat(a(this.data.list)),e.isDisable=!0,e.isShowDesc=!1,e.quandouinfo={quanStatus:1,couponPay:0,couponType:"",jingdouPay:0,couponIdList:"",todayUsedJingdouCount:"",useQuan:!1,useDou:!1,couponCount:0,beansnum:0,canusebean:0,beans:[],index:0,canuseQuan:[],cannotuseQuan:[]},e.priceinfo={defaultprice:-1,realprice:-1},e.showPassword=!1,this.setData(e)},clearOff:function(){this.setData({clearOff:!0,phonenum:"",realphonenum:"",isNumInorrect:!1}),this.toDefault()},calcInputRectTop:function(){var e=this,a=wx.createSelectorQuery();a&&(a.selectViewport().scrollOffset(),a.in(this).select("#tab_phone").boundingClientRect(),a.exec(function(a){a&&a[0]&&a[1]&&e.setData({tabRectTop:a[0].scrollTop+a[1].top})}))},confirmPhone:function(e){var a=this,t=this.data.realphonenum;a.data.isFirstLoad||11==t.length&&1==t.substr(0,1)&&!isNaN(Number(t))?this.data.pauseListFlag||(this.setData({pauseListFlag:!0,focusFlag:!1}),(0,n.getLoginPromise)().then(function(){t?a.getProductListByMobile(t):a.setData({pauseListFlag:!1})}).catch(function(e,a){})):this.setData({msg:"请输入正确的手机号码",isNumInorrect:!0})},getProductListByMobile:function(e,a){var t=this;r(e).then(function(e){var a=e.rsaText,o=e.keyId;(0,u.request)({url:"https://wq.jd.com/datawallet/GetProductListByMobile",data:{mobile:a,index:o,reull:"1"},method:"GET"}).then(function(e){var a=e.body;console.log("-----成功了，开心",a),t.setData({pauseListFlag:!1}),a&&0==a.errcode&&a.data&&a.data.vecProduct.length>0?t.confirmcallback(a,t):13==a.errcode?(t.setData({pauseListFlag:!1}),(0,n.doLogin)().then(function(e){console.log("------再次登录的结果--------",e),0==e&&t.confirmPhone()}).catch(function(e,a){})):(!t.data.isFirstLoad&&t.data.realphonenum.length>0&&s.show({icon:s.ICON.WARNING,content:"抱歉！目前不支持该号段手机号码提取",duration:2e3}),t.data.realphonenum.length>0&&t.setData({msg:"抱歉！目前不支持该号段手机号码提取",isNumInorrect:!0}),t.toDefault())},function(e){e.code;var a=e.message;console.log("------获取话费面额详情失败--------",a)})})},confirmcallback:function(e,a){if(e.data&&e.data.mutInfo&&e.data.mutInfo.mutName&&e.data.mutInfo.areaName){var t={};t.isDisable=!1,t.isShowDesc=!0,t.msg=e.data.mutInfo.areaName+e.data.mutInfo.mutName,t.isUserDefaultMobile=e.data.mutInfo.isUserDefaultMobile||0,a.data.isFirstLoad&&!a.data.realphonenum&&(t.phonenum=a.splitphonenum(e.data.userinfo.defaultMobile),t.realphonenum=e.data.userinfo.defaultMobile.replace(/\s+/g,"")),t.pauseListFlag=!1,t.isFirstLoad=!1;var n=e.data.vecProduct.sort(function(e,a){return e.faceAmount-a.faceAmount}).map(function(e){return e.selectable=1==e.isShow,e});t.realList=n,a.setData(t)}else{var o={};o.isNumInorrect=!0,o.msg="抱歉！目前不支持该号段手机号码提取",o.pauseListFlag=!1,a.setData(o)}},selectItem:function(e,a){var t=a||e.currentTarget.dataset.item;if(!t.selectable)return!1;this.setData({selectedItem:t})},quandouDefault:function(){var e=this,a={};a.quandouinfo=e.data.quandouinfo,a.quandouinfo.useQuan=0,a.quandouinfo.useDou=0,a.quandouinfo.canusebean=0,a.quandouinfo.beans=[0],a.quandouinfo.couponCount=0,a.quandouinfo.quanStatus=0,a.quandouinfo.canuseQuan=[],a.quandouinfo.cannotuseQuan=[],a.quandouinfo.couponType="",a.quandouinfo.couponPay=0,a.quandouinfo.jingdouPay=0,a.quandouinfo.index=0,a.showPassword=!1,a.password={shortflag:0,longflag:0,short:"",long:""},a.selectCouponId="",e.setData(a)},getquandou:function(){function e(e,t){var n={};n.quandouinfo=t.data.quandouinfo,n.password=t.data.password,n.quandouinfo.useQuan=e.data.assetInfo.useCoupon,n.quandouinfo.useDou=e.data.assetInfo.useJingDou,n.quandouinfo.beansnum=e.data.assetInfo.jingDouRealCount,n.quandouinfo.canusebean=e.data.assetInfo.jingDouCount;for(var o=Math.floor(e.data.assetInfo.jingDouCount/1e3),u=[0],i=1;i<=o;i++)u.push(1e3*i);u.push(e.data.assetInfo.jingDouCount),n.quandouinfo.beans=[].concat(u),n.quandouinfo.couponCount=e.data.availableCoupons.length,n.quandouinfo.quanStatus=n.quandouinfo.couponCount>0?"2":"0",n.quandouinfo.canuseQuan=[].concat(a(e.data.availableCoupons)),n.quandouinfo.canuseQuan=n.quandouinfo.canuseQuan.sort(function(e,a){return a.discount-e.discount}),n.quandouinfo.canuseQuan.length>0?t.setData({selectCouponId:n.quandouinfo.canuseQuan[0].couponId}):(n.quandouinfo.quanStatus=n.quandouinfo.couponCount>0?"2":"0",n.quandouinfo.couponType="",n.quandouinfo.couponPay=0),n.quandouinfo.cannotuseQuan=[].concat(a(e.data.unAvailableCoupons)),n.quandouinfo.jingdouPay=0,n.quandouinfo.index=0,n.showPassword=!1,n.password.shortflag=+e.data.pwdInfo.shortPwdActive,n.password.longflag=+e.data.pwdInfo.longPwdActive,n.globleCache=t.data.globleCache,n.globleCache.zichan[t.data.realphonenum]||(n.globleCache.zichan[t.data.realphonenum]={}),n.globleCache&&n.globleCache.zichan&&n.globleCache.zichan[t.data.realphonenum]&&!n.globleCache.zichan[t.data.realphonenum][t.data.curSelectDetail.faceprice]&&(n.globleCache.zichan[t.data.realphonenum][t.data.curSelectDetail.faceprice]=e),t.setData(n),t.getprice()}var t=this;t.data.realphonenum&&t.data.curSelectDetail.faceprice&&(t.quandouDefault(),t.data.globleCache&&t.data.globleCache.zichan&&t.data.globleCache.zichan[t.data.realphonenum]&&t.data.globleCache.zichan[t.data.realphonenum][t.data.curSelectDetail.faceprice]?e(t.data.globleCache.zichan[t.data.realphonenum][t.data.curSelectDetail.faceprice],t):(0,n.getLoginPromise)().then(function(){(0,u.request)({url:"https://wq.jd.com/chonghuafei/getassetsandpwdinfo",data:{mobile:t.data.realphonenum,faceprice:t.data.curSelectDetail.faceprice},method:"GET"}).then(function(a){var o=a.body,u=(a.header,o);console.log("-----查询资产成功",u),u&&0==u.errcode?e(u,t):13==u.errcode?(0,n.doLogin)().then(function(e){0==e&&t.getquandou()}).catch(function(e,a){}):t.quandouDefault()},function(e){e.code,e.message;console.log("------获取详情失败--------")})}).catch(function(e,a){}))},getprice:function(){var e=this;if(e.data.realphonenum&&e.data.curSelectDetail.faceprice){var a={jingdouCount:Number((100*e.data.quandouinfo.jingdouPay).toFixed(0)),discount:Number((100*e.data.quandouinfo.couponPay).toFixed(0)),facePrice:e.data.curSelectDetail.faceprice,mobile:e.data.realphonenum};(0,n.getLoginPromise)().then(function(){(0,u.request)({url:"https://wq.jd.com/chonghuafei/calcprice",data:a,method:"POST"}).then(function(a){var t=a.body,o=(a.header,t);if(console.log("-----获取批价成功",o),o&&0==o.retcode){var u={};u.priceinfo=e.data.priceinfo,u.priceinfo.realprice=(o.cashamount/100).toFixed(2),e.setData(u)}else if(13==o.retcode)(0,n.doLogin)().then(function(a){0==a&&e.getprice()}).catch(function(e,a){});else{var i={};i.priceinfo=e.data.priceinfo,i.priceinfo.realprice=-1,e.setData(i),console.log("------获取批价详情失败--------",o)}},function(e){e.code;var a=e.message;console.log("------获取详情失败--------",a)})}).catch(function(e,a){})}},comfirmExtract:function(){var e=this;if(!e.data.selectedItem||!e.data.selectedItem.productCode||!e.data.realphonenum)return!1;e.data.productLimitRules.countryProductsOrders>=e.data.productLimitRules.countryProductsLimit?e.confirmGotoRecharge("您本月提现次数已达上限试试直接充值吧。"):e.data.productLimitRules.countryProductsOrdersData>=e.data.productLimitRules.countryProductsLimitData?e.confirmGotoRecharge("您本月可提取余额不足试试充值或参与活动攒流量吧。"):i.show({title:"",content:"您将要提取"+e.data.selectedItem.faceAmount+"M流量至<br>"+e.data.realphonenum,maxHeight:"360",align:"center",showCancel:!0,cancelText:"取消",cancelColor:"#333",confirmText:"确定",confirmColor:"#e93b3d",success:function(){(0,u.request)({url:"https://wq.jd.com/datawallet/RechargeData",data:{mobile:e.data.realphonenum,productCode:e.data.selectedItem.productCode}}).then(function(a){var t=a.body;if(t&&0==t.errcode){var n={num:e.data.realphonenum,desc:1==+e.data.isUserDefaultMobile?"账户绑定号码（"+e.data.msg+"）":e.data.msg,time:+new Date};c.get("data_station_phonenum_list",null).then(function(e){(e=e?JSON.parse(e):[]).some(function(e,a){return e.num===self.data.realphonenum})?(e.forEach(function(e,a){e.num==self.data.realphonenum&&(e.time=+new Date,e.desc=1==self.data.isUserDefaultMobile?"账户绑定号码（"+self.data.msg+"）":self.data.msg)}),c.set("data_station_phonenum_list",JSON.stringify(e),"1000d")):(e.length>19&&(e=e.sort(function(e,a){return e.time-a.time})).splice(0,1),e.push(n),c.set("data_station_phonenum_list",JSON.stringify(e),"1000d"))}),s.show({icon:s.ICON.SUCCESS,content:"提取成功",duration:2e3}),e.confirmPhone(),e.triggerEvent("extactsuccess",{},{})}else"本月可提取余额不足"===t.msg?e.confirmGotoRecharge("您本月可提取余额不足试试充值或参与活动攒流量吧。"):s.show({icon:s.ICON.ERROR,content:t.msg||"提取失败，请稍候再试",duration:2e3})},function(){s.show({icon:s.ICON.ERROR,content:"网络繁忙，请稍候再试",duration:2e3})})}})},gotoH5:function(e){var a=e.currentTarget.dataset.link;this.$goto("/pages/h5/index",{url:a})},confirmGotoRecharge:function(e){var a=this;i.show({title:"",content:e,maxHeight:"360",align:"center",showCancel:!0,cancelText:"取消",cancelColor:"#333",confirmText:"去充值",confirmColor:"#e93b3d",success:function(){a.$goto("../../recharge/index?index=1")}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/data_station/extract/components/phone-tab/phone-tab.js'});require("pages/data_station/extract/components/phone-tab/phone-tab.js");