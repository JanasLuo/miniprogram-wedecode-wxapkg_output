$gwx18_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_15 || [];
function gz$gwx18_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindv2__vc-wrapper'])
Z([3,'getPhoneNumber'])
Z([3,'handleWxLogin'])
Z([a,[3,'bindv2__vc--wechat '],[[2,'?:'],[[7],[3,'isBottomIcon']],[1,'bottom'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'downgrade']],[3,'isDefaultMobileLogin']]],[1,'no-margin-right'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isSelectProtocal']],[1,'getPhoneNumber'],[1,'']])
Z([a,[[2,'?:'],[[7],[3,'isBottomIcon']],[1,'快捷登录'],[1,'手机号快捷登录']]])
Z([[7],[3,'showWechatLogin']])
Z([3,'dealVeriBtnClick'])
Z([3,'verify-code'])
Z([[7],[3,'verifyCodeParam']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_15=true;
var x=['./pages/my_pages/accountv2/components/wechat-login/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_15_1()
var a2M=e_[x[0]].i
var t3M=_n('view')
_rz(z,t3M,'class',0,e,s,gg)
var b5M=_mz(z,'button',['bindgetphonenumber',1,'bindtap',1,'class',2,'openType',3],[],e,s,gg)
var o6M=_oz(z,5,e,s,gg)
_(b5M,o6M)
_(t3M,b5M)
var e4M=_v()
_(t3M,e4M)
if(_oz(z,6,e,s,gg)){e4M.wxVkey=1
var x7M=_mz(z,'verify-code',['binddealVeriBtnClick',7,'id',1,'param',2],[],e,s,gg)
_(e4M,x7M)
}
e4M.wxXCkey=1
e4M.wxXCkey=3
_(r,t3M)
_ai(a2M,x[1],e_,x[0],11,2)
var o8M=_v()
_(r,o8M)
var f9M=_oz(z,11,e,s,gg)
var c0M=_gd(x[0],f9M,e_,d_)
if(c0M){
var hAN=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
o8M.wxXCkey=3
c0M(hAN,hAN,o8M,gg)
gg.f=cur_globalf
}
else _w(f9M,x[0],12,14)
_ai(a2M,x[1],e_,x[0],13,2)
var oBN=_v()
_(r,oBN)
var cCN=_oz(z,13,e,s,gg)
var oDN=_gd(x[0],cCN,e_,d_)
if(oDN){
var lEN=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oBN.wxXCkey=3
oDN(lEN,lEN,oBN,gg)
gg.f=cur_globalf
}
else _w(cCN,x[0],14,14)
a2M.pop()
a2M.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/wechat-login/index.wxml'] = [$gwx18_XC_15, './pages/my_pages/accountv2/components/wechat-login/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/wechat-login/index.wxml'] = $gwx18_XC_15( './pages/my_pages/accountv2/components/wechat-login/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/my_pages/accountv2/components/wechat-login/index.wxss'] = setCssToHead([".",[1],"bindv2__vc{position:fixed;left:50%;top:",[0,158],";width:",[0,540],";min-height:",[0,420],";margin-left:",[0,-270],";background-color:#fff;border-radius:",[0,12],";font-size:0;box-sizing:border-box;z-index:11}\n.",[1],"bindv2__vc--wechat{position:relative;margin-top:",[0,90],";width:",[0,710],";height:",[0,80],";line-height:",[0,80],";text-align:center;font-size:",[0,32],";color:#fff;overflow:visible;background:linear-gradient(90deg,#07c160,#1aad19);box-shadow:0 ",[0,6]," ",[0,12]," 0 rgba(7,193,96,.2);border-radius:",[0,40],"}\n.",[1],"bindv2__vc--wechat:after{border:none}\n.",[1],"bindv2__vc--wechat.",[1],"bottom{margin-top:auto;margin-right:",[0,80],";padding:",[0,84]," 0 0;width:auto;height:auto;font-size:",[0,24],";color:#999;overflow:visible;line-height:1.5;background:#fff;box-shadow:none}\n.",[1],"bindv2__vc--wechat.",[1],"bottom:before{display:inline-block;position:absolute;top:",[0,-8],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,80],";height:",[0,80],";background:url(https://img12.360buyimg.com/imagetools/jfs/t1/101976/21/41226/1082/649bd6deF1ef54b41/a9e72ced395f896c.png) no-repeat;background-size:",[0,80],";content:\x22\x22}\n.",[1],"bindv2__vc--wechat.",[1],"no-margin-right{margin-right:0}\n",],undefined,{path:"./pages/my_pages/accountv2/components/wechat-login/index.wxss"});
}