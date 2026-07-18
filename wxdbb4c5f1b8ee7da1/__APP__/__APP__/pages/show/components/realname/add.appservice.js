$gwx_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_105 || [];
function gz$gwx_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formSubmit'])
Z([[7],[3,'idTypePickerShow']])
Z([[7],[3,'idTypeList']])
Z([3,'closeCertificateModal'])
Z([[7],[3,'realNameInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_105=true;
var x=['./pages/show/components/realname/add.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_105_1()
var bKKB=_n('view')
var xMKB=_n('form')
_rz(z,xMKB,'bindsubmit',0,e,s,gg)
var oNKB=_n('real-name-protocol')
_(xMKB,oNKB)
_(bKKB,xMKB)
var oLKB=_v()
_(bKKB,oLKB)
if(_oz(z,1,e,s,gg)){oLKB.wxVkey=1
var fOKB=_v()
_(oLKB,fOKB)
if(_oz(z,2,e,s,gg)){fOKB.wxVkey=1
}
fOKB.wxXCkey=1
}
var cPKB=_mz(z,'certificate-notice',['bind:closeCertificateModal',3,'realNameInfo',1],[],e,s,gg)
_(bKKB,cPKB)
oLKB.wxXCkey=1
_(r,bKKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/realname/add.wxml'] = [$gwx_XC_105, './pages/show/components/realname/add.wxml'];else __wxAppCode__['pages/show/components/realname/add.wxml'] = $gwx_XC_105( './pages/show/components/realname/add.wxml' );
	;__wxRoute = "pages/show/components/realname/add";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/realname/add.js";define("pages/show/components/realname/add.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},t=require("../../../../scripts/store"),i=getApp(),a={userName:{reg:/^.{2,50}$/,required:!0,tips:"姓名限制在2-50个字符，请重新输入"},idNumber:{identity:{reg:/^(\d{15}|\d{18}|\d{17}(\d|X|x))$/,required:!0,tips:"请填写正确的证件号码"},passport:{reg:/^([a-zA-z]|[0-9]){5,15}$/,required:!0,tips:"请填写正确的证件号码"},macau:{reg:/^([A-Z]\d{6,11}(\d))$/,required:!0,tips:"请填写正确的证件号码"},taiwan:{reg:/^[a-zA-Z0-9]{8,15}$/,required:!0,tips:"亲请填写正确的证件号码"},aliens:{reg:/^9\d{16}[0-9xX]$|^[a-zA-Z]{3}\d{12}$/,required:!0,tips:"请填写正确的证件号码"},hk:{reg:/^(810000|820000|830000)\d{11}[0-9xX]$/,required:!0,tips:"请填写正确的证件号码"}}};Component({properties:{projectId:{type:String,value:""}},data:{PREFIX:"https://wx.maoyan.com/maoyansh/myshow/ajax",userName:"",idNumber:"",disabled:!0,switched:!1,idTypeList:null,idType:1,status:1,pick:[0],idTypeName:"身份证",idTypePickerShow:!1,realNameInfo:[]},created:function(){},ready:function(){this.initEditInfo(),this.getIdType()},methods:{initEditInfo:function(){var i=t.get("_realname_edit_info");i&&this.setData(e({},i,{disabled:!1,switched:i.default,editInfo:i}))},formSubmit:function(e){var t=this;if("true"===wx.getStorageSync("REALNAMENOTICECHECKBOX")){var i=e.detail.value,r=void 0,s=void 0,d=void 0,n=this.data.idType;try{Object.keys(i).forEach((function(e){switch(e){case"idNumber":r=a[e],s=i[e].trim(),d=t.getRegexByIdType(n);break;default:r=a[e],s=i[e].trim(),d=r.reg}if((r.required||!r.required&&""!==s)&&!d.test(s))throw new Error(r.tips)}))}catch(e){return this.triggerEvent("submitError",e.message),!1}this.saveRealNameUser(i)}else wx.showToast({title:"请先勾选同意后再确定",icon:"none"})},getRegexByIdType:function(e){var t=void 0;return 1==e?t=a.idNumber.identity:2==e?t=a.idNumber.passport:3==e?t=a.idNumber.macau:4==e?t=a.idNumber.taiwan:6==e?t=a.idNumber.aliens:7==e&&(t=a.idNumber.hk),t.reg},saveRealNameUser:function(t){var a=this,r=t.userName.trim();if(r.length<2||r.length>50)return this.showTip("姓名限制在2-50个字符，请重新输入");var s=this.data,d=(s.PREFIX,s.projectId),n={id:this.data.id?this.data.id:0,idType:this.data.idType,idTypeName:this.data.idTypeName,userName:r,idNumber:t.idNumber,default:this.data.switched,idNumberDisplay:t.idNumber,userNameDisplay:t.userName,status:this.data.status,regionName:"",projectId:d};i.request().post("/myshow/ajax/tx/realName/saveRealNameUser").host("showApi").send(e({},n)).end().then((function(e){return e.body})).then((function(e){var t=e.code,i=e.data,r=e.msg;if(200!==t){var s=(e.attrMaps||{}).realNameInfo||[];1811===e.code&&s.length?a.setData({realNameInfo:s}):a.triggerEvent("submitError",r)}else n.id=i,a.triggerEvent("submitSuccess",n)})).catch((function(e){}))},handleChange:function(e){var t=e.currentTarget.id,i=e.detail.value;"idNumber"===t&&(i=i.trim()),this.setData(function(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}({},t,i));var a=!this.inputValidate();this.setData({disabled:a})},inputValidate:function(e,t){var i=this.data,r=i.userName,s=i.idNumber,d=i.idType,n=this.getRegexByIdType(d).test(s),u=a.userName.reg.test(r);return n&&u},handleSwitch:function(e){this.setData({switched:!this.data.switched})},onPickerConfirmTap:function(){var e,t=this.data,i=t.idNumber,a=t.idTypeList,r=t.pick,s=a[r].id;e=!i||!this.getRegexByIdType(s).test(i),this.setData({idTypePickerShow:!1,idType:s,idTypeName:a[r].typeName,disabled:e})},onPickerCancelTap:function(){this.setData({idTypePickerShow:!1})},selectIdType:function(){if(!this.data.editInfo){var e=this.data,t=e.idType,i=e.idTypeList;this.setData({idTypePickerShow:!0,pick:[i.findIndex((function(e){return e.id===t}))]})}},changePicker:function(e){if(e&&e.detail){var t=e.detail.value;this.setData({idTypePickerShow:!0,pick:[t]})}},getIdType:function(){var e=this;i.request().post("/myshow/ajax/tx/realName/queryIdType").host("showApi").end().then((function(e){return e.body})).then((function(t){var i=t.code,a=t.data;if(t.msg,200===i){var r=a.filter((function(e){return 5!==e.id}));e.setData({idTypeList:r})}})).catch((function(e){}))},closeCertificateModal:function(){this.setData({realNameInfo:[]})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/realname/add.js'});require("pages/show/components/realname/add.js");