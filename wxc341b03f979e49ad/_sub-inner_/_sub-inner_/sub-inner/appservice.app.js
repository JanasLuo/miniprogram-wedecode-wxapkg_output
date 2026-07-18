/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx11 || [];
function gz$gwx11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_1)return __WXML_GLOBAL__.ops_cached.$gwx11_1
__WXML_GLOBAL__.ops_cached.$gwx11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privacy_protection'])
Z([[7],[3,'modalStatus']])
Z([3,'prohibitScroll'])
Z([3,'mask'])
Z([[7],[3,'main_tip']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'modalStatus']],[1,1]],[[2,'!=='],[[7],[3,'modalStatus']],[1,3]]])
Z([[7],[3,'inputPhoneStr']])
Z([[6],[[7],[3,'buttons']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_1);return __WXML_GLOBAL__.ops_cached.$gwx11_1
}
__WXML_GLOBAL__.ops_set.$gwx11=z;
__WXML_GLOBAL__.ops_init.$gwx11=true;
var nv_require=function(){var nnm={"p_./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/product.wxml']={};
f_['./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/product.wxml']['tools'] =f_['./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/tools.wxs'] || nv_require("p_./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/tools.wxs");
f_['./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/product.wxml']['tools']();

f_['./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/tools.wxs'] = nv_require("p_./sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list-item/product/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_moneyDecoder = (function (nv_a){return(nv_a.nv_slice(1))});nv_module.nv_exports = ({nv_moneyDecoder:nv_moneyDecoder,});return nv_module.nv_exports;}

var x=['./sub-inner/components/privacy_protection/privacy_protection.wxml'];d_[x[0]]={}
d_[x[0]]["privacy_protection"]=function(e,s,r,gg){
var z=gz$gwx11_1()
var b=x[0]+':privacy_protection'
r.wxVkey=b
gg.f=$gdc(f_["./sub-inner/components/privacy_protection/privacy_protection.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/components/privacy_protection/privacy_protection.wxml'] = [$gwx11, './sub-inner/components/privacy_protection/privacy_protection.wxml'];else __wxAppCode__['sub-inner/components/privacy_protection/privacy_protection.wxml'] = $gwx11( './sub-inner/components/privacy_protection/privacy_protection.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-inner/components/privacy_protection/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../api/index.js"),i=n.privacyInfo,r=n.privacyBinding,s=require("../../../api/wx.js").makePhoneCall,c={RUNNER:0,SHOPPER:1};module.exports=function(n){return a(a({},n),{},{data:a(a({},n.data),{},{privacy:{usingPrivacy:!1,scene:"",modalStatus:0,dailingPhone:"",targetPhone:"",exception:{mainMsg:"服务不稳定，号码保护暂时不可用",subMsg:"您可以使用真实号码继续拨号"},isInputError:!1,inputPhoneStr:"",inputFocus:!1,isExpired:0}}),checkTelephone:function(t){return(t=t.replace(/\s/g,""))&&/^1[3-9][0-9]{9}$/.test(t)},fmtMsg:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"-";return(t.replace(/\s/g,"")||"").replace(/(\d{3})(\d{4})(\d{4})/g,(function(t,a,n,i){return[a,n,i].join(e)}))},updatePrivacyStatus:function(t){var e=this.data.privacy;this.setData({privacy:a(a({},e),t)})},switchMap:function(t){var e=this.data.showMap,a=this.mapSwtich,n=this.pageScrollY,i=this.mapHeight,r="HIDE"===t?0:a,s="SHOW"!==t;if(void 0!==e){if("SHOW"===t)return void this.setData({showMap:r,disableReload:s});-1!==i?n<=i&&this.setData({showMap:r,disableReload:s}):this.setData({showMap:r,disableReload:s})}},onConnect:function(t){var e=t.currentTarget.dataset.phone;e&&this.contact(e)},contact:function(t){var e=this.updatePrivacyStatus,a=this.switchMap;e({modalStatus:0,inputFocus:!1}),a("SHOW"),s({phoneNumber:t,success:function(){},fail:function(){},complete:function(){}})},handleResp:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=t.code,n=t||{},i=n.phone,r=n.action,s=n.main_desc,c=n.sub_desc,o=n.main_tip,u=n.buttons,p=n.log_field.is_expired,h=this.fmtMsg,d=this.updatePrivacyStatus,l=this.contact;void 0===a?3!==r?(1===r&&(e?l(i):d({dailingPhone:h(i),modalStatus:1,main_tip:o})),2===r&&d({modalStatus:3,targetPhone:i,exception:{mainMsg:s,subMsg:c},isExpired:p,buttons:u}),d({inputPhoneStr:""})):this.toast({message:"操作过于频繁，请稍后再试"}):d({modalStatus:3,targetPhone:i,isExpired:p})},fetchPrivacy:function(){var n=arguments,r=this;return e(t().mark((function e(){var s,o,u,p,h,d,l,g,v,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=n.length>0&&void 0!==n[0]?n[0]:"SHOPPER",o=r.updatePrivacyStatus,u=r.genPrivacyReqParam,p=r.handleResp,h=r.switchMap,d=r.data.privacy.dailingPhone,l=u(s),g=d||l.user_phone,v=a(a({},l),{},{user_phone:g.replace(/-/g,""),scene_code:c[s]}),h("HIDE"),o({scene:s}),t.prev=8,t.t0=p,t.next=12,i(v);case 12:t.t1=t.sent,(0,t.t0)(t.t1),t.next=20;break;case 16:t.prev=16,t.t2=t.catch(8),f=JSON.parse(l.third_party_phone)[0],p({code:2,phone:f,log_field:{is_expired:0}});case 20:case"end":return t.stop()}}),e,null,[[8,16]])})))()},bindingPrivacy:function(n){var i=this;return e(t().mark((function e(){var s,o,u,p,h,d,l,g,v,f,P,S,m,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=n.currentTarget.dataset.entrance,o=i.fmtMsg,u=i.updatePrivacyStatus,p=i.checkTelephone,h=i.handleResp,d=i.genPrivacyReqParam,l=i.data.privacy,g=l.inputPhoneStr,v=l.dailingPhone,f=l.scene,P=v.replace(/-/g,""),1!=+s){t.next=10;break}if(p(g)){t.next=8;break}return u({isInputError:!0}),t.abrupt("return");case 8:u({dailingPhone:o(g),inputFocus:!1}),P=g.replace(/\s/g,"");case 10:return S=d(f),m=a(a({},S),{},{scene_code:c[f],user_phone:P}),t.prev=12,t.t0=h,t.next=16,r(m);case 16:t.t1=t.sent,(0,t.t0)(t.t1,!0),t.next=24;break;case 20:t.prev=20,t.t2=t.catch(12),b=JSON.parse(S.third_party_phone)[0],h({code:2,phone:b,log_field:{is_expired:0}});case 24:case"end":return t.stop()}}),e,null,[[12,20]])})))()},onTapChangeDailingPhone:function(){(0,this.updatePrivacyStatus)({modalStatus:2,inputFocus:!0})},onTapCancelChangeDailingPhone:function(){var t=this.updatePrivacyStatus;setTimeout((function(){t({modalStatus:1,inputPhoneStr:"",isInputError:!1,inputFocus:!1})}),200)},onTapCallWithoutPrivacy:function(){var t=this.data.privacy.targetPhone;this.contact(t)},onTapCancelCall:function(){var t=this.updatePrivacyStatus,e=this.switchMap;t({modalStatus:0}),e("SHOW")},onInputChange:function(t){var e=this.updatePrivacyStatus,a=this.checkTelephone,n=this.data.privacy.isInputError,i=t.detail.value;(i=i.replace(/\s/g,"").substring(0,11)).length>3&&(i="".concat(i.substring(0,3)," ").concat(i.substring(3,i.length))),i.length>8&&(i="".concat(i.substring(0,8)," ").concat(i.substring(8,i.length))),e({inputPhoneStr:i,isInputError:13===i.length?!a(i):!!i&&n})},onTapClearInputText:function(){(0,this.updatePrivacyStatus)({inputPhoneStr:"",isInputError:!1})},prohibitScroll:function(){}})};
},{isPage:false,isComponent:false,currentFile:'sub-inner/components/privacy_protection/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-inner/my-address/draw-delete.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/defineProperty"),a={touchS:function(a){1===a.touches.length&&(this.data.tmpStartx=a.touches[0].clientX,this.data.tmpStarty=a.touches[0].clientY);var i=a.currentTarget.dataset.index,e=this.data[this.listDataName];e.map((function(t,a){return a!==i&&(t.right=0,t.isDelShow=!1),t})),this.setData(t({},this.listDataName,e))},touchM:function(t){var a=t.currentTarget.dataset.index,i=this.data.tmpStartx-t.touches[0].clientX,e=this.data[this.listDataName][a];if(i>5&&this.setData({scroll:!1}),i>=0){if(e.isDelShow)return;e.right=i>this.data.btnWidth?this.data.btnWidth:i,this.setDrawListData(a,e)}else e.isDelShow&&(e.right=this.data.btnWidth+i>0?this.data.btnWidth+i:0,this.setDrawListData(a,e))},touchE:function(t){var a=t.currentTarget.dataset.index,i=this.data.tmpStartx-t.changedTouches[0].clientX,e=this.data[this.listDataName][a];i>=0?e.isDelShow||(i>=this.data.btnWidth/2?(e.right=this.data.btnWidth,e.isDelShow=!0):(e.right=0,e.isDelShow=!1),this.setDrawListData(a,e)):e.isDelShow?(Math.abs(i)>=this.data.btnWidth/2?(e.right=0,e.isDelShow=!1):(e.right=this.data.btnWidth,e.isDelShow=!0),this.setDrawListData(a,e)):(e.right=0,e.isDelShow=!1,this.setDrawListData(a,e)),this.setData({scroll:!0})},deleteItem:function(t){var a=t.currentTarget.dataset.index;this.data[this.listDataName].splice(a,1)},getDelBtnWidth:function(){return 130*wx.getSystemInfoSync().windowWidth/750},deleteInit:function(a){this.listDataName=a,this.data.btnWidth=this.getDelBtnWidth();var i=this.data[a];i&&i.length&&(i.forEach((function(t){t.right=0,t.isDelShow=!1})),this.setData(t({},a,i)))},setDrawListData:function(t,a){var i={},e=this.listDataName;Object.keys(a).forEach((function(s){i["".concat(e,"[").concat(t,"].").concat(s)]=a[s]})),this.setData(i)}};module.exports=function(t){var i=t.data;i.tmpStartx=0,i.tmpStarty=0,i.btnWidth=0,t.listDataName="",Object.keys(a).forEach((function(i){t[i]=a[i]}))};
},{isPage:false,isComponent:false,currentFile:'sub-inner/my-address/draw-delete.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-inner/my-cash-coupons/coupons-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../@babel/runtime/helpers/classCallCheck"),o=require("../../@babel/runtime/helpers/createClass"),u=require("../../api/index.js"),a=e(require("../../utils/business/errorInfoReport.js"));exports.default=function(){function e(t){s(this,e),this.commonParams={source:2,subSource:t,valid:!0},this.couponCountParams=Object.assign({},this.commonParams),this.couponListParams=Object.assign({},this.commonParams,{pageSize:20,pageIndex:1})}var n,i;return o(e,[{key:"getCouponsCount",value:(i=r(t().mark((function e(){var r,s;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,u.couponNum)(this.couponCountParams);case 3:return r=e.sent,s=r.coupon_count,e.abrupt("return",{coupon_count:s});case 8:throw e.prev=8,e.t0=e.catch(0),e.t0;case 11:case"end":return e.stop()}}),e,this,[[0,8]])}))),function(){return i.apply(this,arguments)})},{key:"getCouponList",value:(n=r(t().mark((function e(){var r,s,o,n,i,c,p,l;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,a.default.raptorSetMetric("SGWXCouponListAPIRequest",1,{type:this.couponListParams.subSource}),e.next=4,(0,u.getPoiCouponList)(this.couponListParams);case 4:return r=e.sent,s=r.user_coupon_list,o=r.pageVo,n=o.hasMore,i=o.total,a.default.raptorSetMetric("SGWXCouponListAPIRequestSuccess",1,{type:this.couponListParams.subSource}),this.couponListParams.pageIndex+=1,e.abrupt("return",{user_coupon_list:s,hasMore:n,total:i});case 14:throw e.prev=14,e.t0=e.catch(0),c=e.t0||{},p=c.code,l=c.message,p?a.default.raptorSetMetric("SGWXCouponListAPIRequestFailure",1,{code:p,message:l,type:this.couponListParams.subSource}):a.default.reportErrorInfo("SGWXCouponListAPIReqJsError",e.t0),e.t0;case 19:case"end":return e.stop()}}),e,this,[[0,14]])}))),function(){return n.apply(this,arguments)})}]),e}();
},{isPage:false,isComponent:false,currentFile:'sub-inner/my-cash-coupons/coupons-api.js'});