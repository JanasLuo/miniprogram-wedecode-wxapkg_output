$gwx76_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_3 || [];
function gz$gwx76_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClickCancel'])
Z([3,'handleClickConfirm'])
Z([3,'width: 575rpx'])
Z([[7],[3,'show']])
Z([[7],[3,'slotOption']])
Z([[7],[3,'textCancel']])
Z([[7],[3,'textOk']])
Z([3,'body'])
Z([3,'guardian-form'])
Z([3,'clearInput'])
Z([3,'clear-input'])
Z([3,'guardian.name'])
Z([[2,'==='],[[6],[[6],[[7],[3,'guardian']],[3,'name']],[3,'length']],[1,0]])
Z([3,'https://p0.meituan.net/travelcube/5ce39677257791c4da0de1d0b3dd0445904.png'])
Z(z[9])
Z(z[10])
Z([3,'guardian.cardnum'])
Z([[2,'==='],[[6],[[6],[[7],[3,'guardian']],[3,'cardnum']],[3,'length']],[1,0]])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_3=true;
var x=['./flight/components/guardian-modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_3_1()
var o4=_mz(z,'modal',['bind:click-cancel',0,'bind:click-confirm',1,'modalStyle',1,'show',2,'slotOption',3,'textCancel',4,'textOk',5],[],e,s,gg)
var x5=_n('view')
_rz(z,x5,'slot',7,e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',8,e,s,gg)
var f7=_mz(z,'image',['bindtap',9,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(o6,f7)
var c8=_mz(z,'image',['bindtap',14,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(o6,c8)
_(x5,o6)
_(o4,x5)
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/guardian-modal/modal.wxml'] = [$gwx76_XC_3, './flight/components/guardian-modal/modal.wxml'];else __wxAppCode__['flight/components/guardian-modal/modal.wxml'] = $gwx76_XC_3( './flight/components/guardian-modal/modal.wxml' );
	;__wxRoute = "flight/components/guardian-modal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/guardian-modal/modal.js";define("flight/components/guardian-modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),a=e(require("../../common/utils")),r=e(require("../../common/request/request")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),i=getApp();Component({properties:{show:{type:Boolean,value:!1},title:{type:String,value:""},textCancel:{type:String,value:""},textOk:{type:String,value:""},text:{type:String,value:""},requestValue:{type:Object,value:{}}},data:{slotOption:{body:!0},guardian:{},nameError:"",cardnumError:""},methods:{handleClickCancel:function(){this.triggerEvent("click-cancel")},handleClickConfirm:function(){this.validation()&&this.addGuardian()},addGuardian:function(){var e=this,t={cardtype:0,cardnum:this.data.guardian.cardnum,name:this.data.guardian.name},a=JSON.stringify(t),u={flightDate:this.data.requestValue.flightDate,passengerCardId:this.data.requestValue.passengerCardId,guardian:a},d={appId:i.globalData.appid,versionName:"8.0",userId:i.globalData.userId,deviceId:i.globalData.uuid,category:i.globalData.sysInfo.platform};(0,r.default)("addGuardian",{data:u,dataType:"application/x-www-form-urlencoded; charset=utf-8",query:d,method:"POST",extractData:!1,showLoading:!1,showCodeError:!1}).then((function(t){t.data;var a=t.apicode;switch(Number(a)){case 1e4:e.triggerEvent("click-confirm");break;default:var r=t.msg?t.msg:"实名认证失败, 请稍后再试";n.showToast({icon:"none",title:r})}})).catch((function(){n.showToast({icon:"none",title:"实名认证失败, 请重试"})}))},validation:function(){var e=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return 0===e.length?"监护人姓名不能为空":/^[\u2E80-\u9FFF]+$/.test(e.toUpperCase())?0===e.indexOf("VIP")||0===e.indexOf("VVIP")?"姓名不能以“vip”“vvip”开头":0===e.indexOf("/")||e.lastIndexOf("/")===e.length-1?"姓名不能以“/”开头或结尾":e.length>20?"姓名超过了20个汉字":"":"请输入中文"}(this.data.guardian.name),t=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(0===e.length)return"身份证号码不能为空";if(18!==e.length)return"身份证号码长度错误";if(a.default.test(e,"hasChinese"))return"身份证中不能含有中文";if(!a.default.test(e,"number")){var t=e.replace(/x$/,"");if(t=t.replace(/X$/,""),!a.default.test(t,"number"))return"身份证中有不能识别的字符"}return a.default.test(e,"personId")?"":"身份证号码格式错误，请仔细校对"}(this.data.guardian.cardnum);return this.setData({nameError:e}),this.setData({cardnumError:t}),!e&&!t},handleInput:function(e){var a=e.target.dataset.key,r=e.detail.value;this.setData(t({},a,r))},clearInput:function(e){var t={};t[e.target.dataset.key]="",this.setData(t)},clearCardNumError:function(){this.setData({cardnumError:""})},clearNameError:function(){this.setData({nameError:""})}}});
},{isPage:false,isComponent:true,currentFile:'flight/components/guardian-modal/modal.js'});require("flight/components/guardian-modal/modal.js");