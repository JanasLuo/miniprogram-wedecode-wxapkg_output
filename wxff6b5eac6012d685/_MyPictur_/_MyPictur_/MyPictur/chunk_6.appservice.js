$gwx5_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_6 || [];
function gz$gwx5_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!='],[[7],[3,'albumtags']],[1,'null']])
Z(z[1])
Z([[2,'||'],[[2,'!='],[[7],[3,'list']],[1,'']],[[7],[3,'isLoading']]])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'Photo'])
Z([[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'P']],[[2,'!='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'Y']]])
Z([3,'down'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'C']],[[2,'!'],[[6],[[7],[3,'item']],[3,'checked']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'P']])
Z([3,'cart'])
Z([[7],[3,'total']])
Z([[7],[3,'showBtrue']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_6=true;
var x=['./MyPictur/pages/photographyWorks/photographyWorks.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_6_1()
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,1,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,2,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(cDC,cGC)
if(_oz(z,3,e,s,gg)){cGC.wxVkey=1
var oHC=_v()
_(cGC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_n('view')
_rz(z,oNC,'class',6,tKC,aJC,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,7,tKC,aJC,gg)){xOC.wxVkey=1
var fQC=_n('i')
_rz(z,fQC,'class',8,tKC,aJC,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,9,tKC,aJC,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,10,tKC,aJC,gg)){hSC.wxVkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
_(xOC,fQC)
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,11,tKC,aJC,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,4,lIC,e,s,gg,oHC,'item','index','id')
}
else{cGC.wxVkey=2
}
var oTC=_n('view')
_rz(z,oTC,'bindtap',12,e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,13,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(cDC,oTC)
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
_(r,cDC)
var fCC=_v()
_(r,fCC)
if(_oz(z,14,e,s,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/photographyWorks/photographyWorks.wxml'] = [$gwx5_XC_6, './MyPictur/pages/photographyWorks/photographyWorks.wxml'];else __wxAppCode__['MyPictur/pages/photographyWorks/photographyWorks.wxml'] = $gwx5_XC_6( './MyPictur/pages/photographyWorks/photographyWorks.wxml' );
	;__wxRoute = "MyPictur/pages/photographyWorks/photographyWorks";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/photographyWorks/photographyWorks.js";define("MyPictur/pages/photographyWorks/photographyWorks.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util"),e=function(t,a,e){wx.hideLoading();var s=t.data.list,i=1,o=!0;1==e.data.data.current&&(s=[]);var n=a;"[]"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(o=!1,i=e.data.data.current,t.setData({currents:i})):e.data.data.current<e.data.data.pages&&(o=!0,i=e.data.data.current+1)),(s=s.concat(n)).forEach((function(t){t.checked=!0})),s.forEach((function(t){"C"===t.downloadFlag&&(t.checked=!1)})),t.data.hasMoreData=o,t.setData({current:i,list:s,isLoading:!1})};Page({data:{matchId:"",historyid:"",albumtags:[],ssprice:"",click:"",list:[],cart_list:[],tagsUser:"",openId:"",carts_list:[],hasMoreData:!0,current:1,currents:"",total:"",getPermissions:"",isHis:"",isBack:!1,showBtrue:!1,isLoading:!0},clicks:function(s){var i=this,o=s.currentTarget.dataset.index;this.setData({click:o,currents:""}),a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumitem/TourAlbumItemList",{tournamentId:this.data.matchId||this.data.historyid,tagsUser:this.data.click,size:15,openId:this.data.openId},(function(t){e(i,t.data.data.records,t)}))},addCart:function(e){var s=this,i=e.currentTarget.dataset.item,o=e.currentTarget.dataset.index,n=this.data.list;a.post(t.globalData.url+"xqwl-integral/api/touralbumdownload/save",{downloadOpenid:s.data.openId,name:"name",albumItemId:i.id,tournamentId:s.data.matchId||s.data.historyid},(function(t){200==t.data.code?(n[o].checked=!1,s.setData({list:n}),s.getCartList(1)):400==t.data.code&&"已存在"===t.data.msg&&wx.showModal({title:"已购买",confirmColor:"#2AB08B"})})),wx.setStorageSync("titleName",this.data.cart_list)},onLoad:function(a){wx.showLoading({title:"加载中"});var e,s=wx.getStorageSync("openId"),i=a.albumtags.split(","),o=wx.getStorageSync("getPermissions");this.setData({matchId:a.id,historyid:a.historyid,albumtags:i,ssprice:a.ssprice,openId:s,click:i[0],getPermissions:o,isHis:a.isHis}),e=this,wx.login({success:function(a){a.code?wx.request({url:t.globalData.url+"xqwl-competition/api/getOpenId",method:"get",data:{code:a.code},header:{"content-type":"application/json"},success:function(a){wx.setStorageSync("openId",a.data.openid),t.globalData.openid=a.data.openid,e.setData({openId:a.data.openid}),e.getCartList(1),e.getList(e.data.current)}}):console.log("登陆失败")}})},onShow:function(t){var a=getCurrentPages();a[a.length-1];if(this.data.isBack){for(var e=1;e<=this.data.currents;e++)this.getList(e),e==this.data.currents&&this.setData({currents:""});this.getCartList(1)}},cart:function(t){this.setData({isBack:!0,currents:this.data.currents||this.data.current-1})},getList:function(s){var i=this,o=this.data.albumtags[0];this.data.click&&(o=this.data.click),a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumitem/TourAlbumItemList",{tournamentId:this.data.matchId||this.data.historyid,tagsUser:o,current:s,size:15,openId:this.data.openId},(function(t){e(i,t.data.data.records,t)}))},getCartList:function(e){var s=this;a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumdownload/list",{downloadOpenid:s.data.openId,name:"name",tournamentId:s.data.matchId||s.data.historyid,current:e,size:100},(function(t){s.setData({total:t.data.data.total})}))},imgYu:function(t){var a=t.currentTarget.dataset.src,e=[t.currentTarget.dataset.src];wx.previewImage({current:a,urls:e})},down:function(t){wx.showLoading?wx.showLoading({title:"正在下载...",mask:!0}):wx.showToast({title:"正在下载...",mask:!0,icon:"loading"}),wx.getImageInfo({src:t.currentTarget.dataset.src,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})},complete:function(t){wx.hideLoading?wx.hideLoading():wx.hideToast()}})},onReachBottom:function(){this.data.hasMoreData?this.getList(this.data.current):this.setData({hasMoreData:this.data.hasMoreData})},shouquan:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]&&(null==a.authSetting["scope.userLocation"]||a.authSetting["scope.userLocation"])||t.setData({showBtrue:!0})}})},bindGetUserInfo:function(t){this.setData({userInfo:t.detail.userInfo}),t.detail.userInfo&&(this.setData({showBtrue:!1}),this.onShow())},onShareAppMessage:function(){return{title:"摄影作品",path:"/MyPictur/pages/photographyWorks/photographyWorks?id="+this.data.matchId+"&isHis="+this.data.isHis+"&albumtags="+this.data.albumtags+"&ssprice="+this.data.ssprice}}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/photographyWorks/photographyWorks.js'});require("MyPictur/pages/photographyWorks/photographyWorks.js");