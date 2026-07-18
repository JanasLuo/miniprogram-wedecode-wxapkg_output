$gwx47_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_16 || [];
function gz$gwx47_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'diners_option']],[3,'length']],[1,0]])
Z([3,'onClickDinersOption'])
Z([a,[3,'preview-row '],[[2,'?:'],[[7],[3,'isFromPop']],[1,'pop-preview-row'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'newVersionPage']],[1,'new-version'],[1,'']]])
Z([[7],[3,'newVersionPage']])
Z([[7],[3,'tableware_settings_info']])
Z([[2,'!'],[[7],[3,'diners_option_value']]])
Z([[9],[[8],'isFromPop',[[7],[3,'isFromPop']]],[[8],'newVersionPage',[[7],[3,'newVersionPage']]]])
Z([3,'jump-btn'])
Z(z[3])
Z([[7],[3,'addressData']])
Z([3,'onDinerOptionChange'])
Z([3,'onDinerConfirm'])
Z([[7],[3,'countSettingTip']])
Z([[7],[3,'dinerPickerIndex']])
Z([[7],[3,'diners_count']])
Z([[7],[3,'dinnerOption']])
Z([[7],[3,'tablewareCountOptions']])
Z(z[10])
Z(z[11])
Z(z[13])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_16=true;
var x=['./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.wxml','../../../template/jumpBtn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_16_1()
var oLN=e_[x[0]].i
_ai(oLN,x[1],e_,x[0],1,1)
var fMN=_v()
_(r,fMN)
if(_oz(z,0,e,s,gg)){fMN.wxVkey=1
var hON=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oPN=_v()
_(hON,oPN)
if(_oz(z,3,e,s,gg)){oPN.wxVkey=1
}
else if(_oz(z,4,e,s,gg)){oPN.wxVkey=2
}
else{oPN.wxVkey=3
var cQN=_v()
_(oPN,cQN)
if(_oz(z,5,e,s,gg)){cQN.wxVkey=1
}
cQN.wxXCkey=1
}
var oRN=_v()
_(hON,oRN)
var lSN=_oz(z,7,e,s,gg)
var aTN=_gd(x[0],lSN,e_,d_)
if(aTN){
var tUN=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oRN.wxXCkey=3
aTN(tUN,tUN,oRN,gg)
gg.f=cur_globalf
}
else _w(lSN,x[0],1,1181)
oPN.wxXCkey=1
_(fMN,hON)
}
var cNN=_v()
_(r,cNN)
if(_oz(z,8,e,s,gg)){cNN.wxVkey=1
var eVN=_mz(z,'tableware-setting',['addressData',9,'bind:change',1,'bind:confirm',2,'countSettingTip',3,'dinerPickerIndex',4,'dinnerCount',5,'dinnerOption',6,'tablewareCountOptions',7],[],e,s,gg)
_(cNN,eVN)
}
else{cNN.wxVkey=2
var bWN=_mz(z,'tableware-picker',['bind:change',17,'bind:confirm',1,'dinerPickerIndex',2,'dinnerOption',3],[],e,s,gg)
_(cNN,bWN)
}
fMN.wxXCkey=1
cNN.wxXCkey=1
cNN.wxXCkey=3
cNN.wxXCkey=3
oLN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.wxml'] = [$gwx47_XC_16, './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.wxml'] = $gwx47_XC_16( './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.js";define("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../../../../waimai-bargain-sub1/adapter/base/baseComponent/index.js")),n=require("../../../utils/getSceneId.js"),a=require("../../../constants.js");(0,i.default)({properties:{tablewareData:{type:Object,value:{},observer:function(e){e&&this.initData(e)}},addressData:{type:Object,value:null},isFromPop:{type:Boolean,value:!1},descInfo:{type:String,value:""},newVersionPage:{type:Boolean,value:!1},countSettingTip:{type:String,value:""},maxCount:{type:Number,value:2}},attached:function(){this.firstInitData=!1},data:{default_tableware_tip:"",tableware_advocate_tip:"",diners_option:[],tableware_settings_info:null,diners_option_value:"",diners_count:0,diner_settings_opt:null,dinerPickerIndex:[0],dinnerOption:{show:!1,tableware_advocate_tip:""},tablewareTip:{text:"您未选餐具喔",type:"empty"},tablewareCountOptions:[]},methods:{initData:function(){var e,i=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=n.tableware_settings_info,s=n.diners_option,o=this.data,r=o.diner_settings_opt,d=o.dinerPickerIndex,_=o.newVersionPage,l=o.tablewareCountOptions,c=o.maxCount,p=o.addressData,u=!1,b=null==p||null===(e=p.address_info)||void 0===e?void 0:e.id;b!==this.lastAddressId&&(u=!0),this.lastAddressId=b;var h=this.data,f=h.diners_option_value,v=h.diners_count,g=a||{},w=g.settings_options,D=(w||[]).find((function(e){return 1===e.is_selected})),m=(s||[]).find((function(e){return 1===e.default_select})),O=this.data.tablewareTip;if(_){m={count:88,description:"商家按餐量提供"},l=[];for(var x=1;x<=c;x++)l.push({count:x,description:"".concat(x,"份")});r=D||null,D?101===D.code?(d=[0],f=u?m.description:f||m.description,v=u?m.count:v||m.count,O.text="已选需要餐具",O.type="normal"):102===D.code&&(O.text="已选无需餐具",O.type="highlight",f="已选无需餐具",v=99):(O.text="您未选餐具喔",O.type="empty",f="",v=0)}else D?(102===D.code&&(d=[0]),r=D):!a&&m&&(f=f||m.description,v=v||m.count);this.setData(t(t({},n),{},{diner_settings_opt:r,dinerPickerIndex:d,diners_option_value:f,diners_count:v,tablewareTip:O,tablewareCountOptions:l}),(function(){i.setFormData()}))},setFormData:function(){var e=this.data,i=e.diner_settings_opt,n=void 0===i?{}:i,s=e.tableware_settings_info,o=void 0===s?{}:s,r=e.diners_count,d=void 0===r?0:r,_=n||{},l=_.is_selected,c=_.code,p={diners_count:d,tableware_settings_id:null==o?void 0:o.settings_id,tableware_setting_selected:1===l?c:-1},u=this.$base.getObserverData(a.OBSERVER_KEY.FORM_DATA_CHANGE)||{};this.$base.setObserverData(a.OBSERVER_KEY.FORM_DATA_CHANGE,t(t({},u),{},{tableware:p}))},validate:function(){var e=this.data,t=e.diners_option_value,i=e.tableware_settings_info,n=e.diner_settings_opt;return!i||t||n&&0!==n.is_selected?{ok:!0}:(this.onClickDinersOption(),{ok:!1})},onDinerOptionChange:function(e){var t=this,i=e.detail,n=this.data.descInfo,a=i.description,s=i.count,o=n&&99!==s?n.replace("$$desc$$",a):a;this.setData({diners_option_value:o,diners_count:s},(function(){t.setFormData()}))},onDinerConfirm:function(e){var t=this,i=e.detail,n=this.data,a=n.descInfo,s=n.tablewareTip,o=n.newVersionPage,r=i.item,d=i.setting_opts,_=i.dinerPickerIndex,l=a&&99!==r.count?a.replace("$$desc$$",r.description):r.description,c=r.count;if(o){var p=(d||{}).code;101===p?(s.text="已选需要餐具",s.type="normal"):102===p&&(s.text="已选无需餐具",s.type="highlight",c=99)}this.setData({diners_option_value:l,diners_count:c,dinerPickerIndex:_,diner_settings_opt:d,tablewareTip:s},(function(){t.setFormData()}))},onClickDinersOption:function(){var e=this.data,t=e.tableware_advocate_tip,i=e.diners_option,s=e.tableware_settings_info,o=e.diner_settings_opt;if(e.isFromPop){var r=this.$base.getObserverData(a.SHARE_DATA.REPORT_COMMON_DATA)||{},d=r.sc_spu_id,_=r.poi_id,l=r.channel_id,c=r.is_buffetcar,p=this.$base.getObserverData(a.OBSERVER_KEY.COMMON_DATA)||{},u=(0,n.getSceneIdFromFlow)(p),b=p.logCid;this.$base.lxmc("b_waimai_9x6lkfa1_mc",b,{sc_spu_id:d,poi_id:_,channel_id:l,is_buffetcar:c,scene_id:u})}this.setData({dinnerOption:{show:!0,tableware_advocate_tip:t,diners_option:i,tableware_settings_info:s,setting_opts:o}})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.js'});require("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/cautionAndTabware/tableware/index.js");