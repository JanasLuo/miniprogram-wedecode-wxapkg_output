$gwx14_XC_115=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_115 || [];
function gz$gwx14_XC_115_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_115_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_115_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_115_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'type-collection'])
Z([[7],[3,'configList']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'errText']])
Z([[7],[3,'isShowYMDPicker']])
Z([[7],[3,'isRadioPicker']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_115_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_115_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_115=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_115=true;
var x=['./pages/showsubs/order/playInfo.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_115_1()
var tGMB=e_[x[0]].j
var eHMB=_n('view')
_rz(z,eHMB,'class',0,e,s,gg)
var xKMB=_v()
_(eHMB,xKMB)
var oLMB=function(cNMB,fMMB,hOMB,gg){
var cQMB=_v()
_(hOMB,cQMB)
if(_oz(z,3,cNMB,fMMB,gg)){cQMB.wxVkey=1
}
cQMB.wxXCkey=1
return hOMB
}
xKMB.wxXCkey=2
_2z(z,1,oLMB,e,s,gg,xKMB,'item','index','{{index}}')
var bIMB=_v()
_(eHMB,bIMB)
if(_oz(z,4,e,s,gg)){bIMB.wxVkey=1
}
var oJMB=_v()
_(eHMB,oJMB)
if(_oz(z,5,e,s,gg)){oJMB.wxVkey=1
var oRMB=_n('v-mask')
_(oJMB,oRMB)
}
bIMB.wxXCkey=1
oJMB.wxXCkey=1
oJMB.wxXCkey=3
_(r,eHMB)
_ic(x[1],e_,x[0],e,s,r,gg);
tGMB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_115";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_115();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/playInfo.wxml'] = [$gwx14_XC_115, './pages/showsubs/order/playInfo.wxml'];else __wxAppCode__['pages/showsubs/order/playInfo.wxml'] = $gwx14_XC_115( './pages/showsubs/order/playInfo.wxml' );
	;__wxRoute = "pages/showsubs/order/playInfo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/playInfo.js";define("pages/showsubs/order/playInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),e=require("../../../scripts/store");t.MoviePage({data:{isShowYMDPicker:!1,yearList:[],monthList:[],dayList:[],ymdIndex:0,radioIndex:0,radioName:"",radioId:"",year:2019,month:1,day:1,isRadioPicker:!1,ymd:[0,0,0],detailList:[],playerConfig:{}||null,configList:[],saveButton:!1},onLoad:function(t){var a=t.optionsStr,i=JSON.parse(a),n=i.collectionId,o=i.ticketClassId,r=i.contestantInstanceId,s=void 0===r?"":r,c=i.playerIndex,d=void 0===c?null:c;s&&wx.setNavigationBarTitle({title:"编辑相关信息"}),this.getPlayerConfig(n,s);for(var l=[],u=[],f=[],m=(new Date).getFullYear();m>1900;m--)l.push({text:m});for(var h=1;h<=12;h++)u.push({text:h});for(var y=1;y<=31;y++)f.push({text:y});var v=e.get("player_collection")||{};this.setData({yearList:l,monthList:u,dayList:f,playerIndex:d,collectionId:n,ticketClassId:o,playerInfoStore:v,originOptions:JSON.parse(a),contestantInstanceId:s})},onYMDTap:function(t){var e=t.detail.value,a=this.data,i=a.yearList,n=a.monthList,o=a.dayList;this.setData({year:i[e[0]].text,month:n[e[1]].text,day:o[e[2]].text})},onPickerCancelTap:function(){this.setData({isShowYMDPicker:!1})},onSessionItemClick:function(t){var e=this,a=t.currentTarget.dataset,i=a.radioName,n=a.codeName,o=a.id,r=this.data,s=r.configList,c=r.radioIndex;this.setData({radioName:i,radioId:o},(function(){setTimeout((function(){s[c].itemValue=i,n&&(s[c].detailId=+n),e.setData({configList:s,radioName:"",radioId:"",isRadioPicker:!1}),e.checkItem()}),700)}))},onSessionCloseClick:function(){this.setData({isRadioPicker:!1})},onPickerConfirmTap:function(t){var e=this.data,a=e.configList,i=e.ymdIndex,n=e.year,o=e.month,r=e.day;a[i].itemValue=n+"-"+o+"-"+r,this.setData({configList:a,isShowYMDPicker:!1}),this.checkItem()},getPlayerConfig:function(e,a){var i=this;return t.request().post("https://wx.maoyan.com/maoyansh/myshow/ajax/enrollActivity/contestant/queryItem").query({token:t.$user.token,sellChannel:7,collectionId:e,contestantInstanceId:a}).config("loading",1).end().then((function(t){return t.body})).then((function(t){var e=t.data,a=t.code,n=t.msg;if(200===a){var o=e.collectionId,r=e.itemList,s=e.memo;r.map((function(t){return"13"!==t.codeName&&"19"!==t.codeName||(t.numLimit="30"),t})),i.setData({playerConfig:e,collectionId:o,configList:r,memo:s},(function(){i.checkItem()}))}else wx.showToast({title:n,icon:"none"})}))},changePlayerItem:function(t){var e=t.target.dataset,a=e.item,i=e.index,n=(a.itemName,a.type),o=a.detailList;3===n?this.setData({detailList:o,isRadioPicker:!0,radioIndex:i}):6===n&&this.setData({isShowYMDPicker:!0,ymdIndex:i,year:(new Date).getFullYear(),month:1,day:1})},onInput:function(t){var e=t.target.dataset,a=e.item,i=e.index,n=t.detail.value;if(1===a.type){var o=this.data.configList;o[i].itemValue=n.trim(),this.setData({configList:o}),this.checkItem()}},clearInfo:function(){var t=this.data.configList;t.forEach((function(t){t.itemValue=null})),this.setData({configList:t,saveButton:!1})},save:function(){var a=this.data,i=a.saveButton,n=a.playerIndex;if(i){var o=this.data,r=o.collectionId,s=o.configList,c=o.playerInfoStore.playerConfig,d=void 0===c?{}:c,l=o.originOptions,u=o.contestantInstanceId;if(this.checkSubmit(s)){var f=JSON.parse(JSON.stringify(s)).map((function(t){return delete t.type,delete t.value,delete t.detailList,delete t.numLimit,delete t.errText,t}));t.request().post("https://wx.maoyan.com/maoyansh/myshow/ajax/enrollActivity/contestant/save").query({token:t.$user.token,sellChannel:7}).header({"content-type":"application/json"}).send({contestantInstanceId:u,collectionId:r,itemList:f}).end().then((function(t){return t.body})).then((function(t){var a=t.data,i=t.code,o=t.msg;if(200===i){var c=s.find((function(t){return"13"===t.codeName}))||{};d[r]={name:c.itemValue,contestantInstanceId:u||a,playerIndex:n},e.set("player_collection",{playerConfig:d}),Object.keys(l).map((function(t,e,a){return t+"="+l[t]})).join("&"),wx.navigateBack({delta:1})}else wx.showToast({title:o,icon:"none"})}))}}},checkSubmit:function(t){var e=!0,a=t.find((function(t){return"11"===t.codeName})),i=t.filter((function(t){return"16"===t.codeName||"20"===t.codeName})),n=t.filter((function(t){return"13"===t.codeName||"19"===t.codeName}));if(a){var o=t.find((function(t){return"12"===t.codeName}));o&&(o.errText="",1101!==a.detailId||/[0-9]{17}[0-9Xx]/.test(o.itemValue)||(o.errText="您的身份证填写有误",e=!1),1102!==a.detailId||/^([a-zA-z]|[0-9]){5,15}$/.test(o.itemValue)||(o.errText="您的护照填写有误",e=!1),1103!==a.detailId||/^([A-Z]\d{6,11}(\d))$/.test(o.itemValue)||(o.errText="您的港澳通行证填写有误",e=!1),1104!==a.detailId||/^[a-zA-Z0-9]{8,15}$/.test(o.itemValue)||(o.errText="您的台胞证填写有误",e=!1))}if(i&&i.length){var r=!0,s=!1,c=void 0;try{for(var d,l=i[Symbol.iterator]();!(r=(d=l.next()).done);r=!0){var u=d.value;u.errText="",/^1\d{10}$/.test(u.itemValue)||("20"===u.codeName?(u.errText="请填写正确的紧急联系人电话",e=!1):(u.errText="请填写正确的手机号",e=!1))}}catch(t){s=!0,c=t}finally{try{!r&&l.return&&l.return()}finally{if(s)throw c}}}if(n&&n.length){var f=!0,m=!1,h=void 0;try{for(var y,v=n[Symbol.iterator]();!(f=(y=v.next()).done);f=!0){var I=y.value;I.errText="",(I.itemValue.length<2||I.itemValue.length>30)&&("19"===I.codeName?(I.errText="紧急联系人长度需2到30个字",e=!1):(I.errText="姓名长度需2到30个字",e=!1))}}catch(t){m=!0,h=t}finally{try{!f&&v.return&&v.return()}finally{if(m)throw h}}}return this.setData({configList:t}),e},onBlur:function(){},checkItem:function(){var t=this.data,e=t.configList,a=t.saveButton,i=!0,n=!0,o=!1,r=void 0;try{for(var s,c=e[Symbol.iterator]();!(n=(s=c.next()).done);n=!0)if(!s.value.itemValue){i=!1;break}}catch(t){o=!0,r=t}finally{try{!n&&c.return&&c.return()}finally{if(o)throw r}}!!a!==i&&this.setData({saveButton:i})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/order/playInfo.js'});require("pages/showsubs/order/playInfo.js");