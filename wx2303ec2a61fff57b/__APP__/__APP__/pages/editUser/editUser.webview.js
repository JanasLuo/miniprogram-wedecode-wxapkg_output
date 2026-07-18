$gwx_XC_144=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_144 || [];
function gz$gwx_XC_144_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_144_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'onChooseAvatar'])
Z([3,'open-button'])
Z([3,'chooseAvatar'])
Z([3,'right'])
Z([3,'头像'])
Z([3,'avatar'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'headImg']])
Z([[2,'!'],[[7],[3,'isCoachIdentity']]])
Z([3,'名称'])
Z([3,'handleUpdateUserName'])
Z([a,[3,'input '],[[2,'?:'],[[7],[3,'isCoachIdentity']],[1,'disabled'],[1,'']]])
Z([[7],[3,'isCoachIdentity']])
Z([3,'请输入昵称'])
Z([3,'nickname'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'realName']])
Z([3,'no-edit'])
Z([3,'用户编号'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'userCode']])
Z([3,'onGetPhoneNumber'])
Z([3,'update-mobile-button'])
Z([3,'getPhoneNumber'])
Z([3,'绑定手机号'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'mobile']])
Z(z[17])
Z([3,'绑定微信'])
Z([[6],[[7],[3,'userBaseInfo']],[3,'nickname']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_144_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_144_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_144=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_144=true;
var x=['./pages/editUser/editUser.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_144_1()
var fEED=_n('view')
_rz(z,fEED,'class',0,e,s,gg)
var cFED=_n('van-cell-group')
var hGED=_mz(z,'button',['bind:chooseavatar',1,'class',1,'openType',2],[],e,s,gg)
var oHED=_mz(z,'van-cell',['center',-1,'isLink',-1,'class',4,'title',1],[],e,s,gg)
var cIED=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(oHED,cIED)
_(hGED,oHED)
_(cFED,hGED)
var oJED=_mz(z,'van-cell',['center',-1,'isLink',9,'title',1],[],e,s,gg)
var lKED=_mz(z,'input',['bind:change',11,'class',1,'disabled',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(oJED,lKED)
_(cFED,oJED)
var aLED=_mz(z,'van-cell',['center',-1,'class',17,'title',1,'value',2],[],e,s,gg)
_(cFED,aLED)
var tMED=_mz(z,'button',['bindgetphonenumber',20,'class',1,'openType',2],[],e,s,gg)
var eNED=_mz(z,'van-cell',['center',-1,'isLink',-1,'title',23,'value',1],[],e,s,gg)
_(tMED,eNED)
_(cFED,tMED)
var bOED=_mz(z,'van-cell',['center',-1,'class',25,'title',1,'value',2],[],e,s,gg)
_(cFED,bOED)
_(fEED,cFED)
_(r,fEED)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_144";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_144();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/editUser/editUser.wxml'] = [$gwx_XC_144, './pages/editUser/editUser.wxml'];else __wxAppCode__['pages/editUser/editUser.wxml'] = $gwx_XC_144( './pages/editUser/editUser.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/editUser/editUser.wxss'] = setCssToHead([".",[1],"van-cell{font-size:",[0,28],"!important;height:",[0,108],";line-height:",[0,48],"!important;padding:",[0,32],"!important}\n.",[1],"van-cell .",[1],"van-cell__value{color:#606368;position:relative}\n.",[1],"right .",[1],"van-cell__value{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"open-button{margin:0;padding:0;text-align:left}\n.",[1],"avatar,.",[1],"open-button::after,.",[1],"open-button::before{border:none}\n.",[1],"avatar{background-color:#eee;border-radius:50%;display:inline-block;height:",[0,80],";margin:0;padding:0;width:",[0,80],"}\n.",[1],"disabled,.",[1],"no-edit .",[1],"van-cell__value{color:#b2b1b7!important}\n.",[1],"update-mobile-button{background:transparent;color:#606368;font-size:",[0,28],"!important;line-height:normal;margin:0;padding:0;text-align:left}\n.",[1],"update-mobile-button::after,.",[1],"update-mobile-button::before{border:none}\n",],undefined,{path:"./pages/editUser/editUser.wxss"});
}