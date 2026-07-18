$gwx18_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_7 || [];
function gz$gwx18_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z([[7],[3,'showStatus']])
Z([3,'modal'])
Z([3,'onAuthChanged'])
Z([3,'showUserinfoMask'])
Z([3,'设置你的头像昵称，方便位置共享时好友查询你的位置'])
Z([[7],[3,'showUserInfoModal']])
Z([3,'加入集结'])
Z([3,'marker-canvas'])
Z([3,'marker'])
Z([[7],[3,'showActionModal']])
Z([3,'action-modal'])
Z([3,'content'])
Z([3,'title'])
Z([3,'提示'])
Z([3,'info'])
Z([3,'你已经在一个集结中，是否直接进入？'])
Z([3,'btn-wrap'])
Z([3,'onAction'])
Z([3,'btn'])
Z([3,'create'])
Z([3,'btn-hover'])
Z([3,'创建新的集结'])
Z(z[18])
Z(z[19])
Z([3,'join'])
Z(z[21])
Z([3,'进入已有集结'])
Z([3,'handleConfirmtap'])
Z([3,'设置你的头像昵称，方便好友查看你的位置'])
Z([3,'./images/rally.png'])
Z([3,'userMask'])
Z([3,'集结'])
Z([3,'onAgree'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_7=true;
var x=['./modules/travelmap/pages/travelmap.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_7_1()
var oXF=_mz(z,'travel-app',['option',0,'showStatus',1],[],e,s,gg)
_(r,oXF)
var cYF=_n('modal')
_rz(z,cYF,'id',2,e,s,gg)
_(r,cYF)
var oZF=_mz(z,'tms-auth-userinfo',['bind:auth-changed',3,'bind:showMask',1,'desc',2,'showUserInfoModal',3,'title',4],[],e,s,gg)
_(r,oZF)
var l1F=_mz(z,'canvas',['canvasId',8,'class',1],[],e,s,gg)
_(r,l1F)
var hWF=_v()
_(r,hWF)
if(_oz(z,10,e,s,gg)){hWF.wxVkey=1
var a2F=_n('cover-view')
_rz(z,a2F,'class',11,e,s,gg)
var t3F=_n('cover-view')
_rz(z,t3F,'class',12,e,s,gg)
var e4F=_n('cover-view')
_rz(z,e4F,'class',13,e,s,gg)
var b5F=_oz(z,14,e,s,gg)
_(e4F,b5F)
_(t3F,e4F)
var o6F=_n('cover-view')
_rz(z,o6F,'class',15,e,s,gg)
var x7F=_oz(z,16,e,s,gg)
_(o6F,x7F)
_(t3F,o6F)
var o8F=_n('cover-view')
_rz(z,o8F,'class',17,e,s,gg)
var f9F=_mz(z,'cover-view',['catchtap',18,'class',1,'data-action',2,'hoverClass',3],[],e,s,gg)
var c0F=_oz(z,22,e,s,gg)
_(f9F,c0F)
_(o8F,f9F)
var hAG=_mz(z,'cover-view',['catchtap',23,'class',1,'data-action',2,'hoverClass',3],[],e,s,gg)
var oBG=_oz(z,27,e,s,gg)
_(hAG,oBG)
_(o8F,hAG)
_(t3F,o8F)
_(a2F,t3F)
_(hWF,a2F)
}
var cCG=_mz(z,'userinfo-mask',['bind:confirmTap',28,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(r,cCG)
var oDG=_n('protocol-modal')
_rz(z,oDG,'bindagree',33,e,s,gg)
_(r,oDG)
hWF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/travelmap/pages/travelmap.wxml'] = [$gwx18_XC_7, './modules/travelmap/pages/travelmap.wxml'];else __wxAppCode__['modules/travelmap/pages/travelmap.wxml'] = $gwx18_XC_7( './modules/travelmap/pages/travelmap.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/travelmap/pages/travelmap.wxss'] = setCssToHead(["body{height:100%;overflow-y:hidden}\n.",[1],"marker{height:",[0,212],";left:",[0,-9999],";position:fixed;top:",[0,-9999],";width:",[0,212],";z-index:-9999}\n.",[1],"action-modal{-webkit-align-items:center;align-items:center;background:transparent;bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:99999}\n.",[1],"action-modal .",[1],"content{background:#fff;border-radius:",[0,16],";box-sizing:border-box;margin-top:",[0,-100],";width:calc(100% - ",[0,160],")}\n.",[1],"action-modal .",[1],"content .",[1],"title{color:#333;font-size:",[0,32],";font-weight:700;margin:",[0,40]," 0;text-align:center}\n.",[1],"action-modal .",[1],"content .",[1],"info{color:#333;font-size:",[0,28],";font-weight:700;line-height:1.5;padding:",[0,20],";text-align:center}\n.",[1],"action-modal .",[1],"content .",[1],"btn-wrap{border-top:",[0,1]," solid rgba(0,0,0,.05);color:#333;display:-webkit-flex;display:flex;font-size:",[0,32],";font-weight:700;margin-top:",[0,40],";text-align:center}\n.",[1],"action-modal .",[1],"content .",[1],"btn-wrap .",[1],"btn{box-sizing:border-box;-webkit-flex:0 0 50%;flex:0 0 50%;height:",[0,92],";line-height:",[0,92],"}\n.",[1],"action-modal .",[1],"content .",[1],"btn-wrap .",[1],"btn:first-child{border-right:",[0,1]," solid rgba(0,0,0,.05)}\n.",[1],"btn-hover{opacity:.7}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/travelmap/pages/travelmap.wxss:1:1)",{path:"./modules/travelmap/pages/travelmap.wxss"});
}