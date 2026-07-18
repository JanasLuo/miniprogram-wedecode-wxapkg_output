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
Z([3,'dialog'])
Z([3,'tips'])
Z([3,'tips__title'])
Z([3,'获取你的昵称、头像'])
Z([3,'tips__describe'])
Z([3,' 获取用户昵称、头像，主要用于向用户提供具有辨识度的用户中心界面 '])
Z([3,'onSave'])
Z([3,'form'])
Z([3,'form__item'])
Z([3,'form__item-hd'])
Z([3,'头像'])
Z([3,'onChooseAvatar'])
Z([3,'form__item-bd remove-button-style'])
Z([3,'chooseAvatar'])
Z([3,'choose-avatar'])
Z([[2,'!'],[[7],[3,'tempAvatarPath']]])
Z([3,'aspectFill'])
Z([3,'/miniprogram/default-avatar.png'])
Z(z[21])
Z([[7],[3,'tempAvatarPath']])
Z([3,'avatarUrl'])
Z([3,'display: none'])
Z([[7],[3,'avatarUrl']])
Z([3,'form__item-ft'])
Z([3,'arrow'])
Z(z[13])
Z(z[14])
Z([3,'昵称'])
Z([3,'form__item-bd'])
Z([3,'noop'])
Z([1,60])
Z([[7],[3,'nickName']])
Z([3,'nickName'])
Z([3,'请输入昵称'])
Z([3,'nickname'])
Z([3,'form__opr-area'])
Z([3,'onReject'])
Z([3,'form__button cancel'])
Z([3,'reset'])
Z([3,'cancel-btn-hover'])
Z([3,' 拒绝 '])
Z([3,'form__button save'])
Z([3,'submit'])
Z([3,'save-btn-hover'])
Z([3,' 保存 '])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_14=true;
var x=['./components/ImproveUserProfile/ImproveUserProfile.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_14_1()
var oTJ=_mz(z,'van-popup',['round',-1,'bind:close',0,'closeOnClickOverlay',1,'position',1,'show',2,'zIndex',3],[],e,s,gg)
var cUJ=_n('view')
_rz(z,cUJ,'class',5,e,s,gg)
var oVJ=_n('view')
_rz(z,oVJ,'class',6,e,s,gg)
var lWJ=_n('view')
_rz(z,lWJ,'class',7,e,s,gg)
var aXJ=_oz(z,8,e,s,gg)
_(lWJ,aXJ)
_(oVJ,lWJ)
var tYJ=_n('view')
_rz(z,tYJ,'class',9,e,s,gg)
var eZJ=_oz(z,10,e,s,gg)
_(tYJ,eZJ)
_(oVJ,tYJ)
_(cUJ,oVJ)
var b1J=_mz(z,'form',['catchsubmit',11,'class',1],[],e,s,gg)
var o2J=_n('view')
_rz(z,o2J,'class',13,e,s,gg)
var x3J=_n('view')
_rz(z,x3J,'class',14,e,s,gg)
var o4J=_oz(z,15,e,s,gg)
_(x3J,o4J)
_(o2J,x3J)
var f5J=_mz(z,'button',['bind:chooseavatar',16,'class',1,'openType',2],[],e,s,gg)
var c6J=_n('view')
_rz(z,c6J,'class',19,e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,20,e,s,gg)){h7J.wxVkey=1
var o8J=_mz(z,'oss-image',['mode',21,'url',1],[],e,s,gg)
_(h7J,o8J)
}
else{h7J.wxVkey=2
var c9J=_mz(z,'image',['mode',23,'src',1],[],e,s,gg)
_(h7J,c9J)
}
h7J.wxXCkey=1
h7J.wxXCkey=3
_(f5J,c6J)
var o0J=_mz(z,'input',['disabled',-1,'name',25,'style',1,'value',2],[],e,s,gg)
_(f5J,o0J)
_(o2J,f5J)
var lAK=_n('view')
_rz(z,lAK,'class',28,e,s,gg)
var aBK=_n('van-icon')
_rz(z,aBK,'name',29,e,s,gg)
_(lAK,aBK)
_(o2J,lAK)
_(b1J,o2J)
var tCK=_n('view')
_rz(z,tCK,'class',30,e,s,gg)
var eDK=_n('view')
_rz(z,eDK,'class',31,e,s,gg)
var bEK=_oz(z,32,e,s,gg)
_(eDK,bEK)
_(tCK,eDK)
var oFK=_n('view')
_rz(z,oFK,'class',33,e,s,gg)
var xGK=_mz(z,'input',['alwaysEmbed',-1,'bindinput',34,'cursorSpacing',1,'value',2,'name',3,'placeholder',4,'type',5],[],e,s,gg)
xGK.rawAttr={"model:value":"{{nickName}}",};_(oFK,xGK)
_(tCK,oFK)
_(b1J,tCK)
var oHK=_n('view')
_rz(z,oHK,'class',40,e,s,gg)
var fIK=_mz(z,'button',['bindtap',41,'class',1,'formType',2,'hoverClass',3],[],e,s,gg)
var cJK=_oz(z,45,e,s,gg)
_(fIK,cJK)
_(oHK,fIK)
var hKK=_mz(z,'button',['class',46,'formType',1,'hoverClass',2],[],e,s,gg)
var oLK=_oz(z,49,e,s,gg)
_(hKK,oLK)
_(oHK,hKK)
_(b1J,oHK)
_(cUJ,b1J)
_(oTJ,cUJ)
_(r,oTJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/ImproveUserProfile/ImproveUserProfile.wxml'] = [$gwx_XC_14, './components/ImproveUserProfile/ImproveUserProfile.wxml'];else __wxAppCode__['components/ImproveUserProfile/ImproveUserProfile.wxml'] = $gwx_XC_14( './components/ImproveUserProfile/ImproveUserProfile.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/ImproveUserProfile/ImproveUserProfile.wxss'] = setCssToHead([".",[1],"dialog{padding:0 ",[0,48],"}\n.",[1],"tips{border-bottom:",[0,1]," solid #f0f0f0;padding:",[0,74]," 0 ",[0,36],"}\n.",[1],"tips .",[1],"tips__title{color:#222;font-weight:700}\n.",[1],"tips .",[1],"tips__describe{color:#767676;font-size:",[0,26],";margin-top:",[0,20],"}\n.",[1],"form .",[1],"form__item{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid #f0f0f0;color:rgba(0,0,0,.9);display:-webkit-flex;display:flex;font-size:",[0,32],";padding:",[0,16]," 0;position:relative}\n.",[1],"form .",[1],"form__item-hd{color:#404040;margin-right:",[0,36],";padding:",[0,30]," 0}\n.",[1],"form .",[1],"form__item-bd{-webkit-flex:1;flex:1}\n.",[1],"form .",[1],"form__item-ft{color:#969799;padding-left:",[0,32],"}\n.",[1],"form .",[1],"form__opr-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,100],";margin-top:",[0,50],"}\n.",[1],"form .",[1],"form__button{border-radius:",[0,14],";height:",[0,90],";line-height:",[0,90],";margin:0 ",[0,16],";width:",[0,220],"}\n.",[1],"form .",[1],"form__button::after,.",[1],"form .",[1],"form__button::before{border:none}\n.",[1],"form .",[1],"save{background-color:#1aad19;color:#fff}\n.",[1],"form .",[1],"cancel{background-color:#f2f2f2;color:#1aad19}\n.",[1],"save-btn-hover{background-color:#179b16!important;color:hsla(0,0%,100%,.6)!important}\n.",[1],"cancel-btn-hover{background-color:#dedede!important;color:rgba(26,173,25,.6)!important}\n.",[1],"remove-button-style{background-color:initial;border:none;border-radius:0;margin:0;padding:0}\n.",[1],"remove-button-style::after,.",[1],"remove-button-style::before{border:none}\n.",[1],"choose-avatar{border-radius:",[0,8],";height:",[0,80],";overflow:hidden;width:",[0,80],"}\n.",[1],"choose-avatar wx-image{height:100%;vertical-align:initial;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/ImproveUserProfile/ImproveUserProfile.wxss:1:1457)",{path:"./components/ImproveUserProfile/ImproveUserProfile.wxss"});
}