$gwx_XC_100=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_100 || [];
function gz$gwx_XC_100_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_100_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_100_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_100_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'chooseQua'])
Z([3,'input-item'])
Z([3,'选择身份'])
Z([[7],[3,'qualifications']])
Z([3,'请选择您的身份（可多选）'])
Z(z[0])
Z(z[2])
Z([3,'登记人姓名'])
Z([[7],[3,'name']])
Z([3,'请输入姓名（必填）'])
Z(z[0])
Z(z[2])
Z([3,'登记人电话'])
Z([[7],[3,'idCard']])
Z([3,'请输入手机号（必填）'])
Z(z[0])
Z(z[2])
Z([3,'所属机构'])
Z([[7],[3,'photo']])
Z([3,'请输入机构名'])
Z([3,'onClose'])
Z([3,'height: 736rpx;'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([3,'van-toast'])
Z([[7],[3,'successShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_100_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_100_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_100=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_100=true;
var x=['./pages/ren-register/ren-register.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_100_1()
var eJZ=_n('van-cell-group')
var bKZ=_mz(z,'van-field',['center',-1,'readonly',-1,'border',0,'catchtap',1,'class',1,'label',2,'value',3,'placeholder',4],[],e,s,gg)
bKZ.rawAttr={"model:value":"{{ qualifications }}",};_(eJZ,bKZ)
var oLZ=_mz(z,'van-field',['center',-1,'border',6,'class',1,'label',2,'value',3,'placeholder',4],[],e,s,gg)
oLZ.rawAttr={"model:value":"{{ name }}",};_(eJZ,oLZ)
var xMZ=_mz(z,'van-field',['center',-1,'border',11,'class',1,'label',2,'value',3,'placeholder',4],[],e,s,gg)
xMZ.rawAttr={"model:value":"{{ idCard }}",};_(eJZ,xMZ)
var oNZ=_mz(z,'van-field',['center',-1,'border',16,'class',1,'label',2,'value',3,'placeholder',4],[],e,s,gg)
oNZ.rawAttr={"model:value":"{{ photo }}",};_(eJZ,oNZ)
_(r,eJZ)
var fOZ=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',21,'customStyle',1,'position',2,'show',3],[],e,s,gg)
_(r,fOZ)
var cPZ=_n('van-toast')
_rz(z,cPZ,'id',25,e,s,gg)
_(r,cPZ)
var tIZ=_v()
_(r,tIZ)
if(_oz(z,26,e,s,gg)){tIZ.wxVkey=1
}
tIZ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_100";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_100();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ren-register/ren-register.wxml'] = [$gwx_XC_100, './pages/ren-register/ren-register.wxml'];else __wxAppCode__['pages/ren-register/ren-register.wxml'] = $gwx_XC_100( './pages/ren-register/ren-register.wxml' );
	;__wxRoute = "pages/ren-register/ren-register";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ren-register/ren-register.js";define("pages/ren-register/ren-register.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a,i=(a=require("../../miniprogram_npm/@vant/weapp/toast/toast"))&&a.__esModule?a:{default:a};var t=require("../../utils/util.js"),s=require("../../utils/https.js");Page({data:{value:"",show:!1,successShow:!1,qualificationsMap:{"教练":!1,"机构经营者":!1,"其他":!1},qualifications:"",name:"",photo:"",idCard:""},onLoad:function(a){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},onClose:function(){this.setData({show:!1})},chooseQua:function(){this.setData({show:!0})},popChoose:function(a){var i=a.currentTarget.dataset.value;this.data.qualificationsMap[i]=!this.data.qualificationsMap[i],this.setData({qualificationsMap:this.data.qualificationsMap})},popSub:function(){var a="";for(var i in this.data.qualificationsMap)this.data.qualificationsMap[i]&&(a+=""==a?i:"/"+i);this.setData({qualifications:a,show:!1})},infoSub:function(){if(""==this.data.name||""==this.data.qualifications||""==this.data.idCard)(0,i.default)("请先完善表单信息");else{var a=this;s.requestPost({url:t.pageInfo.BSurl+t.apiInfo.identifySave,params:{"identify.qualifications":this.data.qualifications,"identify.name":this.data.name,"identify.photo":this.data.photo,"identify.idCard":this.data.idCard,"identify.type":"3"},message:"正在提交",success:function(i){a.setData({successShow:!0})}})}},backHome:function(){wx.switchTab({url:"/pages/like/like"})}});
},{isPage:true,isComponent:true,currentFile:'pages/ren-register/ren-register.js'});require("pages/ren-register/ren-register.js");