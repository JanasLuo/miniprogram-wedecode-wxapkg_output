$gwx67_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_41 || [];
function gz$gwx67_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'prescription-container'])
Z([[7],[3,'needWeight']])
Z([[7],[3,'mecdication']])
Z([3,'index'])
Z([3,'onChangeParams'])
Z([3,'diagnose-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[7],[3,'isFemale']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_41=true;
var x=['./waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_41_1()
var o4X=_n('view')
_rz(z,o4X,'class',0,e,s,gg)
var f5X=_v()
_(o4X,f5X)
if(_oz(z,1,e,s,gg)){f5X.wxVkey=1
}
var c6X=_v()
_(o4X,c6X)
var h7X=function(c9X,o8X,o0X,gg){
var aBY=_mz(z,'form-item',['bindformchange',4,'class',1,'formItem',2,'index',3,'isFamle',4],[],c9X,o8X,gg)
_(o0X,aBY)
return o0X
}
c6X.wxXCkey=4
_2z(z,2,h7X,e,s,gg,c6X,'item','index','index')
f5X.wxXCkey=1
_(r,o4X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.wxml'] = [$gwx67_XC_41, './waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.wxml'] = $gwx67_XC_41( './waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.js";define("waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../waimai-mt/mt-app-adaptor.js"),e=t.Component,a=t.wx,i=/^(\d{18}|\d{17}x)$/,n=/^\d{1,3}(\.\d{1,2})?$/;e({properties:{userInfo:{type:Object,value:{},observer:function(t){this.initUserInfo(t)}},modal:{type:String,value:"create",observer:function(t){"edit"===t&&this.setData({isEdit:!0})}},mecdicationInfo:{type:Array,value:[],observer:function(t){t.forEach((function(t){t.default_check=-1===t.default_check?t.default_check:Number(!t.default_check)})),this.originalData=t,this.setData({mecdication:t})}}},data:{isFemale:!1,needWeight:!1},methods:{onInputIdCard:function(t){var e=t.detail.value,a=this.getAge(e),i=a>=0&&a<14;this.setData({identity_card_no:e,needWeight:i,isFemale:this.isFemale(e)})},onInputWeight:function(t){var e=t.detail.value;this.setData({weight:e})},onInputName:function(t){var e=t.detail.value;this.setData({name:e})},getAge:function(t){if(i.test(t)){var e=parseInt(t.substring(6,10),10),a=parseInt(t.substring(10,12),10),n=parseInt(t.substring(12,14),10),s=new Date,r=s.getMonth()+1,o=s.getDay(),u=s.getFullYear()-e;return(r<a||r===a&&o<n)&&u--,u}return-1},isFemale:function(t){return!!i.test(t)&&parseInt(t.substr(16,1),10)%2==0},onChangeParams:function(t){var e=t.detail,a=e.index,i=e.formData;this.originalData[a]=i},testUserInfo:function(){return this.data.name?i.test(this.data.identity_card_no)?!(this.data.needWeight&&!n.test(this.data.weight)&&(a.showToast({title:"请填写正确体重信息",icon:"none"}),1)):(a.showToast({title:"请填写正确身份证号信息",icon:"none"}),!1):(a.showToast({title:"请填写正确用药人姓名",icon:"none"}),!1)},onSubmit:function(){var t=this.originalData,e={};if(!this.testUserInfo())return null;for(var i="",n=0;n<t.length;n++){var s=t[n],r=s.widget_type,o=s.parameter,u=s.default_check,c=s.default_value,d=s.check_box_text,h=s.check_box_radio_option,l=s.no_input_toast,f=(s.title,s.required);if(1===r){if(e[o]=c,!c&&f){i=l;break}}else if(2===r){if(-1===u&&f){if(i=l||"请选择关联疾病","is_pregnancy"!==o||this.data.isFemale)break;i=""}if(d){var _=this.getCheckBoxParams(d),g=d.parameter,m=d.default_value,p=d.type,v=d.no_input_toast,b=(d.illness_tags,d.required);if(0===u&&b){if(0===p&&!m){i=v||"请选择关联疾病";break}if(1===p&&0===_[g].length){i=v||"请选择关联疾病";break}}Object.assign(e,_)}if(h){var k=h.parameter,w=h.required,y=h.options,D=h.no_input_toast;if(w&&0===u&&0===y[0].default_check){i=D||"请选择关联疾病";break}e[k]=y[0].default_check}e[o]=-1===u?u:Number(!u)}}if(i)return a.showToast({title:i,icon:"none"}),null;var I={weight:this.data.weight,identity_card_no:this.data.identity_card_no,name:this.data.name};return Object.assign(e,I),e},getCheckBoxParams:function(t){var e={},a=t.parameter,i=t.default_value,n=t.type,s=t.illness_tags;switch(n){case 0:e[a]=i;break;case 1:var r=[];s.forEach((function(t){t.selected&&r.push(t.illness_info.illness_id)})),e[a]=r}return e},initSubmitData:function(){this.Data={}},initUserInfo:function(t){var e=t.weight,a=t.identity_card_no,i=t.name,n=this.getAge(a),s=0<=n&&n<14;this.setData({identity_card_no:a,weight:e,needWeight:s,name:i,isFemale:this.isFemale(a)})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.js'});require("waimai-mt-sub-2/packages/preview2/prescription/components/medication-information/index.js");