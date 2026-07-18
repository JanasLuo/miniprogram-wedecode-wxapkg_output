$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapCallPageHungup'])
Z([3,'onCallingPageDetached'])
Z([3,'onTapInvitePageAccept'])
Z([3,'onTapInvitePageReject'])
Z([3,'onInvitePageTimeout'])
Z([3,'onInvitePageDetached'])
Z([3,'onSwitchToAudio'])
Z([3,'ToastComponent'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'multi']]])
Z([[7],[3,'avatar']])
Z([3,'InviteComponent'])
Z([[7],[3,'inviteInfos']])
Z([[7],[3,'invitee']])
Z([[7],[3,'mode']])
Z([[7],[3,'users']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'singleAudio']]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'singleVideo']]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'multi']]])
Z(z[9])
Z([3,'CallComponent'])
Z(z[13])
Z([[7],[3,'name']])
Z([[7],[3,'options']])
Z([[7],[3,'peersArray']])
Z([[7],[3,'peersNum']])
Z([[7],[3,'theme']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'singleAudio']]])
Z(z[9])
Z(z[31])
Z([[7],[3,'isPartnerJoined']])
Z(z[13])
Z(z[33])
Z(z[34])
Z([[7],[3,'partner']])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'singleVideo']]])
Z(z[9])
Z(z[31])
Z(z[41])
Z(z[13])
Z(z[33])
Z(z[34])
Z(z[45])
Z(z[35])
Z(z[36])
Z(z[37])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var fMG=_mz(z,'view',['bind:call-page-taphungup',0,'bind:calling-page-detached',1,'bind:invite-page-tapaccept',1,'bind:invite-page-tapreject',2,'bind:invite-page-timeout',3,'bind:inviting-page-detached',4,'bind:switchto-audio',5],[],e,s,gg)
var aTG=_n('toast')
_rz(z,aTG,'id',7,e,s,gg)
_(fMG,aTG)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,8,e,s,gg)){cNG.wxVkey=1
var tUG=_mz(z,'invite',['avatar',9,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(cNG,tUG)
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,15,e,s,gg)){hOG.wxVkey=1
var eVG=_mz(z,'invite',['avatar',16,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(hOG,eVG)
}
var oPG=_v()
_(fMG,oPG)
if(_oz(z,22,e,s,gg)){oPG.wxVkey=1
var bWG=_mz(z,'invite',['avatar',23,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(oPG,bWG)
}
var cQG=_v()
_(fMG,cQG)
if(_oz(z,29,e,s,gg)){cQG.wxVkey=1
var oXG=_mz(z,'call',['avatar',30,'id',1,'mode',2,'name',3,'options',4,'peersArray',5,'peersNum',6,'theme',7],[],e,s,gg)
_(cQG,oXG)
}
var oRG=_v()
_(fMG,oRG)
if(_oz(z,38,e,s,gg)){oRG.wxVkey=1
var xYG=_mz(z,'call',['avatar',39,'id',1,'isPartnerJoined',2,'mode',3,'name',4,'options',5,'partner',6,'peersArray',7,'peersNum',8,'theme',9],[],e,s,gg)
_(oRG,xYG)
}
var lSG=_v()
_(fMG,lSG)
if(_oz(z,49,e,s,gg)){lSG.wxVkey=1
var oZG=_mz(z,'call',['avatar',50,'id',1,'isPartnerJoined',2,'mode',3,'name',4,'options',5,'partner',6,'peersArray',7,'peersNum',8,'theme',9],[],e,s,gg)
_(lSG,oZG)
}
cNG.wxXCkey=1
cNG.wxXCkey=3
hOG.wxXCkey=1
hOG.wxXCkey=3
oPG.wxXCkey=1
oPG.wxXCkey=3
cQG.wxXCkey=1
cQG.wxXCkey=3
oRG.wxXCkey=1
oRG.wxXCkey=3
lSG.wxXCkey=1
lSG.wxXCkey=3
_(r,fMG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'] = [$gwx6_XC_3, './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'];else __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'] = $gwx6_XC_3( './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxss'] = setCssToHead([".",[1],"size-120{height:",[0,240],";width:",[0,240],"}\n.",[1],"size-40{height:",[0,80],";width:",[0,80],"}\n.",[1],"size-52{height:",[0,104],";width:",[0,104],"}\n.",[1],"size-62{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-22{height:",[0,44],";width:",[0,44],"}\n.",[1],"icon-size-16{height:",[0,32],";width:",[0,32],"}\n.",[1],"icon-size-24{height:",[0,48],";width:",[0,48],"}\n.",[1],"icon-size-30{height:",[0,60],";width:",[0,60],"}\n.",[1],"icon-size-39{height:",[0,78],";width:",[0,78],"}\n.",[1],"icon-size-49{height:",[0,98],";width:",[0,98],"}\n.",[1],"icon-size-65{height:",[0,130],";width:",[0,130],"}\n.",[1],"icon-size-73{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-97{height:",[0,194],";width:",[0,194],"}\n.",[1],"view-size-85{height:",[0,170],";width:",[0,170],"}\n.",[1],"view-size-115{height:",[0,230],";width:",[0,230],"}\n.",[1],"icon-size-127{height:",[0,254],";width:",[0,254],"}\n.",[1],"icon-size-138{height:",[0,276],";width:",[0,276],"}\n.",[1],"view-size-175{height:",[0,350],";width:",[0,350],"}\n.",[1],"view-fullsize{height:100%;width:100%}\n.",[1],"bubble{background:#fff;border-radius:",[0,14],";height:",[0,62],";position:relative;width:",[0,224],"}\n.",[1],"bubble::after{border:",[0,18]," solid transparent;border-bottom-color:#fff;bottom:",[0,-31],";content:\x22\x22;height:0;left:",[0,150],";position:absolute;-webkit-transform:rotate(180deg);transform:rotate(180deg);width:0;z-index:2}\n",],undefined,{path:"./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxss"});
}