$gwx11_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_26 || [];
function gz$gwx11_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'privacy-list'])
Z([[9],[[9],[[9],[[9],[[8],'type',[1,'contentRecStatus']],[[8],'title',[1,'接收个性化内容推荐']]],[[8],'desc',[1,'关闭后你看到的推荐信息内容相关性会降低，建议选择开启以获得更好的体验。']]],[[8],'descIntro',[1,'内容推荐算法说明']]],[[8],'checked',[[7],[3,'contentRecStatus']]]])
Z([3,'privacy-list-item'])
Z([[9],[[9],[[9],[[9],[[8],'type',[1,'adRecStatus']],[[8],'title',[1,'接收个性化广告推荐']]],[[8],'desc',[1,'关闭后你看到的推荐广告相关性会降低，但广告不会消失，建议选择开启以获得更好的体验。']]],[[8],'descIntro',[1,'广告推荐算法说明']]],[[8],'checked',[[7],[3,'adRecStatus']]]])
Z(z[3])
Z([3,'list-group'])
Z([3,'用户协议'])
Z([3,'https://rules-center.meituan.com/m/detail/guize/4'])
Z([3,'no-line'])
Z([3,'隐私协议'])
Z([3,'https://rules-center.meituan.com/m/detail/2'])
Z(z[3])
Z([3,'onClosePopup'])
Z([1,'height: auto;'])
Z([[7],[3,'showContentPopup']])
Z(z[13])
Z(z[14])
Z([[7],[3,'showAdPopup']])
Z([[7],[3,'showSwitchDialog']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_26=true;
var x=['./sub-inner/setting/privacy-manage.wxml','../../pages/base-component/toast.wxml'];d_[x[0]]={}
d_[x[0]]["privacy-list-item"]=function(e,s,r,gg){
var z=gz$gwx11_XC_26_1()
var b=x[0]+':privacy-list-item'
r.wxVkey=b
gg.f=$gdc(f_["./sub-inner/setting/privacy-manage.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_26_1()
var cSL=_n('view')
_rz(z,cSL,'class',0,e,s,gg)
var oTL=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,cSL,gg);
var lUL=_n('view')
_rz(z,lUL,'class',1,e,s,gg)
var aVL=_v()
_(lUL,aVL)
var tWL=_oz(z,3,e,s,gg)
var eXL=_gd(x[0],tWL,e_,d_)
if(eXL){
var bYL=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
aVL.wxXCkey=3
eXL(bYL,bYL,aVL,gg)
gg.f=cur_globalf
}
else _w(tWL,x[0],1,123)
var oZL=_v()
_(lUL,oZL)
var x1L=_oz(z,5,e,s,gg)
var o2L=_gd(x[0],x1L,e_,d_)
if(o2L){
var f3L=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oZL.wxXCkey=3
o2L(f3L,f3L,oZL,gg)
gg.f=cur_globalf
}
else _w(x1L,x[0],1,406)
_(cSL,lUL)
var c4L=_n('view')
_rz(z,c4L,'class',6,e,s,gg)
var h5L=_mz(z,'list-item',['title',7,'url',1],[],e,s,gg)
_(c4L,h5L)
var o6L=_mz(z,'list-item',['className',9,'title',1,'url',2],[],e,s,gg)
_(c4L,o6L)
_(cSL,c4L)
oTL.pop()
_(r,cSL)
var c7L=_mz(z,'popup',['bind:onClose',13,'popStyle',1,'show',2],[],e,s,gg)
_(r,c7L)
var o8L=_mz(z,'popup',['bind:onClose',16,'popStyle',1,'show',2],[],e,s,gg)
_(r,o8L)
var l9L=_mz(z,'common-dialog',['show',19,'showClose',1],[],e,s,gg)
_(r,l9L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/setting/privacy-manage.wxml'] = [$gwx11_XC_26, './sub-inner/setting/privacy-manage.wxml'];else __wxAppCode__['sub-inner/setting/privacy-manage.wxml'] = $gwx11_XC_26( './sub-inner/setting/privacy-manage.wxml' );
	;__wxRoute = "sub-inner/setting/privacy-manage";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/setting/privacy-manage.js";define("sub-inner/setting/privacy-manage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/defineProperty"),n=require("../../adapter/index.js"),s=require("../../constants.js"),r=require("../../weapp-redux/index.js").connect,o=require("../../utils/mix.js"),i=require("../../pages/base.js"),u=i({data:{contentRecStatus:!0,adRecStatus:!0,showContentPopup:!1,showAdPopup:!1,showSwitchDialog:!1,currentRec:"",switchDialogInfo:{contentRecStatus:{title:"个性化内容推荐",desc:"关闭后将无法为你推荐更多感兴趣的内容"},adRecStatus:{title:"个性化广告推荐",desc:"关闭后将无法为你过滤更多不感兴趣的广告"}}},onLoad:function(){var t=!0,e=!0,a=n.Storage.getStorageSync("sg_privacy_status");a&&(t=!a.contentRecStatus,e=!a.adRecStatus),this.setData({contentRecStatus:t,adRecStatus:e}),this.loading(!1)},onClosePopup:function(){this.setData({showContentPopup:!1,showAdPopup:!1})},onOpenPopup:function(t){"adRecStatus"!==t.currentTarget.dataset.type?this.setData({showContentPopup:!0}):this.setData({showAdPopup:!0})},onSwitchChange:function(t){var e=this,n=t.currentTarget.dataset.type,s=t.detail.value;s&&this.postUserStatus(n).catch((function(){e.changeFailed(a({},n,!1))})),s||this.setData({showSwitchDialog:!0,currentRec:n})},onSubmitDialog:function(){var t=this;this.setData({showSwitchDialog:!1});var e=this.data.currentRec;this.postUserStatus(e).catch((function(){t.changeFailed(a({},e,!0))}))},onCancleDialog:function(){var t=this.data.currentRec;this.setData(a(a({},t,!0),"showSwitchDialog",!1))},postUserStatus:function(r){var o=this;return e(t().mark((function e(){var i,u,c,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=o.data[r],u="contentRecStatus"===r?1:2,c=i?1:0,t.next=5,(0,n.getUUID)();case 5:return p=t.sent,t.abrupt("return",new Promise((function(t,e){wx.request({url:"https://open.meituan.com/user/privacy/modify-switches",method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:{token:o.data.token,type:u,status:c,uuid:p,version_name:o.data.version,packageName:(0,n.getAppId)(),joinkey:s.joinkey,appName:"shangou"},success:function(s){var i=s&&s.data&&s.data.data,p=i&&i.type,h=i&&i.status;if(i&&p===u&&h===c){var d=o.formatModifiedData(r,h);n.Storage.setStorage("sg_privacy_status",d),o.setData(a({},r,!c)),t(s)}else e(s)},fail:function(t){e(t)}})})));case 7:case"end":return t.stop()}}),e)})))()},formatModifiedData:function(t,e){var a=n.Storage.getStorageSync("sg_privacy_status")||{};return a[t]=e,a},changeFailed:function(t){this.setData(t),this.toast({message:"网络不给力,请稍后再试"})}});(0,n.InitPage)(o(u,r((function(t){return{token:t.user.token,version:t.wx.version}}))));
},{isPage:true,isComponent:true,currentFile:'sub-inner/setting/privacy-manage.js'});require("sub-inner/setting/privacy-manage.js");