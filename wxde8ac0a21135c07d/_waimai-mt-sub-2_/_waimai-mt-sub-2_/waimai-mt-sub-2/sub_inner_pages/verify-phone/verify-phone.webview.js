$gwx67_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_124 || [];
function gz$gwx67_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'page-root'])
Z([3,'verify-phone-desc'])
Z([a,[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'verifyPhoneData']],[3,'wm_verify_user_type']],[1,2]],[[6],[[7],[3,'verifyPhoneData']],[3,'feedback_call']],[1,'为保证送餐员能联系到您，请验证您的账户绑定手机号']],[3,' ']])
Z([3,'ui-form-block'])
Z([3,'ui-form-item'])
Z([3,'verify-phone-bind'])
Z([a,[3,' 手机号： '],[[6],[[7],[3,'verifyPhoneData']],[3,'bind_phone']],z[3][1]])
Z([3,'onClickVerifyPhoneCheck'])
Z([[2,'?:'],[[7],[3,'verifyPhoneSeconds']],[1,''],[1,'onClickVerifyPhoneSend']])
Z([a,[3,'ui-btn verify-phone-send '],[[2,'?:'],[[7],[3,'verifyPhoneSeconds']],[1,'ui-btn-disabled verify-phone-send-disabled'],[1,'']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'verifyPhoneData']],[3,'wm_verify_user_type']],[1,2]],[1,2],[1,1]])
Z([[7],[3,'verifyPhoneSeconds']])
Z([a,z[3][1],[[2,'?:'],[[7],[3,'verifyPhoneSeconds']],[[2,'+'],[[2,'+'],[1,'重新获取（'],[[7],[3,'verifyPhoneSeconds']]],[1,'）']],[1,'发送验证码']],z[3][1]])
Z(z[5])
Z([3,'onInputVerifyPhoneCode'])
Z([3,'ui-form-input verify-phone-input'])
Z([[7],[3,'verifyPhoneInputFocus']])
Z([3,'请输入收到的验证码'])
Z([3,'number'])
Z([[7],[3,'verifyPhoneCode']])
Z([3,'onClickVerifyPhoneClear'])
Z([3,'ui-form-input-clear'])
Z([[2,'!'],[[7],[3,'verifyPhoneCode']]])
Z([[2,'?:'],[[7],[3,'verifyPhoneCode']],[1,'onClickVerifyPhoneCheck'],[1,'']])
Z([a,[3,'ui-btn verify-phone-submit '],[[2,'?:'],[[7],[3,'verifyPhoneCode']],[1,''],[1,'ui-btn-disabled']]])
Z(z[23])
Z([3,'提交'])
Z([[2,'==='],[[6],[[7],[3,'verifyPhoneData']],[3,'wm_verify_user_type']],[1,3]])
Z([3,'verify-phone-call'])
Z([3,' 收不到短信? '])
Z([a,[3,'ui-inline verify-phone-call-strong '],[[2,'?:'],[[2,'!'],[[7],[3,'verifyPhoneCallSeconds']]],[1,'verify-phone-call-underline'],[1,'']]])
Z([a,z[3][1],[[2,'?:'],[[7],[3,'verifyPhoneCallSeconds']],[[2,'+'],[[2,'+'],[1,'语音验证码（'],[[7],[3,'verifyPhoneCallSeconds']]],[1,'s重新获取）']],[1,'点击获取语音验证码']],z[3][1]])
Z([[2,'?:'],[[7],[3,'verifyPhoneCallSeconds']],[1,''],[1,'onClickVerifyPhoneCall']])
Z([3,'verify-phone-call-tap'])
Z([3,'2'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'verifyPhoneData']],[3,'contact_phone_verifycode_switch_for_order']],[1,1]],[[7],[3,'verifyPhoneContactShow']]])
Z([3,'onClickVerifyPhoneContact'])
Z([3,'verify-phone-contact-tap'])
Z([3,'verify-phone-contact-text'])
Z([a,z[3][1],[[6],[[7],[3,'verifyPhoneData']],[3,'feedback_call']],z[3][1]])
Z([3,' 仍未收到验证码吗? 拨打 '])
Z([3,'ui-inline verify-phone-call-strong verify-phone-call-underline'])
Z([3,' 查询热线 '])
Z([a,[3,' 快速获取吧（'],[[6],[[7],[3,'verifyPhoneData']],[3,'customer_service_time']],[3,'提供服务） ']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_124=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml','../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_124_1()
var b9SE=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var o0SE=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,b9SE,gg);
var oBTE=_n('view')
_rz(z,oBTE,'class',2,e,s,gg)
var fCTE=_oz(z,3,e,s,gg)
_(oBTE,fCTE)
_(b9SE,oBTE)
var cDTE=_n('view')
_rz(z,cDTE,'class',4,e,s,gg)
var hETE=_n('view')
_rz(z,hETE,'class',5,e,s,gg)
var oFTE=_n('view')
_rz(z,oFTE,'class',6,e,s,gg)
var cGTE=_oz(z,7,e,s,gg)
_(oFTE,cGTE)
_(hETE,oFTE)
var oHTE=_mz(z,'button',['bindconfirm',8,'bindtap',1,'class',2,'data-sendtype',3,'disabled',4],[],e,s,gg)
var lITE=_oz(z,13,e,s,gg)
_(oHTE,lITE)
_(hETE,oHTE)
_(cDTE,hETE)
var aJTE=_n('view')
_rz(z,aJTE,'class',14,e,s,gg)
var tKTE=_mz(z,'input',['bindinput',15,'class',1,'focus',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(aJTE,tKTE)
var eLTE=_mz(z,'view',['bindtap',21,'class',1,'hidden',2],[],e,s,gg)
_(aJTE,eLTE)
_(cDTE,aJTE)
_(b9SE,cDTE)
var bMTE=_mz(z,'button',['bindtap',24,'class',1,'disabled',2],[],e,s,gg)
var oNTE=_oz(z,27,e,s,gg)
_(bMTE,oNTE)
_(b9SE,bMTE)
var xATE=_v()
_(b9SE,xATE)
if(_oz(z,28,e,s,gg)){xATE.wxVkey=1
var xOTE=_n('view')
_rz(z,xOTE,'class',29,e,s,gg)
var fQTE=_oz(z,30,e,s,gg)
_(xOTE,fQTE)
var cRTE=_n('view')
_rz(z,cRTE,'class',31,e,s,gg)
var hSTE=_oz(z,32,e,s,gg)
_(cRTE,hSTE)
_(xOTE,cRTE)
var oTTE=_mz(z,'view',['bindtap',33,'class',1,'data-sendtype',2],[],e,s,gg)
_(xOTE,oTTE)
var oPTE=_v()
_(xOTE,oPTE)
if(_oz(z,36,e,s,gg)){oPTE.wxVkey=1
var cUTE=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
_(oPTE,cUTE)
var oVTE=_n('view')
_rz(z,oVTE,'class',39,e,s,gg)
var lWTE=_oz(z,40,e,s,gg)
_(oVTE,lWTE)
_(oPTE,oVTE)
var aXTE=_oz(z,41,e,s,gg)
_(oPTE,aXTE)
var tYTE=_n('view')
_rz(z,tYTE,'class',42,e,s,gg)
var eZTE=_oz(z,43,e,s,gg)
_(tYTE,eZTE)
_(oPTE,tYTE)
var b1TE=_oz(z,44,e,s,gg)
_(oPTE,b1TE)
}
oPTE.wxXCkey=1
_(xATE,xOTE)
}
xATE.wxXCkey=1
o0SE.pop()
_(r,b9SE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml'] = [$gwx67_XC_124, './waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml'] = $gwx67_XC_124( './waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxss'] = setCssToHead([[2,"./waimai-mt-sub-2/app.wxss"],"body{font-size:",[0,24],"}\n.",[1],"ui-form-block{padding:0 ",[0,30],"}\n.",[1],"verify-phone-desc{background:#a9aeb2;color:#fff;font-size:",[0,20],";line-height:",[0,30],";margin-bottom:",[0,20],";padding:",[0,18]," ",[0,20],"}\n.",[1],"verify-phone-bind{color:#333}\n.",[1],"verify-phone-input{color:#aaa;padding-left:0}\n.",[1],"verify-phone-send{border:",[0,1]," solid #eee;font-size:",[0,24],";height:",[0,72],";line-height:",[0,72],";margin:0 0 0 auto}\n.",[1],"verify-phone-send:after{display:none}\n.",[1],"verify-phone-check{background:#ffd300!important;color:#6b450a!important;font-size:",[0,40],";height:",[0,88],";line-height:",[0,88],";margin-top:",[0,40],";width:100%}\nwx-button[disabled].",[1],"verify-phone-send-disabled{background-color:initial!important;color:#ccc!important}\n.",[1],"verify-phone-submit{margin:",[0,30]," ",[0,30]," ",[0,50],"}\n.",[1],"verify-phone-call{color:#666;margin:0 ",[0,30],";padding-top:",[0,10],";position:relative}\n.",[1],"verify-phone-call-tap{height:",[0,100],";left:",[0,120],";position:absolute;top:0;width:",[0,300],"}\n.",[1],"verify-phone-contact-tap{height:",[0,100],";left:",[0,200],";position:absolute;top:",[0,220],";width:",[0,200],"}\n.",[1],"verify-phone-call-strong{color:#348bed}\n.",[1],"verify-phone-call-underline{text-decoration:underline}\n.",[1],"verify-phone-contact-text{background:#eee;border:",[0,1]," solid #ddd;border-radius:",[0,5],";color:#666;margin:",[0,80]," 0 ",[0,50],";padding:",[0,20]," ",[0,12],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxss:1:3765)",{path:"./waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxss"});
}