$gwx_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_52 || [];
function gz$gwx_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'rq']])
Z([3,'referee \x3d\x3d\x3d \x27x\x27'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_52=true;
var x=['./pages/scoredetails_test/scoredetails_test.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_52_1()
var cE7=_n('view')
var oF7=_v()
_(cE7,oF7)
if(_oz(z,0,e,s,gg)){oF7.wxVkey=1
}
var lG7=_v()
_(cE7,lG7)
if(_oz(z,1,e,s,gg)){lG7.wxVkey=1
}
oF7.wxXCkey=1
lG7.wxXCkey=1
_(r,cE7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/scoredetails_test/scoredetails_test.wxml'] = [$gwx_XC_52, './pages/scoredetails_test/scoredetails_test.wxml'];else __wxAppCode__['pages/scoredetails_test/scoredetails_test.wxml'] = $gwx_XC_52( './pages/scoredetails_test/scoredetails_test.wxml' );
	;__wxRoute = "pages/scoredetails_test/scoredetails_test";__wxRouteBegin = true;__wxAppCurrentFile__="pages/scoredetails_test/scoredetails_test.js";define("pages/scoredetails_test/scoredetails_test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../utils/util");Page({data:{referee:"",name:"",team:"",tid:"",itemid:"",matchid:"",testname:"",subject:[],subText:[],oneSum:"",twoSum:"",sum:"",cd:"",cc:"",rq:"",obj:{},arr:[],arr2:[],dialogShow:!1,showOneButtonDialog:!1,buttons:[{text:"取消"},{text:"确定"}],oneButton:[{text:"确定"}],click:!0},onLoad:function(t){this.setData({name:t.name,team:t.team,tid:t.tid,itemid:t.itemid,matchid:t.matchid});this.getScore("")},getScore:function(a){var s=this;e.requestGet(t.globalData.url+"xqwl-integral/api/testmatchscore/findTestmatchScoreDetail",{itemId:s.data.itemid,tournamentId:s.data.tid,matchId:s.data.matchid,testitemTitle:a},(function(t){s.setData({subText:t.data.data.testmatchScoreDetailVOList,subject:t.data.data.titleList});for(var e=0,r=0,u=0,o=0;o<s.data.subText.length;o++)e=Number(e)+Number(s.data.subText[o].score1),r=Number(r)+Number(s.data.subText[o].score2),u=Number(u)+Number(s.data.subText[o].scoreTotal);""==a&&s.setData({testname:s.data.subject[0]}),s.setData({oneSum:e,twoSum:r,sum:u})}))},testTap:function(t){this.setData({testname:t.currentTarget.dataset.name,oneSum:"",twoSum:"",sum:""});this.getScore(t.currentTarget.dataset.name)},score1:function(t){var e=this.data.subText,a=t.currentTarget.dataset.index;e[a].score1=t.detail.value,e[a].scoreTotal=Number(t.detail.value)+Number(e[a].score2);for(var s=0,r=0,u=0,o=0;o<e.length;o++)s=Number(s)+Number(e[o].score1),r=Number(r)+Number(e[o].score2),u=Number(u)+Number(e[o].scoreTotal);this.setData({subText:e,oneSum:s,twoSum:r,sum:u})},score2:function(t){var e=this.data.subText,a=t.currentTarget.dataset.index;e[a].score2=t.detail.value,e[a].scoreTotal=Number(e[a].score1)+Number(t.detail.value);for(var s=0,r=0,u=0,o=0;o<e.length;o++)s=Number(s)+Number(e[o].score1),r=Number(r)+Number(e[o].score2),u=Number(u)+Number(e[o].scoreTotal);this.setData({subText:e,oneSum:s,twoSum:r,sum:u}),this.setData({subText:e})},submit:function(){var a=this;e.post(t.globalData.url+"xqwl-integral/api/testmatchscore/updateTestmatchScoreDetail",this.data.subText,(function(t){200==t.data.code?(wx.showToast({title:t.data.msg,icon:"success",duration:3e3}),a.getScore(a.data.testname)):wx.showToast({title:t.data.msg,icon:"none",duration:3e3})}))},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/scoredetails_test/scoredetails_test.js'});require("pages/scoredetails_test/scoredetails_test.js");