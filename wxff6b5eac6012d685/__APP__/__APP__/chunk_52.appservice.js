$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'success_box'])
Z([[2,'=='],[[7],[3,'ctjCheckResult']],[1,'N']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'substituteFlag']],[1,'Y']],[[2,'=='],[[7],[3,'fee']],[1,0]]],[[2,'==='],[[7],[3,'applyStatus']],[1,'APPROVED']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'substituteFlag']],[1,'Y']],[[2,'>'],[[7],[3,'fee']],[1,0]]],[[2,'==='],[[7],[3,'applyStatus']],[1,'APPROVED']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'DRAFT']],[[2,'>'],[[7],[3,'fee']],[1,0]]],[[2,'==='],[[7],[3,'applyStatus']],[1,'APPROVED']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'DRAFT']],[[2,'>'],[[7],[3,'fee']],[1,0]]],[[2,'==='],[[7],[3,'applyStatus']],[1,'SUBMIT']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./pages/registration_success/registration_success.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var oN4=_n('view')
_rz(z,oN4,'class',0,e,s,gg)
var cO4=_v()
_(oN4,cO4)
if(_oz(z,1,e,s,gg)){cO4.wxVkey=1
}
var oP4=_v()
_(oN4,oP4)
if(_oz(z,2,e,s,gg)){oP4.wxVkey=1
}
var lQ4=_v()
_(oN4,lQ4)
if(_oz(z,3,e,s,gg)){lQ4.wxVkey=1
}
var aR4=_v()
_(oN4,aR4)
if(_oz(z,4,e,s,gg)){aR4.wxVkey=1
}
var tS4=_v()
_(oN4,tS4)
if(_oz(z,5,e,s,gg)){tS4.wxVkey=1
}
cO4.wxXCkey=1
oP4.wxXCkey=1
lQ4.wxXCkey=1
aR4.wxXCkey=1
tS4.wxXCkey=1
_(r,oN4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/registration_success/registration_success.wxml'] = [$gwx_XC_48, './pages/registration_success/registration_success.wxml'];else __wxAppCode__['pages/registration_success/registration_success.wxml'] = $gwx_XC_48( './pages/registration_success/registration_success.wxml' );
	;__wxRoute = "pages/registration_success/registration_success";__wxRouteBegin = true;__wxAppCurrentFile__="pages/registration_success/registration_success.js";define("pages/registration_success/registration_success.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../utils/util"),e=require("../../utils/util2");Page({data:{id:"",openid:"",matchId:"",tournamentId:"",DRAFT:"",payFlag:!1,payStatus:""},onLoad:function(t){var a=t.fee,e=t.applystatus,n=t.applyStatus,o=t.ctjCheckResult,i=t.substituteFlag,s=(t.json,this.data.DRAFT);s="DRAFT"!=e;var d=wx.getStorageSync("openId"),c=null;t.json&&(c=JSON.parse(t.json)),this.setData({id:t.zhifuid,openid:d,tournamentId:t.tournamentId,players:c,fee:a,DRAFT:s,applyStatus:n,ctjCheckResult:o,substituteFlag:i})},help:function(){a.gotoHelp("175")},fanhui:function(){wx.redirectTo({url:"../notice/notice?id="+this.data.tournamentId+"&openId="+this.data.openid})},look:function(){wx.redirectTo({url:"/pages/enrollment/enrollment?tournamentId="+this.data.tournamentId+"&openId="+this.data.openid})},payment:function(){this.data.payFlag?console.log("已点击支付"):(this.setData({payFlag:!0}),wx.request({url:t.globalData.url+"xqwl-competition/api/itemconfig/signPay",header:{"content-type":"application/json"},method:"get",data:{id:this.data.id,openid:this.data.openid},success:function(t){400==t.data.code?wx.showModal({title:"提示",content:t.data.msg,showCancel:!1,success:function(t){}}):(console.log("检查通过，可以支付！一分钟时间支付完成。"),wx.requestPayment({timeStamp:t.data.data.timeStamp,nonceStr:t.data.data.nonceStr,package:t.data.data.package,signType:"MD5",paySign:t.data.data.paySign,success:function(t){wx.navigateBack({delta:2,success:function(t){wx.showToast({title:"支付成功",icon:"success",duration:2e3})}})}}))}}))},insure:function(t){var a=t.currentTarget.dataset.name,n='{"cardNo":"'+t.currentTarget.dataset.cardNo+'","phone":"'+t.currentTarget.dataset.phone+'","name":"'+a+'"}',o=e.base64Encode(encodeURIComponent(n));console.log(o);var i="pages/tranStation/index?productCode=PROD00105441&info="+o;wx.navigateToMiniProgram({appId:"wxc685092ed8fecd2a",path:i,envVersion:"release",success:function(t){}})},onShow:function(){var t=wx.getStorageSync("openId");this.setData({openId:t})}});
},{isPage:true,isComponent:true,currentFile:'pages/registration_success/registration_success.js'});require("pages/registration_success/registration_success.js");