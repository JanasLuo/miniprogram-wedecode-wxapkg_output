$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'display:block;font-size:20rpx;margin-top:-20rpx;'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./MyMatch/pages/refund/refund.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
var cCG=_v()
_(r,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_n('view')
_rz(z,bIG,'style',1,aFG,lEG,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,2,aFG,lEG,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(bIG,xKG)
if(_oz(z,3,aFG,lEG,gg)){xKG.wxVkey=1
}
var oLG=_v()
_(bIG,oLG)
if(_oz(z,4,aFG,lEG,gg)){oLG.wxVkey=1
}
oJG.wxXCkey=1
xKG.wxXCkey=1
oLG.wxXCkey=1
_(tGG,bIG)
return tGG
}
cCG.wxXCkey=2
_2z(z,0,oDG,e,s,gg,cCG,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/refund/refund.wxml'] = [$gwx6_XC_16, './MyMatch/pages/refund/refund.wxml'];else __wxAppCode__['MyMatch/pages/refund/refund.wxml'] = $gwx6_XC_16( './MyMatch/pages/refund/refund.wxml' );
	;__wxRoute = "MyMatch/pages/refund/refund";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/refund/refund.js";define("MyMatch/pages/refund/refund.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{list:[],current:1,navArr:["全部","待审核","已通过","已拒绝"],type:"待审核"},onLoad:function(t){var a=t.tournamentId;this.setData({tournamentId:a})},scroll:function(t){this.setData({scrollTop:t.detail.scrollTop})},bindchange:function(t){var a=t.detail.current;this.setData({navState:a})},navSwitch:function(t){this.setData({type:t.currentTarget.dataset.type}),this.getList()},onReady:function(){this.getList()},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getList(),wx.stopPullDownRefresh()},onReachBottom:function(){this.data.hasMoreData?(this.data.time,this.getList()):this.setData({hasMoreData:this.data.hasMoreData})},getList:function(){var e=this;e.setData({current:1,list:[]});var n={current:e.data.current,tournamentId:e.data.tournamentId,status:"全部"==e.data.type?"":"待审核"==e.data.type?"1":"已通过"==e.data.type?"2":"3"};a.requestGet(t.globalData.url+"xqwl-competition/api/refundrecord/list",n,(function(t){!function(t,a,e){var n=t.data.list,r=1,s=!0;1==t.data.current&&(n=[]);var i=a;"{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(s=!1,r=e.data.data.current):e.data.data.current<e.data.data.pages&&(s=!0,r=e.data.data.current+1)),n=n.concat(i),t.data.hasMoreData=s,t.setData({current:r,list:n})}(e,t.data.data.records,t)}))},allow:function(e){var n=this,r=e.currentTarget.dataset.id,s=e.currentTarget.dataset.isClear,i=e.currentTarget.dataset.totalFee/100,o="Y"==s?"报名费":"保证金";wx.showModal({title:"退"+o,content:i+"",editable:!0,placeholderText:"请输入退"+o+"金额：",success:function(e){if(e.confirm){var o=isNaN(Number(e.content))?0:Number(e.content);if(0==o||o>i)wx.showModal({title:"输入金额错误",content:"请输入大于0，小于等于"+i+"的金额。",showCancel:!1,success:function(t){t.confirm}});else{var c={id:r,money:100*o+"",isClear:"Y"==s};a.requestGet(t.globalData.url+"xqwl-competition/api/refundrecord/agreeRefund",c,(function(t){t.data.success?wx.showModal({title:"提示",content:"退款已提交，请稍后查询结果。",showCancel:!1,success:function(t){t.confirm&&n.getList()}}):wx.showModal({title:"提示",content:t.data.msg,showCancel:!1,success:function(t){}})}))}}}})},refuse:function(e){var n=this,r=e.currentTarget.dataset.id;wx.showModal({title:"确认拒绝退款申请",editable:!0,placeholderText:"请输入拒绝原因",success:function(e){if(e.confirm){var s=e.content,i={id:r,rejectMsg:s};a.requestGet(t.globalData.url+"xqwl-competition/api/refundrecord/refusedRefundr",i,(function(t){t.success&&n.getList()}))}}})}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/refund/refund.js'});require("MyMatch/pages/refund/refund.js");