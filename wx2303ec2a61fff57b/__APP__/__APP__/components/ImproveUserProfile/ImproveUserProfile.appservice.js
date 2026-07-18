$gwx_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_14 || [];
function gz$gwx_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([1,false])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([1,99999])
Z([3,'onSave'])
Z([3,'form'])
Z([3,'form__item'])
Z([3,'onChooseAvatar'])
Z([3,'form__item-bd remove-button-style'])
Z([3,'chooseAvatar'])
Z([3,'choose-avatar'])
Z([[2,'!'],[[7],[3,'tempAvatarPath']]])
Z([3,'aspectFill'])
Z([3,'/miniprogram/default-avatar.png'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_14=true;
var x=['./components/ImproveUserProfile/ImproveUserProfile.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_14_1()
var oDE=_mz(z,'van-popup',['round',-1,'bind:close',0,'closeOnClickOverlay',1,'position',1,'show',2,'zIndex',3],[],e,s,gg)
var cEE=_mz(z,'form',['catchsubmit',5,'class',1],[],e,s,gg)
var oFE=_n('view')
_rz(z,oFE,'class',7,e,s,gg)
var lGE=_mz(z,'button',['bind:chooseavatar',8,'class',1,'openType',2],[],e,s,gg)
var aHE=_n('view')
_rz(z,aHE,'class',11,e,s,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,12,e,s,gg)){tIE.wxVkey=1
var eJE=_mz(z,'oss-image',['mode',13,'url',1],[],e,s,gg)
_(tIE,eJE)
}
else{tIE.wxVkey=2
}
tIE.wxXCkey=1
tIE.wxXCkey=3
_(lGE,aHE)
_(oFE,lGE)
var bKE=_n('van-icon')
_rz(z,bKE,'name',15,e,s,gg)
_(oFE,bKE)
_(cEE,oFE)
_(oDE,cEE)
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/ImproveUserProfile/ImproveUserProfile.wxml'] = [$gwx_XC_14, './components/ImproveUserProfile/ImproveUserProfile.wxml'];else __wxAppCode__['components/ImproveUserProfile/ImproveUserProfile.wxml'] = $gwx_XC_14( './components/ImproveUserProfile/ImproveUserProfile.wxml' );
	;__wxRoute = "components/ImproveUserProfile/ImproveUserProfile";__wxRouteBegin = true;__wxAppCurrentFile__="components/ImproveUserProfile/ImproveUserProfile.js";define("components/ImproveUserProfile/ImproveUserProfile.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("@/request/common"),e=require("@/request/user-server");Component({properties:{},data:{show:!1,tempAvatarPath:"",avatarUrl:"",nickName:"",success:null,fail:null},methods:{showPopup:function(a){var e=a.success,t=a.fail;this.setData({show:!0,success:e,fail:t})},onChooseAvatar:function(e){var t=this,s=e.detail.avatarUrl;this.setData({tempAvatarPath:s}),(0,a.uploadFile)(s).then((function(a){t.setData({avatarUrl:a.data})}))},onSave:function(a){var t=this,s=a.detail.value,o=s.nickName,n=s.avatarUrl;if(n)if(o){var i={tempHeadImg:n,realName:o};(0,e.reqUpdateUserHeadImgOrRealName)(i).then((function(a){var e=a.data,s=wx.getStorageSync("userInfo")||{};s.headImg=e.headImg,s.realName=e.realName,wx.setStorageSync("userInfo",s),wx.showToast({title:"保存成功",icon:"none"}),t.onClose(),t.data.success&&t.data.success()}))}else wx.showToast({title:"请输入昵称",icon:"none"});else wx.showToast({title:"请选择头像",icon:"none"})},onReject:function(){wx.showToast({title:"您已拒绝",icon:"none"}),this.onClose(),this.data.fail&&this.data.fail()},onClose:function(){this.setData({show:!1})},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'components/ImproveUserProfile/ImproveUserProfile.js'});require("components/ImproveUserProfile/ImproveUserProfile.js");