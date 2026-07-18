var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/discover/event/detail.json'] = {"navigationBarTextStyle":"white","navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"event-detail":"/pages/discover/wzq-lite-discovery/components/event-detail/mp/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/flash/main.json'] = {"enablePullDownRefresh":false,"usingComponents":{"fast-news":"/pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/index.json'] = {"component":true,"usingComponents":{"top-bar":"/components/topbar/index","privacy-policy-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal","discover-content":"/pages/discover/wzq-lite-discovery/components/discover-content/mp/index","empty-news":"/pages/newsCon/utils/empty","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"empty-news":"view"}};
		__wxAppCode__['pages/discover/stock-topic-plaza/components/main/mp/index.json'] = {"usingComponents":{"topic-list":"/pages/discover/stock-topic-plaza/components/topic-list/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/stock-topic-plaza/components/topic-list/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wx-hot-news/main.json'] = {"enablePullDownRefresh":false,"usingComponents":{"weixin-news":"/pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wx-top-news/main.json'] = {"navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"weixin-tops":"/pages/discover/wzq-lite-discovery/components/wx-tops/mp/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/discover-content.json'] = {"component":true,"usingComponents":{"weixin-tops":"/pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content","discover-headline":"/pages/discover/wzq-lite-discovery/components/discover-headline/index","hot-topic":"/pages/discover/wzq-lite-discovery/components/hot-topic/index","more-btn":"/pages/discover/wzq-lite-discovery/components/discover-content/more-btn","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/more-btn.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/mp/index.json'] = {"component":true,"usingComponents":{"discover-content":"/pages/discover/wzq-lite-discovery/components/discover-content/discover-content","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/index.json'] = {"component":true,"usingComponents":{"headline-item":"/pages/discover/wzq-lite-discovery/components/discover-headline/headline-item","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/danmaku.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/index.json'] = {"component":true,"usingComponents":{"danmaku":"/pages/discover/wzq-lite-discovery/components/event-detail/danmaku","eventinfo":"/pages/discover/wzq-lite-discovery/components/event-detail/eventinfo","news":"/pages/discover/wzq-lite-discovery/components/event-detail/news","basket-overview":"/pages/stockBasket/wzq-lite-basket/components/basketOverview","com-list":"/pages/commentSbg/wzq-lite-comment/pages/discovery-event/index","com-edit":"/pages/commentSbg/wzq-lite-comment/components/comEdit/index","stock-list":"/pages/discover/wzq-lite-discovery/components/stock-tag/stock-list","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"basket-overview":"view","com-list":"view","com-edit":"view"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/mp/index.json'] = {"usingComponents":{"event-detail":"/pages/discover/wzq-lite-discovery/components/event-detail/index","hot-event-bar":"/pages/newsSbg/stock-common-bar/component/hot-event-bar/hotEventBar","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true,"componentPlaceholder":{"hot-event-bar":"view"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news-item.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news.json'] = {"component":true,"usingComponents":{"new-item":"/pages/discover/wzq-lite-discovery/components/event-detail/news-item","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.json'] = {"component":true,"usingComponents":{"fast-news-item-footer":"/pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.json'] = {"usingComponents":{"fast-news-item":"/pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.json'] = {"usingComponents":{"fast-news-content":"/pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/index.json'] = {"component":true,"usingComponents":{"topic-item":"/pages/discover/wzq-lite-discovery/components/hot-topic/topic-item","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.json'] = {"component":true,"usingComponents":{"base-image":"/pages/commentSbg/wzq-lite-comment/components/baseImage/index","item-header":"/pages/commentSbg/wzq-lite-comment/components/itemHeader/index","short-content":"/pages/commentSbg/wzq-lite-comment/components/shortContent/index","long-content":"/pages/commentSbg/wzq-lite-comment/components/longContent/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"base-image":"view","item-header":"view","short-content":"view","long-content":"view"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.json'] = {"component":true,"usingComponents":{"com-item":"/pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.json'] = {"component":true,"usingComponents":{"topic-comment":"/pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/shareButton.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.json'] = {"component":true,"usingComponents":{"weixin-news-content":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.json'] = {"component":true,"usingComponents":{"weixin-news-item-type1":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1","weixin-news-item-type2":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2","weixin-news-item-type3":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.json'] = {"component":true,"usingComponents":{"stock-tag":"/pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag","stock-tag-lite":"/pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.json'] = {"component":true,"usingComponents":{"news-item-basket":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket","news-item-footer":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer","stock-tag":"/pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.json'] = {"component":true,"usingComponents":{"news-item-basket":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket","news-item-footer":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer","stock-tag":"/pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.json'] = {"component":true,"usingComponents":{"news-item-basket":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket","news-item-footer":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer","stock-tag":"/pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.json'] = {"component":true,"usingComponents":{"weixin-tops-content":"/pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.json'] = {"component":true,"usingComponents":{"weixin-newsitem-top":"/pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top","share-button":"/pages/discover/wzq-lite-discovery/components/shareButton","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.json'] = {"component":true,"usingComponents":{"news-item-basket":"/pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket","stock-tag":"/pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx21 || [];
__WXML_GLOBAL__.ops_set.$gwx21=z;
__WXML_GLOBAL__.ops_init.$gwx21=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx21();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/discover/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/discover/');$gwx21_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_0 || [];
function gz$gwx21_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container _div data-v-a9fde4b0'])
Z([3,'__l'])
Z([3,'data-v-a9fde4b0'])
Z([3,'5e27c77a-1'])
Z([[7],[3,'eventId']])
Z(z[1])
Z([3,'__e'])
Z([3,'data-v-a9fde4b0 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'refreshSuccess']]]]]]]]])
Z([3,'eventDetailRef'])
Z(z[4])
Z([[7],[3,'isOnShow']])
Z([[7],[3,'isSharePage']])
Z([[7],[3,'reportPrefix']])
Z([3,'5e27c77a-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_0=true;
var x=['./pages/discover/event/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'event-detail',['bind:__l',5,'bind:refreshSuccess',1,'class',2,'data-event-opts',3,'data-ref',4,'eventId',5,'isOnShow',6,'isSharePage',7,'reportPrefix',8,'vueId',9],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/event/detail.wxml'] = [$gwx21_XC_0, './pages/discover/event/detail.wxml'];else __wxAppCode__['pages/discover/event/detail.wxml'] = $gwx21_XC_0( './pages/discover/event/detail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/event/detail.wxss'] = setCssToHead([".",[1],"container.",[1],"data-v-a9fde4b0{height:100%}\n",],undefined,{path:"./pages/discover/event/detail.wxss"});
}$gwx21_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_1 || [];
function gz$gwx21_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fast-news _div data-v-6445b9b0'])
Z([3,'__l'])
Z([3,'data-v-6445b9b0'])
Z([3,'4bfdf99e-1'])
Z([[7],[3,'didFinishAbt']])
Z([[7],[3,'abtConfig']])
Z(z[1])
Z(z[2])
Z([3,'4bfdf99e-2'])
Z([3,'share-wrapper _div data-v-6445b9b0'])
Z([3,'shareWidget data-v-6445b9b0'])
Z([3,'myCanvas'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[1,'222px']],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[1,'177.6px']],[1,';']]])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_1=true;
var x=['./pages/discover/flash/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var cI=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'fast-news',['abtConfig',5,'bind:__l',1,'class',2,'vueId',3],[],e,s,gg)
_(oH,oJ)
}
var lK=_n('view')
_rz(z,lK,'class',9,e,s,gg)
var aL=_mz(z,'canvas',['class',10,'id',1,'style',2,'type',3],[],e,s,gg)
_(lK,aL)
_(hG,lK)
oH.wxXCkey=1
oH.wxXCkey=3
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/flash/main.wxml'] = [$gwx21_XC_1, './pages/discover/flash/main.wxml'];else __wxAppCode__['pages/discover/flash/main.wxml'] = $gwx21_XC_1( './pages/discover/flash/main.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/flash/main.wxss'] = setCssToHead([".",[1],"fast-news.",[1],"data-v-6445b9b0{height:100%}\n.",[1],"share-wrapper.",[1],"data-v-6445b9b0{height:0;left:0;opacity:0;overflow:hidden;position:absolute;top:0;width:0}\n.",[1],"share-wrapper .",[1],"shareWidget.",[1],"data-v-6445b9b0{left:105vw;position:absolute}\n",],undefined,{path:"./pages/discover/flash/main.wxss"});
}$gwx21_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_2 || [];
function gz$gwx21_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-497dd397'])
Z([[7],[3,'skin']])
Z([3,'__l'])
Z([3,'__e'])
Z(z[3])
Z([3,'top-bar data-v-497dd397 vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^getBarHeight']],[[4],[[5],[[4],[[5],[1,'setHeight']]]]]]]],[[4],[[5],[[5],[1,'^getTitleHeight']],[[4],[[5],[[4],[[5],[1,'setTHeight']]]]]]]]])
Z([3,'topBar'])
Z([3,'discover'])
Z([[7],[3,'hideTitle']])
Z([[7],[3,'premoteMixin']])
Z([3,'47099fc1-1'])
Z(z[2])
Z(z[3])
Z(z[3])
Z([3,'data-v-497dd397 vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^onLoadContent']],[[4],[[5],[[4],[[5],[1,'onLoadContent']]]]]]]],[[4],[[5],[[5],[1,'^onScroll']],[[4],[[5],[[4],[[5],[1,'scroll']]]]]]]]])
Z([3,'discoverContent'])
Z([[7],[3,'isOnShow']])
Z([[7],[3,'reportPrefix']])
Z([[7],[3,'scrollStyle']])
Z([3,'47099fc1-2'])
Z(z[2])
Z(z[3])
Z([3,'data-v-497dd397'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showPrivacyPolicy']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'showPrivacyPolicy']])
Z([3,'47099fc1-3'])
Z([[7],[3,'preloadNewsCon']])
Z(z[2])
Z(z[24])
Z([3,'47099fc1-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_2=true;
var x=['./pages/discover/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_2_1()
var eN=_mz(z,'view',['class',0,'data-st-theme',1],[],e,s,gg)
var oP=_mz(z,'top-bar',['bind:__l',2,'bind:getBarHeight',1,'bind:getTitleHeight',2,'class',3,'data-event-opts',4,'data-ref',5,'from',6,'hideTitle',7,'premoteMixin',8,'vueId',9],[],e,s,gg)
_(eN,oP)
var xQ=_mz(z,'discover-content',['bind:__l',12,'bind:onLoadContent',1,'bind:onScroll',2,'class',3,'data-event-opts',4,'data-ref',5,'isOnShow',6,'reportPrefix',7,'scrollStyle',8,'vueId',9],[],e,s,gg)
_(eN,xQ)
var oR=_mz(z,'privacy-policy-modal',['bind:__l',22,'bind:input',1,'class',2,'data-event-opts',3,'value',4,'vueId',5],[],e,s,gg)
_(eN,oR)
var bO=_v()
_(eN,bO)
if(_oz(z,28,e,s,gg)){bO.wxVkey=1
var fS=_mz(z,'empty-news',['bind:__l',29,'class',1,'vueId',2],[],e,s,gg)
_(bO,fS)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/index.wxml'] = [$gwx21_XC_2, './pages/discover/index.wxml'];else __wxAppCode__['pages/discover/index.wxml'] = $gwx21_XC_2( './pages/discover/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/index.wxss'] = setCssToHead([".",[1],"loading-container.",[1],"data-v-497dd397{height:100%}\n.",[1],"scroll-wrapper.",[1],"data-v-497dd397{background-color:var(--fill-1)!important;box-sizing:border-box;color:var(--color-heavygray);position:relative}\n.",[1],"scroll-container.",[1],"data-v-497dd397{background-image:linear-gradient(180deg,hsla(0,0%,100%,.6),hsla(0,0%,100%,0));background-position:0 0;background-repeat:no-repeat;background-size:100% 22.667vmin}\n.",[1],"tabbar-move-up.",[1],"data-v-497dd397{transition-timing-function:ease-out}\n.",[1],"tabbar-move-down.",[1],"data-v-497dd397{transition-timing-function:ease-in}\n.",[1],"counter-wrapper.",[1],"data-v-497dd397{bottom:4.267vmin;display:flex;justify-content:center;left:0;position:fixed;right:0;z-index:10}\n.",[1],"counter-wrapper .",[1],"counter-container.",[1],"data-v-497dd397{align-items:center;background-color:var(--fill-2);border:.133vmin solid var(--border-light);border-radius:3.733vmin;box-shadow:0 1.067vmin 1.067vmin rgba(0,0,0,.04);color:var(--color-lightgray-2);display:flex;font-size:3.2vmin;height:6.4vmin;justify-content:center;width:16.933vmin}\n.",[1],"counter-wrapper .",[1],"counter-num.",[1],"data-v-497dd397{color:var(--color-blue)}\n.",[1],"counter-wrapper .",[1],"counter-line.",[1],"data-v-497dd397{margin:0 1.067vmin}\n.",[1],"tool-tips-wrapper.",[1],"data-v-497dd397{background-color:#00000066;display:flex;flex-direction:column;height:100vh;justify-content:flex-end;left:0;position:absolute;top:0;width:100vw;z-index:101}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips.",[1],"data-v-497dd397{background:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;color:var(--color-heavygray);flex:0;padding-bottom:calc(env(safe-area-inset-bottom));width:100%}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container.",[1],"data-v-497dd397{align-items:center;display:flex;font-size:4.8vmin;font-weight:600;height:14.933vmin;justify-content:center;line-height:1;position:relative}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container .",[1],"close-button.",[1],"data-v-497dd397{background-image:url(https://st.gtimg.com/design/a6d00cd9b7bf647bebda9875bd5b1301.png);background-position:50%;background-repeat:no-repeat;background-size:2.667vmin 2.667vmin;height:5.867vmin;position:absolute;right:3.2vmin;top:4.667vmin;width:5.867vmin}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"tips-info.",[1],"data-v-497dd397{font-size:4.267vmin;line-height:8.533vmin;min-height:30.4vmin;padding:0 3.2vmin}\n",],undefined,{path:"./pages/discover/index.wxss"});
}$gwx21_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_3 || [];
function gz$gwx21_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z(z[0])
Z([3,'topic-list data-v-a813e63a'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[1,'pullRefresh']]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[1,'loadMore']]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onListScroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z([3,'100'])
Z([[7],[3,'refreshTriggered']])
Z(z[5])
Z([3,'topic-list-padding _div data-v-a813e63a'])
Z([3,'__l'])
Z(z[0])
Z(z[0])
Z([3,'data-v-a813e63a vue-ref'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'refreshSuccess']]]]]]]],[[4],[[5],[[5],[1,'^refreshFail']],[[4],[[5],[[4],[[5],[1,'refreshFail']]]]]]]]])
Z([3,'topicListRef'])
Z([3,'195d54b4-1'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([3,'status-container _div data-v-a813e63a'])
Z(z[10])
Z(z[0])
Z([3,'data-v-a813e63a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z([[7],[3,'pageStatus']])
Z([3,'195d54b4-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_3=true;
var x=['./pages/discover/stock-topic-plaza/components/main/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_3_1()
var hU=_mz(z,'scroll-view',['bindrefresherrefresh',0,'bindscroll',1,'bindscrolltolower',1,'class',2,'data-event-opts',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'scrollY',7],[],e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',9,e,s,gg)
var oX=_mz(z,'topic-list',['bind:__l',10,'bind:refreshFail',1,'bind:refreshSuccess',2,'class',3,'data-custom-hidden',4,'data-event-opts',5,'data-ref',6,'vueId',7],[],e,s,gg)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,18,e,s,gg)){cW.wxVkey=1
var lY=_n('view')
_rz(z,lY,'class',19,e,s,gg)
var aZ=_mz(z,'st-status',['bind:__l',20,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(lY,aZ)
_(cW,lY)
}
cW.wxXCkey=1
cW.wxXCkey=3
_(hU,oV)
_(r,hU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/stock-topic-plaza/components/main/mp/index.wxml'] = [$gwx21_XC_3, './pages/discover/stock-topic-plaza/components/main/mp/index.wxml'];else __wxAppCode__['pages/discover/stock-topic-plaza/components/main/mp/index.wxml'] = $gwx21_XC_3( './pages/discover/stock-topic-plaza/components/main/mp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/stock-topic-plaza/components/main/mp/index.wxss'] = setCssToHead([".",[1],"topic-list.",[1],"data-v-a813e63a{background-color:var(--fill-1)!important;height:100%}\n.",[1],"topic-list .",[1],"status-container.",[1],"data-v-a813e63a{height:100vh}\n",],undefined,{path:"./pages/discover/stock-topic-plaza/components/main/mp/index.wxss"});
}$gwx21_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_4 || [];
function gz$gwx21_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'topicList']],[[2,'>'],[[6],[[7],[3,'topicList']],[3,'length']],[1,0]]])
Z([3,'topic-list-container _div data-v-e9b1eff6'])
Z([3,'topic-header _div data-v-e9b1eff6'])
Z([3,'topic-title _div data-v-e9b1eff6'])
Z([3,'热议话题榜'])
Z([3,'__e'])
Z([3,'sqaure-contaienr _div data-v-e9b1eff6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'_div data-v-e9b1eff6'])
Z([3,'去社区广场'])
Z([3,'arrow _img data-v-e9b1eff6'])
Z([3,'https://st.gtimg.com/design/917406df0d2b719e3d556a795623fa12.png'])
Z([3,'topic-list _div data-v-e9b1eff6'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'topicList']])
Z(z[5])
Z([3,'topic-item _div data-v-e9b1eff6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'index-container _div data-v-e9b1eff6'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-e9b1eff6']],[1,'index-img']],[[2,'+'],[1,'index-'],[[7],[3,'index']]]]])
Z([3,'dot _div data-v-e9b1eff6'])
Z([3,'topic-name _span data-v-e9b1eff6'])
Z([a,[[6],[[7],[3,'item']],[3,'topic']]])
Z(z[10])
Z([3,'https://st.gtimg.com/design/7cf88e4758b8686bef760f81226b25cc.png'])
Z([3,'brand _div data-v-e9b1eff6'])
Z([[2,'+'],[[2,'+'],[1,'padding-bottom:'],[[2,'+'],[[2,'+'],[[7],[3,'safeBottom']],[[7],[3,'safeTabBar']]],[1,'px']]],[1,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_4=true;
var x=['./pages/discover/stock-topic-plaza/components/topic-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_4_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',1,e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',2,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',3,e,s,gg)
var o6=_oz(z,4,e,s,gg)
_(x5,o6)
_(o4,x5)
var f7=_mz(z,'view',['catchtap',5,'class',1,'data-event-opts',2],[],e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',8,e,s,gg)
var h9=_oz(z,9,e,s,gg)
_(c8,h9)
_(f7,c8)
var o0=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(f7,o0)
_(o4,f7)
_(b3,o4)
var cAB=_n('view')
_rz(z,cAB,'class',12,e,s,gg)
var oBB=_v()
_(cAB,oBB)
var lCB=function(tEB,aDB,eFB,gg){
var oHB=_mz(z,'view',['catchtap',16,'class',1,'data-event-opts',2,'data-event-params',3],[],tEB,aDB,gg)
var xIB=_n('view')
_rz(z,xIB,'class',20,tEB,aDB,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,21,tEB,aDB,gg)){oJB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',22,tEB,aDB,gg)
_(oJB,fKB)
}
else{oJB.wxVkey=2
var cLB=_n('view')
_rz(z,cLB,'class',23,tEB,aDB,gg)
_(oJB,cLB)
}
oJB.wxXCkey=1
_(oHB,xIB)
var hMB=_n('label')
_rz(z,hMB,'class',24,tEB,aDB,gg)
var oNB=_oz(z,25,tEB,aDB,gg)
_(hMB,oNB)
_(oHB,hMB)
var cOB=_mz(z,'image',['class',26,'src',1],[],tEB,aDB,gg)
_(oHB,cOB)
_(eFB,oHB)
return eFB
}
oBB.wxXCkey=2
_2z(z,15,lCB,e,s,gg,oBB,'item','index','')
_(b3,cAB)
var oPB=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
_(b3,oPB)
_(e2,b3)
}
e2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/stock-topic-plaza/components/topic-list/index.wxml'] = [$gwx21_XC_4, './pages/discover/stock-topic-plaza/components/topic-list/index.wxml'];else __wxAppCode__['pages/discover/stock-topic-plaza/components/topic-list/index.wxml'] = $gwx21_XC_4( './pages/discover/stock-topic-plaza/components/topic-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/stock-topic-plaza/components/topic-list/index.wxss'] = setCssToHead([".",[1],"topic-list-container .",[1],"topic-header.",[1],"data-v-e9b1eff6{align-items:flex-end;display:flex;flex-direction:row;height:11.733vmin;justify-content:space-between;margin-bottom:3.2vmin}\n.",[1],"topic-list-container .",[1],"topic-header .",[1],"topic-title.",[1],"data-v-e9b1eff6{font-size:4.533vmin;font-weight:500;line-height:6.4vmin;margin-left:6.4vmin}\n.",[1],"topic-list-container .",[1],"topic-header .",[1],"sqaure-contaienr.",[1],"data-v-e9b1eff6{align-items:center;color:var(--color-gray);display:flex;flex-direction:row;font-size:3.733vmin;height:6.4vmin;margin-right:6.4vmin}\n.",[1],"topic-list-container .",[1],"topic-header .",[1],"sqaure-contaienr .",[1],"arrow.",[1],"data-v-e9b1eff6{height:3.2vmin;margin-left:.533vmin;width:3.2vmin}\n.",[1],"topic-list-container .",[1],"topic-list.",[1],"data-v-e9b1eff6{background-color:var(--fill-2);border-radius:2.133vmin;margin:0 3.2vmin}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item.",[1],"data-v-e9b1eff6{align-items:center;background-color:var(--fill-2);border-top:.133vmin solid var(--border-light);color:var(--color-heavygray);display:flex;flex-direction:row;font-size:4.267vmin;height:14.667vmin;margin:0 3.2vmin}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item.",[1],"data-v-e9b1eff6:first-child{border-top:0 solid var(--border-light)}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"index-container.",[1],"data-v-e9b1eff6{align-items:center;display:flex;height:4.8vmin;justify-content:center;margin-right:1.067vmin;overflow:hidden;width:4.8vmin}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"index-container .",[1],"index-img.",[1],"data-v-e9b1eff6{background-position:0 0;background-repeat:no-repeat;background-size:4.8vmin 4.8vmin;height:4.8vmin;width:4.8vmin}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"index-container .",[1],"index-0.",[1],"data-v-e9b1eff6{background-image:url(https://st.gtimg.com/design/1a06c468f4c8a5d463fa243994db70b8.png)}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"index-container .",[1],"index-1.",[1],"data-v-e9b1eff6{background-image:url(https://st.gtimg.com/design/c555e43210ea576505a08e94c17578d4.png)}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"index-container .",[1],"index-2.",[1],"data-v-e9b1eff6{background-image:url(https://st.gtimg.com/design/dbd98deedf316bc6a9201356a0dd72a5.png)}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"index-container .",[1],"dot.",[1],"data-v-e9b1eff6{background-color:var(--color-lightgray-2);border-radius:.533vmin;height:1.067vmin;width:1.067vmin}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"topic-name.",[1],"data-v-e9b1eff6{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"topic-list-container .",[1],"topic-list .",[1],"topic-item .",[1],"arrow.",[1],"data-v-e9b1eff6{height:3.2vmin;width:3.2vmin}\n.",[1],"topic-list-container .",[1],"brand.",[1],"data-v-e9b1eff6{background-color:var(--fill-1);background-image:url(https://st.gtimg.com/design/aa65870c4a9bbd7ba311225f19e33525.png);background-position:center 6.4vmin;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:14.4vmin;width:100%}\n",],undefined,{path:"./pages/discover/stock-topic-plaza/components/topic-list/index.wxss"});
}$gwx21_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_5 || [];
function gz$gwx21_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-hot-news _div data-v-648c9b56'])
Z([3,'__l'])
Z([3,'data-v-648c9b56'])
Z([3,'8499b400-1'])
Z(z[1])
Z(z[2])
Z([3,'8499b400-2'])
Z([3,'share-wrapper _div data-v-648c9b56'])
Z([3,'shareWidget data-v-648c9b56'])
Z([3,'myCanvas'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[1,'222px']],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[1,'177.6px']],[1,';']]])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_5=true;
var x=['./pages/discover/wx-hot-news/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_5_1()
var aRB=_n('view')
_rz(z,aRB,'class',0,e,s,gg)
var tSB=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(aRB,tSB)
var eTB=_mz(z,'weixin-news',['bind:__l',4,'class',1,'vueId',2],[],e,s,gg)
_(aRB,eTB)
var bUB=_n('view')
_rz(z,bUB,'class',7,e,s,gg)
var oVB=_mz(z,'canvas',['class',8,'id',1,'style',2,'type',3],[],e,s,gg)
_(bUB,oVB)
_(aRB,bUB)
_(r,aRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wx-hot-news/main.wxml'] = [$gwx21_XC_5, './pages/discover/wx-hot-news/main.wxml'];else __wxAppCode__['pages/discover/wx-hot-news/main.wxml'] = $gwx21_XC_5( './pages/discover/wx-hot-news/main.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wx-hot-news/main.wxss'] = setCssToHead([".",[1],"wx-hot-news.",[1],"data-v-648c9b56{height:100%}\n.",[1],"share-wrapper.",[1],"data-v-648c9b56{height:0;left:0;opacity:0;overflow:hidden;position:absolute;top:0;width:0}\n.",[1],"share-wrapper .",[1],"shareWidget.",[1],"data-v-648c9b56{left:105vw;position:absolute}\n",],undefined,{path:"./pages/discover/wx-hot-news/main.wxss"});
}$gwx21_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_6 || [];
function gz$gwx21_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-hot-news _div data-v-740e661e'])
Z([3,'__l'])
Z([3,'data-v-740e661e'])
Z([3,'6e4247f8-1'])
Z([[7],[3,'didFinishAbt']])
Z([[7],[3,'abtConfig']])
Z(z[1])
Z(z[2])
Z([[7],[3,'isOnShow']])
Z([[7],[3,'isSharePage']])
Z([[7],[3,'reportPrefix']])
Z([3,'6e4247f8-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_6=true;
var x=['./pages/discover/wx-top-news/main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_6_1()
var oXB=_n('view')
_rz(z,oXB,'class',0,e,s,gg)
var cZB=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(oXB,cZB)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,4,e,s,gg)){fYB.wxVkey=1
var h1B=_mz(z,'weixin-tops',['abtConfig',5,'bind:__l',1,'class',2,'isOnShow',3,'isSharePage',4,'reportPrefix',5,'vueId',6],[],e,s,gg)
_(fYB,h1B)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
_(r,oXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wx-top-news/main.wxml'] = [$gwx21_XC_6, './pages/discover/wx-top-news/main.wxml'];else __wxAppCode__['pages/discover/wx-top-news/main.wxml'] = $gwx21_XC_6( './pages/discover/wx-top-news/main.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wx-top-news/main.wxss'] = setCssToHead([".",[1],"wx-hot-news.",[1],"data-v-740e661e{height:100%}\n",],undefined,{path:"./pages/discover/wx-top-news/main.wxss"});
}$gwx21_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_7 || [];
function gz$gwx21_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'discover-content _div data-v-3b57c41d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onContentClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'_div data-v-3b57c41d'])
Z([[2,'!'],[[2,'||'],[[2,'||'],[[7],[3,'showHeadline']],[[7],[3,'showWxNews']]],[[7],[3,'showTopicList']]]])
Z([3,'content _div data-v-3b57c41d'])
Z([[2,'!'],[[7],[3,'showHeadline']]])
Z([3,'header _div data-v-3b57c41d'])
Z([3,'title _span data-v-3b57c41d'])
Z([3,'市场快讯'])
Z([3,'subtitle _div data-v-3b57c41d'])
Z([3,'desc _span data-v-3b57c41d'])
Z([3,'7X24全市场财经新闻速递'])
Z([3,'__l'])
Z(z[0])
Z([[6],[[7],[3,'categoryIdConfig']],[3,'flash']])
Z([3,'data-v-3b57c41d vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'onHeadlineUpdate']]]]]]]]])
Z([3,'headlineListRef'])
Z([[7],[3,'reportPrefix']])
Z([3,'2fb48df4-1'])
Z([[7],[3,'showHeadline']])
Z(z[13])
Z(z[15])
Z([3,'data-v-3b57c41d'])
Z(z[19])
Z([3,'2fb48df4-2'])
Z(z[5])
Z([[2,'!'],[[2,'&&'],[[7],[3,'showWxNews']],[[2,'>'],[[7],[3,'wxNewsCount']],[1,0]]]])
Z(z[7])
Z(z[8])
Z([a,[[7],[3,'wxTopNews']]])
Z(z[10])
Z(z[11])
Z([3,'实时扫描微信热门投资事件'])
Z(z[0])
Z([3,'tooltips _div data-v-3b57c41d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'abtConfig']])
Z(z[13])
Z(z[0])
Z(z[0])
Z([3,'market-wrapper data-v-3b57c41d vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'onWxNewsUpdate']]]]]]]],[[4],[[5],[[5],[1,'^refreshFail']],[[4],[[5],[[4],[[5],[1,'onWxNewsUpdateFail']]]]]]]]])
Z([3,'wxNewsContentRef'])
Z([1,5])
Z(z[19])
Z([[7],[3,'scrollTop']])
Z([3,'2fb48df4-3'])
Z([[7],[3,'showWxNews']])
Z(z[13])
Z([[6],[[7],[3,'categoryIdConfig']],[3,'wxtopnews']])
Z(z[24])
Z(z[19])
Z([3,'2fb48df4-4'])
Z(z[5])
Z([[2,'!'],[[7],[3,'showTopicComtent']]])
Z(z[8])
Z([3,'股友热议话题'])
Z(z[13])
Z(z[0])
Z([[6],[[7],[3,'categoryIdConfig']],[3,'toptopic']])
Z(z[16])
Z([[4],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'onTopicUpdate']]]]]]]]])
Z([3,'topTopicRef'])
Z(z[19])
Z([3,'2fb48df4-5'])
Z([[7],[3,'showTopicComtent']])
Z(z[13])
Z(z[61])
Z(z[24])
Z(z[19])
Z([3,'2fb48df4-6'])
Z([3,'brand _div data-v-3b57c41d'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_7=true;
var x=['./pages/discover/wzq-lite-discovery/components/discover-content/discover-content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_7_1()
var c3B=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var o4B=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var l5B=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var t7B=_n('view')
_rz(z,t7B,'class',7,e,s,gg)
var e8B=_n('label')
_rz(z,e8B,'class',8,e,s,gg)
var b9B=_oz(z,9,e,s,gg)
_(e8B,b9B)
_(t7B,e8B)
var o0B=_n('view')
_rz(z,o0B,'class',10,e,s,gg)
var xAC=_n('label')
_rz(z,xAC,'class',11,e,s,gg)
var oBC=_oz(z,12,e,s,gg)
_(xAC,oBC)
_(o0B,xAC)
_(t7B,o0B)
_(l5B,t7B)
var fCC=_mz(z,'discover-headline',['bind:__l',13,'bind:refreshSuccess',1,'categoryId',2,'class',3,'data-event-opts',4,'data-ref',5,'reportPrefix',6,'vueId',7],[],e,s,gg)
_(l5B,fCC)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,21,e,s,gg)){a6B.wxVkey=1
var cDC=_mz(z,'more-btn',['bind:__l',22,'categoryId',1,'class',2,'reportPrefix',3,'vueId',4],[],e,s,gg)
_(a6B,cDC)
}
a6B.wxXCkey=1
a6B.wxXCkey=3
_(o4B,l5B)
var hEC=_mz(z,'view',['class',27,'hidden',1],[],e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',29,e,s,gg)
var oHC=_n('label')
_rz(z,oHC,'class',30,e,s,gg)
var lIC=_oz(z,31,e,s,gg)
_(oHC,lIC)
_(cGC,oHC)
var aJC=_n('view')
_rz(z,aJC,'class',32,e,s,gg)
var tKC=_n('label')
_rz(z,tKC,'class',33,e,s,gg)
var eLC=_oz(z,34,e,s,gg)
_(tKC,eLC)
_(aJC,tKC)
var bMC=_mz(z,'view',['catchtap',35,'class',1,'data-event-opts',2],[],e,s,gg)
_(aJC,bMC)
_(cGC,aJC)
_(hEC,cGC)
var oNC=_mz(z,'weixin-tops',['abtConfig',38,'bind:__l',1,'bind:refreshFail',2,'bind:refreshSuccess',3,'class',4,'data-event-opts',5,'data-ref',6,'limit',7,'reportPrefix',8,'scrollTop',9,'vueId',10],[],e,s,gg)
_(hEC,oNC)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,49,e,s,gg)){oFC.wxVkey=1
var xOC=_mz(z,'more-btn',['bind:__l',50,'categoryId',1,'class',2,'reportPrefix',3,'vueId',4],[],e,s,gg)
_(oFC,xOC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
_(o4B,hEC)
var oPC=_mz(z,'view',['class',55,'hidden',1],[],e,s,gg)
var cRC=_n('label')
_rz(z,cRC,'class',57,e,s,gg)
var hSC=_oz(z,58,e,s,gg)
_(cRC,hSC)
_(oPC,cRC)
var oTC=_mz(z,'hot-topic',['bind:__l',59,'bind:refreshSuccess',1,'categoryId',2,'class',3,'data-event-opts',4,'data-ref',5,'reportPrefix',6,'vueId',7],[],e,s,gg)
_(oPC,oTC)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,67,e,s,gg)){fQC.wxVkey=1
var cUC=_mz(z,'more-btn',['bind:__l',68,'categoryId',1,'class',2,'reportPrefix',3,'vueId',4],[],e,s,gg)
_(fQC,cUC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
_(o4B,oPC)
var oVC=_n('view')
_rz(z,oVC,'class',73,e,s,gg)
_(o4B,oVC)
_(c3B,o4B)
_(r,c3B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/discover-content.wxml'] = [$gwx21_XC_7, './pages/discover/wzq-lite-discovery/components/discover-content/discover-content.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/discover-content.wxml'] = $gwx21_XC_7( './pages/discover/wzq-lite-discovery/components/discover-content/discover-content.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/discover-content.wxss'] = setCssToHead([".",[1],"discover-content.",[1],"data-v-3b57c41d{background-color:var(--fill-1);background-image:linear-gradient(0deg,hsla(0,0%,100%,0) 29.01%,hsla(0,0%,100%,.6));background-position:0 0;background-repeat:no-repeat;background-size:100% 78.133vmin;width:100vw}\n.",[1],"discover-content .",[1],"content.",[1],"data-v-3b57c41d{padding-top:7.467vmin}\n.",[1],"discover-content .",[1],"content.",[1],"data-v-3b57c41d:first-child{padding-top:5.333vmin}\n.",[1],"discover-content .",[1],"content .",[1],"header.",[1],"data-v-3b57c41d{align-items:flex-end;display:flex;flex-direction:row;height:6.4vmin}\n.",[1],"discover-content .",[1],"content .",[1],"header .",[1],"tooltips.",[1],"data-v-3b57c41d{background-image:url(https://st.gtimg.com/design/c57d78345600d8e77bd86d9e339c707a.png);background-position:1.067vmin 1.067vmin;background-repeat:no-repeat;background-size:3.733vmin 3.733vmin;height:6.4vmin;margin-left:0;width:5.867vmin}\n.",[1],"discover-content .",[1],"content .",[1],"header .",[1],"subtitle.",[1],"data-v-3b57c41d{align-items:center;display:flex;height:5.333vmin}\n.",[1],"discover-content .",[1],"content .",[1],"header .",[1],"desc.",[1],"data-v-3b57c41d{color:var(--color-lightgray-2);font-size:3.2vmin;margin-left:1.6vmin}\n.",[1],"discover-content .",[1],"content .",[1],"title.",[1],"data-v-3b57c41d{font-size:4.533vmin;font-weight:500;line-height:6.4vmin;margin-left:6.4vmin}\n.",[1],"discover-content .",[1],"content .",[1],"more.",[1],"data-v-3b57c41d{align-items:center;color:#7a8499;display:flex;flex-direction:row;font-size:3.733vmin;font-weight:400;height:5.333vmin;justify-content:center;line-height:5.333vmin;margin:auto;padding-top:4.267vmin;width:32vmin}\n.",[1],"discover-content .",[1],"content .",[1],"more .",[1],"arrow.",[1],"data-v-3b57c41d{height:3.2vmin;margin-left:.533vmin;width:3.2vmin}\n.",[1],"brand.",[1],"data-v-3b57c41d{background-color:var(--fill-1);background-image:url(https://st.gtimg.com/design/aa65870c4a9bbd7ba311225f19e33525.png);background-position:center 6.4vmin;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:17.6vmin;margin-top:3.2vmin;width:100%}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/discover-content/discover-content.wxss"});
}$gwx21_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_8 || [];
function gz$gwx21_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'more _div data-v-3ff1ebb0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'item-viewmore-'],[[7],[3,'categoryId']]])
Z([3,'flash-more-btn _span data-v-3ff1ebb0'])
Z([a,[[7],[3,'buttonTitle']]])
Z([3,'arrow _img data-v-3ff1ebb0'])
Z([3,'https://st.gtimg.com/design/917406df0d2b719e3d556a795623fa12.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_8=true;
var x=['./pages/discover/wzq-lite-discovery/components/discover-content/more-btn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_8_1()
var aXC=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1,'id',2],[],e,s,gg)
var tYC=_n('label')
_rz(z,tYC,'class',4,e,s,gg)
var eZC=_oz(z,5,e,s,gg)
_(tYC,eZC)
_(aXC,tYC)
var b1C=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(aXC,b1C)
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/more-btn.wxml'] = [$gwx21_XC_8, './pages/discover/wzq-lite-discovery/components/discover-content/more-btn.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/more-btn.wxml'] = $gwx21_XC_8( './pages/discover/wzq-lite-discovery/components/discover-content/more-btn.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/more-btn.wxss'] = setCssToHead([".",[1],"more.",[1],"data-v-3ff1ebb0{align-items:center;color:#7a8499;display:flex;flex-direction:row;font-size:3.733vmin;font-weight:400;height:5.333vmin;justify-content:center;line-height:5.333vmin;margin:auto;padding-top:4.267vmin;width:32vmin}\n.",[1],"more .",[1],"arrow.",[1],"data-v-3ff1ebb0{height:3.2vmin;margin-left:.533vmin;width:3.2vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/discover-content/more-btn.wxss"});
}$gwx21_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_9 || [];
function gz$gwx21_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-969438ee'])
Z([[7],[3,'skin']])
Z([[7],[3,'didFinishAbt']])
Z([3,'__e'])
Z(z[3])
Z(z[3])
Z(z[3])
Z([3,'scroll-wrapper data-v-969438ee'])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherpulling']],[[4],[[5],[[4],[[5],[[5],[1,'startpull']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrestore']],[[4],[[5],[[4],[[5],[[5],[1,'pullEnd']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'pullrefresh']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'didLoadContent']]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'skin']],[1,'black']],[1,'white'],[1,'black']])
Z([3,'true'])
Z([3,'100'])
Z([[7],[3,'triggered']])
Z([[7],[3,'specifiedTop']])
Z([1,true])
Z([[7],[3,'scrollStyle']])
Z([3,'scroll-container _div data-v-969438ee'])
Z([[7],[3,'abtConfig']])
Z([3,'__l'])
Z(z[3])
Z(z[3])
Z([3,'data-v-969438ee vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^onLoadContent']],[[4],[[5],[[4],[[5],[1,'onLoadContent']]]]]]]],[[4],[[5],[[5],[1,'^showWxTopTips']],[[4],[[5],[[4],[[5],[1,'showWxTopTips']]]]]]]]])
Z([3,'discoverContent'])
Z([[7],[3,'isDiscoveryRefresh']])
Z([[7],[3,'isOnShow']])
Z([[7],[3,'reportPrefix']])
Z([[7],[3,'scrollTop']])
Z([3,'7e415c56-1'])
Z(z[0])
Z([[2,'!'],[[2,'&&'],[[2,'!'],[[7],[3,'didLoadContent']]],[[2,'>'],[[7],[3,'scrollHeight']],[1,0]]]])
Z(z[16])
Z(z[19])
Z(z[3])
Z([3,'data-v-969438ee'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z([[7],[3,'pageStatus']])
Z([3,'7e415c56-2'])
Z([[7],[3,'isVisible']])
Z(z[3])
Z([3,'tool-tips-wrapper _div data-v-969438ee'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[3])
Z([3,'tool-tips _div data-v-969438ee'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'title-container _div data-v-969438ee'])
Z(z[0])
Z([3,'榜单规则说明'])
Z(z[3])
Z([3,'close-button _div data-v-969438ee'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'tips-info _div data-v-969438ee'])
Z([3,'通过大数据分析，识别出微信热门财经文章的讨论主题及其热度。'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_9=true;
var x=['./pages/discover/wzq-lite-discovery/components/discover-content/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_9_1()
var x3C=_mz(z,'view',['class',0,'data-st-theme',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,2,e,s,gg)){o4C.wxVkey=1
var c6C=_mz(z,'scroll-view',['bindrefresherpulling',3,'bindrefresherrefresh',1,'bindrefresherrestore',2,'bindscroll',3,'class',4,'data-event-opts',5,'hidden',6,'refresherDefaultStyle',7,'refresherEnabled',8,'refresherThreshold',9,'refresherTriggered',10,'scrollTop',11,'scrollY',12,'style',13],[],e,s,gg)
var h7C=_n('view')
_rz(z,h7C,'class',17,e,s,gg)
var o8C=_mz(z,'discover-content',['abtConfig',18,'bind:__l',1,'bind:onLoadContent',2,'bind:showWxTopTips',3,'class',4,'data-event-opts',5,'data-ref',6,'isDiscoveryRefresh',7,'isOnShow',8,'reportPrefix',9,'scrollTop',10,'vueId',11],[],e,s,gg)
_(h7C,o8C)
_(c6C,h7C)
_(o4C,c6C)
}
var c9C=_mz(z,'view',['class',30,'hidden',1,'style',2],[],e,s,gg)
var o0C=_mz(z,'st-status',['bind:__l',33,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(c9C,o0C)
_(x3C,c9C)
var f5C=_v()
_(x3C,f5C)
if(_oz(z,39,e,s,gg)){f5C.wxVkey=1
var lAD=_mz(z,'view',['catchtap',40,'class',1,'data-event-opts',2],[],e,s,gg)
var aBD=_mz(z,'view',['catchtap',43,'class',1,'data-event-opts',2],[],e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',46,e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',47,e,s,gg)
var bED=_oz(z,48,e,s,gg)
_(eDD,bED)
_(tCD,eDD)
var oFD=_mz(z,'view',['catchtap',49,'class',1,'data-event-opts',2],[],e,s,gg)
_(tCD,oFD)
_(aBD,tCD)
var xGD=_n('view')
_rz(z,xGD,'class',52,e,s,gg)
var oHD=_oz(z,53,e,s,gg)
_(xGD,oHD)
_(aBD,xGD)
_(lAD,aBD)
_(f5C,lAD)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
f5C.wxXCkey=1
_(r,x3C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/mp/index.wxml'] = [$gwx21_XC_9, './pages/discover/wzq-lite-discovery/components/discover-content/mp/index.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/mp/index.wxml'] = $gwx21_XC_9( './pages/discover/wzq-lite-discovery/components/discover-content/mp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-content/mp/index.wxss'] = setCssToHead([".",[1],"loading-container.",[1],"data-v-969438ee{height:100%}\n.",[1],"scroll-wrapper.",[1],"data-v-969438ee{background-color:var(--fill-1)!important;box-sizing:border-box;color:var(--color-heavygray);position:relative}\n.",[1],"scroll-container.",[1],"data-v-969438ee{background-image:linear-gradient(180deg,hsla(0,0%,100%,.6),hsla(0,0%,100%,0));background-position:0 0;background-repeat:no-repeat;background-size:100% 22.667vmin}\n.",[1],"tabbar-move-up.",[1],"data-v-969438ee{transition-timing-function:ease-out}\n.",[1],"tabbar-move-down.",[1],"data-v-969438ee{transition-timing-function:ease-in}\n.",[1],"counter-wrapper.",[1],"data-v-969438ee{bottom:4.267vmin;display:flex;justify-content:center;left:0;position:fixed;right:0;z-index:10}\n.",[1],"counter-wrapper .",[1],"counter-container.",[1],"data-v-969438ee{align-items:center;background-color:var(--fill-2);border:.133vmin solid var(--border-light);border-radius:3.733vmin;box-shadow:0 1.067vmin 1.067vmin rgba(0,0,0,.04);color:var(--color-lightgray-2);display:flex;font-size:3.2vmin;height:6.4vmin;justify-content:center;width:16.933vmin}\n.",[1],"counter-wrapper .",[1],"counter-num.",[1],"data-v-969438ee{color:var(--color-blue)}\n.",[1],"counter-wrapper .",[1],"counter-line.",[1],"data-v-969438ee{margin:0 1.067vmin}\n.",[1],"share-wrapper.",[1],"data-v-969438ee{height:0;left:0;opacity:0;overflow:hidden;position:absolute;top:0;width:0}\n.",[1],"share-wrapper .",[1],"shareWidget.",[1],"data-v-969438ee{left:105vw;position:absolute}\n.",[1],"tool-tips-wrapper.",[1],"data-v-969438ee{background-color:#00000066;display:flex;flex-direction:column;height:100vh;justify-content:flex-end;left:0;position:absolute;top:0;width:100vw;z-index:101}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips.",[1],"data-v-969438ee{background:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;color:var(--color-heavygray);flex:0;padding-bottom:calc(env(safe-area-inset-bottom));width:100%}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container.",[1],"data-v-969438ee{align-items:center;display:flex;font-size:4.8vmin;font-weight:600;height:14.933vmin;justify-content:center;line-height:1;position:relative}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container .",[1],"close-button.",[1],"data-v-969438ee{background-image:url(https://st.gtimg.com/design/a6d00cd9b7bf647bebda9875bd5b1301.png);background-position:50%;background-repeat:no-repeat;background-size:2.667vmin 2.667vmin;height:5.867vmin;position:absolute;right:3.2vmin;top:4.667vmin;width:5.867vmin}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"tips-info.",[1],"data-v-969438ee{font-size:4.267vmin;line-height:8.533vmin;min-height:30.4vmin;padding:0 3.2vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/discover-content/mp/index.wxss"});
}$gwx21_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_10 || [];
function gz$gwx21_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-44ca0e75']],[1,'headline-item']],[[2,'+'],[1,'item-'],[[7],[3,'itemIndex']]]],[[2,'?:'],[[2,'==='],[[7],[3,'itemIndex']],[1,0]],[1,'first-child'],[1,'']]],[[2,'?:'],[[7],[3,'isLast']],[1,'last-child'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'left _div data-v-44ca0e75'])
Z([3,'index _div data-v-44ca0e75'])
Z([a,[[2,'+'],[[7],[3,'itemIndex']],[1,1]]])
Z([3,'right _div data-v-44ca0e75'])
Z([3,'title _span data-v-44ca0e75'])
Z([3,'_span data-v-44ca0e75'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'publish-time _div data-v-44ca0e75'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'$root']],[3,'m0']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_10=true;
var x=['./pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_10_1()
var cJD=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var hKD=_n('view')
_rz(z,hKD,'class',3,e,s,gg)
var oLD=_n('view')
_rz(z,oLD,'class',4,e,s,gg)
var cMD=_oz(z,5,e,s,gg)
_(oLD,cMD)
_(hKD,oLD)
_(cJD,hKD)
var oND=_n('view')
_rz(z,oND,'class',6,e,s,gg)
var lOD=_n('label')
_rz(z,lOD,'class',7,e,s,gg)
var aPD=_n('label')
_rz(z,aPD,'class',8,e,s,gg)
var tQD=_oz(z,9,e,s,gg)
_(aPD,tQD)
_(lOD,aPD)
var eRD=_n('view')
_rz(z,eRD,'class',10,e,s,gg)
var bSD=_oz(z,11,e,s,gg)
_(eRD,bSD)
_(lOD,eRD)
_(oND,lOD)
_(cJD,oND)
_(r,cJD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.wxml'] = [$gwx21_XC_10, './pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.wxml'] = $gwx21_XC_10( './pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.wxss'] = setCssToHead([".",[1],"headline-item.",[1],"data-v-44ca0e75{border-bottom:.133vmin solid var(--border-light);display:flex;flex-direction:row;padding-bottom:3.2vmin;padding-top:3.2vmin}\n.",[1],"headline-item.",[1],"first-child.",[1],"data-v-44ca0e75{padding-top:0}\n.",[1],"headline-item.",[1],"last-child.",[1],"data-v-44ca0e75{border-bottom:0 solid var(--border-light);padding-bottom:0}\n.",[1],"headline-item.",[1],"item-0.",[1],"data-v-44ca0e75{color:#fa713b}\n.",[1],"headline-item.",[1],"item-1.",[1],"data-v-44ca0e75{color:#ff891e}\n.",[1],"headline-item.",[1],"item-2.",[1],"data-v-44ca0e75{color:#fa9d3b}\n.",[1],"headline-item .",[1],"left.",[1],"data-v-44ca0e75{flex-shrink:0;font-size:4.267vmin;font-weight:500;height:6.4vmin;line-height:6.4vmin;width:4.267vmin}\n.",[1],"headline-item .",[1],"left .",[1],"index.",[1],"data-v-44ca0e75{text-align:center;width:2.667vmin}\n.",[1],"headline-item .",[1],"right.",[1],"data-v-44ca0e75{width:calc(100% - 4.267vmin)}\n.",[1],"headline-item .",[1],"right .",[1],"title.",[1],"data-v-44ca0e75{color:var(--color-heavygray);font-size:4.267vmin;font-weight:400;line-height:6.4vmin}\n.",[1],"headline-item .",[1],"right .",[1],"title .",[1],"publish-time.",[1],"data-v-44ca0e75{color:var(--color-lightgray-2);display:inline;font-size:3.733vmin;margin-left:1.6vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/discover-headline/headline-item.wxss"});
}$gwx21_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_11 || [];
function gz$gwx21_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'headline-list-container _div data-v-956676ae'])
Z([3,'headline-list _div data-v-956676ae'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'newsList']])
Z(z[2])
Z([3,'__l'])
Z([[7],[3,'categoryId']])
Z([3,'data-v-956676ae'])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'newsList']],[3,'length']],[1,1]]])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[7],[3,'reportPrefix']])
Z([[2,'+'],[1,'f59c164c-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_11=true;
var x=['./pages/discover/wzq-lite-discovery/components/discover-headline/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_11_1()
var xUD=_n('view')
_rz(z,xUD,'class',0,e,s,gg)
var oVD=_n('view')
_rz(z,oVD,'class',1,e,s,gg)
var fWD=_v()
_(oVD,fWD)
var cXD=function(oZD,hYD,c1D,gg){
var l3D=_mz(z,'headline-item',['bind:__l',6,'categoryId',1,'class',2,'isLast',3,'item',4,'itemIndex',5,'reportPrefix',6,'vueId',7],[],oZD,hYD,gg)
_(c1D,l3D)
return c1D
}
fWD.wxXCkey=4
_2z(z,4,cXD,e,s,gg,fWD,'item','index','index')
_(xUD,oVD)
_(r,xUD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/index.wxml'] = [$gwx21_XC_11, './pages/discover/wzq-lite-discovery/components/discover-headline/index.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/index.wxml'] = $gwx21_XC_11( './pages/discover/wzq-lite-discovery/components/discover-headline/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/discover-headline/index.wxss'] = setCssToHead([".",[1],"headline-list-container.",[1],"data-v-956676ae{display:flex;flex-direction:column;justify-content:center;padding:0 3.2vmin}\n.",[1],"headline-list-container .",[1],"headline-title.",[1],"data-v-956676ae{font-size:4.533vmin;font-weight:500;line-height:6.4vmin;margin-left:3.2vmin}\n.",[1],"headline-list-container .",[1],"headline-list.",[1],"data-v-956676ae{background-color:var(--fill-2);border-radius:2.133vmin;margin-top:3.2vmin;padding:3.2vmin}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item.",[1],"data-v-956676ae{border-bottom:.133vmin solid var(--border-light);display:flex;flex-direction:row;padding-bottom:3.2vmin;padding-top:3.2vmin}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item.",[1],"data-v-956676ae:first-child{padding-top:0}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item.",[1],"data-v-956676ae:last-child{border-bottom:0 solid var(--border-light);padding-bottom:0}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item.",[1],"data-v-956676ae:nth-child(1){color:#fa713b}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item.",[1],"data-v-956676ae:nth-child(2){color:#ff891e}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item.",[1],"data-v-956676ae:nth-child(3){color:#fa9d3b}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item .",[1],"left.",[1],"data-v-956676ae{font-size:4.267vmin;font-weight:500;height:6.4vmin;line-height:6.4vmin;text-align:center;width:2.667vmin}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item .",[1],"right.",[1],"data-v-956676ae{margin-left:1.6vmin}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item .",[1],"right .",[1],"title.",[1],"data-v-956676ae{color:var(--color-heavygray);font-size:4.267vmin;font-weight:500;line-height:6.4vmin}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item .",[1],"right .",[1],"info.",[1],"data-v-956676ae{color:var(--color-lightgray-2);display:flex;flex-direction:row;font-size:3.733vmin;font-weight:400;line-height:5.333vmin;margin-top:2.133vmin}\n.",[1],"headline-list-container .",[1],"headline-list .",[1],"headline-item .",[1],"right .",[1],"info .",[1],"publish-time.",[1],"data-v-956676ae{margin-left:2.667vmin}\n.",[1],"headline-list-container .",[1],"more.",[1],"data-v-956676ae{align-items:center;color:#7a8499;display:flex;flex-direction:row;font-size:3.733vmin;font-weight:400;height:5.333vmin;justify-content:center;line-height:5.333vmin;margin:auto;padding-top:4.267vmin;width:18.667vmin}\n.",[1],"headline-list-container .",[1],"more .",[1],"arrow.",[1],"data-v-956676ae{height:3.2vmin;margin-bottom:1.067vmin;margin-left:.533vmin;width:3.2vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/discover-headline/index.wxss"});
}$gwx21_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_12 || [];
function gz$gwx21_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'danmakuList']],[[2,'>'],[[6],[[7],[3,'danmakuList']],[3,'length']],[1,0]]])
Z([3,'danmaku-container _div data-v-2ac107ab'])
Z([[7],[3,'animationData']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2ac107ab']],[1,'vue-ref']],[1,'danmaku']]])
Z([3,'animationContainerRef'])
Z([[2,'+'],[[2,'+'],[1,'animation-duration:'],[[2,'+'],[[7],[3,'animationDuration']],[1,'s']]],[1,';']])
Z([3,'indexL'])
Z([3,'danmakuArr'])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2ac107ab']],[[2,'+'],[1,'line-'],[[7],[3,'indexL']]]]])
Z([[2,'==='],[[7],[3,'indexL']],[1,0]])
Z([3,'headerMargin _div data-v-2ac107ab'])
Z([3,'indexA'])
Z([3,'item'])
Z([[6],[[7],[3,'danmakuArr']],[3,'l0']])
Z(z[12])
Z([3,'danmaku-item _div data-v-2ac107ab vue-ref-in-for'])
Z([3,'danmakuItemRef'])
Z([3,'header _div data-v-2ac107ab'])
Z([3,'avatar _img data-v-2ac107ab'])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'user_image']])
Z([3,'cover _div data-v-2ac107ab'])
Z([3,'danmaku-content _span data-v-2ac107ab'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'m0']]],[1,'']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'like_cnt']],[1,0]])
Z([3,'like-num _span data-v-2ac107ab'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'+'],[[6],[[7],[3,'item']],[3,'m1']],[1,'人点赞']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_12=true;
var x=['./pages/discover/wzq-lite-discovery/components/event-detail/danmaku.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_12_1()
var t5D=_v()
_(r,t5D)
if(_oz(z,0,e,s,gg)){t5D.wxVkey=1
var e6D=_n('view')
_rz(z,e6D,'class',1,e,s,gg)
var b7D=_mz(z,'view',['animation',2,'class',1,'data-ref',2,'style',3],[],e,s,gg)
var o8D=_v()
_(b7D,o8D)
var x9D=function(fAE,o0D,cBE,gg){
var oDE=_n('view')
_rz(z,oDE,'class',9,fAE,o0D,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,10,fAE,o0D,gg)){cEE.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',11,fAE,o0D,gg)
_(cEE,oFE)
}
var lGE=_v()
_(oDE,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_mz(z,'view',['class',16,'data-ref',1],[],eJE,tIE,gg)
var fOE=_n('view')
_rz(z,fOE,'class',18,eJE,tIE,gg)
var cPE=_mz(z,'image',['class',19,'src',1],[],eJE,tIE,gg)
_(fOE,cPE)
var hQE=_n('view')
_rz(z,hQE,'class',21,eJE,tIE,gg)
_(fOE,hQE)
_(xME,fOE)
var oRE=_n('label')
_rz(z,oRE,'class',22,eJE,tIE,gg)
var cSE=_oz(z,23,eJE,tIE,gg)
_(oRE,cSE)
_(xME,oRE)
var oNE=_v()
_(xME,oNE)
if(_oz(z,24,eJE,tIE,gg)){oNE.wxVkey=1
var oTE=_n('label')
_rz(z,oTE,'class',25,eJE,tIE,gg)
var lUE=_oz(z,26,eJE,tIE,gg)
_(oTE,lUE)
_(oNE,oTE)
}
oNE.wxXCkey=1
_(bKE,xME)
return bKE
}
lGE.wxXCkey=2
_2z(z,14,aHE,fAE,o0D,gg,lGE,'item','indexA','indexA')
cEE.wxXCkey=1
_(cBE,oDE)
return cBE
}
o8D.wxXCkey=2
_2z(z,8,x9D,e,s,gg,o8D,'danmakuArr','indexL','')
_(e6D,b7D)
_(t5D,e6D)
}
t5D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/danmaku.wxml'] = [$gwx21_XC_12, './pages/discover/wzq-lite-discovery/components/event-detail/danmaku.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/danmaku.wxml'] = $gwx21_XC_12( './pages/discover/wzq-lite-discovery/components/event-detail/danmaku.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/danmaku.wxss'] = setCssToHead([".",[1],"danmaku-container.",[1],"data-v-2ac107ab{background-color:initial;color:hsla(0,0%,100%,.5);font-size:3.2vmin;height:16vmin;overflow:hidden;position:relative;transition:height .5s;width:100%}\n.",[1],"danmaku.",[1],"data-v-2ac107ab{animation:scroll linear infinite;display:flex;flex-direction:column;white-space:nowrap}\n.",[1],"danmaku .",[1],"line-0.",[1],"data-v-2ac107ab{display:flex;height:6.4vmin}\n.",[1],"danmaku .",[1],"line-1.",[1],"data-v-2ac107ab{display:flex;height:6.4vmin;margin-left:0;margin-top:3.2vmin}\n.",[1],"headerMargin.",[1],"data-v-2ac107ab{margin-left:24vmin}\n.",[1],"danmaku-item.",[1],"data-v-2ac107ab{align-items:center;background:rgba(0,0,0,.2);border-radius:7.333vmin;display:flex;height:5.067vmin;margin:0 3.2vmin 0 0;padding:.667vmin 2.667vmin}\n.",[1],"danmaku-item .",[1],"header.",[1],"data-v-2ac107ab{border-radius:1.067vmin;height:4.267vmin;margin-right:1.067vmin;overflow:hidden;position:relative;width:4.267vmin}\n.",[1],"danmaku-item .",[1],"header .",[1],"avatar.",[1],"data-v-2ac107ab{height:4.267vmin;width:4.267vmin}\n.",[1],"danmaku-item .",[1],"header .",[1],"cover.",[1],"data-v-2ac107ab{background:rgba(0,0,0,.1);border:.267vmin solid #0000001a;border-radius:1.067vmin;box-sizing:border-box;height:4.267vmin;left:0;position:absolute;top:0;width:4.267vmin}\n.",[1],"danmaku-item .",[1],"danmaku-content.",[1],"data-v-2ac107ab{color:hsla(0,0%,100%,.5);font-size:3.2vmin}\n.",[1],"danmaku-item .",[1],"like-num.",[1],"data-v-2ac107ab{color:hsla(0,0%,100%,.7);font-size:3.2vmin;margin-left:1.067vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/event-detail/danmaku.wxss"});
}$gwx21_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_13 || [];
function gz$gwx21_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'eventData']])
Z([3,'header-container _div data-v-488914de'])
Z([3,'title-container _div data-v-488914de'])
Z([3,'title _div data-v-488914de'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'eventData']],[3,'event_title']]],[1,'']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-488914de']],[1,'tag']],[[2,'&&'],[[6],[[7],[3,'eventData']],[3,'event_label_type']],[[2,'+'],[1,'tag-'],[[6],[[7],[3,'eventData']],[3,'event_label_type']]]]]])
Z([3,'info-bar-content upper-region _div data-v-488914de vue-ref'])
Z([3,'upperContainer'])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-488914de']],[1,'info-bar-inner']]])
Z([[7],[3,'hasMore']])
Z([[4],[[5],[[5],[[5],[1,'_span']],[1,'data-v-488914de']],[1,'view-detail']]])
Z([3,'__e'])
Z([3,'tooltips _div data-v-488914de vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'tooltipsRef'])
Z([3,'tooltips'])
Z([3,'info-content _span data-v-488914de vue-ref'])
Z([3,'infoContent'])
Z([a,[[7],[3,'titleDesc']]])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z(z[11])
Z([3,'inner-tooltip-logo _img data-v-488914de'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/bf91fce2f0a2ced7fe71189b963b6b24.png'])
Z([[7],[3,'hot']])
Z([3,'hot _div data-v-488914de'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'hot']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_13=true;
var x=['./pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_13_1()
var tWE=_v()
_(r,tWE)
if(_oz(z,0,e,s,gg)){tWE.wxVkey=1
var eXE=_n('view')
_rz(z,eXE,'class',1,e,s,gg)
var oZE=_n('view')
_rz(z,oZE,'class',2,e,s,gg)
var x1E=_n('view')
_rz(z,x1E,'class',3,e,s,gg)
var o2E=_oz(z,4,e,s,gg)
_(x1E,o2E)
_(oZE,x1E)
var f3E=_n('view')
_rz(z,f3E,'class',5,e,s,gg)
_(oZE,f3E)
_(eXE,oZE)
var c4E=_mz(z,'view',['class',6,'data-ref',1],[],e,s,gg)
var h5E=_n('view')
_rz(z,h5E,'class',8,e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,9,e,s,gg)){o6E.wxVkey=1
var o8E=_n('label')
_rz(z,o8E,'class',10,e,s,gg)
var l9E=_mz(z,'view',['catchtap',11,'class',1,'data-event-opts',2,'data-ref',3,'id',4],[],e,s,gg)
_(o8E,l9E)
_(o6E,o8E)
}
var a0E=_mz(z,'label',['class',16,'data-ref',1],[],e,s,gg)
var tAF=_oz(z,18,e,s,gg)
_(a0E,tAF)
_(h5E,a0E)
var c7E=_v()
_(h5E,c7E)
if(_oz(z,19,e,s,gg)){c7E.wxVkey=1
var eBF=_mz(z,'image',['catchtap',20,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(c7E,eBF)
}
o6E.wxXCkey=1
c7E.wxXCkey=1
_(c4E,h5E)
_(eXE,c4E)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,24,e,s,gg)){bYE.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',25,e,s,gg)
var oDF=_oz(z,26,e,s,gg)
_(bCF,oDF)
_(bYE,bCF)
}
bYE.wxXCkey=1
_(tWE,eXE)
}
tWE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.wxml'] = [$gwx21_XC_13, './pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.wxml'] = $gwx21_XC_13( './pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.wxss'] = setCssToHead([".",[1],"header-container.",[1],"data-v-488914de{display:flex;flex-direction:column;padding:4.267vmin}\n.",[1],"header-container .",[1],"title-container.",[1],"data-v-488914de{align-items:center;display:flex;flex-direction:row;height:9.6vmin}\n.",[1],"header-container .",[1],"title-container .",[1],"title.",[1],"data-v-488914de{color:hsla(0,0%,100%,.9);flex-shrink:1;font-size:6.4vmin;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"data-v-488914de{background-repeat:no-repeat;background-size:4.8vmin 4.8vmin;display:none;flex-shrink:0;height:4.8vmin;margin-left:2.267vmin;width:4.8vmin}\n.",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"tag-1.",[1],"data-v-488914de{background-image:url(https://st.gtimg.com/design/62a15d46aa5e3bd95a983e935c6d1714.png);display:inherit}\n.",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"tag-2.",[1],"data-v-488914de{background-image:url(https://st.gtimg.com/design/b3d9fa6db08f6b10039577105fd65990.png);display:inherit}\n.",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"tag-3.",[1],"data-v-488914de{background-image:url(https://st.gtimg.com/design/d623304fb069e7e293b79ab0681f6d15.png);display:inherit}\n.",[1],"header-container .",[1],"hot.",[1],"data-v-488914de{color:hsla(0,0%,100%,.4);font-size:3.733vmin;line-height:5.333vmin;margin-top:1.067vmin}\n.",[1],"header-container .",[1],"info-bar-content.",[1],"data-v-488914de{flex:1;margin-top:2.133vmin;position:relative}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"info-bar-inner.",[1],"data-v-488914de{color:#ffffffe5;display:block;font-size:3.733vmin;line-height:5.6vmin;max-height:11.2vmin;overflow:hidden;position:relative;text-align:justify;text-overflow:ellipsis;transition:max-height .3s}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"info-bar-inner.",[1],"single-line.",[1],"data-v-488914de{height:4.8vmin}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"info-bar-inner .",[1],"view-detail.",[1],"data-v-488914de{clear:both;float:right;margin-left:3.067vmin}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"info-bar-inner .",[1],"view-detail.",[1],"data-v-488914de::before{content:\x22...\x22;position:absolute;transform:translateX(-100%)}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"info-bar-inner .",[1],"tooltips.",[1],"data-v-488914de{background-color:#ffffffe5;height:3.733vmin;margin-left:.933vmin;margin-top:.933vmin;-webkit-mask-image:url(https://st.gtimg.com/design/0584f2a745a7e9232b0dc4a25e8d57c9.svg);mask-image:url(https://st.gtimg.com/design/0584f2a745a7e9232b0dc4a25e8d57c9.svg);-webkit-mask-size:100% 100%;mask-size:100% 100%;width:3.733vmin}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"inner-tooltip-logo.",[1],"data-v-488914de{height:3.733vmin;margin-left:.933vmin;position:relative;top:.533vmin;width:3.733vmin}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"view-detail-1.",[1],"data-v-488914de{margin-left:.533vmin}\n.",[1],"header-container .",[1],"info-bar-content .",[1],"info-bar-inner.",[1],"data-v-488914de::before{background-color:#e53635;content:\x22\x22;float:right;height:5.6vmin;width:0}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/event-detail/eventinfo.wxss"});
}$gwx21_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_14 || [];
function gz$gwx21_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'eventData']])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-f5ea4248']],[1,'wx-news-content']]])
Z([[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[7],[3,'topOffset']],[1,'px']]],[1,';']])
Z([3,'header-bg _div data-v-f5ea4248'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[2,'-'],[[7],[3,'topOffset']]],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background-position-y:'],[[2,'+'],[[7],[3,'topOffset']],[1,'px']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'background-image:'],[[2,'+'],[[2,'+'],[1,'url('],[[2,'+'],[1,''],[[2,'||'],[[6],[[7],[3,'eventData']],[3,'event_focus_image']],[1,'']]]],[1,')']]],[1,';']]])
Z([3,'header-cover _div data-v-f5ea4248'])
Z([[2,'+'],[[2,'+'],[1,'background-position-y:'],[[2,'+'],[[7],[3,'topOffset']],[1,'px']]],[1,';']])
Z([3,'danmaku content-relative _div data-v-f5ea4248'])
Z([3,'__l'])
Z([3,'data-v-f5ea4248'])
Z([[7],[3,'eventId']])
Z([3,'0dd9ddc0-1'])
Z(z[8])
Z([3,'__e'])
Z([3,'content-relative data-v-f5ea4248'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^showWxTopTips']],[[4],[[5],[[4],[[5],[1,'showWxTopTips']]]]]]]]])
Z(z[0])
Z([3,'0dd9ddc0-2'])
Z([[6],[[7],[3,'eventData']],[3,'event_news']])
Z(z[8])
Z(z[14])
Z(z[18])
Z([[7],[3,'reportPrefix']])
Z([3,'0dd9ddc0-3'])
Z([[2,'||'],[[6],[[7],[3,'eventData']],[3,'watchlist_id']],[[2,'&&'],[[6],[[7],[3,'eventData']],[3,'relate_code']],[[2,'>'],[[6],[[6],[[7],[3,'eventData']],[3,'relate_code']],[3,'length']],[1,0]]]])
Z([3,'section border-top _div data-v-f5ea4248'])
Z([3,'section-header _div data-v-f5ea4248'])
Z([3,'相关行情'])
Z([[6],[[7],[3,'eventData']],[3,'watchlist_id']])
Z([3,'basket-container _div data-v-f5ea4248'])
Z([[6],[[7],[3,'eventData']],[3,'watchList']])
Z(z[8])
Z(z[13])
Z(z[13])
Z(z[13])
Z([3,'basket-overview data-v-f5ea4248'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^headerToggleClick']],[[4],[[5],[[4],[[5],[1,'headerToggleClick']]]]]]]],[[4],[[5],[[5],[1,'^goToStockDetail']],[[4],[[5],[[4],[[5],[1,'goToStockDetail']]]]]]]],[[4],[[5],[[5],[1,'^goToBasketDetail']],[[4],[[5],[[4],[[5],[1,'goToBasketDetail']]]]]]]]])
Z([1,true])
Z([[7],[3,'isHstabShow']])
Z([1,false])
Z(z[37])
Z(z[22])
Z([1,5])
Z([3,'0dd9ddc0-4'])
Z([3,'stock-container _div data-v-f5ea4248'])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'eventData']],[3,'relate_code']])
Z([3,'0dd9ddc0-5'])
Z(z[25])
Z([3,'commentContainer'])
Z(z[26])
Z([3,'最新评论'])
Z(z[13])
Z([3,'go-edit _div data-v-f5ea4248'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'写评论'])
Z([3,'comment-container _div data-v-f5ea4248'])
Z(z[8])
Z(z[13])
Z(z[13])
Z([3,'data-v-f5ea4248 vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^getCommentCount']],[[4],[[5],[[4],[[5],[1,'getCommentCount']]]]]]]],[[4],[[5],[[5],[1,'^checkUserAgreementStatus']],[[4],[[5],[[4],[[5],[1,'onCheckUserAgreementStatus']]]]]]]]])
Z([3,'eventCommentListRef'])
Z([[7],[3,'didAgreeUserAgreement']])
Z(z[10])
Z([[7],[3,'userinfo']])
Z([[7],[3,'pageType']])
Z([3,'0dd9ddc0-6'])
Z([[7],[3,'showComEdit']])
Z(z[8])
Z(z[13])
Z(z[13])
Z(z[9])
Z([[7],[3,'comEditData']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^newComment']],[[4],[[5],[[4],[[5],[1,'onNewComment']]]]]]]],[[4],[[5],[[5],[1,'^hideComEdit']],[[4],[[5],[[4],[[5],[1,'onHideComEdit']]]]]]]]])
Z([[7],[3,'headimageurl']])
Z([3,'0dd9ddc0-7'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_14=true;
var x=['./pages/discover/wzq-lite-discovery/components/event-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_14_1()
var oFF=_v()
_(r,oFF)
if(_oz(z,0,e,s,gg)){oFF.wxVkey=1
var fGF=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cKF=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oLF=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
_(cKF,oLF)
_(fGF,cKF)
var lMF=_n('view')
_rz(z,lMF,'class',7,e,s,gg)
var aNF=_mz(z,'danmaku',['bind:__l',8,'class',1,'eventId',2,'vueId',3],[],e,s,gg)
_(lMF,aNF)
_(fGF,lMF)
var tOF=_mz(z,'eventinfo',['bind:__l',12,'bind:showWxTopTips',1,'class',2,'data-event-opts',3,'eventData',4,'vueId',5],[],e,s,gg)
_(fGF,tOF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,18,e,s,gg)){cHF.wxVkey=1
var ePF=_mz(z,'news',['bind:__l',19,'class',1,'newsList',2,'reportPrefix',3,'vueId',4],[],e,s,gg)
_(cHF,ePF)
}
var hIF=_v()
_(fGF,hIF)
if(_oz(z,24,e,s,gg)){hIF.wxVkey=1
var bQF=_n('view')
_rz(z,bQF,'class',25,e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',26,e,s,gg)
var oTF=_oz(z,27,e,s,gg)
_(xSF,oTF)
_(bQF,xSF)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,28,e,s,gg)){oRF.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'class',29,e,s,gg)
var cVF=_mz(z,'basket-overview',['basketData',30,'bind:__l',1,'bind:goToBasketDetail',2,'bind:goToStockDetail',3,'bind:headerToggleClick',4,'class',5,'data-event-opts',6,'isBigRadius',7,'isHstabShow',8,'isShowDesc',9,'isShowFooter',10,'reportPrefix',11,'rowNum',12,'vueId',13],[],e,s,gg)
_(fUF,cVF)
_(oRF,fUF)
}
else{oRF.wxVkey=2
var hWF=_n('view')
_rz(z,hWF,'class',44,e,s,gg)
var oXF=_mz(z,'stock-list',['bind:__l',45,'class',1,'relateCode',2,'vueId',3],[],e,s,gg)
_(hWF,oXF)
_(oRF,hWF)
}
oRF.wxXCkey=1
oRF.wxXCkey=3
oRF.wxXCkey=3
_(hIF,bQF)
}
var cYF=_mz(z,'view',['class',49,'id',1],[],e,s,gg)
var oZF=_n('view')
_rz(z,oZF,'class',51,e,s,gg)
var l1F=_oz(z,52,e,s,gg)
_(oZF,l1F)
_(cYF,oZF)
var a2F=_mz(z,'view',['catchtap',53,'class',1,'data-event-opts',2],[],e,s,gg)
var t3F=_oz(z,56,e,s,gg)
_(a2F,t3F)
_(cYF,a2F)
var e4F=_n('view')
_rz(z,e4F,'class',57,e,s,gg)
var b5F=_mz(z,'com-list',['bind:__l',58,'bind:checkUserAgreementStatus',1,'bind:getCommentCount',2,'class',3,'data-event-opts',4,'data-ref',5,'didAgreeUserAgreement',6,'eventId',7,'pUserinfo',8,'pageType',9,'vueId',10],[],e,s,gg)
_(e4F,b5F)
_(cYF,e4F)
_(fGF,cYF)
var oJF=_v()
_(fGF,oJF)
if(_oz(z,69,e,s,gg)){oJF.wxVkey=1
var o6F=_mz(z,'com-edit',['bind:__l',70,'bind:hideComEdit',1,'bind:newComment',2,'class',3,'comEditData',4,'data-event-opts',5,'headimageurl',6,'vueId',7],[],e,s,gg)
_(oJF,o6F)
}
cHF.wxXCkey=1
cHF.wxXCkey=3
hIF.wxXCkey=1
hIF.wxXCkey=3
oJF.wxXCkey=1
oJF.wxXCkey=3
_(oFF,fGF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/index.wxml'] = [$gwx21_XC_14, './pages/discover/wzq-lite-discovery/components/event-detail/index.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/index.wxml'] = $gwx21_XC_14( './pages/discover/wzq-lite-discovery/components/event-detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/index.wxss'] = setCssToHead([".",[1],"wx-news-content.",[1],"data-v-f5ea4248{height:100%;width:100%}\n.",[1],"wx-news-content .",[1],"header-bg.",[1],"data-v-f5ea4248{aspect-ratio:750/842;background-color:#262626;background-position:top;background-repeat:no-repeat;background-size:100vmin 58.667vmin;position:absolute;width:100%;z-index:0}\n.",[1],"wx-news-content .",[1],"header-bg .",[1],"header-cover.",[1],"data-v-f5ea4248{background-repeat:no-repeat;background-size:contain;background:linear-gradient(180deg,rgba(38,38,38,.55),#262626 52.02%,#262626);height:100%;width:100%}\n.",[1],"wx-news-content .",[1],"content-relative.",[1],"data-v-f5ea4248{position:relative}\n.",[1],"wx-news-content .",[1],"danmaku.",[1],"data-v-f5ea4248{margin-top:4.267vmin;padding-top:2.667vmin}\n.",[1],"wx-news-content .",[1],"header-container.",[1],"data-v-f5ea4248{display:flex;flex-direction:column;padding:4.267vmin}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-container.",[1],"data-v-f5ea4248{align-items:center;display:flex;flex-direction:row;height:9.6vmin}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-container .",[1],"title.",[1],"data-v-f5ea4248{color:hsla(0,0%,100%,.9);flex-shrink:1;font-size:6.4vmin;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"data-v-f5ea4248{background-repeat:no-repeat;background-size:4.8vmin 4.8vmin;display:none;flex-shrink:0;height:4.8vmin;margin-left:2.267vmin;width:4.8vmin}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"tag-1.",[1],"data-v-f5ea4248{background-image:url(https://st.gtimg.com/design/62a15d46aa5e3bd95a983e935c6d1714.png);display:inherit}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"tag-2.",[1],"data-v-f5ea4248{background-image:url(https://st.gtimg.com/design/b3d9fa6db08f6b10039577105fd65990.png);display:inherit}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-container .",[1],"tag.",[1],"tag-3.",[1],"data-v-f5ea4248{background-image:url(https://st.gtimg.com/design/d623304fb069e7e293b79ab0681f6d15.png);display:inherit}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-desc-container.",[1],"data-v-f5ea4248{line-clamp:2;-webkit-line-clamp:2;-webkit-box-orient:vertical;align-items:center;color:hsla(0,0%,100%,.9);display:flex;display:inline;display:-webkit-box;font-size:3.733vmin;line-height:5.6vmin;margin-top:2.133vmin;overflow:hidden;text-overflow:ellipsis}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-desc-container .",[1],"tooltips.",[1],"data-v-f5ea4248{background-color:#ffffffe5;display:inline-block;height:3.733vmin;margin-left:.933vmin;margin-top:.933vmin;-webkit-mask-image:url(https://st.gtimg.com/design/0584f2a745a7e9232b0dc4a25e8d57c9.svg);mask-image:url(https://st.gtimg.com/design/0584f2a745a7e9232b0dc4a25e8d57c9.svg);-webkit-mask-size:100% 100%;mask-size:100% 100%;position:absolute;width:3.733vmin}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"hot.",[1],"data-v-f5ea4248{color:hsla(0,0%,100%,.4);font-size:3.733vmin;line-height:5.333vmin;margin-top:1.067vmin}\n.",[1],"wx-news-content .",[1],"section.",[1],"data-v-f5ea4248{background-color:var(--color-white);position:relative}\n.",[1],"wx-news-content .",[1],"section.",[1],"border-top.",[1],"data-v-f5ea4248{border-top:2.133vmin solid var(--fill-1)}\n.",[1],"wx-news-content .",[1],"section .",[1],"section-header.",[1],"data-v-f5ea4248{color:var(--color-heavygray);font-size:4vmin;font-weight:500;line-height:5.6vmin;padding:4.267vmin 0 0 4.267vmin}\n.",[1],"wx-news-content .",[1],"section .",[1],"go-edit.",[1],"data-v-f5ea4248{color:#576b95;font-size:3.733vmin;line-height:5.333vmin;position:absolute;right:4.267vmin;top:4.267vmin}\n.",[1],"wx-news-content .",[1],"section .",[1],"basket-container.",[1],"data-v-f5ea4248{overflow:hidden;padding:0 .8vmin}\n.",[1],"wx-news-content .",[1],"section .",[1],"stock-container.",[1],"data-v-f5ea4248{padding:3.2vmin 4.267vmin 4.267vmin}\n.",[1],"wx-news-content .",[1],"section .",[1],"comment-container.",[1],"data-v-f5ea4248{margin-top:4.267vmin;padding:0 .8vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/event-detail/index.wxss"});
}$gwx21_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_15 || [];
function gz$gwx21_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-news-container _div data-v-e7199a5c'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'wx-tops data-v-e7199a5c'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[1,'pullRefresh']]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[1,'loadMore']]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onListScroll']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltoupper']],[[4],[[5],[[4],[[5],[[5],[1,'onScrolltoupper']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherpulling']],[[4],[[5],[[4],[[5],[[5],[1,'onRefresherpulling']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'wxTops'])
Z([1,false])
Z([3,'16'])
Z([[7],[3,'refreshTriggered']])
Z([[7],[3,'scrollIntoViewTop']])
Z([1,true])
Z([3,'min-height _div data-v-e7199a5c'])
Z([3,'wxTopsContentId'])
Z([3,'__l'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'data-v-e7199a5c vue-ref'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'refreshSuccess']]]]]]]],[[4],[[5],[[5],[1,'^refreshFail']],[[4],[[5],[[4],[[5],[1,'refreshFail']]]]]]]],[[4],[[5],[[5],[1,'^emptyData']],[[4],[[5],[[4],[[5],[1,'onEmptyData']]]]]]]],[[4],[[5],[[5],[1,'^showWxTopTips']],[[4],[[5],[[4],[[5],[1,'showWxTopTips']]]]]]]]])
Z([3,'contentRef'])
Z([[7],[3,'eventId']])
Z([[7],[3,'isOnShow']])
Z([[7],[3,'reportParams']])
Z([[7],[3,'reportPrefix']])
Z(z[13])
Z(z[13])
Z([[7],[3,'topOffset']])
Z([3,'06c26f64-1'])
Z([[7],[3,'didLoadData']])
Z([3,'brand _div data-v-e7199a5c'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'didLoadData']]],[[7],[3,'isDeleted']]])
Z([3,'status-container _div data-v-e7199a5c'])
Z(z[16])
Z([3,'data-v-e7199a5c'])
Z([3,'股单不见了，去看看其他股单吧'])
Z([3,'empty'])
Z(z[9])
Z(z[13])
Z(z[13])
Z([[7],[3,'pageStatus']])
Z([3,'06c26f64-2'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z(z[36])
Z(z[16])
Z(z[1])
Z(z[38])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z(z[44])
Z([3,'06c26f64-3'])
Z(z[16])
Z(z[1])
Z(z[1])
Z(z[38])
Z([[2,'&&'],[[7],[3,'eventData']],[[6],[[7],[3,'eventData']],[3,'comment_num']]])
Z(z[22])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^tapShare']],[[4],[[5],[[4],[[5],[1,'clickBarShare']]]]]]]],[[4],[[5],[[5],[1,'^tapComment']],[[4],[[5],[[4],[[5],[1,'clickBarComment']]]]]]]]])
Z([[2,'&&'],[[7],[3,'eventData']],[[2,'==='],[[6],[[7],[3,'eventData']],[3,'comment_status']],[1,1]]])
Z([[7],[3,'isSharePage']])
Z(z[27])
Z(z[28])
Z([[2,'&&'],[[7],[3,'eventData']],[[6],[[7],[3,'eventData']],[3,'forward_num']]])
Z([3,'06c26f64-4'])
Z([3,'nav-bar _div data-v-e7199a5c'])
Z([3,'navBar'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[7],[3,'statusBarHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'+'],[[2,'+'],[1,'rgba(255, 255, 255, '],[[7],[3,'headerAlpha']]],[1,')']]],[1,';']]])
Z([[2,'&&'],[[7],[3,'isPc']],[[2,'!'],[[7],[3,'isHightVersion']]]])
Z([3,'btn _div data-v-e7199a5c'])
Z([[2,'!'],[[7],[3,'isSharePage']]])
Z(z[1])
Z(z[71])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-e7199a5c']],[1,'right-arrow']],[1,'left']],[[2,'?:'],[[2,'||'],[[2,'>'],[[7],[3,'headerAlpha']],[1,0]],[[2,'!'],[[7],[3,'didLoadData']]]],[1,'dark'],[1,'']]]])
Z(z[1])
Z([3,'btn home _div data-v-e7199a5c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'home-icon _img data-v-e7199a5c'])
Z([3,'https://st.gtimg.com/design/1d27a10a869b0d62d06baff16187b581.png'])
Z([3,'title _span data-v-e7199a5c'])
Z([[2,'+'],[[2,'+'],[1,'opacity:'],[[2,'+'],[1,''],[[7],[3,'headerOpacityAlpha']]]],[1,';']])
Z([3,'投资TOP榜'])
Z(z[71])
Z([[2,'&&'],[[7],[3,'isVisible']],[[7],[3,'eventData']]])
Z(z[1])
Z(z[1])
Z([3,'tool-tips-wrapper _div data-v-e7199a5c'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'tool-tips _div data-v-e7199a5c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'title-container _div data-v-e7199a5c'])
Z([3,'_div data-v-e7199a5c'])
Z([3,'事件概要'])
Z(z[1])
Z([3,'close-button _div data-v-e7199a5c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e5']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'tips-info _div data-v-e7199a5c'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'eventData']],[3,'event_summary']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_15=true;
var x=['./pages/discover/wzq-lite-discovery/components/event-detail/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_15_1()
var o8F=_n('view')
_rz(z,o8F,'class',0,e,s,gg)
var c0F=_mz(z,'scroll-view',['bindrefresherpulling',1,'bindrefresherrefresh',1,'bindscroll',2,'bindscrolltolower',3,'bindscrolltoupper',4,'class',5,'data-event-opts',6,'id',7,'refresherEnabled',8,'refresherThreshold',9,'refresherTriggered',10,'scrollTop',11,'scrollY',12],[],e,s,gg)
var hAG=_mz(z,'view',['class',14,'id',1],[],e,s,gg)
var oDG=_mz(z,'event-detail',['bind:__l',16,'bind:emptyData',1,'bind:refreshFail',2,'bind:refreshSuccess',3,'bind:showWxTopTips',4,'class',5,'data-custom-hidden',6,'data-event-opts',7,'data-ref',8,'eventId',9,'isOnShow',10,'reportParams',11,'reportPrefix',12,'showGradient',13,'showHeader',14,'topOffset',15,'vueId',16],[],e,s,gg)
_(hAG,oDG)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,33,e,s,gg)){oBG.wxVkey=1
var lEG=_n('view')
_rz(z,lEG,'class',34,e,s,gg)
_(oBG,lEG)
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,35,e,s,gg)){cCG.wxVkey=1
var aFG=_n('view')
_rz(z,aFG,'class',36,e,s,gg)
var tGG=_mz(z,'st-status',['bind:__l',37,'class',1,'errorTips',2,'errorType',3,'showBtn',4,'showErrorImg',5,'showErrorTips',6,'type',7,'vueId',8],[],e,s,gg)
_(aFG,tGG)
_(cCG,aFG)
}
else{cCG.wxVkey=2
var eHG=_v()
_(cCG,eHG)
if(_oz(z,46,e,s,gg)){eHG.wxVkey=1
var bIG=_n('view')
_rz(z,bIG,'class',47,e,s,gg)
var oJG=_mz(z,'st-status',['bind:__l',48,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(bIG,oJG)
_(eHG,bIG)
}
eHG.wxXCkey=1
eHG.wxXCkey=3
}
oBG.wxXCkey=1
cCG.wxXCkey=1
cCG.wxXCkey=3
cCG.wxXCkey=3
_(c0F,hAG)
_(o8F,c0F)
var xKG=_mz(z,'hot-event-bar',['bind:__l',54,'bind:tapComment',1,'bind:tapShare',2,'class',3,'commentCount',4,'data-custom-hidden',5,'data-event-opts',6,'forbidComment',7,'isSharePage',8,'reportParams',9,'reportPrefix',10,'shareCount',11,'vueId',12],[],e,s,gg)
_(o8F,xKG)
var oLG=_mz(z,'view',['class',67,'id',1,'style',2],[],e,s,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,70,e,s,gg)){fMG.wxVkey=1
var cNG=_n('view')
_rz(z,cNG,'class',71,e,s,gg)
_(fMG,cNG)
}
else{fMG.wxVkey=2
var hOG=_v()
_(fMG,hOG)
if(_oz(z,72,e,s,gg)){hOG.wxVkey=1
var oPG=_mz(z,'view',['catchtap',73,'class',1,'data-event-opts',2],[],e,s,gg)
var cQG=_n('view')
_rz(z,cQG,'class',76,e,s,gg)
_(oPG,cQG)
_(hOG,oPG)
}
else{hOG.wxVkey=2
var oRG=_mz(z,'view',['catchtap',77,'class',1,'data-event-opts',2],[],e,s,gg)
var lSG=_mz(z,'image',['class',80,'src',1],[],e,s,gg)
_(oRG,lSG)
_(hOG,oRG)
}
hOG.wxXCkey=1
}
var aTG=_mz(z,'label',['class',82,'style',1],[],e,s,gg)
var tUG=_oz(z,84,e,s,gg)
_(aTG,tUG)
_(oLG,aTG)
var eVG=_n('view')
_rz(z,eVG,'class',85,e,s,gg)
_(oLG,eVG)
fMG.wxXCkey=1
_(o8F,oLG)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,86,e,s,gg)){f9F.wxVkey=1
var bWG=_mz(z,'view',['catchtap',87,'catchtouchmove',1,'class',2,'data-event-opts',3],[],e,s,gg)
var oXG=_mz(z,'view',['catchtap',91,'class',1,'data-event-opts',2],[],e,s,gg)
var xYG=_n('view')
_rz(z,xYG,'class',94,e,s,gg)
var oZG=_n('view')
_rz(z,oZG,'class',95,e,s,gg)
var f1G=_oz(z,96,e,s,gg)
_(oZG,f1G)
_(xYG,oZG)
var c2G=_mz(z,'view',['catchtap',97,'class',1,'data-event-opts',2],[],e,s,gg)
_(xYG,c2G)
_(oXG,xYG)
var h3G=_n('view')
_rz(z,h3G,'class',100,e,s,gg)
var o4G=_oz(z,101,e,s,gg)
_(h3G,o4G)
_(oXG,h3G)
_(bWG,oXG)
_(f9F,bWG)
}
f9F.wxXCkey=1
_(r,o8F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/mp/index.wxml'] = [$gwx21_XC_15, './pages/discover/wzq-lite-discovery/components/event-detail/mp/index.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/mp/index.wxml'] = $gwx21_XC_15( './pages/discover/wzq-lite-discovery/components/event-detail/mp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/mp/index.wxss'] = setCssToHead([".",[1],"wx-news-container.",[1],"data-v-e7199a5c{height:100%}\n.",[1],"nav-bar.",[1],"data-v-e7199a5c{align-items:center;display:flex;height:11.733vmin;justify-content:space-between;left:0;position:fixed;top:0;width:100vw;z-index:100}\n.",[1],"nav-bar .",[1],"btn.",[1],"data-v-e7199a5c{align-items:center;display:flex;height:11.733vmin;justify-content:center;width:11.733vmin}\n.",[1],"nav-bar .",[1],"btn .",[1],"back-icon.",[1],"data-v-e7199a5c{height:6.4vmin;width:6.4vmin}\n.",[1],"nav-bar .",[1],"right-arrow.",[1],"data-v-e7199a5c{background-color:var(--color-white);height:4.533vmin;-webkit-mask-image:url(https://st.gtimg.com/design/cd41628924039703991105993f46fb55.svg);mask-image:url(https://st.gtimg.com/design/cd41628924039703991105993f46fb55.svg);-webkit-mask-size:100% 100%;mask-size:100% 100%;width:4.533vmin}\n.",[1],"nav-bar .",[1],"right-arrow.",[1],"left.",[1],"data-v-e7199a5c{transform:rotate(180deg)}\n.",[1],"nav-bar .",[1],"right-arrow.",[1],"dark.",[1],"data-v-e7199a5c{background-color:#12161f}\n.",[1],"nav-bar .",[1],"home.",[1],"data-v-e7199a5c{justify-content:flex-end}\n.",[1],"nav-bar .",[1],"home .",[1],"home-icon.",[1],"data-v-e7199a5c{height:8.533vmin;width:8.533vmin}\n.",[1],"nav-bar .",[1],"title.",[1],"data-v-e7199a5c{-webkit-box-orient:vertical;line-clamp:1;-webkit-line-clamp:1;display:-webkit-box;font-size:4.533vmin;font-weight:600;max-width:42.667vmin;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"wx-tops .",[1],"status-container.",[1],"data-v-e7199a5c,.",[1],"wx-tops.",[1],"data-v-e7199a5c{height:100vh}\n.",[1],"wx-tops .",[1],"min-height.",[1],"data-v-e7199a5c{display:flex;flex-direction:column;justify-content:space-between;min-height:100vh}\n.",[1],"wx-tops .",[1],"brand.",[1],"data-v-e7199a5c{background-color:var(--color-white);background-image:url(https://st.gtimg.com/design/aa65870c4a9bbd7ba311225f19e33525.png);background-position:center 6.4vmin;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:17.6vmin;padding-bottom:calc(13.867vmin + env(safe-area-inset-bottom));width:100%}\n.",[1],"wx-tops .",[1],"bottom-padding.",[1],"data-v-e7199a5c{height:0;padding-bottom:calc(13.867vmin + env(safe-area-inset-bottom));width:100%}\n.",[1],"tool-tips-wrapper.",[1],"data-v-e7199a5c{background-color:#00000066;display:flex;flex-direction:column;height:100vh;justify-content:flex-end;left:0;position:absolute;top:0;width:100vw;z-index:101}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips.",[1],"data-v-e7199a5c{background:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;color:var(--color-heavygray);flex:0;padding-bottom:calc(env(safe-area-inset-bottom));width:100%}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container.",[1],"data-v-e7199a5c{align-items:center;display:flex;font-size:4.8vmin;font-weight:600;height:14.933vmin;justify-content:center;line-height:1;position:relative}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container .",[1],"close-button.",[1],"data-v-e7199a5c{background-image:url(https://st.gtimg.com/design/a6d00cd9b7bf647bebda9875bd5b1301.png);background-position:50%;background-repeat:no-repeat;background-size:2.667vmin 2.667vmin;height:5.867vmin;position:absolute;right:3.2vmin;top:4.667vmin;width:5.867vmin}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"tips-info.",[1],"data-v-e7199a5c{font-size:4.267vmin;line-height:8.533vmin;min-height:30.4vmin;padding:0 3.2vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/event-detail/mp/index.wxss"});
}$gwx21_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_16 || [];
function gz$gwx21_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'newsList']],[[2,'>'],[[6],[[7],[3,'newsList']],[3,'length']],[1,0]]])
Z([3,'section _div data-v-0357adac'])
Z([3,'section-header _div data-v-0357adac'])
Z([3,'相关热文'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'newsList']])
Z([3,'__l'])
Z([3,'data-v-0357adac'])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'newsList']],[3,'length']],[1,1]]])
Z([[7],[3,'item']])
Z([[7],[3,'reportPrefix']])
Z([[2,'+'],[1,'ba0137d2-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_16=true;
var x=['./pages/discover/wzq-lite-discovery/components/event-detail/news.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_16_1()
var o6G=_v()
_(r,o6G)
if(_oz(z,0,e,s,gg)){o6G.wxVkey=1
var l7G=_n('view')
_rz(z,l7G,'class',1,e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',2,e,s,gg)
var t9G=_oz(z,3,e,s,gg)
_(a8G,t9G)
_(l7G,a8G)
var e0G=_v()
_(l7G,e0G)
var bAH=function(xCH,oBH,oDH,gg){
var cFH=_mz(z,'new-item',['bind:__l',7,'class',1,'index',2,'isLast',3,'item',4,'reportPrefix',5,'vueId',6],[],xCH,oBH,gg)
_(oDH,cFH)
return oDH
}
e0G.wxXCkey=4
_2z(z,6,bAH,e,s,gg,e0G,'item','index','')
_(o6G,l7G)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news.wxml'] = [$gwx21_XC_16, './pages/discover/wzq-lite-discovery/components/event-detail/news.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news.wxml'] = $gwx21_XC_16( './pages/discover/wzq-lite-discovery/components/event-detail/news.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news.wxss'] = setCssToHead([".",[1],"section.",[1],"data-v-0357adac{background-color:var(--color-white)}\n.",[1],"section .",[1],"section-header.",[1],"data-v-0357adac{color:var(--color-heavygray);font-size:4vmin;font-weight:500;line-height:5.6vmin;padding:4.267vmin 0 0 4.267vmin}\n.",[1],"part-up.",[1],"data-v-0357adac{align-items:stretch;border-bottom:.133vmin solid var(--border-light);display:flex;flex-direction:row;justify-content:space-between;margin:0 4.267vmin;min-height:18.4vmin;padding:4.267vmin 0}\n.",[1],"part-up.",[1],"last.",[1],"data-v-0357adac{border-bottom:0 solid var(--border-light)}\n.",[1],"part-up .",[1],"part-up-left.",[1],"data-v-0357adac{display:flex;flex-direction:column;justify-content:space-between;min-height:19.733vmin;overflow:hidden}\n.",[1],"part-up .",[1],"part-up-left .",[1],"title.",[1],"data-v-0357adac{color:var(--color-midgray-1);flex:0;font-size:4.267vmin;line-break:anywhere;line-height:6.4vmin;text-align:left}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info.",[1],"data-v-0357adac{align-items:center;color:var(--color-lightgray-2);display:flex;font-size:3.733vmin;height:5.333vmin;line-height:1;margin-top:2.667vmin}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"source.",[1],"data-v-0357adac,.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"tag.",[1],"data-v-0357adac,.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"time.",[1],"data-v-0357adac{margin-right:2.133vmin}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"tag.",[1],"data-v-0357adac{color:var(--color-blue);flex-shrink:0}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"source.",[1],"data-v-0357adac{flex-shrink:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"time.",[1],"data-v-0357adac{flex-shrink:0}\n.",[1],"part-up .",[1],"part-up-right.",[1],"data-v-0357adac{align-items:flex-start;display:flex;height:100%;margin-left:2.667vmin;width:19.733vmin}\n.",[1],"part-up .",[1],"part-up-right .",[1],"cover.",[1],"data-v-0357adac{border-radius:1.067vmin;flex-shrink:0;height:19.733vmin;margin-top:.533vmin;object-fit:cover;width:19.733vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/event-detail/news.wxss"});
}$gwx21_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_17 || [];
function gz$gwx21_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-c7111be4']],[1,'part-up']],[[2,'?:'],[[7],[3,'isLast']],[1,'last'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'wx-newsitem-top-'],[[7],[3,'index']]])
Z([3,'part-up-left _div data-v-c7111be4'])
Z([3,'title _div data-v-c7111be4'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'title']]],[1,'']]])
Z([3,'info _div data-v-c7111be4'])
Z([[6],[[7],[3,'item']],[3,'wx_tag']])
Z([3,'tag _div data-v-c7111be4'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'wx_tag']]],[1,'']]])
Z([3,'source _div data-v-c7111be4'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'source']]],[1,'']]])
Z([3,'time _div data-v-c7111be4'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'$root']],[3,'m0']]],[1,'']]])
Z([3,'part-up-right _div data-v-c7111be4'])
Z([3,'cover _img data-v-c7111be4'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'$root']],[3,'m1']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_17=true;
var x=['./pages/discover/wzq-lite-discovery/components/event-detail/news-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_17_1()
var oHH=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1,'id',2],[],e,s,gg)
var cIH=_n('view')
_rz(z,cIH,'class',4,e,s,gg)
var oJH=_n('view')
_rz(z,oJH,'class',5,e,s,gg)
var lKH=_oz(z,6,e,s,gg)
_(oJH,lKH)
_(cIH,oJH)
var aLH=_n('view')
_rz(z,aLH,'class',7,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,8,e,s,gg)){tMH.wxVkey=1
var eNH=_n('view')
_rz(z,eNH,'class',9,e,s,gg)
var bOH=_oz(z,10,e,s,gg)
_(eNH,bOH)
_(tMH,eNH)
}
var oPH=_n('view')
_rz(z,oPH,'class',11,e,s,gg)
var xQH=_oz(z,12,e,s,gg)
_(oPH,xQH)
_(aLH,oPH)
var oRH=_n('view')
_rz(z,oRH,'class',13,e,s,gg)
var fSH=_oz(z,14,e,s,gg)
_(oRH,fSH)
_(aLH,oRH)
tMH.wxXCkey=1
_(cIH,aLH)
_(oHH,cIH)
var cTH=_n('view')
_rz(z,cTH,'class',15,e,s,gg)
var hUH=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(cTH,hUH)
_(oHH,cTH)
_(r,oHH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news-item.wxml'] = [$gwx21_XC_17, './pages/discover/wzq-lite-discovery/components/event-detail/news-item.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news-item.wxml'] = $gwx21_XC_17( './pages/discover/wzq-lite-discovery/components/event-detail/news-item.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/event-detail/news-item.wxss'] = setCssToHead([".",[1],"section.",[1],"data-v-c7111be4{background-color:var(--color-white)}\n.",[1],"section .",[1],"section-header.",[1],"data-v-c7111be4{color:var(--color-heavygray);font-size:4vmin;font-weight:500;line-height:5.6vmin;padding:4.267vmin 0 0 4.267vmin}\n.",[1],"part-up.",[1],"data-v-c7111be4{align-items:stretch;border-bottom:.133vmin solid var(--border-light);display:flex;flex-direction:row;justify-content:space-between;margin:0 4.267vmin;min-height:18.4vmin;padding:4.267vmin 0}\n.",[1],"part-up.",[1],"last.",[1],"data-v-c7111be4{border-bottom:0 solid var(--border-light)}\n.",[1],"part-up .",[1],"part-up-left.",[1],"data-v-c7111be4{display:flex;flex-direction:column;justify-content:space-between;min-height:19.733vmin;overflow:hidden}\n.",[1],"part-up .",[1],"part-up-left .",[1],"title.",[1],"data-v-c7111be4{color:var(--color-heavygray);flex:0;font-size:4.267vmin;line-break:anywhere;line-height:6.4vmin;text-align:left}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info.",[1],"data-v-c7111be4{align-items:center;color:var(--color-lightgray-2);display:flex;font-size:3.733vmin;height:5.333vmin;line-height:1;margin-top:2.667vmin}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"source.",[1],"data-v-c7111be4,.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"tag.",[1],"data-v-c7111be4,.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"time.",[1],"data-v-c7111be4{margin-right:2.133vmin}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"tag.",[1],"data-v-c7111be4{color:var(--color-blue);flex-shrink:0}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"source.",[1],"data-v-c7111be4{flex-shrink:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"time.",[1],"data-v-c7111be4{flex-shrink:0}\n.",[1],"part-up .",[1],"part-up-right.",[1],"data-v-c7111be4{align-items:flex-start;display:flex;height:100%;margin-left:2.667vmin;width:19.733vmin}\n.",[1],"part-up .",[1],"part-up-right .",[1],"cover.",[1],"data-v-c7111be4{border-radius:1.067vmin;flex-shrink:0;height:19.733vmin;margin-top:.533vmin;object-fit:cover;width:19.733vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/event-detail/news-item.wxss"});
}$gwx21_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_18 || [];
function gz$gwx21_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'fast-news-item _div data-v-f7a40798'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'fast-news-item-'],[[6],[[7],[3,'itemData']],[3,'id']]])
Z([[2,'&&'],[[7],[3,'abtVersion']],[[2,'==='],[[7],[3,'abtVersion']],[1,'joint']]])
Z([3,'joint-container _div data-v-f7a40798'])
Z([3,'line'])
Z([3,'item'])
Z([[7],[3,'jointTitle']])
Z(z[6])
Z([3,'title-container _span data-v-f7a40798'])
Z([[2,'&&'],[[7],[3,'canShowIndex']],[[2,'==='],[[7],[3,'line']],[1,0]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-f7a40798']],[1,'index']],[[7],[3,'indexColor']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'+'],[[7],[3,'itemIndex']],[1,1]]],[1,'']]])
Z([3,'title joint _span data-v-f7a40798'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'item']]],[1,'']]])
Z([3,'_div data-v-f7a40798'])
Z(z[10])
Z([[7],[3,'canShowIndex']])
Z(z[12])
Z([a,z[13][1]])
Z([3,'title _span data-v-f7a40798'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'title']]],[1,'']]])
Z([[7],[3,'summary']])
Z([3,'summary _div data-v-f7a40798'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'summary']]],[1,'']]])
Z([3,'__l'])
Z([[4],[[5],[[5],[[5],[1,'data-v-f7a40798']],[1,'item-footer']],[[2,'?:'],[[2,'&&'],[[7],[3,'abtVersion']],[[2,'==='],[[7],[3,'abtVersion']],[1,'joint']]],[1,'joint'],[1,'']]]])
Z([[7],[3,'itemData']])
Z([[7],[3,'getCommonParams']])
Z([[7],[3,'reportPrefix']])
Z([[7],[3,'timeStr']])
Z([3,'582e281a-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_18=true;
var x=['./pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_18_1()
var cWH=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1,'id',2],[],e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,4,e,s,gg)){oXH.wxVkey=1
var lYH=_n('view')
_rz(z,lYH,'class',5,e,s,gg)
var aZH=_v()
_(lYH,aZH)
var t1H=function(b3H,e2H,o4H,gg){
var o6H=_n('label')
_rz(z,o6H,'class',10,b3H,e2H,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,11,b3H,e2H,gg)){f7H.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'class',12,b3H,e2H,gg)
var h9H=_oz(z,13,b3H,e2H,gg)
_(c8H,h9H)
_(f7H,c8H)
}
var o0H=_n('label')
_rz(z,o0H,'class',14,b3H,e2H,gg)
var cAI=_oz(z,15,b3H,e2H,gg)
_(o0H,cAI)
_(o6H,o0H)
f7H.wxXCkey=1
_(o4H,o6H)
return o4H
}
aZH.wxXCkey=2
_2z(z,8,t1H,e,s,gg,aZH,'item','line','line')
_(oXH,lYH)
}
else{oXH.wxVkey=2
var oBI=_n('view')
_rz(z,oBI,'class',16,e,s,gg)
var aDI=_n('label')
_rz(z,aDI,'class',17,e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,18,e,s,gg)){tEI.wxVkey=1
var eFI=_n('view')
_rz(z,eFI,'class',19,e,s,gg)
var bGI=_oz(z,20,e,s,gg)
_(eFI,bGI)
_(tEI,eFI)
}
var oHI=_n('label')
_rz(z,oHI,'class',21,e,s,gg)
var xII=_oz(z,22,e,s,gg)
_(oHI,xII)
_(aDI,oHI)
tEI.wxXCkey=1
_(oBI,aDI)
var lCI=_v()
_(oBI,lCI)
if(_oz(z,23,e,s,gg)){lCI.wxVkey=1
var oJI=_n('view')
_rz(z,oJI,'class',24,e,s,gg)
var fKI=_oz(z,25,e,s,gg)
_(oJI,fKI)
_(lCI,oJI)
}
lCI.wxXCkey=1
_(oXH,oBI)
}
var cLI=_mz(z,'fast-news-item-footer',['bind:__l',26,'class',1,'itemData',2,'reportParams',3,'reportPrefix',4,'timeStr',5,'vueId',6],[],e,s,gg)
_(cWH,cLI)
oXH.wxXCkey=1
_(r,cWH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.wxml'] = [$gwx21_XC_18, './pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.wxml'] = $gwx21_XC_18( './pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.wxss'] = setCssToHead([".",[1],"fast-news-item.",[1],"data-v-f7a40798{background-color:var(--fill-2);border-radius:2.133vmin;display:flex;flex-direction:column;margin:0 3.2vmin 3.2vmin;padding:3.2vmin}\n.",[1],"fast-news-item .",[1],"joint-container.",[1],"data-v-f7a40798{max-height:25.6vmin;overflow:hidden}\n.",[1],"fast-news-item .",[1],"joint-container .",[1],"index.",[1],"data-v-f7a40798,.",[1],"fast-news-item .",[1],"title-container .",[1],"index.",[1],"data-v-f7a40798{display:inline-block;flex-shrink:0;font-size:4.267vmin;font-weight:500;height:6.4vmin;line-height:6.4vmin;margin-right:1.6vmin;text-align:center;width:2.667vmin}\n.",[1],"fast-news-item .",[1],"joint-container .",[1],"index.",[1],"first.",[1],"data-v-f7a40798,.",[1],"fast-news-item .",[1],"title-container .",[1],"index.",[1],"first.",[1],"data-v-f7a40798{color:#fa713b}\n.",[1],"fast-news-item .",[1],"joint-container .",[1],"index.",[1],"second.",[1],"data-v-f7a40798,.",[1],"fast-news-item .",[1],"title-container .",[1],"index.",[1],"second.",[1],"data-v-f7a40798{color:#ff891e}\n.",[1],"fast-news-item .",[1],"joint-container .",[1],"index.",[1],"third.",[1],"data-v-f7a40798,.",[1],"fast-news-item .",[1],"title-container .",[1],"index.",[1],"third.",[1],"data-v-f7a40798{color:#fa9d3b}\n.",[1],"fast-news-item .",[1],"joint-container .",[1],"title.",[1],"data-v-f7a40798,.",[1],"fast-news-item .",[1],"title-container .",[1],"title.",[1],"data-v-f7a40798{color:var(--color-heavygray);font-size:4.267vmin;font-weight:500;line-height:6.4vmin;text-align:left}\n.",[1],"fast-news-item .",[1],"joint-container .",[1],"title.",[1],"joint.",[1],"data-v-f7a40798,.",[1],"fast-news-item .",[1],"title-container .",[1],"title.",[1],"joint.",[1],"data-v-f7a40798{font-weight:400;line-break:anywhere;word-break:break-all}\n.",[1],"fast-news-item .",[1],"summary.",[1],"data-v-f7a40798{color:var(--color-lightgray-1);font-size:4vmin;font-weight:400;line-height:5.867vmin;margin-top:1.6vmin;text-align:left}\n.",[1],"fast-news-item .",[1],"item-footer.",[1],"data-v-f7a40798{margin:4.267vmin 0 0}\n.",[1],"fast-news-item .",[1],"item-footer.",[1],"joint.",[1],"data-v-f7a40798{margin-top:3.2vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/fast-news/fast-newitem.wxss"});
}$gwx21_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_19 || [];
function gz$gwx21_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fast-news-content _div data-v-a0306eee'])
Z([[2,'&&'],[[7],[3,'listDataToday']],[[6],[[7],[3,'listDataToday']],[3,'length']]])
Z([3,'section-header _div data-v-a0306eee'])
Z([3,'今天'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'id'])
Z([3,'_div data-v-a0306eee'])
Z([[7],[3,'abtConfig']])
Z([3,'__l'])
Z([3,'data-v-a0306eee'])
Z([[6],[[7],[3,'item']],[3,'$orig']])
Z([[7],[3,'index']])
Z([[7],[3,'reportParams']])
Z([[7],[3,'reportPrefix']])
Z([[6],[[7],[3,'item']],[3,'m0']])
Z([[2,'+'],[1,'a2b065a0-1-'],[[7],[3,'index']]])
Z([[2,'&&'],[[7],[3,'listDataYestoday']],[[6],[[7],[3,'listDataYestoday']],[3,'length']]])
Z(z[2])
Z([3,'昨天'])
Z(z[4])
Z(z[5])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'m1']])
Z(z[14])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'m2']])
Z([[2,'+'],[1,'a2b065a0-2-'],[[7],[3,'index']]])
Z([3,'itemListIndex'])
Z([3,'itemList'])
Z([[6],[[7],[3,'$root']],[3,'l3']])
Z(z[35])
Z(z[8])
Z([[2,'&&'],[[6],[[7],[3,'itemList']],[3,'$orig']],[[6],[[6],[[7],[3,'itemList']],[3,'$orig']],[3,'length']]])
Z(z[8])
Z(z[2])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'itemList']],[3,'m3']]],[1,'']]])
Z(z[4])
Z(z[5])
Z([[6],[[7],[3,'itemList']],[3,'l2']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'m4']])
Z(z[14])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'m5']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'a2b065a0-3-'],[[7],[3,'itemListIndex']]],[1,'-']],[[7],[3,'index']]])
Z([[7],[3,'isDataReady']])
Z([3,'brand _div data-v-a0306eee'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_19=true;
var x=['./pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_19_1()
var oNI=_n('view')
_rz(z,oNI,'class',0,e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,1,e,s,gg)){cOI.wxVkey=1
var aRI=_n('view')
_rz(z,aRI,'class',2,e,s,gg)
var tSI=_oz(z,3,e,s,gg)
_(aRI,tSI)
_(cOI,aRI)
}
var eTI=_v()
_(oNI,eTI)
var bUI=function(xWI,oVI,oXI,gg){
var cZI=_n('view')
_rz(z,cZI,'class',8,xWI,oVI,gg)
var h1I=_mz(z,'fast-news-item',['abtConfig',9,'bind:__l',1,'class',2,'itemData',3,'itemIndex',4,'reportParams',5,'reportPrefix',6,'timeStr',7,'vueId',8],[],xWI,oVI,gg)
_(cZI,h1I)
_(oXI,cZI)
return oXI
}
eTI.wxXCkey=4
_2z(z,6,bUI,e,s,gg,eTI,'item','index','id')
var oPI=_v()
_(oNI,oPI)
if(_oz(z,18,e,s,gg)){oPI.wxVkey=1
var o2I=_n('view')
_rz(z,o2I,'class',19,e,s,gg)
var c3I=_oz(z,20,e,s,gg)
_(o2I,c3I)
_(oPI,o2I)
}
var o4I=_v()
_(oNI,o4I)
var l5I=function(t7I,a6I,e8I,gg){
var o0I=_n('view')
_rz(z,o0I,'class',25,t7I,a6I,gg)
var xAJ=_mz(z,'fast-news-item',['abtConfig',26,'bind:__l',1,'class',2,'itemData',3,'itemIndex',4,'reportParams',5,'reportPrefix',6,'timeStr',7,'vueId',8],[],t7I,a6I,gg)
_(o0I,xAJ)
_(e8I,o0I)
return e8I
}
o4I.wxXCkey=4
_2z(z,23,l5I,e,s,gg,o4I,'item','index','id')
var oBJ=_v()
_(oNI,oBJ)
var fCJ=function(hEJ,cDJ,oFJ,gg){
var oHJ=_n('view')
_rz(z,oHJ,'class',39,hEJ,cDJ,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,40,hEJ,cDJ,gg)){lIJ.wxVkey=1
var aJJ=_n('view')
_rz(z,aJJ,'class',41,hEJ,cDJ,gg)
var tKJ=_n('view')
_rz(z,tKJ,'class',42,hEJ,cDJ,gg)
var eLJ=_oz(z,43,hEJ,cDJ,gg)
_(tKJ,eLJ)
_(aJJ,tKJ)
var bMJ=_v()
_(aJJ,bMJ)
var oNJ=function(oPJ,xOJ,fQJ,gg){
var hSJ=_n('view')
_rz(z,hSJ,'class',48,oPJ,xOJ,gg)
var oTJ=_mz(z,'fast-news-item',['abtConfig',49,'bind:__l',1,'class',2,'itemData',3,'itemIndex',4,'reportParams',5,'reportPrefix',6,'timeStr',7,'vueId',8],[],oPJ,xOJ,gg)
_(hSJ,oTJ)
_(fQJ,hSJ)
return fQJ
}
bMJ.wxXCkey=4
_2z(z,46,oNJ,hEJ,cDJ,gg,bMJ,'item','index','id')
_(lIJ,aJJ)
}
lIJ.wxXCkey=1
lIJ.wxXCkey=3
_(oFJ,oHJ)
return oFJ
}
oBJ.wxXCkey=4
_2z(z,37,fCJ,e,s,gg,oBJ,'itemList','itemListIndex','itemListIndex')
var lQI=_v()
_(oNI,lQI)
if(_oz(z,58,e,s,gg)){lQI.wxVkey=1
var cUJ=_n('view')
_rz(z,cUJ,'class',59,e,s,gg)
_(lQI,cUJ)
}
cOI.wxXCkey=1
oPI.wxXCkey=1
lQI.wxXCkey=1
_(r,oNI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.wxml'] = [$gwx21_XC_19, './pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.wxml'] = $gwx21_XC_19( './pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.wxss'] = setCssToHead([".",[1],"fast-news-content.",[1],"data-v-a0306eee{background-color:var(--fill-1);height:100%;width:100%}\n.",[1],"fast-news-content .",[1],"section-header.",[1],"data-v-a0306eee{color:var(--color-heavygray);font-size:4.533vmin;font-weight:500;line-height:6.4vmin;padding:5.333vmin 6.4vmin 3.2vmin}\n.",[1],"brand.",[1],"data-v-a0306eee{background-color:var(--fill-1);background-image:url(https://st.gtimg.com/design/aa65870c4a9bbd7ba311225f19e33525.png);background-position:center 6.4vmin;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:14.4vmin;padding-top:3.2vmin;width:100%}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/fast-news/fast-news-content.wxss"});
}$gwx21_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_20 || [];
function gz$gwx21_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fast-news-item-footer _div data-v-2488e1ec'])
Z([3,'left _div data-v-2488e1ec'])
Z([3,'source _span data-v-2488e1ec'])
Z([a,[[7],[3,'source']]])
Z([3,'date _span data-v-2488e1ec'])
Z([a,[[7],[3,'date']]])
Z([3,'right _div data-v-2488e1ec'])
Z([3,'__e'])
Z([3,'share-button data-v-2488e1ec'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'share'])
Z([3,'true'])
Z([3,'icon-share-container _div data-v-2488e1ec'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_20=true;
var x=['./pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_20_1()
var lWJ=_n('view')
_rz(z,lWJ,'class',0,e,s,gg)
var aXJ=_n('view')
_rz(z,aXJ,'class',1,e,s,gg)
var tYJ=_n('label')
_rz(z,tYJ,'class',2,e,s,gg)
var eZJ=_oz(z,3,e,s,gg)
_(tYJ,eZJ)
_(aXJ,tYJ)
var b1J=_n('label')
_rz(z,b1J,'class',4,e,s,gg)
var o2J=_oz(z,5,e,s,gg)
_(b1J,o2J)
_(aXJ,b1J)
_(lWJ,aXJ)
var x3J=_n('view')
_rz(z,x3J,'class',6,e,s,gg)
var o4J=_mz(z,'button',['catchtap',7,'class',1,'data-event-opts',2,'openType',3,'plain',4],[],e,s,gg)
var f5J=_n('view')
_rz(z,f5J,'class',12,e,s,gg)
_(o4J,f5J)
_(x3J,o4J)
_(lWJ,x3J)
_(r,lWJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.wxml'] = [$gwx21_XC_20, './pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.wxml'] = $gwx21_XC_20( './pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.wxss'] = setCssToHead([".",[1],"fast-news-item-footer.",[1],"data-v-2488e1ec{align-items:center;display:flex;height:5.867vmin;justify-content:space-between;width:100%}\n.",[1],"fast-news-item-footer .",[1],"left.",[1],"data-v-2488e1ec{align-items:center;display:flex;height:100%}\n.",[1],"fast-news-item-footer .",[1],"left .",[1],"source.",[1],"data-v-2488e1ec{margin-right:3.2vmin}\n.",[1],"fast-news-item-footer .",[1],"left .",[1],"date.",[1],"data-v-2488e1ec,.",[1],"fast-news-item-footer .",[1],"left .",[1],"source.",[1],"data-v-2488e1ec{color:var(--color-lightgray-2);font-size:3.733vmin;font-weight:400;line-height:5.333vmin}\n.",[1],"fast-news-item-footer .",[1],"right .",[1],"share-button.",[1],"data-v-2488e1ec{background-color:initial;border:none;padding:0}\n.",[1],"fast-news-item-footer .",[1],"right .",[1],"share-button .",[1],"icon-share-container.",[1],"data-v-2488e1ec{background-image:url(https://st.gtimg.com/design/33d81bf8b3dad7b449cf57f57d8a7981.png);background-repeat:no-repeat;background-size:contain;height:5.333vmin;width:5.333vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/fast-news/fast-newsitem-footer.wxss"});
}$gwx21_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_21 || [];
function gz$gwx21_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z(z[0])
Z([3,'fast-news data-v-53eda544'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[1,'pullRefresh']]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[1,'loadMore']]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onListScroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z([3,'100'])
Z([[7],[3,'refreshTriggered']])
Z(z[5])
Z([3,'_div data-v-53eda544'])
Z([[7],[3,'abtConfig']])
Z([3,'__l'])
Z(z[0])
Z(z[0])
Z([3,'data-v-53eda544 vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'refreshSuccess']]]]]]]],[[4],[[5],[[5],[1,'^refreshFail']],[[4],[[5],[[4],[[5],[1,'refreshFail']]]]]]]]])
Z([3,'contentRef'])
Z([[7],[3,'reportParams']])
Z([3,'news.fastnews'])
Z([3,'5a6dd438-1'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([3,'status-container _div data-v-53eda544'])
Z(z[11])
Z(z[0])
Z([3,'data-v-53eda544'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z([[7],[3,'pageStatus']])
Z([3,'5a6dd438-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_21=true;
var x=['./pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_21_1()
var h7J=_mz(z,'scroll-view',['bindrefresherrefresh',0,'bindscroll',1,'bindscrolltolower',1,'class',2,'data-event-opts',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'scrollY',7],[],e,s,gg)
var o8J=_n('view')
_rz(z,o8J,'class',9,e,s,gg)
var o0J=_mz(z,'fast-news-content',['abtConfig',10,'bind:__l',1,'bind:refreshFail',2,'bind:refreshSuccess',3,'class',4,'data-event-opts',5,'data-ref',6,'reportParams',7,'reportPrefix',8,'vueId',9],[],e,s,gg)
_(o8J,o0J)
var c9J=_v()
_(o8J,c9J)
if(_oz(z,20,e,s,gg)){c9J.wxVkey=1
var lAK=_n('view')
_rz(z,lAK,'class',21,e,s,gg)
var aBK=_mz(z,'st-status',['bind:__l',22,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(lAK,aBK)
_(c9J,lAK)
}
c9J.wxXCkey=1
c9J.wxXCkey=3
_(h7J,o8J)
_(r,h7J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.wxml'] = [$gwx21_XC_21, './pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.wxml'] = $gwx21_XC_21( './pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.wxss'] = setCssToHead([".",[1],"fast-news.",[1],"data-v-53eda544{background-color:var(--fill-1);height:100%}\n.",[1],"fast-news .",[1],"status-container.",[1],"data-v-53eda544{height:100vh}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/fast-news/mp/fast-news.wxss"});
}$gwx21_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_22 || [];
function gz$gwx21_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-topic _div data-v-43d4227a'])
Z([3,'topic-list _div data-v-43d4227a'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'topicList']])
Z(z[2])
Z([3,'__l'])
Z([[7],[3,'categoryId']])
Z([3,'data-v-43d4227a'])
Z([[7],[3,'item']])
Z([[7],[3,'reportPrefix']])
Z([[6],[[7],[3,'item']],[3,'topic_id']])
Z([[7],[3,'index']])
Z([[2,'+'],[1,'c80099fa-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_22=true;
var x=['./pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_22_1()
var eDK=_n('view')
_rz(z,eDK,'class',0,e,s,gg)
var bEK=_n('view')
_rz(z,bEK,'class',1,e,s,gg)
var oFK=_v()
_(bEK,oFK)
var xGK=function(fIK,oHK,cJK,gg){
var oLK=_mz(z,'topic-item',['bind:__l',6,'categoryId',1,'class',2,'item',3,'reportPrefix',4,'topicId',5,'topicIndex',6,'vueId',7],[],fIK,oHK,gg)
_(cJK,oLK)
return cJK
}
oFK.wxXCkey=4
_2z(z,4,xGK,e,s,gg,oFK,'item','index','index')
_(eDK,bEK)
_(r,eDK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'] = [$gwx21_XC_22, './pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'] = $gwx21_XC_22( './pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/index.wxss'] = setCssToHead([".",[1],"top-topic.",[1],"data-v-43d4227a{background-color:var(--fill-1);padding:0 3.2vmin}\n.",[1],"top-topic .",[1],"topic-list.",[1],"data-v-43d4227a{background-color:var(--fill-1);border-radius:2.133vmin;margin-top:3.2vmin}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item.",[1],"data-v-43d4227a{background-color:var(--fill-2);border-radius:2.133vmin;display:flex;flex-direction:column;margin-top:3.2vmin;padding:4.267vmin 3.2vmin}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item.",[1],"data-v-43d4227a:first-child{margin-top:0}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header.",[1],"data-v-43d4227a{border-bottom:.133vmin solid var(--border-light);display:flex;flex-direction:column;height:13.333vmin;justify-content:space-between;padding-bottom:4.267vmin}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-area.",[1],"data-v-43d4227a{align-items:center;display:flex;flex-direction:row;height:5.867vmin}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"title.",[1],"data-v-43d4227a{flex:1;margin-left:1.067vmin;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-img.",[1],"data-v-43d4227a{background-position:0 0;background-repeat:no-repeat;background-size:4.8vmin 4.8vmin;height:4.8vmin;width:4.8vmin}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-0.",[1],"data-v-43d4227a{background-image:url(https://st.gtimg.com/design/1a06c468f4c8a5d463fa243994db70b8.png)}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-1.",[1],"data-v-43d4227a{background-image:url(https://st.gtimg.com/design/c555e43210ea576505a08e94c17578d4.png)}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-2.",[1],"data-v-43d4227a{background-image:url(https://st.gtimg.com/design/dbd98deedf316bc6a9201356a0dd72a5.png)}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"arrow.",[1],"data-v-43d4227a{height:3.2vmin;width:3.2vmin}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-desc.",[1],"data-v-43d4227a{color:var(--color-lightgray-2);display:flex;flex-direction:row;font-size:3.733vmin;line-height:5.333vmin}\n.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-desc .",[1],"_div.",[1],"data-v-43d4227a,.",[1],"top-topic .",[1],"topic-list .",[1],"topic-item .",[1],"topic-header .",[1],"topic-desc wx-div.",[1],"data-v-43d4227a{margin-right:2.667vmin}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/discover/wzq-lite-discovery/components/hot-topic/index.wxss:1:2149)",{path:"./pages/discover/wzq-lite-discovery/components/hot-topic/index.wxss"});
}$gwx21_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_23 || [];
function gz$gwx21_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'commentsList']],[[2,'>'],[[6],[[7],[3,'commentsList']],[3,'length']],[1,0]]])
Z([3,'topic-comment-list _div data-v-69235ab3'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'commentsList']])
Z([3,'__l'])
Z([[7],[3,'categoryId']])
Z([3,'data-v-69235ab3'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'commentsList']],[3,'length']],[1,1]]])
Z([[7],[3,'reportPrefix']])
Z([[7],[3,'topicId']])
Z([[2,'+'],[1,'48b7c274-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_23=true;
var x=['./pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_23_1()
var oNK=_v()
_(r,oNK)
if(_oz(z,0,e,s,gg)){oNK.wxVkey=1
var lOK=_n('view')
_rz(z,lOK,'class',1,e,s,gg)
var aPK=_v()
_(lOK,aPK)
var tQK=function(bSK,eRK,oTK,gg){
var oVK=_mz(z,'com-item',['bind:__l',5,'categoryId',1,'class',2,'comIndex',3,'itemData',4,'last',5,'reportPrefix',6,'topicId',7,'vueId',8],[],bSK,eRK,gg)
_(oTK,oVK)
return oTK
}
aPK.wxXCkey=4
_2z(z,4,tQK,e,s,gg,aPK,'item','index','')
_(oNK,lOK)
}
oNK.wxXCkey=1
oNK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.wxml'] = [$gwx21_XC_23, './pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.wxml'] = $gwx21_XC_23( './pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.wxss'] = setCssToHead([".",[1],"topic-comment-list.",[1],"data-v-69235ab3{margin-top:3.733vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment.wxss"});
}$gwx21_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_24 || [];
function gz$gwx21_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'commentDate']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-f11ea222']],[1,'mod-item-wrap']],[[2,'?:'],[[7],[3,'last']],[1,'last'],[1,'']]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'mod-item-wrap-'],[[7],[3,'topicId']]],[1,'-']],[[7],[3,'comIndex']]])
Z([3,'header-wrap _div data-v-f11ea222'])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-f11ea222']],[1,'image-box']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'commentDate']],[3,'user_id']])
Z([3,'DCDFE6'])
Z([3,'__l'])
Z([3,'data-v-f11ea222'])
Z([[7],[3,'imageRefreshFlag']])
Z([[6],[[7],[3,'commentDate']],[3,'user_image']])
Z([3,'117a8f68-1'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-f11ea222']],[1,'mod-list-item']],[[2,'?:'],[[7],[3,'last']],[1,'last'],[1,'']]]])
Z([[7],[3,'comIndex']])
Z(z[9])
Z(z[4])
Z(z[4])
Z(z[10])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^tapDetail']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[1,'tapDetail']]]]]]]]]],[[4],[[5],[[5],[1,'^handleHeader']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[11])
Z(z[0])
Z([[7],[3,'pageType']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,'commentDetail']],[1,'putPeply'],[1,'putComment']])
Z([1,false])
Z(z[25])
Z([3,'117a8f68-2'])
Z(z[4])
Z([3,'content-box _div data-v-f11ea222'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'source_content _div data-v-f11ea222'])
Z([[2,'==='],[[6],[[7],[3,'commentDate']],[3,'showType']],[1,'long']])
Z(z[9])
Z(z[4])
Z(z[4])
Z(z[10])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^tapDetail']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[[5],[1,'tapDetail']],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'^toggleShow']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[[5],[1,'toggleShow']],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'commentDate']],[3,'detailInfo']])
Z(z[23])
Z([3,'117a8f68-3'])
Z(z[9])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[10])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^tapImage']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[[5],[1,'tapImage']],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'^tapDetail']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[[5],[1,'tapDetail']],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'^toggleShow']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[[5],[1,'toggleShow']],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'^tapContent']],[[4],[[5],[[4],[[5],[[5],[1,'onHandleTapItem']],[[4],[[5],[[5],[1,'tapContent']],[1,'$event']]]]]]]]]]])
Z(z[0])
Z(z[23])
Z([3,'117a8f68-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_24=true;
var x=['./pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_24_1()
var cXK=_v()
_(r,cXK)
if(_oz(z,0,e,s,gg)){cXK.wxVkey=1
var hYK=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var oZK=_n('view')
_rz(z,oZK,'class',3,e,s,gg)
var c1K=_mz(z,'view',['catchtap',4,'class',1,'data-event-opts',2,'data-userid',3],[],e,s,gg)
var o2K=_mz(z,'base-image',['backgrounColor',8,'bind:__l',1,'class',2,'imageRefreshFlag',3,'src',4,'vueId',5],[],e,s,gg)
_(c1K,o2K)
_(oZK,c1K)
_(hYK,oZK)
var l3K=_mz(z,'view',['class',14,'data-comid',1],[],e,s,gg)
var a4K=_mz(z,'item-header',['bind:__l',16,'bind:handleHeader',1,'bind:tapDetail',2,'class',3,'data-event-opts',4,'imageRefreshFlag',5,'itemData',6,'pageType',7,'replyType',8,'showOper',9,'showReply',10,'vueId',11],[],e,s,gg)
_(l3K,a4K)
var t5K=_mz(z,'view',['catchtap',28,'class',1,'data-event-opts',2],[],e,s,gg)
var e6K=_n('view')
_rz(z,e6K,'class',31,e,s,gg)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,32,e,s,gg)){b7K.wxVkey=1
var o8K=_mz(z,'long-content',['bind:__l',33,'bind:tapDetail',1,'bind:toggleShow',2,'class',3,'data-event-opts',4,'itemData',5,'pageType',6,'vueId',7],[],e,s,gg)
_(b7K,o8K)
}
else{b7K.wxVkey=2
var x9K=_mz(z,'short-content',['bind:__l',41,'bind:tapContent',1,'bind:tapDetail',2,'bind:tapImage',3,'bind:toggleShow',4,'class',5,'data-event-opts',6,'itemData',7,'pageType',8,'vueId',9],[],e,s,gg)
_(b7K,x9K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
b7K.wxXCkey=3
_(t5K,e6K)
_(l3K,t5K)
_(hYK,l3K)
_(cXK,hYK)
}
cXK.wxXCkey=1
cXK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxml'] = [$gwx21_XC_24, './pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxml'] = $gwx21_XC_24( './pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxss'] = setCssToHead([".",[1],"mod-item-wrap.",[1],"data-v-f11ea222{background-color:#fff;display:flex;flex-direction:row;justify-content:space-between;padding:0 0 4.8vmin;position:relative}\n.",[1],"mod-item-wrap.",[1],"last.",[1],"data-v-f11ea222{padding-bottom:0}\n.",[1],"mod-item-wrap .",[1],"header-wrap.",[1],"data-v-f11ea222{flex-shrink:0;width:11.733vmin}\n.",[1],"mod-item-wrap .",[1],"header-wrap .",[1],"image-box.",[1],"data-v-f11ea222{border-radius:1.067vmin;height:8.533vmin;margin-top:.533vmin;overflow:hidden;width:8.533vmin}\n.",[1],"mod-item-wrap .",[1],"header-wrap .",[1],"image-box.",[1],"data-v-f11ea222:after{border:.267vmin solid #0000001a;border-radius:1.067vmin;box-sizing:border-box;content:\x22\x22;height:8.533vmin;left:0;position:absolute;top:.533vmin;width:8.533vmin}\n.",[1],"mod-item-wrap .",[1],"header-wrap .",[1],"image-box.",[1],"data-v-f11ea222 .",[1],"image_item wx-img{height:100%;width:100%}\n.",[1],"mod-item-wrap .",[1],"header-wrap .",[1],"image-box wx-img.",[1],"data-v-f11ea222{height:8.533vmin;width:8.533vmin}\n.",[1],"mod-list-item.",[1],"data-v-f11ea222{-webkit-tap-highlight-color:transparent;flex:1;height:auto;margin:0;overflow:hidden;position:relative;text-align:left}\n.",[1],"mod-list-item.",[1],"last.",[1],"data-v-f11ea222{border-bottom:0}\n.",[1],"mod-list-item.",[1],"is-topic.",[1],"data-v-f11ea222{border-bottom:0;padding-left:0;padding-right:0}\n.",[1],"mod-list-item .",[1],"content-box.",[1],"data-v-f11ea222{color:#262e40;font-size:4.267vmin;line-height:1.5;padding-top:2.133vmin}\n.",[1],"mod-list-item .",[1],"content-box .",[1],"source_content.",[1],"data-v-f11ea222{display:flex;flex-direction:column;font-size:0;text-align:left}\n.",[1],"mod-list-item .",[1],"content-box .",[1],"source_content .",[1],"mod-show-content wx-span.",[1],"plain.",[1],"data-v-f11ea222,.",[1],"mod-list-item .",[1],"content-box .",[1],"source_content .",[1],"mod-show-content.",[1],"data-v-f11ea222{font-size:4.267vmin}\n.",[1],"mod-list-item .",[1],"content-box .",[1],"mod-otherSource.",[1],"data-v-f11ea222{margin-top:1.333vmin}\n.",[1],"mod-list-item .",[1],"show-turn.",[1],"data-v-f11ea222{margin-bottom:2.667vmin;margin-top:1.333vmin}\n.",[1],"mod-list-item .",[1],"related-stock-container.",[1],"data-v-f11ea222{display:flex;flex-direction:row;flex-wrap:nowrap;justify-content:flex-start;padding-top:2.133vmin}\n.",[1],"mod-list-item .",[1],"related-stock-container .",[1],"stock-bar.",[1],"data-v-f11ea222{width:44.4vmin}\n.",[1],"mod-list-item .",[1],"related-stock-container .",[1],"stock-bar.",[1],"data-v-f11ea222:first-of-type{margin-right:3.2vmin}\n.",[1],"mod-list-item .",[1],"comment-box .",[1],"reply-bar-box.",[1],"data-v-f11ea222{align-items:center;border-bottom:4.267vmin solid #e5e5e5;display:flex;margin-bottom:4vmin}\n.",[1],"mod-list-item .",[1],"comment-box .",[1],"reply-bar-box .",[1],"mod-avatorName.",[1],"data-v-f11ea222{flex-grow:1}\n.",[1],"mod-list-item .",[1],"comment-box .",[1],"last.",[1],"data-v-f11ea222{font-size:0;width:0}\n.",[1],"mod-list-item.",[1],"data-v-f11ea222 .",[1],"mod-avatorName .",[1],"name{margin-right:2.667vmin}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxss:1:1427)",{path:"./pages/discover/wzq-lite-discovery/components/hot-topic/topic-comment-item.wxss"});
}$gwx21_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_25 || [];
function gz$gwx21_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-0c2bf028']],[1,'topic-item']],[[2,'?:'],[[2,'==='],[[7],[3,'topicIndex']],[1,0]],[1,'first'],[1,'']]]])
Z([[2,'+'],[1,'topic-item-'],[[6],[[7],[3,'item']],[3,'topic_id']]])
Z([3,'__e'])
Z([3,'topic-header _div data-v-0c2bf028'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'topic-area _div data-v-0c2bf028'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-0c2bf028']],[1,'index-img']],[[2,'+'],[1,'index-'],[[7],[3,'topicIndex']]]]])
Z([3,'title _div data-v-0c2bf028'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'topic']]],[1,'']]])
Z([3,'arrow _img data-v-0c2bf028'])
Z([3,'https://st.gtimg.com/design/7cf88e4758b8686bef760f81226b25cc.png'])
Z([3,'topic-desc _div data-v-0c2bf028'])
Z([3,'_div data-v-0c2bf028'])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m0']],[1,'次阅读']]])
Z(z[12])
Z([a,[[2,'+'],[[6],[[7],[3,'$root']],[3,'m1']],[1,'条讨论']]])
Z([[6],[[7],[3,'item']],[3,'subject_data']])
Z([3,'__l'])
Z([[7],[3,'categoryId']])
Z([3,'data-v-0c2bf028'])
Z([1,2])
Z([[7],[3,'reportPrefix']])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'topic_id']])
Z([3,'06213456-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_25=true;
var x=['./pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_25_1()
var fAL=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var hCL=_mz(z,'view',['catchtap',2,'class',1,'data-event-opts',2],[],e,s,gg)
var oDL=_n('view')
_rz(z,oDL,'class',5,e,s,gg)
var cEL=_n('view')
_rz(z,cEL,'class',6,e,s,gg)
_(oDL,cEL)
var oFL=_n('view')
_rz(z,oFL,'class',7,e,s,gg)
var lGL=_oz(z,8,e,s,gg)
_(oFL,lGL)
_(oDL,oFL)
var aHL=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oDL,aHL)
_(hCL,oDL)
var tIL=_n('view')
_rz(z,tIL,'class',11,e,s,gg)
var eJL=_n('view')
_rz(z,eJL,'class',12,e,s,gg)
var bKL=_oz(z,13,e,s,gg)
_(eJL,bKL)
_(tIL,eJL)
var oLL=_n('view')
_rz(z,oLL,'class',14,e,s,gg)
var xML=_oz(z,15,e,s,gg)
_(oLL,xML)
_(tIL,oLL)
_(hCL,tIL)
_(fAL,hCL)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,16,e,s,gg)){cBL.wxVkey=1
var oNL=_mz(z,'topic-comment',['bind:__l',17,'categoryId',1,'class',2,'countLimit',3,'reportPrefix',4,'subjectData',5,'topicId',6,'vueId',7],[],e,s,gg)
_(cBL,oNL)
}
cBL.wxXCkey=1
cBL.wxXCkey=3
_(r,fAL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxml'] = [$gwx21_XC_25, './pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxml'] = $gwx21_XC_25( './pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxss'] = setCssToHead([".",[1],"topic-item.",[1],"data-v-0c2bf028{background-color:var(--fill-2);border-radius:2.133vmin;display:flex;flex-direction:column;margin-top:3.2vmin;padding:4.267vmin 3.2vmin}\n.",[1],"topic-item.",[1],"first.",[1],"data-v-0c2bf028{margin-top:0}\n.",[1],"topic-item .",[1],"topic-header.",[1],"data-v-0c2bf028{border-bottom:.133vmin solid var(--border-light);display:flex;flex-direction:column;height:13.333vmin;justify-content:space-between;padding-bottom:4.267vmin}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-area.",[1],"data-v-0c2bf028{align-items:center;display:flex;flex-direction:row;height:5.867vmin}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"title.",[1],"data-v-0c2bf028{flex:1;font-size:4.267vmin;font-weight:500;margin-left:1.067vmin;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-img.",[1],"data-v-0c2bf028{background-position:0 0;background-repeat:no-repeat;background-size:4.8vmin 4.8vmin;height:4.8vmin;width:4.8vmin}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-0.",[1],"data-v-0c2bf028{background-image:url(https://st.gtimg.com/design/1a06c468f4c8a5d463fa243994db70b8.png)}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-1.",[1],"data-v-0c2bf028{background-image:url(https://st.gtimg.com/design/c555e43210ea576505a08e94c17578d4.png)}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"index-2.",[1],"data-v-0c2bf028{background-image:url(https://st.gtimg.com/design/dbd98deedf316bc6a9201356a0dd72a5.png)}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-area .",[1],"arrow.",[1],"data-v-0c2bf028{height:3.2vmin;width:3.2vmin}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-desc.",[1],"data-v-0c2bf028{color:var(--color-lightgray-2);display:flex;flex-direction:row;font-size:3.733vmin;line-height:5.333vmin}\n.",[1],"topic-item .",[1],"topic-header .",[1],"topic-desc .",[1],"_div.",[1],"data-v-0c2bf028,.",[1],"topic-item .",[1],"topic-header .",[1],"topic-desc wx-div.",[1],"data-v-0c2bf028{margin-right:2.667vmin}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxss:1:1691)",{path:"./pages/discover/wzq-lite-discovery/components/hot-topic/topic-item.wxss"});
}$gwx21_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_26 || [];
function gz$gwx21_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'share-button data-v-4ae3827f'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'share'])
Z([3,'true'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'top']],[1,'px']]],[1,';']])
Z([3,'icon-share _div data-v-4ae3827f'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_26=true;
var x=['./pages/discover/wzq-lite-discovery/components/shareButton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_26_1()
var cPL=_mz(z,'button',['catchtap',0,'class',1,'data-event-opts',1,'openType',2,'plain',3,'style',4],[],e,s,gg)
var hQL=_n('view')
_rz(z,hQL,'class',6,e,s,gg)
_(cPL,hQL)
_(r,cPL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/shareButton.wxml'] = [$gwx21_XC_26, './pages/discover/wzq-lite-discovery/components/shareButton.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/shareButton.wxml'] = $gwx21_XC_26( './pages/discover/wzq-lite-discovery/components/shareButton.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/shareButton.wxss'] = setCssToHead([".",[1],"share-button.",[1],"data-v-4ae3827f{background-color:initial;border:none;left:calc(50% - 10.4vmin);padding:0;position:absolute}\n.",[1],"share-button .",[1],"icon-share.",[1],"data-v-4ae3827f{background-image:url(https://st.gtimg.com/design/cb454868e330a61ce701048f51e7f421.png);background-repeat:no-repeat;background-size:contain;height:10.4vmin;width:20.8vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/shareButton.wxss"});
}$gwx21_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_27 || [];
function gz$gwx21_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'relateCode']])
Z([3,'stock-list-wrapper _div data-v-74c17fa7'])
Z([3,'stock-header _div data-v-74c17fa7'])
Z([3,'stock-name _div data-v-74c17fa7'])
Z([3,'股票'])
Z([3,'sortable-captions _div data-v-74c17fa7'])
Z([3,'sortable-row _div data-v-74c17fa7'])
Z([3,'row-th flex-1 _div data-v-74c17fa7'])
Z([3,'最新价'])
Z([3,'row-th flex-1 column2-last add-margin-left _div data-v-74c17fa7'])
Z([3,'涨跌幅'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[11])
Z([3,'__e'])
Z([3,'stock-body _div data-v-74c17fa7'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[8],'item',[[6],[[7],[3,'item']],[3,'$orig']]])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'m0']])
Z([3,'icon _img data-v-74c17fa7 vue-ref-in-for'])
Z([3,'iconRef'])
Z(z[22])
Z([[6],[[7],[3,'item']],[3,'m1']])
Z([3,'name _div data-v-74c17fa7'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'name']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'cnName']]]],[1,'']]])
Z(z[5])
Z(z[6])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-74c17fa7']],[1,'row-th']],[1,'flex-1']],[[6],[[7],[3,'item']],[3,'m2']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'newPrice']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'price']]]],[1,'']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-74c17fa7']],[1,'row-th']],[1,'flex-1']],[1,'column2-last']],[1,'add-margin-left']],[[6],[[7],[3,'item']],[3,'m3']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'m4']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_27=true;
var x=['./pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_27_1()
var cSL=_v()
_(r,cSL)
if(_oz(z,0,e,s,gg)){cSL.wxVkey=1
var oTL=_n('view')
_rz(z,oTL,'class',1,e,s,gg)
var lUL=_n('view')
_rz(z,lUL,'class',2,e,s,gg)
var aVL=_n('view')
_rz(z,aVL,'class',3,e,s,gg)
var tWL=_oz(z,4,e,s,gg)
_(aVL,tWL)
_(lUL,aVL)
var eXL=_n('view')
_rz(z,eXL,'class',5,e,s,gg)
var bYL=_n('view')
_rz(z,bYL,'class',6,e,s,gg)
var oZL=_n('view')
_rz(z,oZL,'class',7,e,s,gg)
var x1L=_oz(z,8,e,s,gg)
_(oZL,x1L)
_(bYL,oZL)
var o2L=_n('view')
_rz(z,o2L,'class',9,e,s,gg)
var f3L=_oz(z,10,e,s,gg)
_(o2L,f3L)
_(bYL,o2L)
_(eXL,bYL)
_(lUL,eXL)
_(oTL,lUL)
var c4L=_v()
_(oTL,c4L)
var h5L=function(c7L,o6L,o8L,gg){
var a0L=_mz(z,'view',['catchtap',15,'class',1,'data-event-opts',2,'data-event-params',3],[],c7L,o6L,gg)
var tAM=_n('view')
_rz(z,tAM,'class',19,c7L,o6L,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,20,c7L,o6L,gg)){eBM.wxVkey=1
var bCM=_mz(z,'image',['class',21,'data-ref',1,'id',2,'src',3],[],c7L,o6L,gg)
_(eBM,bCM)
}
var oDM=_n('view')
_rz(z,oDM,'class',25,c7L,o6L,gg)
var xEM=_oz(z,26,c7L,o6L,gg)
_(oDM,xEM)
_(tAM,oDM)
eBM.wxXCkey=1
_(a0L,tAM)
var oFM=_n('view')
_rz(z,oFM,'class',27,c7L,o6L,gg)
var fGM=_n('view')
_rz(z,fGM,'class',28,c7L,o6L,gg)
var cHM=_n('view')
_rz(z,cHM,'class',29,c7L,o6L,gg)
var hIM=_oz(z,30,c7L,o6L,gg)
_(cHM,hIM)
_(fGM,cHM)
var oJM=_n('view')
_rz(z,oJM,'class',31,c7L,o6L,gg)
var cKM=_oz(z,32,c7L,o6L,gg)
_(oJM,cKM)
_(fGM,oJM)
_(oFM,fGM)
_(a0L,oFM)
_(o8L,a0L)
return o8L
}
c4L.wxXCkey=2
_2z(z,13,h5L,e,s,gg,c4L,'item','index','index')
_(cSL,oTL)
}
cSL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.wxml'] = [$gwx21_XC_27, './pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.wxml'] = $gwx21_XC_27( './pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.wxss'] = setCssToHead([".",[1],"stock-list-wrapper.",[1],"data-v-74c17fa7{background-color:var(--fill-1);border-radius:2.133vmin;margin:0;padding:3.2vmin 3.2vmin 0}\n.",[1],"stock-name.",[1],"data-v-74c17fa7{color:var(--color-lightgray-1);width:36vmin;z-index:1}\n.",[1],"stock-header.",[1],"data-v-74c17fa7{color:var(--color-lightgray-1);display:flex;flex-direction:row;font-size:3.2vmin;height:7.467vmin;line-height:4vmin}\n.",[1],"stock-body.",[1],"data-v-74c17fa7{display:flex;flex-direction:row;height:11.733vmin}\n.",[1],"stock-body .",[1],"stock-name.",[1],"data-v-74c17fa7{align-items:center;display:flex}\n.",[1],"stock-body .",[1],"stock-name .",[1],"icon.",[1],"data-v-74c17fa7{flex-shrink:0;height:2.667vmin;margin-right:1.067vmin;object-fit:cover;width:3.733vmin}\n.",[1],"stock-body .",[1],"stock-name .",[1],"name.",[1],"data-v-74c17fa7{color:var(--color-heavygray);font-size:4.267vmin;font-weight:500;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"stock-body .",[1],"sortable-captions.",[1],"data-v-74c17fa7{align-items:center;display:flex;font-size:4.267vmin}\n.",[1],"stock-body .",[1],"sortable-captions .",[1],"sortable-row.",[1],"data-v-74c17fa7{align-items:center}\n.",[1],"stock-body .",[1],"sortable-captions .",[1],"sortable-row .",[1],"row-th.",[1],"data-v-74c17fa7{color:#7a8499}\n.",[1],"stock-body .",[1],"sortable-captions .",[1],"sortable-row .",[1],"row-th.",[1],"up.",[1],"data-v-74c17fa7{color:#e63535}\n.",[1],"stock-body .",[1],"sortable-captions .",[1],"sortable-row .",[1],"row-th.",[1],"down.",[1],"data-v-74c17fa7{color:#1caa3c}\n.",[1],"sortable-captions.",[1],"data-v-74c17fa7{overflow:hidden;width:calc(100% - 36vmin)}\n.",[1],"sortable-captions .",[1],"sortable-row.",[1],"data-v-74c17fa7{align-items:center;display:flex;flex-direction:row;min-width:100%;transition-property:transform;width:fit-content}\n.",[1],"sortable-captions .",[1],"sortable-row .",[1],"row-th.",[1],"data-v-74c17fa7{color:var(--color-lightgray-1);overflow:hidden;text-align:right;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"sortable-captions .",[1],"sortable-row .",[1],"row-th.",[1],"flex-1.",[1],"data-v-74c17fa7,.",[1],"sortable-captions .",[1],"sortable-row .",[1],"row-th.",[1],"last.",[1],"data-v-74c17fa7{flex:1}\n.",[1],"sortable-captions .",[1],"sortable-row .",[1],"row-th.",[1],"column2-last.",[1],"add-margin-left.",[1],"data-v-74c17fa7{margin-left:2.667vmin}\n.",[1],"sortable-captions.",[1],"h5.",[1],"data-v-74c17fa7::-webkit-scrollbar{display:none}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/stock-tag/stock-list.wxss"});
}$gwx21_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_28 || [];
function gz$gwx21_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'stockData']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-7c1c6567']],[1,'stock-tag-container']],[[7],[3,'tagId']]]])
Z([[2,'+'],[1,''],[[7],[3,'tagId']]])
Z([3,'__e'])
Z([3,'stock-tag _div data-v-7c1c6567'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'tagImg']])
Z([3,'icon _img data-v-7c1c6567 vue-ref'])
Z([3,'iconRef'])
Z(z[8])
Z(z[6])
Z([3,'name _div data-v-7c1c6567'])
Z([a,[[2,'||'],[[6],[[7],[3,'stockData']],[3,'name']],[[6],[[7],[3,'stockData']],[3,'cnName']]]])
Z([[2,'||'],[[6],[[7],[3,'stockData']],[3,'updown']],[[6],[[7],[3,'stockData']],[3,'changePct']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-7c1c6567']],[1,'zdf']],[[6],[[7],[3,'$root']],[3,'m0']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'$root']],[3,'m1']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_28=true;
var x=['./pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_28_1()
var lMM=_v()
_(r,lMM)
if(_oz(z,0,e,s,gg)){lMM.wxVkey=1
var aNM=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var tOM=_mz(z,'view',['catchtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var ePM=_v()
_(tOM,ePM)
if(_oz(z,6,e,s,gg)){ePM.wxVkey=1
var oRM=_mz(z,'image',['class',7,'data-ref',1,'id',2,'src',3],[],e,s,gg)
_(ePM,oRM)
}
var xSM=_n('view')
_rz(z,xSM,'class',11,e,s,gg)
var oTM=_oz(z,12,e,s,gg)
_(xSM,oTM)
_(tOM,xSM)
var bQM=_v()
_(tOM,bQM)
if(_oz(z,13,e,s,gg)){bQM.wxVkey=1
var fUM=_n('view')
_rz(z,fUM,'class',14,e,s,gg)
var cVM=_oz(z,15,e,s,gg)
_(fUM,cVM)
_(bQM,fUM)
}
ePM.wxXCkey=1
bQM.wxXCkey=1
_(aNM,tOM)
_(lMM,aNM)
}
lMM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.wxml'] = [$gwx21_XC_28, './pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.wxml'] = $gwx21_XC_28( './pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.wxss'] = setCssToHead([".",[1],"stock-tag-container.",[1],"data-v-7c1c6567{display:flex}\n.",[1],"stock-tag-container .",[1],"stock-tag.",[1],"data-v-7c1c6567{align-items:center;background:#f5f6fa;border-radius:.533vmin;color:var(--fill-1);display:flex;height:5.867vmin;overflow:hidden;padding:0 2.133vmin}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"icon.",[1],"data-v-7c1c6567{flex-shrink:0;height:2.667vmin;margin-right:1.067vmin;object-fit:cover;width:3.733vmin}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"name.",[1],"data-v-7c1c6567{color:var(--color-midgray-1);font-size:3.2vmin;font-weight:500;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"zdf.",[1],"data-v-7c1c6567{color:#7a8499;font-size:3.2vmin;font-weight:400;line-height:1;margin-left:1.067vmin;text-align:left}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"zdf.",[1],"up.",[1],"data-v-7c1c6567{color:#e63535}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"zdf.",[1],"down.",[1],"data-v-7c1c6567{color:#1caa3c}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag.wxss"});
}$gwx21_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_29 || [];
function gz$gwx21_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'stockData']])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-25559bf2']],[1,'stock-tag-container']],[[7],[3,'tagId']]]])
Z([[2,'+'],[1,''],[[7],[3,'tagId']]])
Z([3,'__e'])
Z([3,'stock-tag _div data-v-25559bf2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'name _div data-v-25559bf2'])
Z([a,[[2,'||'],[[6],[[7],[3,'stockData']],[3,'name']],[[6],[[7],[3,'stockData']],[3,'cnName']]]])
Z([[2,'||'],[[6],[[7],[3,'stockData']],[3,'updown']],[[6],[[7],[3,'stockData']],[3,'changePct']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-25559bf2']],[1,'zdf']],[[6],[[7],[3,'$root']],[3,'m0']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'$root']],[3,'m1']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_29=true;
var x=['./pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_29_1()
var oXM=_v()
_(r,oXM)
if(_oz(z,0,e,s,gg)){oXM.wxVkey=1
var cYM=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var oZM=_mz(z,'view',['catchtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var a2M=_n('view')
_rz(z,a2M,'class',6,e,s,gg)
var t3M=_oz(z,7,e,s,gg)
_(a2M,t3M)
_(oZM,a2M)
var l1M=_v()
_(oZM,l1M)
if(_oz(z,8,e,s,gg)){l1M.wxVkey=1
var e4M=_n('view')
_rz(z,e4M,'class',9,e,s,gg)
var b5M=_oz(z,10,e,s,gg)
_(e4M,b5M)
_(l1M,e4M)
}
l1M.wxXCkey=1
_(cYM,oZM)
_(oXM,cYM)
}
oXM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.wxml'] = [$gwx21_XC_29, './pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.wxml'] = $gwx21_XC_29( './pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.wxss'] = setCssToHead([".",[1],"stock-tag-container.",[1],"data-v-25559bf2{display:flex}\n.",[1],"stock-tag-container .",[1],"stock-tag.",[1],"data-v-25559bf2{align-items:center;background:#f5f6fa;border-radius:.533vmin;color:var(--fill-1);display:flex;height:5.867vmin;overflow:hidden;padding:0 2.133vmin}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"name.",[1],"data-v-25559bf2{color:var(--color-midgray-1);font-size:3.2vmin;font-weight:500;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"zdf.",[1],"data-v-25559bf2{color:#7a8499;font-size:3.2vmin;font-weight:400;line-height:1;margin-left:1.067vmin;text-align:left}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"zdf.",[1],"up.",[1],"data-v-25559bf2{color:#e63535}\n.",[1],"stock-tag-container .",[1],"stock-tag .",[1],"zdf.",[1],"down.",[1],"data-v-25559bf2{color:#1caa3c}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/stock-tag/stock-tag-lite.wxss"});
}$gwx21_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_30 || [];
function gz$gwx21_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z(z[0])
Z([3,'wx-news data-v-2d106a6c'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[1,'pullRefresh']]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[1,'loadMore']]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onListScroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z([3,'100'])
Z([[7],[3,'refreshTriggered']])
Z(z[5])
Z([3,'_div data-v-2d106a6c'])
Z([3,'__l'])
Z(z[0])
Z(z[0])
Z([3,'data-v-2d106a6c vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'refreshSuccess']]]]]]]],[[4],[[5],[[5],[1,'^refreshFail']],[[4],[[5],[[4],[[5],[1,'refreshFail']]]]]]]]])
Z([3,'contentRef'])
Z(z[5])
Z([3,'20'])
Z([[7],[3,'reportParams']])
Z([3,'news.wxhotnews'])
Z([3,'4e734cf8-1'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([3,'status-container _div data-v-2d106a6c'])
Z(z[10])
Z(z[0])
Z([3,'data-v-2d106a6c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z([[7],[3,'pageStatus']])
Z([3,'4e734cf8-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_30=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_30_1()
var x7M=_mz(z,'scroll-view',['bindrefresherrefresh',0,'bindscroll',1,'bindscrolltolower',1,'class',2,'data-event-opts',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'scrollY',7],[],e,s,gg)
var o8M=_n('view')
_rz(z,o8M,'class',9,e,s,gg)
var c0M=_mz(z,'weixin-news-content',['bind:__l',10,'bind:refreshFail',1,'bind:refreshSuccess',2,'class',3,'data-event-opts',4,'data-ref',5,'hasBand',6,'limit',7,'reportParams',8,'reportPrefix',9,'vueId',10],[],e,s,gg)
_(o8M,c0M)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,21,e,s,gg)){f9M.wxVkey=1
var hAN=_n('view')
_rz(z,hAN,'class',22,e,s,gg)
var oBN=_mz(z,'st-status',['bind:__l',23,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(hAN,oBN)
_(f9M,hAN)
}
f9M.wxXCkey=1
f9M.wxXCkey=3
_(x7M,o8M)
_(r,x7M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.wxml'] = [$gwx21_XC_30, './pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.wxml'] = $gwx21_XC_30( './pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.wxss'] = setCssToHead([".",[1],"wx-news.",[1],"data-v-2d106a6c{background-color:var(--fill-1);height:100%}\n.",[1],"wx-news .",[1],"status-container.",[1],"data-v-2d106a6c{height:100vh}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-news/mp/wx-news.wxss"});
}$gwx21_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_31 || [];
function gz$gwx21_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-news-content _div data-v-29577030'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[1])
Z([3,'_div data-v-29577030'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'m0']],[[6],[[7],[3,'typeEnum']],[3,'noPic']]])
Z([[7],[3,'abtConfig']])
Z([3,'__l'])
Z([3,'data-v-29577030'])
Z([[6],[[7],[3,'item']],[3,'$orig']])
Z([[7],[3,'index']])
Z([[7],[3,'reportParams']])
Z([[7],[3,'reportPrefix']])
Z([[2,'+'],[1,'03eeae0c-1-'],[[7],[3,'index']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'m1']],[[6],[[7],[3,'typeEnum']],[3,'smallImage']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[2,'+'],[1,'03eeae0c-2-'],[[7],[3,'index']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'m2']],[[6],[[7],[3,'typeEnum']],[3,'bigImage']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[2,'+'],[1,'03eeae0c-3-'],[[7],[3,'index']]])
Z([[2,'&&'],[[7],[3,'hasBand']],[[7],[3,'isDataReady']]])
Z([3,'brand _div data-v-29577030'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_31=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_31_1()
var oDN=_n('view')
_rz(z,oDN,'class',0,e,s,gg)
var aFN=_v()
_(oDN,aFN)
var tGN=function(bIN,eHN,oJN,gg){
var oLN=_n('view')
_rz(z,oLN,'class',5,bIN,eHN,gg)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,6,bIN,eHN,gg)){fMN.wxVkey=1
var cNN=_mz(z,'weixin-news-item-type1',['abtConfig',7,'bind:__l',1,'class',2,'itemData',3,'itemIndex',4,'reportParams',5,'reportPrefix',6,'vueId',7],[],bIN,eHN,gg)
_(fMN,cNN)
}
else{fMN.wxVkey=2
var hON=_v()
_(fMN,hON)
if(_oz(z,15,bIN,eHN,gg)){hON.wxVkey=1
var oPN=_mz(z,'weixin-news-item-type2',['abtConfig',16,'bind:__l',1,'class',2,'itemData',3,'itemIndex',4,'reportParams',5,'reportPrefix',6,'vueId',7],[],bIN,eHN,gg)
_(hON,oPN)
}
else{hON.wxVkey=2
var cQN=_v()
_(hON,cQN)
if(_oz(z,24,bIN,eHN,gg)){cQN.wxVkey=1
var oRN=_mz(z,'weixin-news-item-type3',['abtConfig',25,'bind:__l',1,'class',2,'itemData',3,'itemIndex',4,'reportParams',5,'reportPrefix',6,'vueId',7],[],bIN,eHN,gg)
_(cQN,oRN)
}
cQN.wxXCkey=1
cQN.wxXCkey=3
}
hON.wxXCkey=1
hON.wxXCkey=3
hON.wxXCkey=3
}
fMN.wxXCkey=1
fMN.wxXCkey=3
fMN.wxXCkey=3
_(oJN,oLN)
return oJN
}
aFN.wxXCkey=4
_2z(z,3,tGN,e,s,gg,aFN,'item','index','index')
var lEN=_v()
_(oDN,lEN)
if(_oz(z,33,e,s,gg)){lEN.wxVkey=1
var lSN=_n('view')
_rz(z,lSN,'class',34,e,s,gg)
_(lEN,lSN)
}
lEN.wxXCkey=1
_(r,oDN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.wxml'] = [$gwx21_XC_31, './pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.wxml'] = $gwx21_XC_31( './pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.wxss'] = setCssToHead([".",[1],"wx-news-content.",[1],"data-v-29577030{background-color:var(--fill-1);height:100%;width:100%}\n.",[1],"brand.",[1],"data-v-29577030{background-color:var(--fill-1);background-image:url(https://st.gtimg.com/design/aa65870c4a9bbd7ba311225f19e33525.png);background-position:center 6.4vmin;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:14.4vmin;padding-top:3.2vmin;width:100%}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-news/wx-news-content.wxss"});
}$gwx21_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_32 || [];
function gz$gwx21_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'basketId']])
Z([3,'wx-news-item-basket-container _div data-v-2547d36d vue-ref'])
Z([3,'basketContainer'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'wx-news-item-basket-container-'],[[7],[3,'itemIndex']]],[1,'-']],[[7],[3,'basketId']]])
Z([[2,'&&'],[[6],[[7],[3,'portfolioStockList']],[3,'value']],[[2,'>'],[[6],[[6],[[7],[3,'portfolioStockList']],[3,'value']],[3,'length']],[1,0]]])
Z([3,'__e'])
Z([3,'wx-news-item-match-basket _div data-v-2547d36d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'股单'])
Z([3,'icon _img data-v-2547d36d vue-ref'])
Z([3,'iconRef'])
Z(z[10])
Z([3,'https://st.gtimg.com/design/6e622c4b85fad6ade1d937535a9afb28.png'])
Z([3,'match-title _div data-v-2547d36d'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'matchTitle']]],[1,'']]])
Z([[2,'!'],[[7],[3,'abtHeader']]])
Z([3,'match-stock _div data-v-2547d36d vue-ref'])
Z([3,'matchStock'])
Z(z[17])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'portfolioStockList']],[3,'value']])
Z([3,'__l'])
Z(z[5])
Z([3,'format-right data-v-2547d36d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^onClick']],[[4],[[5],[[4],[[5],[1,'gotoBasketDetail']]]]]]]]])
Z([[7],[3,'item']])
Z([[2,'+'],[1,'679e2cf6-1-'],[[7],[3,'index']]])
Z(z[16])
Z(z[17])
Z(z[17])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[5])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[2,'+'],[1,'679e2cf6-2-'],[[7],[3,'index']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2547d36d']],[1,'more']],[[2,'?:'],[[7],[3,'moreBlur']],[1,'more-blur'],[1,'']]]])
Z([3,'more-img _img data-v-2547d36d'])
Z([3,'https://st.gtimg.com/design/7c1b7dcdb1966364bb07506c0c47bebf.png'])
Z(z[5])
Z([3,'wx-news-item-basket _div data-v-2547d36d'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[10])
Z(z[12])
Z([3,'name _div data-v-2547d36d'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'basketName']]],[1,'']]])
Z([[2,'!'],[[7],[3,'isDisposableType']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-2547d36d']],[1,'zdf']],[[7],[3,'basketZdfColor']]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'basketZdf']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_32=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_32_1()
var tUN=_v()
_(r,tUN)
if(_oz(z,0,e,s,gg)){tUN.wxVkey=1
var eVN=_mz(z,'view',['class',1,'data-ref',1,'id',2],[],e,s,gg)
var bWN=_v()
_(eVN,bWN)
if(_oz(z,4,e,s,gg)){bWN.wxVkey=1
var oXN=_mz(z,'view',['catchtap',5,'class',1,'data-event-opts',2],[],e,s,gg)
var oZN=_mz(z,'image',['alt',8,'class',1,'data-ref',2,'id',3,'src',4],[],e,s,gg)
_(oXN,oZN)
var f1N=_n('view')
_rz(z,f1N,'class',13,e,s,gg)
var c2N=_oz(z,14,e,s,gg)
_(f1N,c2N)
_(oXN,f1N)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,15,e,s,gg)){xYN.wxVkey=1
var h3N=_mz(z,'view',['class',16,'data-ref',1,'id',2],[],e,s,gg)
var o4N=_v()
_(h3N,o4N)
var c5N=function(l7N,o6N,a8N,gg){
var e0N=_mz(z,'stock-tag',['bind:__l',22,'bind:onClick',1,'class',2,'data-event-opts',3,'stockData',4,'vueId',5],[],l7N,o6N,gg)
_(a8N,e0N)
return a8N
}
o4N.wxXCkey=4
_2z(z,21,c5N,e,s,gg,o4N,'item','index','')
_(xYN,h3N)
}
else{xYN.wxVkey=2
var bAO=_mz(z,'view',['class',28,'data-ref',1,'id',2],[],e,s,gg)
var oBO=_v()
_(bAO,oBO)
var xCO=function(fEO,oDO,cFO,gg){
var oHO=_mz(z,'stock-tag-lite',['bind:__l',34,'bind:onClick',1,'class',2,'data-event-opts',3,'stockData',4,'vueId',5],[],fEO,oDO,gg)
_(cFO,oHO)
return cFO
}
oBO.wxXCkey=4
_2z(z,33,xCO,e,s,gg,oBO,'item','index','')
_(xYN,bAO)
}
var cIO=_n('view')
_rz(z,cIO,'class',40,e,s,gg)
var oJO=_mz(z,'image',['class',41,'src',1],[],e,s,gg)
_(cIO,oJO)
_(oXN,cIO)
xYN.wxXCkey=1
xYN.wxXCkey=3
xYN.wxXCkey=3
_(bWN,oXN)
}
else{bWN.wxVkey=2
var lKO=_mz(z,'view',['catchtap',43,'class',1,'data-event-opts',2],[],e,s,gg)
var tMO=_mz(z,'image',['alt',46,'class',1,'data-ref',2,'id',3,'src',4],[],e,s,gg)
_(lKO,tMO)
var eNO=_n('view')
_rz(z,eNO,'class',51,e,s,gg)
var bOO=_oz(z,52,e,s,gg)
_(eNO,bOO)
_(lKO,eNO)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,53,e,s,gg)){aLO.wxVkey=1
var oPO=_n('view')
_rz(z,oPO,'class',54,e,s,gg)
var xQO=_oz(z,55,e,s,gg)
_(oPO,xQO)
_(aLO,oPO)
}
aLO.wxXCkey=1
_(bWN,lKO)
}
bWN.wxXCkey=1
bWN.wxXCkey=3
_(tUN,eVN)
}
tUN.wxXCkey=1
tUN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.wxml'] = [$gwx21_XC_32, './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.wxml'] = $gwx21_XC_32( './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.wxss'] = setCssToHead([".",[1],"wx-news-item-basket-container.",[1],"data-v-2547d36d{display:flex}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-basket.",[1],"data-v-2547d36d,.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket.",[1],"data-v-2547d36d{align-items:center;background:#f5f6fa;border-radius:.533vmin;color:var(--fill-1);display:flex;height:5.867vmin;overflow:hidden;padding:0 2.133vmin}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-basket .",[1],"icon.",[1],"data-v-2547d36d,.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"icon.",[1],"data-v-2547d36d{flex-shrink:0;height:2.667vmin;margin-right:1.067vmin;width:5.067vmin}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-basket .",[1],"name.",[1],"data-v-2547d36d,.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"name.",[1],"data-v-2547d36d{color:var(--color-midgray-1);font-size:3.2vmin;font-weight:500;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-basket .",[1],"zdf.",[1],"data-v-2547d36d,.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"zdf.",[1],"data-v-2547d36d{font-size:3.2vmin;font-weight:400;line-height:1;margin-left:1.067vmin;text-align:left}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-basket .",[1],"zdf.",[1],"red.",[1],"data-v-2547d36d,.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"zdf.",[1],"red.",[1],"data-v-2547d36d{color:#e63535}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-basket .",[1],"zdf.",[1],"green.",[1],"data-v-2547d36d,.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"zdf.",[1],"green.",[1],"data-v-2547d36d{color:#1caa3c}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket.",[1],"data-v-2547d36d{padding-right:7.2vmin;position:relative}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"more.",[1],"data-v-2547d36d{align-items:center;display:flex;height:5.867vmin;justify-content:flex-end;position:absolute;right:0;top:0;width:9.733vmin}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"more .",[1],"more-img.",[1],"data-v-2547d36d{height:4.533vmin;margin-right:2.133vmin;width:2.933vmin}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"more-blur.",[1],"data-v-2547d36d{background:linear-gradient(270deg,#f5f6fa 59.59%,rgba(245,246,250,0))}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"match-title.",[1],"data-v-2547d36d{border-right:.133vmin solid var(--border-heavy);color:var(--color-lightgray-1);flex-shrink:0;font-size:3.2vmin;line-height:1;overflow:visible;padding-right:1.6vmin}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"match-stock.",[1],"data-v-2547d36d{display:flex;flex-direction:row}\n.",[1],"wx-news-item-basket-container .",[1],"wx-news-item-match-basket .",[1],"match-stock .",[1],"format-right.",[1],"data-v-2547d36d{margin-right:-2.133vmin}\n.",[1],"wx-news-item-basket-container .",[1],"tag-icon.",[1],"data-v-2547d36d{flex-shrink:0;height:2.667vmin;margin-right:1.067vmin;width:9.333vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-basket.wxss"});
}$gwx21_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_33 || [];
function gz$gwx21_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-news-item-footer _div data-v-8e38b396'])
Z([3,'left _div data-v-8e38b396'])
Z([3,'hot _span data-v-8e38b396'])
Z([a,[[7],[3,'hot']]])
Z([3,'source _span data-v-8e38b396'])
Z([a,[[7],[3,'source']]])
Z([3,'date _span data-v-8e38b396'])
Z([a,[[7],[3,'date']]])
Z([3,'right _div data-v-8e38b396'])
Z([3,'__e'])
Z([3,'share-button data-v-8e38b396'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'share'])
Z([3,'true'])
Z([3,'icon-share-container _div data-v-8e38b396'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_33=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_33_1()
var fSO=_n('view')
_rz(z,fSO,'class',0,e,s,gg)
var cTO=_n('view')
_rz(z,cTO,'class',1,e,s,gg)
var hUO=_n('label')
_rz(z,hUO,'class',2,e,s,gg)
var oVO=_oz(z,3,e,s,gg)
_(hUO,oVO)
_(cTO,hUO)
var cWO=_n('label')
_rz(z,cWO,'class',4,e,s,gg)
var oXO=_oz(z,5,e,s,gg)
_(cWO,oXO)
_(cTO,cWO)
var lYO=_n('label')
_rz(z,lYO,'class',6,e,s,gg)
var aZO=_oz(z,7,e,s,gg)
_(lYO,aZO)
_(cTO,lYO)
_(fSO,cTO)
var t1O=_n('view')
_rz(z,t1O,'class',8,e,s,gg)
var e2O=_mz(z,'button',['catchtap',9,'class',1,'data-event-opts',2,'openType',3,'plain',4],[],e,s,gg)
var b3O=_n('view')
_rz(z,b3O,'class',14,e,s,gg)
_(e2O,b3O)
_(t1O,e2O)
_(fSO,t1O)
_(r,fSO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.wxml'] = [$gwx21_XC_33, './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.wxml'] = $gwx21_XC_33( './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.wxss'] = setCssToHead([".",[1],"wx-news-item-footer.",[1],"data-v-8e38b396{display:flex;height:5.867vmin;justify-content:space-between;width:100%}\n.",[1],"wx-news-item-footer .",[1],"left.",[1],"data-v-8e38b396{align-items:center;display:flex}\n.",[1],"wx-news-item-footer .",[1],"left .",[1],"hot.",[1],"data-v-8e38b396{color:#fa9d3b;font-size:3.733vmin;font-weight:400;line-height:5.333vmin;margin-right:3.2vmin}\n.",[1],"wx-news-item-footer .",[1],"left .",[1],"source.",[1],"data-v-8e38b396{margin-right:3.2vmin}\n.",[1],"wx-news-item-footer .",[1],"left .",[1],"date.",[1],"data-v-8e38b396,.",[1],"wx-news-item-footer .",[1],"left .",[1],"source.",[1],"data-v-8e38b396{color:var(--color-lightgray-2);font-size:3.733vmin;font-weight:400;line-height:5.333vmin}\n.",[1],"wx-news-item-footer .",[1],"right .",[1],"share-button.",[1],"data-v-8e38b396{background-color:initial;border:none;padding:0}\n.",[1],"wx-news-item-footer .",[1],"right .",[1],"share-button .",[1],"icon-share-container.",[1],"data-v-8e38b396{background-image:url(https://st.gtimg.com/design/33d81bf8b3dad7b449cf57f57d8a7981.png);background-repeat:no-repeat;background-size:contain;height:5.333vmin;width:5.333vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-footer.wxss"});
}$gwx21_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_34 || [];
function gz$gwx21_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'wx-news-item-type1 _div data-v-c8ea8886'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'wx-news-item-type1-'],[[6],[[7],[3,'itemData']],[3,'id']]])
Z([3,'title _div data-v-c8ea8886'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'title']]],[1,'']]])
Z([3,'summary _div data-v-c8ea8886'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'summary']]],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'basketData']],[[6],[[7],[3,'basketData']],[3,'info']]],[[6],[[6],[[7],[3,'basketData']],[3,'info']],[3,'id']]])
Z([3,'__l'])
Z([3,'item-basket data-v-c8ea8886'])
Z([[7],[3,'basketData']])
Z([[7],[3,'getCommonParams']])
Z([[7],[3,'reportPrefix']])
Z([3,'09c95f6e-1'])
Z([[2,'&&'],[[6],[[7],[3,'itemData']],[3,'relate_code']],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[3,'length']],[1,0]]])
Z(z[9])
Z([3,'item-stock data-v-c8ea8886'])
Z(z[12])
Z([[7],[3,'itemIndex']])
Z(z[13])
Z([[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[1,0]])
Z([3,'09c95f6e-2'])
Z(z[9])
Z([3,'item-footer data-v-c8ea8886'])
Z([[7],[3,'itemData']])
Z(z[12])
Z(z[13])
Z([3,'09c95f6e-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_34=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_34_1()
var x5O=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1,'id',2],[],e,s,gg)
var f7O=_n('view')
_rz(z,f7O,'class',4,e,s,gg)
var c8O=_oz(z,5,e,s,gg)
_(f7O,c8O)
_(x5O,f7O)
var h9O=_n('view')
_rz(z,h9O,'class',6,e,s,gg)
var o0O=_oz(z,7,e,s,gg)
_(h9O,o0O)
_(x5O,h9O)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,8,e,s,gg)){o6O.wxVkey=1
var cAP=_mz(z,'news-item-basket',['bind:__l',9,'class',1,'itemData',2,'reportParams',3,'reportPrefix',4,'vueId',5],[],e,s,gg)
_(o6O,cAP)
}
else{o6O.wxVkey=2
var oBP=_v()
_(o6O,oBP)
if(_oz(z,15,e,s,gg)){oBP.wxVkey=1
var lCP=_mz(z,'stock-tag',['bind:__l',16,'class',1,'ext',2,'itemIndex',3,'reportPrefix',4,'stockData',5,'vueId',6],[],e,s,gg)
_(oBP,lCP)
}
oBP.wxXCkey=1
oBP.wxXCkey=3
}
var aDP=_mz(z,'news-item-footer',['bind:__l',23,'class',1,'itemData',2,'reportParams',3,'reportPrefix',4,'vueId',5],[],e,s,gg)
_(x5O,aDP)
o6O.wxXCkey=1
o6O.wxXCkey=3
o6O.wxXCkey=3
_(r,x5O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.wxml'] = [$gwx21_XC_34, './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.wxml'] = $gwx21_XC_34( './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.wxss'] = setCssToHead([".",[1],"wx-news-item-type1.",[1],"data-v-c8ea8886{background-color:var(--fill-2);border-radius:2.133vmin;display:flex;flex-direction:column;margin:3.2vmin 3.2vmin 0;padding:3.2vmin}\n.",[1],"wx-news-item-type1 .",[1],"title.",[1],"data-v-c8ea8886{color:var(--color-heavygray);font-size:4.267vmin;font-weight:500;line-height:6.4vmin;margin-bottom:1.6vmin;text-align:left}\n.",[1],"wx-news-item-type1 .",[1],"summary.",[1],"data-v-c8ea8886{color:var(--color-lightgray-1);font-size:4vmin;font-weight:400;line-height:5.867vmin;margin-bottom:3.2vmin;text-align:left}\n.",[1],"wx-news-item-type1 .",[1],"item-footer.",[1],"data-v-c8ea8886{margin:4.267vmin 0 0}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type1.wxss"});
}$gwx21_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_35 || [];
function gz$gwx21_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'wx-news-item-type2 _div data-v-8fefa96c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'wx-news-item-type2-'],[[6],[[7],[3,'itemData']],[3,'id']]])
Z([3,'part-up _div data-v-8fefa96c'])
Z([3,'part-up-left _div data-v-8fefa96c'])
Z([3,'title _div data-v-8fefa96c'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'title']]],[1,'']]])
Z([3,'都在读'])
Z([3,'part-up-right _img data-v-8fefa96c'])
Z([3,'aspectFill'])
Z([[7],[3,'thumbImg']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'basketData']],[[6],[[7],[3,'basketData']],[3,'info']]],[[6],[[6],[[7],[3,'basketData']],[3,'info']],[3,'id']]])
Z([3,'__l'])
Z([3,'item-basket data-v-8fefa96c'])
Z([[7],[3,'basketData']])
Z([[7],[3,'getCommonParams']])
Z([[7],[3,'reportPrefix']])
Z([3,'065fae30-1'])
Z([[2,'&&'],[[6],[[7],[3,'itemData']],[3,'relate_code']],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[3,'length']],[1,0]]])
Z(z[13])
Z([3,'item-stock data-v-8fefa96c'])
Z(z[16])
Z([[7],[3,'itemIndex']])
Z(z[17])
Z([[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[1,0]])
Z([3,'065fae30-2'])
Z(z[13])
Z([3,'item-footer data-v-8fefa96c'])
Z([[7],[3,'itemData']])
Z(z[16])
Z(z[17])
Z([3,'065fae30-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_35=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_35_1()
var eFP=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1,'id',2],[],e,s,gg)
var oHP=_n('view')
_rz(z,oHP,'class',4,e,s,gg)
var xIP=_n('view')
_rz(z,xIP,'class',5,e,s,gg)
var oJP=_n('view')
_rz(z,oJP,'class',6,e,s,gg)
var fKP=_oz(z,7,e,s,gg)
_(oJP,fKP)
_(xIP,oJP)
_(oHP,xIP)
var cLP=_mz(z,'image',['alt',8,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oHP,cLP)
_(eFP,oHP)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,12,e,s,gg)){bGP.wxVkey=1
var hMP=_mz(z,'news-item-basket',['bind:__l',13,'class',1,'itemData',2,'reportParams',3,'reportPrefix',4,'vueId',5],[],e,s,gg)
_(bGP,hMP)
}
else{bGP.wxVkey=2
var oNP=_v()
_(bGP,oNP)
if(_oz(z,19,e,s,gg)){oNP.wxVkey=1
var cOP=_mz(z,'stock-tag',['bind:__l',20,'class',1,'ext',2,'itemIndex',3,'reportPrefix',4,'stockData',5,'vueId',6],[],e,s,gg)
_(oNP,cOP)
}
oNP.wxXCkey=1
oNP.wxXCkey=3
}
var oPP=_mz(z,'news-item-footer',['bind:__l',27,'class',1,'itemData',2,'reportParams',3,'reportPrefix',4,'vueId',5],[],e,s,gg)
_(eFP,oPP)
bGP.wxXCkey=1
bGP.wxXCkey=3
bGP.wxXCkey=3
_(r,eFP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.wxml'] = [$gwx21_XC_35, './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.wxml'] = $gwx21_XC_35( './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.wxss'] = setCssToHead([".",[1],"wx-news-item-type2.",[1],"data-v-8fefa96c{background-color:var(--fill-2);border-radius:2.133vmin;display:flex;flex-direction:column;margin:3.2vmin 3.2vmin 0;padding:3.2vmin}\n.",[1],"wx-news-item-type2 .",[1],"part-up.",[1],"data-v-8fefa96c{align-items:flex-start;display:flex;flex-direction:row;justify-content:space-between;margin-bottom:3.2vmin}\n.",[1],"wx-news-item-type2 .",[1],"part-up .",[1],"part-up-left.",[1],"data-v-8fefa96c{display:flex;flex-direction:column;justify-content:space-between;min-height:19.2vmin;overflow:hidden}\n.",[1],"wx-news-item-type2 .",[1],"part-up .",[1],"part-up-left .",[1],"title.",[1],"data-v-8fefa96c{color:var(--color-heavygray);flex:0;font-size:4.267vmin;font-weight:500;line-height:6.4vmin;text-align:left}\n.",[1],"wx-news-item-type2 .",[1],"part-up .",[1],"part-up-left .",[1],"item-basket.",[1],"data-v-8fefa96c,.",[1],"wx-news-item-type2 .",[1],"part-up .",[1],"part-up-left .",[1],"item-stock.",[1],"data-v-8fefa96c{flex:0}\n.",[1],"wx-news-item-type2 .",[1],"part-up .",[1],"part-up-right.",[1],"data-v-8fefa96c{border-radius:1.067vmin;flex-shrink:0;height:19.2vmin;margin-left:3.2vmin;object-fit:cover;width:19.2vmin}\n.",[1],"wx-news-item-type2 .",[1],"item-footer.",[1],"data-v-8fefa96c{margin:4.267vmin 0 0}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type2.wxss"});
}$gwx21_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_36 || [];
function gz$gwx21_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'wx-news-item-type3 _div data-v-14a5433c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'wx-news-item-type3-'],[[6],[[7],[3,'itemData']],[3,'id']]])
Z([3,'title _div data-v-14a5433c'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'title']]],[1,'']]])
Z([3,'summary _div data-v-14a5433c'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'summary']]],[1,'']]])
Z([3,'都在读'])
Z([3,'item-img _img data-v-14a5433c'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'itemData']],[3,'focus_img']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'basketData']],[[6],[[7],[3,'basketData']],[3,'info']]],[[6],[[6],[[7],[3,'basketData']],[3,'info']],[3,'id']]])
Z([3,'__l'])
Z([3,'item-basket data-v-14a5433c'])
Z([[7],[3,'basketData']])
Z([[7],[3,'getCommonParams']])
Z([[7],[3,'reportPrefix']])
Z([3,'02f5fcf2-1'])
Z([[2,'&&'],[[6],[[7],[3,'itemData']],[3,'relate_code']],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[3,'length']],[1,0]]])
Z(z[13])
Z([3,'item-stock data-v-14a5433c'])
Z(z[16])
Z([[7],[3,'itemIndex']])
Z(z[17])
Z([[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[1,0]])
Z([3,'02f5fcf2-2'])
Z(z[13])
Z([3,'item-footer data-v-14a5433c'])
Z([[7],[3,'itemData']])
Z(z[16])
Z(z[17])
Z([3,'02f5fcf2-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_36=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_36_1()
var aRP=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1,'id',2],[],e,s,gg)
var eTP=_n('view')
_rz(z,eTP,'class',4,e,s,gg)
var bUP=_oz(z,5,e,s,gg)
_(eTP,bUP)
_(aRP,eTP)
var oVP=_n('view')
_rz(z,oVP,'class',6,e,s,gg)
var xWP=_oz(z,7,e,s,gg)
_(oVP,xWP)
_(aRP,oVP)
var oXP=_mz(z,'image',['alt',8,'class',1,'mode',2,'src',3],[],e,s,gg)
_(aRP,oXP)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,12,e,s,gg)){tSP.wxVkey=1
var fYP=_mz(z,'news-item-basket',['bind:__l',13,'class',1,'itemData',2,'reportParams',3,'reportPrefix',4,'vueId',5],[],e,s,gg)
_(tSP,fYP)
}
else{tSP.wxVkey=2
var cZP=_v()
_(tSP,cZP)
if(_oz(z,19,e,s,gg)){cZP.wxVkey=1
var h1P=_mz(z,'stock-tag',['bind:__l',20,'class',1,'ext',2,'itemIndex',3,'reportPrefix',4,'stockData',5,'vueId',6],[],e,s,gg)
_(cZP,h1P)
}
cZP.wxXCkey=1
cZP.wxXCkey=3
}
var o2P=_mz(z,'news-item-footer',['bind:__l',27,'class',1,'itemData',2,'reportParams',3,'reportPrefix',4,'vueId',5],[],e,s,gg)
_(aRP,o2P)
tSP.wxXCkey=1
tSP.wxXCkey=3
tSP.wxXCkey=3
_(r,aRP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.wxml'] = [$gwx21_XC_36, './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.wxml'] = $gwx21_XC_36( './pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.wxss'] = setCssToHead([".",[1],"wx-news-item-type3.",[1],"data-v-14a5433c{background-color:var(--fill-2);border-radius:2.133vmin;display:flex;flex-direction:column;margin:3.2vmin 3.2vmin 0;padding:3.2vmin}\n.",[1],"wx-news-item-type3 .",[1],"title.",[1],"data-v-14a5433c{color:var(--color-heavygray);font-size:4.267vmin;font-weight:500;line-height:6.4vmin;margin-bottom:1.6vmin;text-align:left}\n.",[1],"wx-news-item-type3 .",[1],"summary.",[1],"data-v-14a5433c{color:var(--color-lightgray-1);font-size:4vmin;font-weight:400;line-height:5.867vmin;margin-bottom:3.2vmin;text-align:left}\n.",[1],"wx-news-item-type3 .",[1],"item-img.",[1],"data-v-14a5433c{border-radius:1.067vmin;height:37.333vmin;max-width:87.2vmin;object-fit:cover;width:100%}\n.",[1],"wx-news-item-type3 .",[1],"item-basket.",[1],"data-v-14a5433c,.",[1],"wx-news-item-type3 .",[1],"item-stock.",[1],"data-v-14a5433c{margin-top:3.2vmin}\n.",[1],"wx-news-item-type3 .",[1],"item-footer.",[1],"data-v-14a5433c{margin:4.267vmin 0 0}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-news/wx-newsitem-type3.wxss"});
}$gwx21_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_37 || [];
function gz$gwx21_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-news-container _div data-v-5992c587'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'wx-tops data-v-5992c587'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[1,'pullRefresh']]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[1,'loadMore']]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onListScroll']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltoupper']],[[4],[[5],[[4],[[5],[[5],[1,'onScrolltoupper']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherpulling']],[[4],[[5],[[4],[[5],[[5],[1,'onRefresherpulling']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'wxTops'])
Z([1,true])
Z([3,'16'])
Z([[7],[3,'refreshTriggered']])
Z([[7],[3,'scrollIntoViewId']])
Z(z[9])
Z(z[9])
Z([3,'min-height _div data-v-5992c587'])
Z([3,'wxTopsContentId'])
Z([[7],[3,'abtConfig']])
Z([3,'__l'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'data-v-5992c587 vue-ref'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'refreshSuccess']]]]]]]],[[4],[[5],[[5],[1,'^refreshFail']],[[4],[[5],[[4],[[5],[1,'refreshFail']]]]]]]],[[4],[[5],[[5],[1,'^loadMoreSuccess']],[[4],[[5],[[4],[[5],[1,'loadMoreSuccess']]]]]]]],[[4],[[5],[[5],[1,'^loadMoreFail']],[[4],[[5],[[4],[[5],[1,'loadMoreFail']]]]]]]],[[4],[[5],[[5],[1,'^showWxTopTips']],[[4],[[5],[[4],[[5],[1,'showWxTopTips']]]]]]]]])
Z([3,'contentRef'])
Z([[7],[3,'isOnShow']])
Z([[7],[3,'reportParams']])
Z([[7],[3,'reportPrefix']])
Z([[7],[3,'scrollTop']])
Z(z[9])
Z(z[9])
Z([[7],[3,'topOffset']])
Z([3,'235537bc-1'])
Z([[7],[3,'didLoadData']])
Z([3,'brand _div data-v-5992c587'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([3,'status-container _div data-v-5992c587'])
Z(z[18])
Z(z[1])
Z([3,'data-v-5992c587'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z([[7],[3,'pageStatus']])
Z([3,'235537bc-2'])
Z([3,'target _div data-v-5992c587'])
Z([3,'locattarget'])
Z([[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'scrollIntoViewTop']],[1,'px']]],[1,';']])
Z([3,'nav-bar _div data-v-5992c587'])
Z([3,'navBar'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[7],[3,'statusBarHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'+'],[[2,'+'],[1,'rgba(255, 255, 255, '],[[7],[3,'headerAlpha']]],[1,')']]],[1,';']]])
Z([[2,'&&'],[[7],[3,'isPc']],[[2,'!'],[[7],[3,'isHightVersion']]]])
Z([3,'btn _div data-v-5992c587'])
Z([[2,'!'],[[7],[3,'isSharePage']]])
Z(z[1])
Z(z[53])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5992c587']],[1,'right-arrow']],[1,'left']]])
Z(z[1])
Z([3,'btn home _div data-v-5992c587'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'home-icon _img data-v-5992c587'])
Z([3,'https://st.gtimg.com/design/1d27a10a869b0d62d06baff16187b581.png'])
Z([3,'title _span data-v-5992c587'])
Z([[2,'+'],[[2,'+'],[1,'opacity:'],[[2,'+'],[1,''],[[7],[3,'headerOpacityAlpha']]]],[1,';']])
Z([3,'投资TOP榜'])
Z(z[53])
Z([[7],[3,'isVisible']])
Z(z[1])
Z(z[1])
Z([3,'tool-tips-wrapper _div data-v-5992c587'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e3']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'tool-tips _div data-v-5992c587'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e4']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'title-container _div data-v-5992c587'])
Z([3,'_div data-v-5992c587'])
Z([3,'榜单规则说明'])
Z(z[1])
Z([3,'close-button _div data-v-5992c587'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e5']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'tips-info _div data-v-5992c587'])
Z([3,'通过大数据分析，识别出微信热门财经文章的讨论主题及其热度。'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_37=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_37_1()
var o4P=_n('view')
_rz(z,o4P,'class',0,e,s,gg)
var a6P=_mz(z,'scroll-view',['bindrefresherpulling',1,'bindrefresherrefresh',1,'bindscroll',2,'bindscrolltolower',3,'bindscrolltoupper',4,'class',5,'data-event-opts',6,'id',7,'refresherEnabled',8,'refresherThreshold',9,'refresherTriggered',10,'scrollIntoView',11,'scrollWithAnimation',12,'scrollY',13],[],e,s,gg)
var t7P=_mz(z,'view',['class',15,'id',1],[],e,s,gg)
var o0P=_mz(z,'weixin-tops-content',['abtConfig',17,'bind:__l',1,'bind:loadMoreFail',2,'bind:loadMoreSuccess',3,'bind:refreshFail',4,'bind:refreshSuccess',5,'bind:showWxTopTips',6,'class',7,'data-custom-hidden',8,'data-event-opts',9,'data-ref',10,'isOnShow',11,'reportParams',12,'reportPrefix',13,'scrollTop',14,'showGradient',15,'showHeader',16,'topOffset',17,'vueId',18],[],e,s,gg)
_(t7P,o0P)
var e8P=_v()
_(t7P,e8P)
if(_oz(z,36,e,s,gg)){e8P.wxVkey=1
var xAQ=_n('view')
_rz(z,xAQ,'class',37,e,s,gg)
_(e8P,xAQ)
}
var b9P=_v()
_(t7P,b9P)
if(_oz(z,38,e,s,gg)){b9P.wxVkey=1
var oBQ=_n('view')
_rz(z,oBQ,'class',39,e,s,gg)
var fCQ=_mz(z,'st-status',['bind:__l',40,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(oBQ,fCQ)
_(b9P,oBQ)
}
var cDQ=_mz(z,'view',['class',46,'id',1,'style',2],[],e,s,gg)
_(t7P,cDQ)
e8P.wxXCkey=1
b9P.wxXCkey=1
b9P.wxXCkey=3
_(a6P,t7P)
_(o4P,a6P)
var hEQ=_mz(z,'view',['class',49,'id',1,'style',2],[],e,s,gg)
var oFQ=_v()
_(hEQ,oFQ)
if(_oz(z,52,e,s,gg)){oFQ.wxVkey=1
var cGQ=_n('view')
_rz(z,cGQ,'class',53,e,s,gg)
_(oFQ,cGQ)
}
else{oFQ.wxVkey=2
var oHQ=_v()
_(oFQ,oHQ)
if(_oz(z,54,e,s,gg)){oHQ.wxVkey=1
var lIQ=_mz(z,'view',['catchtap',55,'class',1,'data-event-opts',2],[],e,s,gg)
var aJQ=_n('view')
_rz(z,aJQ,'class',58,e,s,gg)
_(lIQ,aJQ)
_(oHQ,lIQ)
}
else{oHQ.wxVkey=2
var tKQ=_mz(z,'view',['catchtap',59,'class',1,'data-event-opts',2],[],e,s,gg)
var eLQ=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(tKQ,eLQ)
_(oHQ,tKQ)
}
oHQ.wxXCkey=1
}
var bMQ=_mz(z,'label',['class',64,'style',1],[],e,s,gg)
var oNQ=_oz(z,66,e,s,gg)
_(bMQ,oNQ)
_(hEQ,bMQ)
var xOQ=_n('view')
_rz(z,xOQ,'class',67,e,s,gg)
_(hEQ,xOQ)
oFQ.wxXCkey=1
_(o4P,hEQ)
var l5P=_v()
_(o4P,l5P)
if(_oz(z,68,e,s,gg)){l5P.wxVkey=1
var oPQ=_mz(z,'view',['catchtap',69,'catchtouchmove',1,'class',2,'data-event-opts',3],[],e,s,gg)
var fQQ=_mz(z,'view',['catchtap',73,'class',1,'data-event-opts',2],[],e,s,gg)
var cRQ=_n('view')
_rz(z,cRQ,'class',76,e,s,gg)
var hSQ=_n('view')
_rz(z,hSQ,'class',77,e,s,gg)
var oTQ=_oz(z,78,e,s,gg)
_(hSQ,oTQ)
_(cRQ,hSQ)
var cUQ=_mz(z,'view',['catchtap',79,'class',1,'data-event-opts',2],[],e,s,gg)
_(cRQ,cUQ)
_(fQQ,cRQ)
var oVQ=_n('view')
_rz(z,oVQ,'class',82,e,s,gg)
var lWQ=_oz(z,83,e,s,gg)
_(oVQ,lWQ)
_(fQQ,oVQ)
_(oPQ,fQQ)
_(l5P,oPQ)
}
l5P.wxXCkey=1
_(r,o4P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.wxml'] = [$gwx21_XC_37, './pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.wxml'] = $gwx21_XC_37( './pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.wxss'] = setCssToHead([".",[1],"wx-news-container.",[1],"data-v-5992c587{height:100%}\n.",[1],"nav-bar.",[1],"data-v-5992c587{align-items:center;display:flex;height:11.733vmin;justify-content:space-between;left:0;position:fixed;top:0;width:100vw;z-index:100}\n.",[1],"nav-bar .",[1],"btn.",[1],"data-v-5992c587{align-items:center;display:flex;height:11.733vmin;justify-content:center;width:11.733vmin}\n.",[1],"nav-bar .",[1],"btn .",[1],"back-icon.",[1],"data-v-5992c587{height:6.4vmin;width:6.4vmin}\n.",[1],"nav-bar .",[1],"right-arrow.",[1],"data-v-5992c587{background-color:var(--color-heavygray);height:4.533vmin;-webkit-mask-image:url(https://st.gtimg.com/design/cd41628924039703991105993f46fb55.svg);mask-image:url(https://st.gtimg.com/design/cd41628924039703991105993f46fb55.svg);-webkit-mask-size:100% 100%;mask-size:100% 100%;width:4.533vmin}\n.",[1],"nav-bar .",[1],"right-arrow.",[1],"left.",[1],"data-v-5992c587{transform:rotate(180deg)}\n.",[1],"nav-bar .",[1],"home.",[1],"data-v-5992c587{justify-content:flex-end}\n.",[1],"nav-bar .",[1],"home .",[1],"home-icon.",[1],"data-v-5992c587{height:8.533vmin;width:8.533vmin}\n.",[1],"nav-bar .",[1],"title.",[1],"data-v-5992c587{-webkit-box-orient:vertical;line-clamp:1;-webkit-line-clamp:1;display:-webkit-box;font-size:4.533vmin;font-weight:600;max-width:42.667vmin;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"wx-tops.",[1],"data-v-5992c587{background-color:var(--fill-1);height:100vh}\n.",[1],"wx-tops .",[1],"status-container.",[1],"data-v-5992c587{height:100vh}\n.",[1],"wx-tops .",[1],"min-height.",[1],"data-v-5992c587{display:flex;flex-direction:column;justify-content:space-between;min-height:100vh;position:relative}\n.",[1],"wx-tops .",[1],"min-height .",[1],"target.",[1],"data-v-5992c587{height:.133vmin;left:0;position:absolute;width:.133vmin}\n.",[1],"wx-tops .",[1],"brand.",[1],"data-v-5992c587{background-color:var(--fill-1);background-image:url(https://st.gtimg.com/design/aa65870c4a9bbd7ba311225f19e33525.png);background-position:center 6.4vmin;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:14.4vmin;padding-bottom:calc(env(safe-area-inset-bottom));padding-top:3.2vmin;width:100%}\n.",[1],"tool-tips-wrapper.",[1],"data-v-5992c587{background-color:#00000066;display:flex;flex-direction:column;height:100vh;justify-content:flex-end;left:0;position:absolute;top:0;width:100vw;z-index:101}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips.",[1],"data-v-5992c587{background:#fff;border-top-left-radius:2.133vmin;border-top-right-radius:2.133vmin;color:var(--color-heavygray);flex:0;padding-bottom:calc(env(safe-area-inset-bottom));width:100%}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container.",[1],"data-v-5992c587{align-items:center;display:flex;font-size:4.8vmin;font-weight:600;height:14.933vmin;justify-content:center;line-height:1;position:relative}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"title-container .",[1],"close-button.",[1],"data-v-5992c587{background-image:url(https://st.gtimg.com/design/a6d00cd9b7bf647bebda9875bd5b1301.png);background-position:50%;background-repeat:no-repeat;background-size:2.667vmin 2.667vmin;height:5.867vmin;position:absolute;right:3.2vmin;top:4.667vmin;width:5.867vmin}\n.",[1],"tool-tips-wrapper .",[1],"tool-tips .",[1],"tips-info.",[1],"data-v-5992c587{font-size:4.267vmin;line-height:8.533vmin;min-height:30.4vmin;padding:0 3.2vmin}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-tops/mp/index.wxss"});
}$gwx21_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_38 || [];
function gz$gwx21_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5b91f5d3']],[1,'wx-news-content']],[[2,'?:'],[[7],[3,'showGradient']],[1,'bg-gradient'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onContentClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[7],[3,'topOffset']],[1,'px']]],[1,';']])
Z([[7],[3,'showHeader']])
Z([3,'header-container _div data-v-5b91f5d3'])
Z([3,'title _div data-v-5b91f5d3'])
Z([3,'投资TOP榜'])
Z([3,'title-desc-container _div data-v-5b91f5d3'])
Z([3,'_div data-v-5b91f5d3'])
Z([3,'实时扫描微信热门投资事件'])
Z(z[0])
Z([3,'tooltips _div data-v-5b91f5d3'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'listData']])
Z(z[14])
Z(z[9])
Z([[2,'+'],[1,'wx-news-item-'],[[7],[3,'index']]])
Z([[7],[3,'abtConfig']])
Z([3,'__l'])
Z(z[0])
Z([3,'data-v-5b91f5d3'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^longPress']],[[4],[[5],[[4],[[5],[[5],[1,'longPress']],[[4],[[5],[[5],[[7],[3,'index']]],[1,'$event']]]]]]]]]]])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[7],[3,'pressingIndex']])
Z([[7],[3,'reportParams']])
Z([[7],[3,'reportPrefix']])
Z([[2,'+'],[1,'30424a22-1-'],[[7],[3,'index']]])
Z([[7],[3,'longPressModule']])
Z(z[21])
Z(z[0])
Z(z[23])
Z([[4],[[5],[[4],[[5],[[5],[1,'^onClickShare']],[[4],[[5],[[4],[[5],[1,'onClickShare']]]]]]]]])
Z([[7],[3,'shareBtnY']])
Z([3,'30424a22-2'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideShareGuide']]],[[7],[3,'newHeader']]])
Z(z[0])
Z([3,'share-guide _img data-v-5b91f5d3'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'https://st.gtimg.com/design/8589f05295b067da69ac09d55e68f6d2.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_38=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_38_1()
var tYQ=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1,'style',2],[],e,s,gg)
var eZQ=_v()
_(tYQ,eZQ)
if(_oz(z,4,e,s,gg)){eZQ.wxVkey=1
var x3Q=_n('view')
_rz(z,x3Q,'class',5,e,s,gg)
var o4Q=_n('view')
_rz(z,o4Q,'class',6,e,s,gg)
var f5Q=_oz(z,7,e,s,gg)
_(o4Q,f5Q)
_(x3Q,o4Q)
var c6Q=_n('view')
_rz(z,c6Q,'class',8,e,s,gg)
var h7Q=_n('view')
_rz(z,h7Q,'class',9,e,s,gg)
var o8Q=_oz(z,10,e,s,gg)
_(h7Q,o8Q)
_(c6Q,h7Q)
var c9Q=_mz(z,'view',['catchtap',11,'class',1,'data-event-opts',2],[],e,s,gg)
_(c6Q,c9Q)
_(x3Q,c6Q)
_(eZQ,x3Q)
}
var o0Q=_v()
_(tYQ,o0Q)
var lAR=function(tCR,aBR,eDR,gg){
var oFR=_mz(z,'view',['class',18,'id',1],[],tCR,aBR,gg)
var xGR=_mz(z,'weixin-newsitem-top',['abtConfig',20,'bind:__l',1,'bind:longPress',2,'class',3,'data-event-opts',4,'itemData',5,'itemIndex',6,'pressingIndex',7,'reportParams',8,'reportPrefix',9,'vueId',10],[],tCR,aBR,gg)
_(oFR,xGR)
_(eDR,oFR)
return eDR
}
o0Q.wxXCkey=4
_2z(z,16,lAR,e,s,gg,o0Q,'item','index','index')
var b1Q=_v()
_(tYQ,b1Q)
if(_oz(z,31,e,s,gg)){b1Q.wxVkey=1
var oHR=_mz(z,'share-button',['bind:__l',32,'bind:onClickShare',1,'class',2,'data-event-opts',3,'top',4,'vueId',5],[],e,s,gg)
_(b1Q,oHR)
}
var o2Q=_v()
_(tYQ,o2Q)
if(_oz(z,38,e,s,gg)){o2Q.wxVkey=1
var fIR=_mz(z,'image',['catchtap',39,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(o2Q,fIR)
}
eZQ.wxXCkey=1
b1Q.wxXCkey=1
b1Q.wxXCkey=3
o2Q.wxXCkey=1
_(r,tYQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.wxml'] = [$gwx21_XC_38, './pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.wxml'] = $gwx21_XC_38( './pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.wxss'] = setCssToHead([".",[1],"wx-news-content.",[1],"data-v-5b91f5d3{background-color:var(--fill-1);height:100%;position:relative;width:100%}\n.",[1],"wx-news-content.",[1],"bg-gradient.",[1],"data-v-5b91f5d3{background:radial-gradient(189.88% 112.17% at 88.07% -.9%,rgba(230,53,53,.4) 0,hsla(0,0%,100%,0) 55%),linear-gradient(180deg,#fff,hsla(0,0%,100%,0) 95.73%,hsla(0,0%,100%,0) 102.44%);background-repeat:no-repeat;background-size:100% 125.733vmin}\n.",[1],"wx-news-content .",[1],"header-container.",[1],"data-v-5b91f5d3{color:var(--color-heavygray);display:flex;flex-direction:column;padding:4.267vmin 3.2vmin 2.133vmin}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title.",[1],"data-v-5b91f5d3{font-size:6.933vmin;font-weight:600;line-height:9.733vmin}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-desc-container.",[1],"data-v-5b91f5d3{align-items:center;display:flex;font-size:3.733vmin;height:5.333vmin;line-height:1;margin-top:2.133vmin}\n.",[1],"wx-news-content .",[1],"header-container .",[1],"title-desc-container .",[1],"tooltips.",[1],"data-v-5b91f5d3{background-image:url(https://st.gtimg.com/design/2f50664b1da72505aa4736f0f1b91604.png);background-position:1.067vmin .8vmin;background-repeat:no-repeat;background-size:3.733vmin 3.733vmin;height:5.333vmin;margin-left:0;width:5.867vmin}\n.",[1],"share-guide.",[1],"data-v-5b91f5d3{height:13.6vmin;left:calc(50% - 37.6vmin);position:absolute;top:-12vmin;width:75.2vmin}\n.",[1],"brand.",[1],"data-v-5b91f5d3{background-color:var(--fill-1);background-image:url(https://st.gtimg.com/design/aa65870c4a9bbd7ba311225f19e33525.png);background-position:center 6.4vmin;background-repeat:no-repeat;background-size:24.267vmin 4.8vmin;height:14.4vmin;padding-top:3.2vmin;width:100%}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-tops/wx-news-content.wxss"});
}$gwx21_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_39 || [];
function gz$gwx21_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'_div']],[1,'data-v-dc73690e']],[1,'wx-news-item-typetop']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'longpress']],[[4],[[5],[[4],[[5],[[5],[1,'longPress']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z([3,'top-header _div data-v-dc73690e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'newHeader']]])
Z([3,'block-title-container _div data-v-dc73690e'])
Z([3,'left-title _div data-v-dc73690e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-dc73690e']],[1,'index-base']],[[2,'+'],[1,'index-'],[[7],[3,'itemIndex']]]],[[2,'?:'],[[2,'>='],[[7],[3,'itemIndex']],[1,9]],[1,'two-digit'],[1,'']]]])
Z([3,'left _div data-v-dc73690e'])
Z([3,'index _div data-v-dc73690e'])
Z([a,[[2,'+'],[[7],[3,'itemIndex']],[1,1]]])
Z([3,'right _div data-v-dc73690e'])
Z([3,'block-title _div data-v-dc73690e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'itemData']],[3,'event_title']]],[1,'']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-dc73690e']],[1,'tag']],[[2,'&&'],[[6],[[7],[3,'itemData']],[3,'event_label_type']],[[2,'+'],[1,'tag-'],[[6],[[7],[3,'itemData']],[3,'event_label_type']]]]]])
Z([3,'hot _div data-v-dc73690e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'+'],[1,''],[[7],[3,'hot']]]],[1,'']]])
Z([[7],[3,'newHeader']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([a,z[12][1]])
Z(z[13])
Z(z[14])
Z([a,z[15][1]])
Z(z[16])
Z([[6],[[7],[3,'itemData']],[3,'event_id']])
Z([3,'right-arrow _div data-v-dc73690e'])
Z(z[19])
Z([3,'block-hot _div data-v-dc73690e'])
Z([a,z[18][1]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-dc73690e']],[1,'part-up']],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'newsList']],[3,'length']],[1,1]]],[[2,'!'],[[7],[3,'showRelateTarget']]]],[1,'last'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e1']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[9],[[8],'item',[[6],[[7],[3,'item']],[3,'$orig']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'part-up-left _div data-v-dc73690e'])
Z([3,'title _div data-v-dc73690e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']]],[1,'']]])
Z([3,'info _div data-v-dc73690e'])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'wx_tag']])
Z([3,'tag _div data-v-dc73690e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'wx_tag']]],[1,'']]])
Z([3,'source _div data-v-dc73690e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'source']]],[1,'']]])
Z([3,'time _div data-v-dc73690e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'item']],[3,'m0']]],[1,'']]])
Z([3,'part-up-right _div data-v-dc73690e'])
Z([3,'cover _img data-v-dc73690e'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'m1']])
Z([3,'watch-line _div data-v-dc73690e'])
Z([[2,'+'],[1,''],[[7],[3,'itemWatchId']]])
Z([[7],[3,'showRelateTarget']])
Z([3,'item-relate-target _div data-v-dc73690e'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'basketData']],[[6],[[7],[3,'basketData']],[3,'info']]],[[6],[[6],[[7],[3,'basketData']],[3,'info']],[3,'id']]])
Z([3,'__l'])
Z([3,'item-basket data-v-dc73690e'])
Z([[7],[3,'basketData']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'getCommonParams']])
Z([[7],[3,'reportPrefix']])
Z([3,'9d1cbf40-1'])
Z([[2,'&&'],[[6],[[7],[3,'itemData']],[3,'relate_code']],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[3,'length']],[1,0]]])
Z(z[62])
Z([3,'item-stock data-v-dc73690e'])
Z(z[66])
Z(z[65])
Z(z[67])
Z([[6],[[6],[[7],[3,'itemData']],[3,'relate_code']],[1,0]])
Z([3,'9d1cbf40-2'])
Z([[2,'==='],[[7],[3,'pressingIndex']],[[7],[3,'itemIndex']]])
Z([3,'on-long-press _div data-v-dc73690e'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_39=true;
var x=['./pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_39_1()
var hKR=_mz(z,'view',['bindlongpress',0,'class',1,'data-event-opts',1],[],e,s,gg)
var oNR=_mz(z,'view',['catchtap',3,'class',1,'data-event-opts',2],[],e,s,gg)
var lOR=_v()
_(oNR,lOR)
if(_oz(z,6,e,s,gg)){lOR.wxVkey=1
var eRR=_n('view')
_rz(z,eRR,'class',7,e,s,gg)
var bSR=_n('view')
_rz(z,bSR,'class',8,e,s,gg)
var oTR=_n('view')
_rz(z,oTR,'class',9,e,s,gg)
var xUR=_n('view')
_rz(z,xUR,'class',10,e,s,gg)
_(oTR,xUR)
var oVR=_n('view')
_rz(z,oVR,'class',11,e,s,gg)
var fWR=_oz(z,12,e,s,gg)
_(oVR,fWR)
_(oTR,oVR)
var cXR=_n('view')
_rz(z,cXR,'class',13,e,s,gg)
_(oTR,cXR)
_(bSR,oTR)
var hYR=_n('view')
_rz(z,hYR,'class',14,e,s,gg)
var oZR=_oz(z,15,e,s,gg)
_(hYR,oZR)
_(bSR,hYR)
var c1R=_n('view')
_rz(z,c1R,'class',16,e,s,gg)
_(bSR,c1R)
_(eRR,bSR)
var o2R=_n('view')
_rz(z,o2R,'class',17,e,s,gg)
var l3R=_oz(z,18,e,s,gg)
_(o2R,l3R)
_(eRR,o2R)
_(lOR,eRR)
}
var aPR=_v()
_(oNR,aPR)
if(_oz(z,19,e,s,gg)){aPR.wxVkey=1
var a4R=_n('view')
_rz(z,a4R,'class',20,e,s,gg)
var e6R=_n('view')
_rz(z,e6R,'class',21,e,s,gg)
var b7R=_n('view')
_rz(z,b7R,'class',22,e,s,gg)
var o8R=_n('view')
_rz(z,o8R,'class',23,e,s,gg)
_(b7R,o8R)
var x9R=_n('view')
_rz(z,x9R,'class',24,e,s,gg)
var o0R=_oz(z,25,e,s,gg)
_(x9R,o0R)
_(b7R,x9R)
var fAS=_n('view')
_rz(z,fAS,'class',26,e,s,gg)
_(b7R,fAS)
_(e6R,b7R)
var cBS=_n('view')
_rz(z,cBS,'class',27,e,s,gg)
var hCS=_oz(z,28,e,s,gg)
_(cBS,hCS)
_(e6R,cBS)
var oDS=_n('view')
_rz(z,oDS,'class',29,e,s,gg)
_(e6R,oDS)
_(a4R,e6R)
var t5R=_v()
_(a4R,t5R)
if(_oz(z,30,e,s,gg)){t5R.wxVkey=1
var cES=_n('view')
_rz(z,cES,'class',31,e,s,gg)
_(t5R,cES)
}
t5R.wxXCkey=1
_(aPR,a4R)
}
var tQR=_v()
_(oNR,tQR)
if(_oz(z,32,e,s,gg)){tQR.wxVkey=1
var oFS=_n('view')
_rz(z,oFS,'class',33,e,s,gg)
var lGS=_oz(z,34,e,s,gg)
_(oFS,lGS)
_(tQR,oFS)
}
lOR.wxXCkey=1
aPR.wxXCkey=1
tQR.wxXCkey=1
_(hKR,oNR)
var aHS=_v()
_(hKR,aHS)
var tIS=function(bKS,eJS,oLS,gg){
var oNS=_mz(z,'view',['catchtap',38,'class',1,'data-event-opts',2,'data-event-params',3],[],bKS,eJS,gg)
var fOS=_n('view')
_rz(z,fOS,'class',42,bKS,eJS,gg)
var cPS=_n('view')
_rz(z,cPS,'class',43,bKS,eJS,gg)
var hQS=_oz(z,44,bKS,eJS,gg)
_(cPS,hQS)
_(fOS,cPS)
var oRS=_n('view')
_rz(z,oRS,'class',45,bKS,eJS,gg)
var cSS=_v()
_(oRS,cSS)
if(_oz(z,46,bKS,eJS,gg)){cSS.wxVkey=1
var oTS=_n('view')
_rz(z,oTS,'class',47,bKS,eJS,gg)
var lUS=_oz(z,48,bKS,eJS,gg)
_(oTS,lUS)
_(cSS,oTS)
}
var aVS=_n('view')
_rz(z,aVS,'class',49,bKS,eJS,gg)
var tWS=_oz(z,50,bKS,eJS,gg)
_(aVS,tWS)
_(oRS,aVS)
var eXS=_n('view')
_rz(z,eXS,'class',51,bKS,eJS,gg)
var bYS=_oz(z,52,bKS,eJS,gg)
_(eXS,bYS)
_(oRS,eXS)
cSS.wxXCkey=1
_(fOS,oRS)
_(oNS,fOS)
var oZS=_n('view')
_rz(z,oZS,'class',53,bKS,eJS,gg)
var x1S=_mz(z,'image',['class',54,'mode',1,'src',2],[],bKS,eJS,gg)
_(oZS,x1S)
_(oNS,oZS)
_(oLS,oNS)
return oLS
}
aHS.wxXCkey=2
_2z(z,37,tIS,e,s,gg,aHS,'item','index','')
var o2S=_mz(z,'view',['class',57,'id',1],[],e,s,gg)
_(hKR,o2S)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,59,e,s,gg)){oLR.wxVkey=1
var f3S=_n('view')
_rz(z,f3S,'class',60,e,s,gg)
var c4S=_v()
_(f3S,c4S)
if(_oz(z,61,e,s,gg)){c4S.wxVkey=1
var h5S=_mz(z,'news-item-basket',['bind:__l',62,'class',1,'itemData',2,'itemIndex',3,'reportParams',4,'reportPrefix',5,'vueId',6],[],e,s,gg)
_(c4S,h5S)
}
else{c4S.wxVkey=2
var o6S=_v()
_(c4S,o6S)
if(_oz(z,69,e,s,gg)){o6S.wxVkey=1
var c7S=_mz(z,'stock-tag',['bind:__l',70,'class',1,'ext',2,'index',3,'reportPrefix',4,'stockData',5,'vueId',6],[],e,s,gg)
_(o6S,c7S)
}
o6S.wxXCkey=1
o6S.wxXCkey=3
}
c4S.wxXCkey=1
c4S.wxXCkey=3
c4S.wxXCkey=3
_(oLR,f3S)
}
var cMR=_v()
_(hKR,cMR)
if(_oz(z,77,e,s,gg)){cMR.wxVkey=1
var o8S=_n('view')
_rz(z,o8S,'class',78,e,s,gg)
_(cMR,o8S)
}
oLR.wxXCkey=1
oLR.wxXCkey=3
cMR.wxXCkey=1
_(r,hKR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.wxml'] = [$gwx21_XC_39, './pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.wxml'] = $gwx21_XC_39( './pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.wxss'] = setCssToHead([".",[1],"wx-news-item-typetop.",[1],"data-v-dc73690e{background-color:var(--fill-2);border-radius:2.133vmin;color:var(--color-heavygray);display:flex;flex-direction:column;margin:3.2vmin 3.2vmin 0;padding:4.267vmin 3.2vmin 0;position:relative}\n.",[1],"wx-news-item-typetop .",[1],"on-long-press.",[1],"data-v-dc73690e{background-color:#262e401a;border-radius:2.133vmin;height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"wx-news-item-typetop .",[1],"top-header.",[1],"data-v-dc73690e{border-bottom:.133vmin solid var(--border-light);padding-bottom:4.267vmin}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container.",[1],"data-v-dc73690e{align-items:center;display:flex;flex-direction:row;height:5.867vmin;justify-content:space-between}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title.",[1],"data-v-dc73690e{align-items:center;display:flex;flex-direction:row;flex-shrink:1;margin-right:2.133vmin;min-width:0}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"data-v-dc73690e{align-items:center;display:flex;flex-direction:row;flex-shrink:0;height:5.333vmin;height:5.867vmin;justify-content:center;position:relative;width:8vmin}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"two-digit.",[1],"data-v-dc73690e{width:9.6vmin}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-0 .",[1],"left.",[1],"data-v-dc73690e,.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-0 .",[1],"right.",[1],"data-v-dc73690e{background-color:#fa713b}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-0 .",[1],"index.",[1],"data-v-dc73690e{color:#fa713b}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-1 .",[1],"left.",[1],"data-v-dc73690e,.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-1 .",[1],"right.",[1],"data-v-dc73690e{background-color:#ff891e}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-1 .",[1],"index.",[1],"data-v-dc73690e{color:#ff891e}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-2 .",[1],"left.",[1],"data-v-dc73690e,.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-2 .",[1],"right.",[1],"data-v-dc73690e{background-color:#fa9d3b}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base.",[1],"index-2 .",[1],"index.",[1],"data-v-dc73690e{color:#fa9d3b}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base .",[1],"index.",[1],"data-v-dc73690e{color:var(--color-heavygray);font-size:4.267vmin;font-weight:500;line-height:1}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base .",[1],"left.",[1],"data-v-dc73690e{background-color:var(--color-heavygray);height:4.267vmin;left:0;-webkit-mask-image:url(https://st.gtimg.com/design/37f067d4b44076621126807e29475697.svg);mask-image:url(https://st.gtimg.com/design/37f067d4b44076621126807e29475697.svg);-webkit-mask-size:100% 100%;mask-size:100% 100%;position:absolute;top:.8vmin;width:2.4vmin}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"index-base .",[1],"right.",[1],"data-v-dc73690e{background-color:var(--color-heavygray);height:4.267vmin;-webkit-mask-image:url(https://st.gtimg.com/design/8d422cdfb136166d861c304d296cc037.svg);mask-image:url(https://st.gtimg.com/design/8d422cdfb136166d861c304d296cc037.svg);-webkit-mask-size:100% 100%;mask-size:100% 100%;position:absolute;right:0;top:.8vmin;width:2.4vmin}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"block-title.",[1],"data-v-dc73690e{flex-shrink:1;font-size:4.267vmin;font-weight:500;line-height:4.267vmin;margin-left:1.6vmin;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"tag.",[1],"data-v-dc73690e{background-repeat:no-repeat;background-size:3.733vmin 3.733vmin;display:none;flex-shrink:0;height:3.733vmin;margin-left:1.6vmin;width:3.733vmin}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"tag.",[1],"tag-1.",[1],"data-v-dc73690e{background-image:url(https://st.gtimg.com/design/62a15d46aa5e3bd95a983e935c6d1714.png);display:inherit}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"tag.",[1],"tag-2.",[1],"data-v-dc73690e{background-image:url(https://st.gtimg.com/design/b3d9fa6db08f6b10039577105fd65990.png);display:inherit}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"left-title .",[1],"tag.",[1],"tag-3.",[1],"data-v-dc73690e{background-image:url(https://st.gtimg.com/design/d623304fb069e7e293b79ab0681f6d15.png);display:inherit}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"hot.",[1],"data-v-dc73690e{color:var(--color-lightgray-2);flex-shrink:0;font-size:3.733vmin;justify-content:space-between;line-height:1}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-title-container .",[1],"right-arrow.",[1],"data-v-dc73690e{background-color:var(--color-heavygray);flex-shrink:0;height:3.2vmin;-webkit-mask-image:url(https://st.gtimg.com/design/cd41628924039703991105993f46fb55.svg);mask-image:url(https://st.gtimg.com/design/cd41628924039703991105993f46fb55.svg);-webkit-mask-size:100% 100%;mask-size:100% 100%;width:3.2vmin}\n.",[1],"wx-news-item-typetop .",[1],"top-header .",[1],"block-hot.",[1],"data-v-dc73690e{color:var(--color-lightgray-2);flex-shrink:0;font-size:3.733vmin;justify-content:space-between;line-height:5.333vmin;margin-top:1.6vmin}\n.",[1],"wx-news-item-typetop .",[1],"part-up.",[1],"data-v-dc73690e{align-items:stretch;border-bottom:.133vmin solid var(--border-light);display:flex;flex-direction:row;justify-content:space-between;min-height:18.4vmin;padding:3.2vmin 0}\n.",[1],"wx-news-item-typetop .",[1],"part-up.",[1],"last.",[1],"data-v-dc73690e{border-bottom:0 solid var(--border-light)}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left.",[1],"data-v-dc73690e{display:flex;flex-direction:column;justify-content:space-between;min-height:16.267vmin;overflow:hidden}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"title.",[1],"data-v-dc73690e{color:var(--color-midgray-1);flex:0;font-size:4vmin;line-break:anywhere;line-height:5.867vmin;text-align:left}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"info.",[1],"data-v-dc73690e{align-items:center;color:var(--color-lightgray-2);display:flex;font-size:3.2vmin;height:4.533vmin;line-height:1;margin-top:2.133vmin}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"source.",[1],"data-v-dc73690e,.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"tag.",[1],"data-v-dc73690e,.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"time.",[1],"data-v-dc73690e{margin-right:2.133vmin}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"tag.",[1],"data-v-dc73690e{color:var(--color-blue);flex-shrink:0}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"source.",[1],"data-v-dc73690e{flex-shrink:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-left .",[1],"info .",[1],"time.",[1],"data-v-dc73690e{flex-shrink:0}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-right.",[1],"data-v-dc73690e{align-items:flex-start;display:flex;height:100%;margin-left:2.667vmin;width:16.267vmin}\n.",[1],"wx-news-item-typetop .",[1],"part-up .",[1],"part-up-right .",[1],"cover.",[1],"data-v-dc73690e{border-radius:1.067vmin;flex-shrink:0;height:16.267vmin;margin-top:1.067vmin;object-fit:cover;width:16.267vmin}\n.",[1],"wx-news-item-typetop .",[1],"watch-line.",[1],"data-v-dc73690e{background-color:initial;height:.133vmin}\n.",[1],"wx-news-item-typetop .",[1],"item-relate-target.",[1],"data-v-dc73690e{margin-top:4.133vmin;padding-bottom:4.267vmin}\n.",[1],"wx-news-item-typetop .",[1],"item-basket.",[1],"data-v-dc73690e,.",[1],"wx-news-item-typetop .",[1],"item-stock.",[1],"data-v-dc73690e{flex:0}\n",],undefined,{path:"./pages/discover/wzq-lite-discovery/components/wx-tops/wx-newsitem-top.wxss"});
}