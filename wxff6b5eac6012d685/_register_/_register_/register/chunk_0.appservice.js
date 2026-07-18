$gwx11_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_0 || [];
function gz$gwx11_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'user']])
Z([3,'id'])
Z([3,'select'])
Z([3,'list-one'])
Z([[7],[3,'item']])
Z([3,'about-user'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'sex']],[1,'M']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'sex']],[1,'F']])
Z([3,'icon_box'])
Z([[2,'=='],[[7],[3,'opt']],[1,'edit']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_0=true;
var x=['./register/pages/applicant/applicant.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_0_1()
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],fE,oD,gg)
var cI=_n('view')
_rz(z,cI,'class',5,fE,oD,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,6,fE,oD,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,7,fE,oD,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oH,cI)
var aL=_n('view')
_rz(z,aL,'class',8,fE,oD,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,9,fE,oD,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,10,fE,oD,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oH,aL)
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,0,xC,e,s,gg,oB,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['register/pages/applicant/applicant.wxml'] = [$gwx11_XC_0, './register/pages/applicant/applicant.wxml'];else __wxAppCode__['register/pages/applicant/applicant.wxml'] = $gwx11_XC_0( './register/pages/applicant/applicant.wxml' );
	;__wxRoute = "register/pages/applicant/applicant";__wxRouteBegin = true;__wxAppCurrentFile__="register/pages/applicant/applicant.js";define("register/pages/applicant/applicant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/defineProperty"),a=getApp(),i=require("../../../utils/util"),n=function(e){i.requestGet(a.globalData.url+"xqwl-competition/api/applyinfo/findTeamPlayersByOpenId",{openId:e.data.openId},(function(t){e.setData({user:t.data.data})}))};Page({data:(e={user:"",item:"",team:"",idcard:"",name:"",mobile:"",old:"",photoUrl:"",sex:"",unit:"",index1:"",openId:""},t(e,"photoUrl",""),t(e,"level",""),e),select:function(e){console.log("select player");if("edit"!=this.data.opt){var t=e.currentTarget.dataset.item,a=getCurrentPages(),i=a[a.length-2];"CTR"==this.data.itemCategory?i.getPlayerCtr(t.idcard,this.data.index1):"CPC"==this.data.itemCategory&&i.checkUserIsCPC(t.name,t.idcard,this.data.index1),i.setData({mydata:JSON.stringify(t),index1:this.data.index1}),wx.navigateBack({delta:1})}},editMyPlayer:function(e){console.log("edit my player")},removeMyPlayer:function(e){var t=this;console.log("remove my player");var r=e.currentTarget.dataset.item;wx.showModal({content:"确定要删除常用报名人 "+r.name+" 吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){e.confirm&&i.requestGet(a.globalData.url+"tp-base/api/applyinfo/delTeamPlayers",{id:r.id,openId:t.data.openId},(function(e){console.log(e),n(t)}))}})},onLoad:function(e){var t=e.index,a=e.matchId,i=e.opt,r=e.itemCategory,o=wx.getStorageSync("openId");this.setData({matchId:a,openId:o,index1:t,opt:i,itemCategory:r}),"edit"==i&&wx.setNavigationBarTitle({title:"我的常用报名人"});n(this)},onShareAppMessage:function(){},enterEdit:function(e){var t=e.currentTarget.dataset.id;wx.redirectTo({url:"../applicant/applicantedit/applicantedit?item="+JSON.stringify(t)})}});
},{isPage:true,isComponent:true,currentFile:'register/pages/applicant/applicant.js'});require("register/pages/applicant/applicant.js");