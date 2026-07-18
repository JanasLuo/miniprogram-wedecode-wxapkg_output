$gwx_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_78 || [];
function gz$gwx_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInquiryResult']])
Z([3,'onCheckedSimilar'])
Z([[7],[3,'similarList']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_78=true;
var x=['./component/usedcar-inquiry/inquiry-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_78_1()
var oLS=_n('pop-up')
_rz(z,oLS,'show',0,e,s,gg)
var xMS=_mz(z,'similar-list',['bind:check',1,'similarList',1],[],e,s,gg)
_(oLS,xMS)
_(r,oLS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/usedcar-inquiry/inquiry-result/index.wxml'] = [$gwx_XC_78, './component/usedcar-inquiry/inquiry-result/index.wxml'];else __wxAppCode__['component/usedcar-inquiry/inquiry-result/index.wxml'] = $gwx_XC_78( './component/usedcar-inquiry/inquiry-result/index.wxml' );
	;__wxRoute = "component/usedcar-inquiry/inquiry-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/usedcar-inquiry/inquiry-result/index.js";define("component/usedcar-inquiry/inquiry-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request.js")),n=s(require("../../../service/user.js")),a=s(require("../../../utils/cache/cacheutil.js"));function s(e){return e&&e.__esModule?e:{default:e}}function u(e,t){wx.showToast({icon:t?"success":"none",title:e})}Component({properties:{safeArea:{type:Boolean,value:!0},submitPhone:{type:String},linkid:{type:String},cityInfo:{type:Object},carInfo:{type:Object},infoid:{type:String,value:""}},data:{showInquiryResult:!1,selected:!1,similarList:[]},pageLifetimes:{show:function(){}},methods:{showClick:function(){var e=this;return i(t().mark((function i(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getSimilarCarlist();case 2:e.setData({showInquiryResult:!0});case 3:case"end":return t.stop()}}),i)})))()},getSimilarCarlist:function(){var n=this;return i(t().mark((function i(){var a,s,u,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=n.data,s=a.infoid,u=a.cityInfo,t.prev=1,t.next=4,r.default.getCarOfferRecommendCars({data:{isafter:1,cid:u.cityid,infoid:s,aftercount:10,count:10,deviceid:getApp().globalData.openid,_appid:"2scapp.ios"}});case 4:if(c=t.sent,console.log(c.result.list,"-----相似车"),0===c.returncode&&c.result.list&&c.result.list.length){t.next=8;break}throw c;case 8:c.result.list=c.result.list.map((function(t,i){return t.checked=i<3,t.follow=1*t.followcount.split("人")[0],e({},t)})),n.setData({similarList:c.result.list,selected:!0}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(1),console.error(t.t0);case 15:case"end":return t.stop()}}),i,null,[[1,12]])})))()},hideClick:function(){this.setData({showInquiryResult:!1})},onCheckedSimilar:function(e){this.setData({similarList:e.detail,selected:!!e.detail.filter((function(e){return e.checked})).length})},submitClick:function(){var e=this;return i(t().mark((function i(){var s,c,o,l,d,p,f,h,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.data,c=s.linkid,o=s.submitPhone,l=s.cityInfo,d=s.carInfo,p=s.similarList,getApp().ah_stat().Event.stat("evt","click","ershouche_xunjiatanchuang_xunjiabutton_click"),f={data:{extend7:getApp().inquiryKeyExt7(),keyUserid:n.default.getUser()?n.default.getUser().userid:0,keyExt4:getApp().inquiryKeyExt4(),push_app_key:getApp().globalData.inquiryAppKey,key_supply_business_id:getApp().globalData.inquiryAppKeyId,key_phone:o,key_used_car_source_Id:"0",detail_page_url:"/usedcar-package/pages/carinfo/index",source_id:4,key_inside_linkid_id:c,deviceid:getApp().globalData.openid,validcode:"",key_card_city_id:d.cid,key_order_cityid:l.cityid,key_name:"客户",key_used_car_business_id:d.dealerid||0,car_source_ids_other:p.filter((function(e){return e.checked})).map((function(e){return e.infoid})).join(","),v:"1"}},(h=getApp().inquiryPhoneEncrypted(o))&&(f.data.mobilePhoneEncrypted=h),t.prev=5,t.next=8,r.default.postUsedCarInquiry(f);case 8:(y=t.sent)&&0==y.returncode?(a.default.put(a.default.usedInquPhone,o),e.hideClick(),u("询价成功",!0)):u(y.message||"询价失败"),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(5),console.error(t.t0);case 15:case"end":return t.stop()}}),i,null,[[5,12]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'component/usedcar-inquiry/inquiry-result/index.js'});require("component/usedcar-inquiry/inquiry-result/index.js");