$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'tms-user-profile-wrap '],[[2,'?:'],[[7],[3,'ready']],[1,''],[1,'tms-user-profile-loading']]])
Z([[7],[3,'readOnly']])
Z([[2,'==='],[[7],[3,'type']],[1,'userAvatarUrl']])
Z([3,'tms-user-profile-user-avatar'])
Z([3,'userAvatarUrl'])
Z([3,'aspectFill'])
Z([[2,'||'],[[7],[3,'userAvatarUrl']],[[7],[3,'defaultAvatar']]])
Z([3,'userNickName'])
Z([a,[[2,'||'],[[7],[3,'userNickName']],[[7],[3,'defaultText']]]])
Z(z[2])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'forceUpdate']],[[2,'!'],[[7],[3,'userAvatarUrl']]]],[[2,'==='],[[7],[3,'userAvatarUrl']],[[7],[3,'tmsDefaultAvatarUrl']]]],[[2,'==='],[[7],[3,'userAvatarUrl']],[[7],[3,'wxDefaultAvatarUrl']]]])
Z([3,'handleAvatarChoose'])
Z([3,'preventTap'])
Z(z[3])
Z(z[4])
Z([3,'chooseAvatar'])
Z([[7],[3,'useSlot']])
Z([3,'tms-user-profile-user-avatar tms-user-profile-update-icon'])
Z([3,'aspectFit'])
Z([[7],[3,'defaultAvatar']])
Z([3,'handleAvatarTap'])
Z(z[3])
Z(z[4])
Z(z[16])
Z(z[3])
Z(z[18])
Z([[7],[3,'userAvatarUrl']])
Z([3,'handleNickNameTap'])
Z(z[7])
Z(z[16])
Z([a,z[8][1]])
Z([3,'handleNickNameInputCancel'])
Z([3,'handleNickNameInputConfirm'])
Z([3,'取消'])
Z([3,'确定'])
Z([3,'dialog-box'])
Z([3,'nickname-input-dialog'])
Z([[7],[3,'showNickNameInput']])
Z([3,'请输入昵称'])
Z([3,'99999'])
Z([1,true])
Z([3,'handleNickNameChange'])
Z(z[41])
Z([3,'tms-user-profile-user-nickname-input'])
Z(z[37])
Z([1,32])
Z([3,''])
Z([3,'slot-body'])
Z([3,'nickname'])
Z([[7],[3,'nickNameInput']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/user-profile/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var fSO=_n('view')
_rz(z,fSO,'class',0,e,s,gg)
var cTO=_v()
_(fSO,cTO)
if(_oz(z,1,e,s,gg)){cTO.wxVkey=1
var hUO=_v()
_(cTO,hUO)
if(_oz(z,2,e,s,gg)){hUO.wxVkey=1
var oVO=_mz(z,'image',['class',3,'data-type',1,'mode',2,'src',3],[],e,s,gg)
_(hUO,oVO)
}
else{hUO.wxVkey=2
var cWO=_n('text')
_rz(z,cWO,'data-type',7,e,s,gg)
var oXO=_oz(z,8,e,s,gg)
_(cWO,oXO)
_(hUO,cWO)
}
hUO.wxXCkey=1
}
else{cTO.wxVkey=2
var lYO=_v()
_(cTO,lYO)
if(_oz(z,9,e,s,gg)){lYO.wxVkey=1
var aZO=_v()
_(lYO,aZO)
if(_oz(z,10,e,s,gg)){aZO.wxVkey=1
var t1O=_mz(z,'button',['bindchooseavatar',11,'catchtap',1,'class',2,'data-type',3,'openType',4],[],e,s,gg)
var e2O=_v()
_(t1O,e2O)
if(_oz(z,16,e,s,gg)){e2O.wxVkey=1
var b3O=_n('slot')
_(e2O,b3O)
}
else{e2O.wxVkey=2
var o4O=_mz(z,'image',['class',17,'mode',1,'src',2],[],e,s,gg)
_(e2O,o4O)
}
e2O.wxXCkey=1
_(aZO,t1O)
}
else{aZO.wxVkey=2
var x5O=_mz(z,'view',['catchtap',20,'class',1,'data-type',2],[],e,s,gg)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,23,e,s,gg)){o6O.wxVkey=1
var f7O=_n('slot')
_(o6O,f7O)
}
else{o6O.wxVkey=2
var c8O=_mz(z,'image',['class',24,'mode',1,'src',2],[],e,s,gg)
_(o6O,c8O)
}
o6O.wxXCkey=1
_(aZO,x5O)
}
aZO.wxXCkey=1
}
else{lYO.wxVkey=2
var h9O=_mz(z,'view',['catchtap',27,'data-type',1],[],e,s,gg)
var o0O=_v()
_(h9O,o0O)
if(_oz(z,29,e,s,gg)){o0O.wxVkey=1
var cAP=_n('slot')
_(o0O,cAP)
}
else{o0O.wxVkey=2
var oBP=_n('text')
var lCP=_oz(z,30,e,s,gg)
_(oBP,lCP)
_(o0O,oBP)
}
o0O.wxXCkey=1
_(lYO,h9O)
}
lYO.wxXCkey=1
}
cTO.wxXCkey=1
_(r,fSO)
var aDP=_mz(z,'tms-dialog',['showCancelButton',-1,'bind:on-cancel',31,'bind:on-confirm',1,'cancelText',2,'confirmText',3,'containerClass',4,'id',5,'show',6,'title',7,'zIndex',8],[],e,s,gg)
var tEP=_mz(z,'input',['adjustPosition',40,'bindblur',1,'bindinput',2,'class',3,'focus',4,'maxlength',5,'placeholder',6,'slot',7,'type',8,'value',9],[],e,s,gg)
_(aDP,tEP)
_(r,aDP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/user-profile/index.wxml'] = [$gwx_XC_3, './components/user-profile/index.wxml'];else __wxAppCode__['components/user-profile/index.wxml'] = $gwx_XC_3( './components/user-profile/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/user-profile/index.wxss'] = setCssToHead([".",[1],"tms-user-profile-loading{opacity:0}\n.",[1],"tms-user-profile-user-avatar,.",[1],"tms-user-profile-wrap{background-color:initial;height:100%;overflow:hidden;position:relative;text-align:center;text-overflow:ellipsis;width:100%}\n.",[1],"tms-user-profile-user-avatar.",[1],"tms-user-profile-update-icon::after{background-image:url(https://static.img.tai.qq.com/mp/me/update-icon.png);background-repeat:no-repeat;background-size:contain;border-radius:50%;bottom:10%;content:\x22\x22;height:40%;position:absolute;right:10%;width:40%;z-index:99}\n.",[1],"tms-user-profile-user-nickname-input{background:#ebf0f6;border-radius:",[0,16],";box-sizing:border-box;height:",[0,88],";margin:",[0,10]," ",[0,32]," ",[0,40],";padding:0 ",[0,24],"}\n.",[1],"dialog-box{margin-top:",[0,-200],"}\n",],undefined,{path:"./components/user-profile/index.wxss"});
}