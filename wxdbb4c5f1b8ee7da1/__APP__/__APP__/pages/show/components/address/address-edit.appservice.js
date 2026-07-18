$gwx_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_61 || [];
function gz$gwx_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowRegionPicker']])
Z([[7],[3,'isShowPoiPicker']])
Z([3,'closePoiselect'])
Z([3,'setSelectAddress'])
Z([[7],[3,'selectedCityName']])
Z([[7],[3,'hasMarginTop']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_61=true;
var x=['./pages/show/components/address/address-edit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_61_1()
var a4CB=_n('view')
var t5CB=_v()
_(a4CB,t5CB)
if(_oz(z,0,e,s,gg)){t5CB.wxVkey=1
}
var e6CB=_v()
_(a4CB,e6CB)
if(_oz(z,1,e,s,gg)){e6CB.wxVkey=1
var b7CB=_mz(z,'poi-select',['bind:close',2,'bind:selectAddress',1,'cityName',2,'hasMarginTop',3],[],e,s,gg)
_(e6CB,b7CB)
}
t5CB.wxXCkey=1
e6CB.wxXCkey=1
e6CB.wxXCkey=3
_(r,a4CB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/address/address-edit.wxml'] = [$gwx_XC_61, './pages/show/components/address/address-edit.wxml'];else __wxAppCode__['pages/show/components/address/address-edit.wxml'] = $gwx_XC_61( './pages/show/components/address/address-edit.wxml' );
	;__wxRoute = "pages/show/components/address/address-edit";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/address/address-edit.js";define("pages/show/components/address/address-edit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(e[n]=i[n])}return e},t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var i=[],n=!0,r=!1,o=void 0;try{for(var a,s=e[Symbol.iterator]();!(n=(a=s.next()).done)&&(i.push(a.value),!t||i.length!==t);n=!0);}catch(e){r=!0,o=e}finally{try{!n&&s.return&&s.return()}finally{if(r)throw o}}return i}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=getApp(),n=["110000","310000","120000","500000"],r=[0,0],o=/([\uE000-\uF8FF]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDDFF])/g,a={recipientName:{reg:/^.{2,50}$/,required:!0,tips:"姓名限制在2-50个字符，请重新输入"},recipientMobileNo:{reg:/^1\d{10}$/,required:!0,tips:"亲~ 手机号须是1开头的11位数字~"},houseNumber:{reg:/^.{0,200}$/,required:!0,tips:"亲~ 请正确填写您的门牌号哦~"}};Component({properties:{info:{type:Object,value:{},observer:function(){this.formInput()}},hasMarginTop:{type:Boolean,value:!0}},data:{isShowRegionPicker:!1,region:{},picker:r,regionText:"",provinceList:[],cityList:[],input:{inputName:"",inputTel:"",inputAddress:"",submitable:!1},poiSelected:{},isShowPoiPicker:!1,selectedCityName:"",confirmProvince:{},confirmCity:{}},attached:function(){this.init()},methods:{init:function(){this.getRegions(),this.formInput()},formInput:function(){if(this.data.info){var e=this.data.info,t=e.recipientName,i=void 0===t?"":t,n=e.recipientMobileNo,r=void 0===n?"":n,o=e.poiName,a=e.poiId,s=e.poiAddress,c=e.houseNumber,u={poiName:o,poiId:a,poiAddress:s,houseNumber:c,qqDistrictRegionCode:e.qqDistrictRegionCode,qqCityName:e.qqCityName||"",qqDistrictName:e.qqDistrictName||""};this.setData({"input.inputName":i,"input.inputTel":r,"input.inputAddress":c,"input.submitable":!!(c&&r&&i),poiSelected:u})}},showPicker:function(){this.buildPickerContent(this.data.picker),this.setData({isShowRegionPicker:!0})},closePicker:function(){this.setData({isShowRegionPicker:!1,picker:this.data.picker||r})},onLocalityTap:function(){this.showPicker()},onAddressTap:function(){this.data.selectedCityName?(this.setData({isShowPoiPicker:!0}),this.triggerEvent("closeNavigationBack")):wx.showToast({title:"请先选择省市",icon:"none"})},closePoiselect:function(){this.setData({isShowPoiPicker:!1}),this.triggerEvent("showNavigationBack")},setSelectAddress:function(e){this.setData({poiSelected:e.detail},(function(){this.closePoiselect(),this.checkSubmitable()}))},onRegionTap:function(e){var t=e.detail.value;this.buildPickerContent(t)},echoRegionText:function(e){var t=this.data,i=t.selectedProvince,r=t.selectedCity,o=i.text+" "+r.text;n.includes(i.value)&&(o=r.text),e?this.setData({regionText:o,selectedCityName:this.data.selectedCity.text}):this.setData({regionText:o,selectedCityName:this.data.selectedCity.text,poiSelected:{}}),this.setData({confirmProvince:i,confirmCity:r}),this.checkSubmitable()},onPickerConfirmTap:function(){this.echoRegionText(),this.closePicker()},onPickerCancelTap:function(){this.closePicker()},getRegions:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function n(r,o){try{var a=t[r](o),s=a.value}catch(e){return void i(e)}if(!a.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function t(){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.request().config("loading",1).get("/maoyansh/myshow/ajax/region/allRegion").query({sellChannel:7,wxOpenId:i.$user.openId,token:i.$user.token}).end().then((function(e){return e.body.data||{}})).catch((function(e){return{}}));case 2:if(!(n=t.sent)||n.province){t.next=5;break}return t.abrupt("return");case 5:e.setData({region:n},(function(){e.data.info&&(e.rebuildPicker(),e.buildPickerContent(e.data.picker))}));case 6:case"end":return t.stop()}}),t,e)})))()},buildPickerContent:function(e,i){var r=t(e,2),o=r[0],a=void 0===o?0:o,s=r[1],c=void 0===s?0:s,u=t(this.data.picker,2),d=u[0];u[1],a!==d&&(c=0);var h,l,p=this.data.region,f=p.province||[],v=p.province[a];l=((h=n.includes(v.value)?[v]:p.city[v.value])||[])[c]||{},this.setData({selectedProvince:v,selectedCity:l,provinceList:f,cityList:h,picker:[a,c]},i)},rebuildPicker:function(){var e=this,t=this.data.info,i=t.provinceRegionCode,r=t.cityRegionCode;if(i||r){var o,a=this.data.region,s=a.province,c=a.city,u=this.findPicker("provinceRegionCode",s);o=n.includes(i)?0:this.findPicker("cityRegionCode",c[i]),this.setData({picker:[u,o]},(function(){e.buildPickerContent(e.data.picker,(function(){return e.echoRegionText(!0)}))}))}},findPicker:function(e,t){var i=this;return t.findIndex((function(t){return t.value===i.data.info[e]}))},onFormSubmit:function(t){var n=this,r=t.detail.value,o=r.recipientName.replace(/\s+/g,"");if(o.length<2||o.length>50)return wx.showToast({title:"姓名限制在2-50个字符，请重新输入",icon:"none"}),!1;if(this.validateFromData(r)){var a=this.data,s=a.confirmProvince,c=a.confirmCity,u=Object.assign({},this.data.info,r,{provinceName:s.text,provinceRegionCode:s.value,cityName:c.text,cityRegionCode:c.value,isDefault:r.isDefault?1:0}),d=this.data.poiSelected;i.request().config("loading",1).post("/myshow/ajax/tx/V2/address/saveAddress").host("showApi").query(e({},u,d,{poiCategory:d.poiCategory||"",houseNumber:u.houseNumber})).end().then((function(e){return e.body})).then((function(e){var t=(e.data,e.code),i=e.msg;200!==t?n.triggerEvent("submitError",i):n.triggerEvent("submitSuccess",i)})).catch((function(e){}))}},validateFromData:function(e){try{return Object.keys(e).forEach((function(t){var i=a[t];if(i){var n=e[t];if("function"==typeof n.trim&&(n=n.trim()),(i.required||!i.required&&""!==n)&&!i.reg.test(n))throw new Error(i.tips)}})),!0}catch(e){return wx.showToast({title:e.message,icon:"none"}),!1}},onNameInput:function(e){var t=e.detail.value;return this.setData({"input.inputName":t},this.checkSubmitable),t},onTelInput:function(e){var t=e.detail.value;this.setData({"input.inputTel":t},this.checkSubmitable)},onAddressInput:function(e){var t=e.detail.value;t.length>=30&&wx.showToast({title:"门牌号最多为30个字",icon:"none"});var i=t.replace(o,"");return this.setData({"input.inputAddress":i},this.checkSubmitable),i},checkSubmitable:function(){var e=this.data.input,t=e.inputName,i=(e.inputAddress,e.inputTel);this.setData({"input.submitable":!!(t&&i&&this.data.regionText&&this.data.poiSelected.poiId)})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/address/address-edit.js'});require("pages/show/components/address/address-edit.js");