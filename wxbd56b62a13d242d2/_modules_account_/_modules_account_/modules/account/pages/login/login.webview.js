$gwx0_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_10 || [];
function gz$gwx0_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'container'])
Z([3,'head'])
Z([3,'avatar-box'])
Z([3,'avatar'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'nickname'])
Z(z[5])
Z([3,'userNickName'])
Z([[2,'!'],[[7],[3,'showUnionLoginErr']]])
Z([3,'welcome'])
Z([3,'为了向您提供更好的车主服务，请同意腾讯车联合作车辆中使用您的微信用户信息（昵称、头像、地区及性别）'])
Z([3,'auth'])
Z([3,'clickCheckBox'])
Z([3,'checkbox'])
Z([[2,'!'],[[7],[3,'checked']]])
Z([3,'../../images/checkbox-unchecked.png'])
Z([3,'../../images/book_checked.png'])
Z([3,'authinfo'])
Z([3,'我已同意车辆使用我的微信用户信息'])
Z(z[13])
Z([a,[3,'visibility:'],[[2,'?:'],[[7],[3,'showProtocol']],[1,'visible'],[1,'hidden']]])
Z([3,'clickPrototolCheckBox'])
Z(z[15])
Z([[2,'!'],[[7],[3,'protocolChecked']]])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'我已同意腾讯我的车小程序'])
Z([3,'navProtocol'])
Z([3,'protocol'])
Z([3,'协议与规则'])
Z([3,'button-box'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'checked']]],[[2,'!'],[[7],[3,'protocolChecked']]]],[[7],[3,'loading']]])
Z([3,'showProtocolToast'])
Z([3,'disable-login'])
Z([a,[[7],[3,'btnText']]])
Z([[2,'&&'],[[7],[3,'hasUserInfo']],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([3,'loginHandler'])
Z([3,'confirm-login'])
Z([3,'agreePrivacyAuthorization'])
Z([a,z[37][1]])
Z([[2,'&&'],[[7],[3,'hasUserInfo']],[[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]]])
Z(z[39])
Z(z[40])
Z([a,z[37][1]])
Z([[7],[3,'enableGetUserprofile']])
Z([[7],[3,'canUseGetUserProfile']])
Z([3,'handleGetUserProfile'])
Z(z[40])
Z(z[41])
Z([a,z[37][1]])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([3,'getUserInfoHandler'])
Z(z[40])
Z([3,'getUserInfo|agreePrivacyAuthorization'])
Z([a,z[37][1]])
Z(z[54])
Z(z[40])
Z([3,'getUserInfo'])
Z([a,z[37][1]])
Z(z[53])
Z([3,'showUserinfoMask'])
Z(z[40])
Z(z[41])
Z([a,z[37][1]])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z(z[63])
Z(z[40])
Z([a,z[37][1]])
Z(z[11])
Z([3,'首次使用微信扫码登录，需要您绑定车厂账号'])
Z([3,'link-tip'])
Z([3,'您可以先注册 '])
Z([a,[[2,'||'],[[7],[3,'vAcctTitle']],[1,'车厂']],[3,'账号']])
Z([3,'关联腾讯车联账号后即可使用微信扫码完成 '])
Z([a,z[75][1],z[75][2]])
Z([3,' 登录'])
Z([3,'handleConfirmtap'])
Z([3,'userMask'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_10=true;
var x=['./modules/account/pages/login/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_10_1()
var oFJ=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var oHJ=_n('view')
_rz(z,oHJ,'class',2,e,s,gg)
var lIJ=_n('view')
_rz(z,lIJ,'class',3,e,s,gg)
var aJJ=_mz(z,'tms-user-profile',['class',4,'readOnly',1,'type',2],[],e,s,gg)
_(lIJ,aJJ)
_(oHJ,lIJ)
var tKJ=_mz(z,'tms-user-profile',['class',7,'readOnly',1,'type',2],[],e,s,gg)
_(oHJ,tKJ)
_(oFJ,oHJ)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,10,e,s,gg)){cGJ.wxVkey=1
var eLJ=_n('view')
_rz(z,eLJ,'class',11,e,s,gg)
var bMJ=_oz(z,12,e,s,gg)
_(eLJ,bMJ)
_(cGJ,eLJ)
var oNJ=_n('view')
_rz(z,oNJ,'class',13,e,s,gg)
var xOJ=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,16,e,s,gg)){oPJ.wxVkey=1
var fQJ=_n('image')
_rz(z,fQJ,'src',17,e,s,gg)
_(oPJ,fQJ)
}
else{oPJ.wxVkey=2
var cRJ=_n('image')
_rz(z,cRJ,'src',18,e,s,gg)
_(oPJ,cRJ)
}
oPJ.wxXCkey=1
_(oNJ,xOJ)
var hSJ=_n('view')
_rz(z,hSJ,'class',19,e,s,gg)
var oTJ=_oz(z,20,e,s,gg)
_(hSJ,oTJ)
_(oNJ,hSJ)
_(cGJ,oNJ)
var cUJ=_mz(z,'view',['class',21,'style',1],[],e,s,gg)
var oVJ=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,25,e,s,gg)){lWJ.wxVkey=1
var aXJ=_n('image')
_rz(z,aXJ,'src',26,e,s,gg)
_(lWJ,aXJ)
}
else{lWJ.wxVkey=2
var tYJ=_n('image')
_rz(z,tYJ,'src',27,e,s,gg)
_(lWJ,tYJ)
}
lWJ.wxXCkey=1
_(cUJ,oVJ)
var eZJ=_n('view')
_rz(z,eZJ,'class',28,e,s,gg)
var b1J=_oz(z,29,e,s,gg)
_(eZJ,b1J)
var o2J=_mz(z,'text',['bindtap',30,'class',1],[],e,s,gg)
var x3J=_oz(z,32,e,s,gg)
_(o2J,x3J)
_(eZJ,o2J)
_(cUJ,eZJ)
_(cGJ,cUJ)
var o4J=_n('view')
_rz(z,o4J,'class',33,e,s,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,34,e,s,gg)){f5J.wxVkey=1
var c6J=_mz(z,'button',['bindtap',35,'class',1],[],e,s,gg)
var h7J=_oz(z,37,e,s,gg)
_(c6J,h7J)
_(f5J,c6J)
}
else if(_oz(z,38,e,s,gg)){f5J.wxVkey=2
var o8J=_mz(z,'button',['bindagreeprivacyauthorization',39,'class',1,'openType',2],[],e,s,gg)
var c9J=_oz(z,42,e,s,gg)
_(o8J,c9J)
_(f5J,o8J)
}
else if(_oz(z,43,e,s,gg)){f5J.wxVkey=3
var o0J=_mz(z,'button',['bindtap',44,'class',1],[],e,s,gg)
var lAK=_oz(z,46,e,s,gg)
_(o0J,lAK)
_(f5J,o0J)
}
else{f5J.wxVkey=4
var aBK=_v()
_(f5J,aBK)
if(_oz(z,47,e,s,gg)){aBK.wxVkey=1
var tCK=_v()
_(aBK,tCK)
if(_oz(z,48,e,s,gg)){tCK.wxVkey=1
var eDK=_mz(z,'button',['bindagreeprivacyauthorization',49,'class',1,'openType',2],[],e,s,gg)
var bEK=_oz(z,52,e,s,gg)
_(eDK,bEK)
_(tCK,eDK)
}
else if(_oz(z,53,e,s,gg)){tCK.wxVkey=2
var oFK=_mz(z,'button',['bindgetuserinfo',54,'class',1,'openType',2],[],e,s,gg)
var xGK=_oz(z,57,e,s,gg)
_(oFK,xGK)
_(tCK,oFK)
}
else{tCK.wxVkey=3
var oHK=_mz(z,'button',['bindgetuserinfo',58,'class',1,'openType',2],[],e,s,gg)
var fIK=_oz(z,61,e,s,gg)
_(oHK,fIK)
_(tCK,oHK)
}
tCK.wxXCkey=1
}
else{aBK.wxVkey=2
var cJK=_v()
_(aBK,cJK)
if(_oz(z,62,e,s,gg)){cJK.wxVkey=1
var oLK=_mz(z,'button',['bindagreeprivacyauthorization',63,'class',1,'openType',2],[],e,s,gg)
var cMK=_oz(z,66,e,s,gg)
_(oLK,cMK)
_(cJK,oLK)
}
var hKK=_v()
_(aBK,hKK)
if(_oz(z,67,e,s,gg)){hKK.wxVkey=1
var oNK=_mz(z,'button',['bindtap',68,'class',1],[],e,s,gg)
var lOK=_oz(z,70,e,s,gg)
_(oNK,lOK)
_(hKK,oNK)
}
cJK.wxXCkey=1
hKK.wxXCkey=1
}
aBK.wxXCkey=1
}
f5J.wxXCkey=1
_(cGJ,o4J)
}
else{cGJ.wxVkey=2
var aPK=_n('view')
_rz(z,aPK,'class',71,e,s,gg)
var tQK=_oz(z,72,e,s,gg)
_(aPK,tQK)
_(cGJ,aPK)
var eRK=_n('view')
_rz(z,eRK,'class',73,e,s,gg)
var bSK=_n('view')
var oTK=_oz(z,74,e,s,gg)
_(bSK,oTK)
var xUK=_n('text')
var oVK=_oz(z,75,e,s,gg)
_(xUK,oVK)
_(bSK,xUK)
_(eRK,bSK)
var fWK=_n('view')
var cXK=_oz(z,76,e,s,gg)
_(fWK,cXK)
var hYK=_n('text')
var oZK=_oz(z,77,e,s,gg)
_(hYK,oZK)
_(fWK,hYK)
var c1K=_oz(z,78,e,s,gg)
_(fWK,c1K)
_(eRK,fWK)
_(cGJ,eRK)
}
cGJ.wxXCkey=1
_(r,oFJ)
var o2K=_mz(z,'userinfo-mask',['bind:confirmTap',79,'id',1],[],e,s,gg)
_(r,o2K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/login/login.wxml'] = [$gwx0_XC_10, './modules/account/pages/login/login.wxml'];else __wxAppCode__['modules/account/pages/login/login.wxml'] = $gwx0_XC_10( './modules/account/pages/login/login.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/account/pages/login/login.wxss'] = setCssToHead(["body{background:#fff}\nwx-button::after{display:none}\n.",[1],"container{padding:",[0,64]," ",[0,80]," 0}\n.",[1],"head{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"avatar-box{border:",[0,4]," solid rgba(0,0,0,.06);border-radius:50%;box-shadow:0 ",[0,16]," ",[0,28]," rgba(0,0,0,.06);box-sizing:border-box;-webkit-flex-grow:0;flex-grow:0;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,176],";overflow:hidden;width:",[0,176],"}\n.",[1],"avatar{height:100%;width:100%}\n.",[1],"nickname{font-size:",[0,40],";margin-left:",[0,40],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"nickname,.",[1],"welcome{color:#4d4d4d;font-weight:700}\n.",[1],"welcome{font-size:",[0,28],";line-height:",[0,44],";margin:",[0,64]," 0 ",[0,48],"}\n.",[1],"auth{display:-webkit-flex;display:flex;margin-bottom:",[0,24],"}\n.",[1],"checkbox{height:",[0,32],";margin:",[0,4]," ",[0,10]," 0 0;width:",[0,32],"}\n.",[1],"checkbox wx-image{height:100%;width:100%}\n.",[1],"authinfo{color:#888;font-size:",[0,28],"}\n.",[1],"button-box{margin-top:",[0,128],"}\n.",[1],"button-box wx-button{border-radius:",[0,8],";color:#fff;font-weight:700}\n.",[1],"confirm-login{background:#1569f3}\n.",[1],"disable-login{background:#ddd}\n.",[1],"link-tip{margin-top:",[0,32],"}\n.",[1],"link-tip \x3e wx-view{color:#4d4d4d;font-size:",[0,28],";line-height:",[0,44],";position:relative}\n.",[1],"link-tip \x3e wx-view:not(:last-child){margin-bottom:",[0,16],"}\n.",[1],"link-tip \x3e wx-view::before{background-color:#d8d8d8;border-radius:50%;content:\x22\x22;display:block;height:",[0,12],";left:",[0,-22],";position:absolute;top:",[0,16],";width:",[0,12],"}\n.",[1],"link-tip \x3e wx-view \x3e wx-text{font-weight:700}\n.",[1],"protocol{color:#3a77ff}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/account/pages/login/login.wxss:1:1339)",{path:"./modules/account/pages/login/login.wxss"});
}