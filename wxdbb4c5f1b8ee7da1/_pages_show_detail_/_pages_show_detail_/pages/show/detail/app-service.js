var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/show/detail/components/announcement/index.json'] = {"component":true,"usingComponents":{"real-name-modal":"/pages/show/detail/components/realNameModal/index"}};
		__wxAppCode__['pages/show/detail/components/assemble-button/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/bomb/AnimatedCard/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/bomb/FlipUnitContainer/index.json'] = {"component":true,"usingComponents":{"static-card":"../StaticCard/index","animated-card":"../AnimatedCard/index"}};
		__wxAppCode__['pages/show/detail/components/bomb/StaticCard/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/bomb/index.json'] = {"component":true,"usingComponents":{"flip-unit":"./FlipUnitContainer/index"}};
		__wxAppCode__['pages/show/detail/components/category/basic-info/index.json'] = {"component":true,"usingComponents":{"license-info-icon":"/pages/show/detail/components/new/license-info-icon/index"}};
		__wxAppCode__['pages/show/detail/components/category/comment/comment-tips/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/comment/index.json'] = {"component":true,"usingComponents":{"comment-tips":"./comment-tips/index"}};
		__wxAppCode__['pages/show/detail/components/category/discount/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/group-buying/index.json'] = {"component":true,"usingComponents":{"item":"./item/index","popup":"../../popup/index"}};
		__wxAppCode__['pages/show/detail/components/category/group-buying/item/index.json'] = {"usingComponents":{"group-purchase-count-down":"/pages/show/components/group-purchase-count-down/index"},"component":true};
		__wxAppCode__['pages/show/detail/components/category/service-title/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/show-adress/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/tool-tip/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/comment-item/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/comment-score-card/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/coupon-item/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/date-card/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/discount-detail/index.json'] = {"component":true,"usingComponents":{"coupon-item":"../coupon-item/index"}};
		__wxAppCode__['pages/show/detail/components/discount-information/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fans-bomb/index.json'] = {"component":true,"usingComponents":{"remind-modal":"/pages/show/components/remind-modal/index","timer":"../fans-timer/index"}};
		__wxAppCode__['pages/show/detail/components/fans-timer/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fill-info/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fold-card/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fold-mask/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/group-buying/index.json'] = {"component":true,"usingComponents":{"item":"./item/index","popup":"../popup/index"}};
		__wxAppCode__['pages/show/detail/components/group-buying/item/index.json'] = {"usingComponents":{"group-purchase-count-down":"/pages/show/components/group-purchase-count-down/index"},"component":true};
		__wxAppCode__['pages/show/detail/components/header-info/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/home/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/index-tab/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/kugou-music/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/light/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/loading/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/basic-info/index.json'] = {"component":true,"usingComponents":{"license-info-icon":"../license-info-icon/index"}};
		__wxAppCode__['pages/show/detail/components/new/buy-instruction/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/comment-tips/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/comment/index.json'] = {"component":true,"usingComponents":{"comment-tips":"../comment-tips/index"}};
		__wxAppCode__['pages/show/detail/components/new/discount/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/grab-ticket/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/license-info-icon/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/olddiscount/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/pre-sale/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/privilege/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/show-adress/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/show-time/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/want-to-see/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/npc-list/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/popup/index.json'] = {"component":true,"usingComponents":{"v-mask":"../../../components/v-mask/index"}};
		__wxAppCode__['pages/show/detail/components/prior-button/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/project-collect-button/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/realNameModal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/reminder-public-modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/reminder-public/index.json'] = {"component":true,"usingComponents":{"flip-unit":"../bomb/FlipUnitContainer/index"}};
		__wxAppCode__['pages/show/detail/components/see-label/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/session-list/index.json'] = {"component":true,"usingComponents":{"v-mask":"../../../components/v-mask/index"}};
		__wxAppCode__['pages/show/detail/components/share-modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/show-list-modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/tip-to-comment/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/venue-address/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/video-list/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/willsell-noremind-btn/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/willsell-remind-btn/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/index.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{"session-list":"./components/session-list/index","loading":"./components/loading/index","discount-information":"./components/discount-information/index","discount-detail":"./components/discount-detail/index","service-detail":"/pages/show/components/service-detail/index","light":"./components/light/index","show-rich-text":"/pages/show/components/show-rich-text/index","fill-info":"./components/fill-info/index","header-info":"./components/header-info/index","venue-address":"./components/venue-address/index","remind-modal":"/pages/show/components/remind-modal/index","willsell-noremind-btn":"./components/willsell-noremind-btn/index","willsell-remind-btn":"./components/willsell-remind-btn/index","compose-button":"/pages/show/components/compose-button/index","prior-button":"./components/prior-button/index","remind-modal-with-price":"./components/remind-modal-with-price/index","video-list":"./components/video-list/index","anchor":"/pages/show/components/anchor/index","bomb":"./components/bomb/index","fold-mask":"./components/fold-mask/index","recommand-for-u":"/pages/show/components/recommand-for-u/index","assemble-button":"./components/assemble-button/index","reminder-public":"./components/reminder-public/index","reminder-public-modal":"./components/reminder-public-modal/index","home":"./components/home/index","err-page":"../components/err-page/index","share-modal":"./components/share-modal/index","login-button":"../components/login-button/index","crowded-toast":"../components/crowded-toast/index","getphone-button":"../components/getphone-button/index","delay-modal":"/pages/show/components/delay-modal/index","see-label":"./components/see-label/index","delay-notice":"/pages/show/components/delay-notice/index","announcement":"./components/announcement/index","goods-list":"/pages/show/components/goods-list/index","kugou-music":"./components/kugou-music/index","comment-score-card":"./components/comment-score-card/index","comment-item":"./components/comment-item/index","customnavigation":"../../../components/navigation/index","tip-to-comment":"./components/tip-to-comment/index","show-list-modal":"./components/show-list-modal/index","npc-list":"./components/npc-list/index","fold-card":"./components/fold-card/index","index-tab":"./components/index-tab/index","project-collect-button":"/pages/show/detail/components/project-collect-button/index","wonderful-scene":"/pages/show/detail/components/new/wonderful-scene/index","basic-info":"/pages/show/detail/components/new/basic-info/index","discount":"/pages/show/detail/components/new/discount/index","olddiscount":"/pages/show/detail/components/new/olddiscount/index","show-time":"/pages/show/detail/components/new/show-time/index","show-adress":"/pages/show/detail/components/new/show-adress/index","service-title":"/pages/show/components/service-title/index","grab-ticket":"/pages/show/detail/components/new/grab-ticket/index","privilege":"/pages/show/detail/components/new/privilege/index","pre-sale":"/pages/show/detail/components/new/pre-sale/index","comment":"/pages/show/detail/components/new/comment/index","buy-instruction":"/pages/show/detail/components/new/buy-instruction/index","want-to-see":"/pages/show/detail/components/new/want-to-see/index","group-buying":"/pages/show/detail/components/group-buying/index"},"navigationBarTitleText":"演出详情"};
		__wxAppCode__['pages/show/detail/license-info-page/index.json'] = {"navigationBarTitleText":"证照信息详情","usingComponents":{}};
		__wxAppCode__['pages/show/detail/ticket-strategy/index.json'] = {"navigationBarTextStyle":"black","usingComponents":{"remind-modal":"/pages/show/components/remind-modal/index","popup-address":"/pages/show/components/popup-address/index","popup-realname":"/pages/show/components/popup-realname/index","popup-buyer-info":"/pages/show/components/popup-buyer-info/index"},"navigationBarTitleText":"抢票攻略"};
		__wxAppCode__['pages/show/detail/v2/index.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{"loading":"../components/loading/index","discount-information":"../components/discount-information/index","discount-detail":"../components/discount-detail/index","service-detail":"/pages/show/components/service-detail/index","light":"../components/light/index","show-rich-text":"/pages/show/components/show-rich-text/index","fill-info":"../components/fill-info/index","header-info":"../components/header-info/index","venue-address":"../components/venue-address/index","remind-modal":"/pages/show/components/remind-modal/index","willsell-noremind-btn":"../components/willsell-noremind-btn/index","willsell-remind-btn":"../components/willsell-remind-btn/index","compose-button":"/pages/show/components/compose-button/index","prior-button":"../components/prior-button/index","remind-modal-with-price":"../components/remind-modal-with-price/index","video-list":"../components/video-list/index","anchor":"/pages/show/components/anchor/index","bomb":"../components/bomb/index","fold-mask":"../components/fold-mask/index","fans-bomb":"../components/fans-bomb/index","recommand-for-u":"/pages/show/components/recommand-for-u/index","assemble-button":"../components/assemble-button/index","reminder-public":"../components/reminder-public/index","reminder-public-modal":"../components/reminder-public-modal/index","home":"../components/home/index","err-page":"../../components/err-page/index","share-modal":"../components/share-modal/index","login-button":"../../components/login-button/index","crowded-toast":"../../components/crowded-toast/index","getphone-button":"../../components/getphone-button/index","delay-modal":"/pages/show/components/delay-modal/index","see-label":"../components/see-label/index","delay-notice":"/pages/show/components/delay-notice/index","announcement":"../components/announcement/index","goods-list":"/pages/show/components/goods-list/index","kugou-music":"../components/kugou-music/index","comment-score-card":"../components/comment-score-card/index","comment-item":"../components/comment-item/index","customnavigation":"../../../../components/navigation/index","tip-to-comment":"../components/tip-to-comment/index","show-list-modal":"../components/show-list-modal/index","npc-list":"../components/npc-list/index","fold-card":"../components/fold-card/index","index-tab":"../components/index-tab/index","project-collect-button":"/pages/show/detail/components/project-collect-button/index","wonderful-scene":"/pages/show/detail/components/new/wonderful-scene/index","basic-info":"/pages/show/detail/components/new/basic-info/index","category-basic-info":"/pages/show/detail/components/category/basic-info/index","discount":"/pages/show/detail/components/new/discount/index","category-discount":"/pages/show/detail/components/category/discount/index","olddiscount":"/pages/show/detail/components/new/olddiscount/index","show-time":"/pages/show/detail/components/new/show-time/index","show-adress":"/pages/show/detail/components/new/show-adress/index","category-show-adress":"/pages/show/detail/components/category/show-adress/index","service-title":"/pages/show/components/service-title/index","category-service-title":"/pages/show/detail/components/category/service-title/index","grab-ticket":"/pages/show/detail/components/new/grab-ticket/index","privilege":"/pages/show/detail/components/new/privilege/index","pre-sale":"/pages/show/detail/components/new/pre-sale/index","comment":"/pages/show/detail/components/new/comment/index","category-comment":"/pages/show/detail/components/category/comment/index","buy-instruction":"/pages/show/detail/components/new/buy-instruction/index","want-to-see":"/pages/show/detail/components/new/want-to-see/index","group-buying":"/pages/show/detail/components/group-buying/index","category-group-buying":"/pages/show/detail/components/category/group-buying/index","date-card":"/pages/show/detail/components/date-card/index"},"navigationBarTitleText":"演出详情"};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/show/detail/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/show/detail/license-info-page/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/show/detail/ticket-strategy/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/show/detail/v2/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
function gz$gwx16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_1
__WXML_GLOBAL__.ops_cached.$gwx16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'_showMakeImageCanvas']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_1
}
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'] = [$gwx16, './pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'];else __wxAppCode__['pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'] = $gwx16( './pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/components/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.SHOW_STATUS={NORMAL:0,SOLD_OUT:1,STOCK_OUT:2,TO_SALE:3,DELAY:4,CANCEL:5}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/components/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/components/fans-bomb/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},e=function(){var e="millisecond",n="second",r="minute",s="hour",i="day",u="week",a="month",o="year",c="date",f="Invalid Date",h={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(t){var e=["th","st","nd","rd"],n=t%100;return"["+t+(e[(n-20)%10]||e[n]||e[0])+"]"}},d=function(t,e,n){var r=String(t);return!r||r.length>=e?t:""+Array(e+1-r.length).join(n)+t},l={s:d,z:function(t){var e=-t.utcOffset(),n=Math.abs(e),r=Math.floor(n/60),s=n%60;return(e<=0?"+":"-")+d(r,2,"0")+":"+d(s,2,"0")},m:function t(e,n){if(e.date()<n.date())return-t(n,e);var r=12*(n.year()-e.year())+(n.month()-e.month()),s=e.clone().add(r,a),i=n-s<0,u=e.clone().add(r+(i?-1:1),a);return+(-(r+(n-s)/(i?s-u:u-s))||0)},a:function(t){return t<0?Math.ceil(t)||0:Math.floor(t)},p:function(t){return{M:a,y:o,w:u,d:i,D:c,h:s,m:r,s:n,ms:e,Q:"quarter"}[t]||String(t||"").toLowerCase().replace(/s$/,"")},u:function(t){return void 0===t}},$="en",y={};y[$]=h;var m="$isDayjsObject",M=function(t){return t instanceof g||!(!t||!t[m])},v=function t(e,n,r){var s;if(!e)return $;if("string"==typeof e){var i=e.toLowerCase();y[i]&&(s=i),n&&(y[i]=n,s=i);var u=e.split("-");if(!s&&u.length>1)return t(u[0])}else{var a=e.name;y[a]=e,s=a}return!r&&s&&($=s),s||!r&&$},D=function(e,n){if(M(e))return e.clone();var r="object"==(void 0===n?"undefined":t(n))?n:{};return r.date=e,r.args=arguments,new g(r)},p=l;p.l=v,p.i=M,p.w=function(t,e){return D(t,{locale:e.$L,utc:e.$u,x:e.$x,$offset:e.$offset})};var g=function(){function t(t){this.$L=v(t.locale,null,!0),this.parse(t),this.$x=this.$x||t.x||{},this[m]=!0}var h=t.prototype;return h.parse=function(t){this.$d=function(t){var e=t.date,n=t.utc;if(null===e)return new Date(NaN);if(p.u(e))return new Date;if(e instanceof Date)return new Date(e);if("string"==typeof e&&!/Z$/i.test(e)){var r=e.match(/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/);if(r){var s=r[2]-1||0,i=(r[7]||"0").substring(0,3);return n?new Date(Date.UTC(r[1],s,r[3]||1,r[4]||0,r[5]||0,r[6]||0,i)):new Date(r[1],s,r[3]||1,r[4]||0,r[5]||0,r[6]||0,i)}}return new Date(e)}(t),this.init()},h.init=function(){var t=this.$d;this.$y=t.getFullYear(),this.$M=t.getMonth(),this.$D=t.getDate(),this.$W=t.getDay(),this.$H=t.getHours(),this.$m=t.getMinutes(),this.$s=t.getSeconds(),this.$ms=t.getMilliseconds()},h.$utils=function(){return p},h.isValid=function(){return!(this.$d.toString()===f)},h.isSame=function(t,e){var n=D(t);return this.startOf(e)<=n&&n<=this.endOf(e)},h.isAfter=function(t,e){return D(t)<this.startOf(e)},h.isBefore=function(t,e){return this.endOf(e)<D(t)},h.$g=function(t,e,n){return p.u(t)?this[e]:this.set(n,t)},h.unix=function(){return Math.floor(this.valueOf()/1e3)},h.valueOf=function(){return this.$d.getTime()},h.startOf=function(t,e){var f=this,h=!!p.u(e)||e,d=p.p(t),l=function(t,e){var n=p.w(f.$u?Date.UTC(f.$y,e,t):new Date(f.$y,e,t),f);return h?n:n.endOf(i)},$=function(t,e){return p.w(f.toDate()[t].apply(f.toDate("s"),(h?[0,0,0,0]:[23,59,59,999]).slice(e)),f)},y=this.$W,m=this.$M,M=this.$D,v="set"+(this.$u?"UTC":"");switch(d){case o:return h?l(1,0):l(31,11);case a:return h?l(1,m):l(0,m+1);case u:var D=this.$locale().weekStart||0,g=(y<D?y+7:y)-D;return l(h?M-g:M+(6-g),m);case i:case c:return $(v+"Hours",0);case s:return $(v+"Minutes",1);case r:return $(v+"Seconds",2);case n:return $(v+"Milliseconds",3);default:return this.clone()}},h.endOf=function(t){return this.startOf(t,!1)},h.$set=function(t,u){var f,h=p.p(t),d="set"+(this.$u?"UTC":""),l=(f={},f[i]=d+"Date",f[c]=d+"Date",f[a]=d+"Month",f[o]=d+"FullYear",f[s]=d+"Hours",f[r]=d+"Minutes",f[n]=d+"Seconds",f[e]=d+"Milliseconds",f)[h],$=h===i?this.$D+(u-this.$W):u;if(h===a||h===o){var y=this.clone().set(c,1);y.$d[l]($),y.init(),this.$d=y.set(c,Math.min(this.$D,y.daysInMonth())).$d}else l&&this.$d[l]($);return this.init(),this},h.set=function(t,e){return this.clone().$set(t,e)},h.get=function(t){return this[p.p(t)]()},h.add=function(t,e){var c,f=this;t=Number(t);var h=p.p(e),d=function(e){var n=D(f);return p.w(n.date(n.date()+Math.round(e*t)),f)};if(h===a)return this.set(a,this.$M+t);if(h===o)return this.set(o,this.$y+t);if(h===i)return d(1);if(h===u)return d(7);var l=(c={},c[r]=6e4,c[s]=36e5,c[n]=1e3,c)[h]||1,$=this.$d.getTime()+t*l;return p.w($,this)},h.subtract=function(t,e){return this.add(-1*t,e)},h.format=function(t){var e=this,n=this.$locale();if(!this.isValid())return n.invalidDate||f;var r=t||"YYYY-MM-DDTHH:mm:ssZ",s=p.z(this),i=this.$H,u=this.$m,a=this.$M,o=n.weekdays,c=n.months,h=n.meridiem,d=function(t,n,s,i){return t&&(t[n]||t(e,r))||s[n].slice(0,i)},l=function(t){return p.s(i%12||12,t,"0")},$=h||function(t,e,n){var r=t<12?"AM":"PM";return n?r.toLowerCase():r};return r.replace(/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,(function(t,r){return r||function(t){switch(t){case"YY":return String(e.$y).slice(-2);case"YYYY":return p.s(e.$y,4,"0");case"M":return a+1;case"MM":return p.s(a+1,2,"0");case"MMM":return d(n.monthsShort,a,c,3);case"MMMM":return d(c,a);case"D":return e.$D;case"DD":return p.s(e.$D,2,"0");case"d":return String(e.$W);case"dd":return d(n.weekdaysMin,e.$W,o,2);case"ddd":return d(n.weekdaysShort,e.$W,o,3);case"dddd":return o[e.$W];case"H":return String(i);case"HH":return p.s(i,2,"0");case"h":return l(1);case"hh":return l(2);case"a":return $(i,u,!0);case"A":return $(i,u,!1);case"m":return String(u);case"mm":return p.s(u,2,"0");case"s":return String(e.$s);case"ss":return p.s(e.$s,2,"0");case"SSS":return p.s(e.$ms,3,"0");case"Z":return s}return null}(t)||s.replace(":","")}))},h.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},h.daysInMonth=function(){return this.endOf(a).$D},h.$locale=function(){return y[this.$L]},h.locale=function(t,e){if(!t)return this.$L;var n=this.clone(),r=v(t,e,!0);return r&&(n.$L=r),n},h.clone=function(){return p.w(this.$d,this)},h.toDate=function(){return new Date(this.valueOf())},h.toString=function(){return this.$d.toUTCString()},t}(),S=g.prototype;return D.prototype=S,[["$ms",e],["$s",n],["$m",r],["$H",s],["$W",i],["$M",a],["$y",o],["$D",c]].forEach((function(t){S[t[1]]=function(e){return this.$g(e,t[0],t[1])}})),D.locale=v,D.isDayjs=M,D.unix=function(t){return D(1e3*t)},D.en=y[$],D.Ls=y,D.p={},D}();exports.default=e}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/components/fans-bomb/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),e=t.require("scripts/tpl"),n=t.require("scripts/config").host;module.exports=e.extends({key:"image-maker",data:{_showMakeImageCanvas:!1,_makeImageCanvasWidth:0,_makeImageCanvasHeight:0},isRemoteSrc:function(e){return t.$systemInfo&&"devtools"===t.$systemInfo.platform?0===e.indexOf("http")&&0!==e.indexOf("http://tmp/"):0===e.indexOf("http")},downloadImages:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return Promise.all(r.filter((function(t){return 0===t.src.indexOf("/images")&&(t.src=n.bs+t.src),t.tmpSrc=t.src,e.isRemoteSrc(t.src)})).map((function(e){return t.downloadFile(e.src).then((function(t){return e.tmpSrc=t,e}))})))},getImageSize:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return Promise.all(e.filter((function(t){return!t.width||!t.height})).map((function(e){return t.wx2promiseify(wx.getImageInfo,{src:e.tmpSrc}).then((function(t){return e.width=t.width,e.height=t.height,e}))})))},setTextAlign:function(t,e){t.textAlign=e,t.setTextAlign(e)},makeImage:function(t){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(i,a){try{var o=e[i](a),s=o.value}catch(t){return void n(t)}if(!o.done)return Promise.resolve(s).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function n(){var r,i,a,o,s,c,f,u,h,l,m;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(r=t.width,i=void 0===r?0:r,a=t.height,o=void 0===a?0:a,s=t.bgColor,c=void 0===s?"#ffffff":s,f=t.images,u=void 0===f?[]:f,h=t.words,l=void 0===h?[]:h,i&&o&&(u.length||l.length)){n.next=3;break}return n.abrupt("return");case 3:return e.page.setData({_showMakeImageCanvas:!0,_makeImageCanvasWidth:i,_makeImageCanvasHeight:o}),m=wx.createCanvasContext("make-image-canvas"),n.next=7,e.downloadImages(u);case 7:return n.next=9,e.getImageSize(u);case 9:return m.rect(0,0,i,o),m.setFillStyle(c),m.fill(),u.forEach((function(t){t.tmpSrc&&(t.isCircle?(m.save(),m.beginPath(),m.arc(t.left+t.width/2,t.top+t.height/2,t.width/2-2,0,2*Math.PI),m.closePath(),m.setStrokeStyle("#fff"),m.fillStyle="#fff",m.stroke(),m.clip(),m.drawImage(t.tmpSrc,t.left,t.top,t.width,t.height),m.restore()):m.drawImage(t.tmpSrc,t.left,t.top,t.width,t.height))})),l.forEach((function(t){m.setTextBaseline("top"),m.font=(t.fontStyle||"normal")+" "+(t.fontWeight||"400")+" "+(t.size||24)+"px "+(t.fontFamily||"auto"),m.setFontSize(t.size||24),m.setFillStyle(t.color||"#000000"),e.setTextAlign(m,t.textAlign||"left"),m.fillText(t.words,t.left,t.top,t.maxWidth)})),n.abrupt("return",new Promise((function(t){m.draw(!1,(function(){setTimeout((function(){wx.canvasToTempFilePath({x:0,y:0,width:i,height:o,destWidth:i,destHeight:o,canvasId:"make-image-canvas",success:function(e){console.log(e.tempFilePath),t(e.tempFilePath)}})}),300)}))})));case 15:case"end":return n.stop()}}),n,e)})))()}})}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/randomAvatars.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(){var e=c.length;return Math.floor(1e3*Math.random())%e}Object.defineProperty(exports,"__esModule",{value:!0});var t=["https://p0.meituan.net/scarlett/737a5f21dd887f82730a7b70b21cd2bf86399.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8d96f2ee8949531ce00a4cc60c09442c172694.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/05438c1eab16b2180270b289f81e433028874.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/df00f7508da07f8dfa76177d332d71bc116488.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/d3614cfaf13406a606fd2dedb8f98a00151227.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/2f35eea307dddd933444ca731b279b6656774.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/3f1e02982b05988cf2fd2d5fe4d86626293729.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/a01bc7a281c9a0d1b1e3c42ed4d8357f119467.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/1eaebf3518ace7fde3e02ff07c5c4ef3133142.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8999cf2b7ab09cb827c1ea522265679c85818.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/5c4b1a9e407685c47fc4d6a606f53f44205140.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/0be8a3d6b00696f32c826533bf8dab4d74785.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/64dc5609fc6a7641f6e8a837a37df0ad171400.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2fcb72ed2234ada1b80ff503dd0be14972463.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/8f9f830e32392b445ff2a387d40882a027086.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/9eee1dc069aac46e1b016bc918bfc39163752.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/642b51c98120e921c792198ef2179ef4125393.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/fa6ed3de0f8a0da61b46b684d8376f6965844.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/ac836e70d0f0623ee17f803b62a63611302413.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8d34e181aa60d54f4dc2a51a1c1641e392592.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2d4fa2da3f9ff7cbd03e16963564b8f189620.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/77867e1a4f922bd564c5b1a5e2512ae631389.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/f244fdff7b4aea10ac4a9f28624b47a391070.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/c541c50ba192d6cd26f0739e9ec2101d122344.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/53c4d4dce359141b3da368a40b536ffd121874.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/537febfcab249d5be027c0c33384f8f743581.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/62cb390fda0cad6288a61e81283eea6743814.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/1cc4e013e058781037f74cf81bb3289470654.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/0c2e121661b9b622c1fc924637d42cb668557.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/6c1377cb5aea8656e62b485e4bc94d0679858.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/2e15ad5d1a9bd35450999bfe5c0cb09b39442.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/b64d762f2ce443c54fe9685659c37eca134372.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/3a337656d47e1df9b8826db9697aef3081382.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/65e0982e9607711d7a65ec17f18688f476663.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/4345545e5201a6138eeb6bf7570fa6c8161187.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/80104ae626342bb123dc21c4efdfe3c0117784.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/38a6c137e9884fc2195dbce80caa570968734.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/f134229de77356d79e5c2265ddcc0d33103152.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/da0e9257e5d818eeb8fcc6ce37cf1cda118447.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/b18126ebed9e68b0f681110f77c5b40f108656.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/a08ab1e44dbe3c9aa201a1a8b7efc90397773.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/a0a495f3195beee0e7a80dd93746b6b496637.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/74a9676b306548e5ed5698376210073095887.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/7deab06bce2a3f8d21ea140beb26dd4d168502.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/51214aeb3a115ab06b1e4cb256ab3896110315.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/eec0cff337d2e11315e22a7855f195e894710.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/688360ecf55933815f1d1661224931cd66707.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/116e0a74f060c030c42bf35c3c3374d3115578.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/8bec73d853f94e0bc6e4fbaa73be83fe192823.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/5bd7c9a1ea2e3771c712b6d679e883a056888.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/03570e6a7fb5840b7ea24ed7fa538aff53551.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/33dc5a580dede30965c781dfc432c8d543987.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2775c57bb4bfe08213d2a390c2b728cd99381.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/298e6b9bed93b39e1357af7dfd1bcc4261036.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/298e6b9bed93b39e1357af7dfd1bcc4261036.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/601b0621669677cff2826d25e64e448a53648.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/9c1a5b58bd4cf2d01fb16d4363db28c249299.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/ff238e883074bb5e272ef1ea1891e282154521.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/423e6fc282bcc6bf09a0266290ce70b385229.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/2b7df8f35c96d7a4535ef548ff53036a176895.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/ff10e740168cecd7a740d3d11b8f996e56420.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/0f1c7a808c3f9cd6f8bd43c5e35ec785126828.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/70d56c7ea24419b7d62af8d2b7eca57144775.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/4bc1c75318bf23cda0e487ef69b4e1a075725.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/c9aa3af944c49612446b3b3ed0ca54b990235.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/879ed63c954f01bc2933218c7b8f133a64428.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/e40e0d7300a42ecb0323891bc4e6e12769203.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/0d61b755efb9470f897c23526503c1e571368.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/31da0fa271e74d77f27260c0a56865a644483.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/fbeeb7cc2673d979812b70e9679eafe5170575.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/3b3df5f3b45d071f41e2b43c2ce0c0be84141.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/f10f58c98c7d9a32b6a81a21fecbb2b182533.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/6f9ddfc1108bfc7595a50c0a05641033100109.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/c39dfa80739196808a59c6b3395722bc67894.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/97e278172600dda926e15e3afe0fd1b972428.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/8065c8315e2ad59e19b6168a429c897f126306.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/0fbaa0142653287baebf6e2d2b89ace692987.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/5c98764df0d5738d421562299308c087153424.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/b096474fbed6c59b435ea4653b303a3f72296.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/45c1dd72029f76c490290ba98d1bc43543469.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/16c741bbee75af8a9cafafda8b060e9e104698.jpg@120w_120h_1c_1e","https://p1.meituan.net/scarlett/a98beee07c48dcbb56174b1e98fee9f3111171.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/872dae85e341832e591e8afb47e7591d106848.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/ae832ae556aee9d67a36b624b9106e09116042.jpg@120w_120h_1c_1e","https://p0.meituan.net/scarlett/4368b783eeb0d5ba739ed16867f6bf9387481.jpg@120w_120h_1c_1e"],c=t.slice(0);exports.resetAvatars=function(){c=t.slice(0)},exports.randomAvatars=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:3;return new Array(t).fill(0).map((function(){var t=e(),a=c[t];return c.splice(t,1),a}))}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/randomAvatars.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/scripts/bindPhoneNumber.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../../../../scripts/store")),n=e(require("../../../../scripts/user")),r=getApp();module.exports={getUserPhoneNumber:function(){r.checkMobileIsValid(),this.setData({userPhoneNumber:r.$user.mobile})},getPhoneNumber:function(e,t,r){var s=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(s,o){try{var a=t[s](o),u=a.value}catch(e){return void n(e)}if(!a.done)return Promise.resolve(u).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(u)}("next")}))}}(regeneratorRuntime.mark((function o(){var a;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:a=s,-1===e.detail.errMsg.indexOf("fail user deny")&&-1===e.detail.errMsg.indexOf("cancel to confirm login")||(s.getWXPhoneNumberCancel&&s.getWXPhoneNumberCancel(),s.setStoreAsync("resetPhoneNumDate",(new Date).getTime()+864e5).then(a.getStoreAsync("resetPhoneNumDate").then((function(e){a.setData({resetPhoneNumDate:e})}))),!r&&t(e),r&&a.toast("请授权手机号")),-1===e.detail.errMsg.indexOf("fail cancel")&&-1===e.detail.errMsg.indexOf("fail user cancel bind")&&-1===e.detail.errMsg.indexOf("fail:cancel to bind phone")&&-1===e.detail.errMsg.indexOf("fail:user cancel")||(s.setStoreAsync("resetPhoneNumDate",(new Date).getTime()+864e5).then(a.getStoreAsync("resetPhoneNumDate").then((function(e){a.setData({resetPhoneNumDate:e})}))),!r&&t(e),r&&a.toast("请授权手机号")),-1!==e.detail.errMsg.indexOf("ok")&&(s.getWXPhoneNumberSuccess&&s.getWXPhoneNumberSuccess(),n.default.bindPhoneNumber(e).then((function(n){var o=n.success,a=n.mobile,u=n.message,i=(new Date).getTime()+864e5;s.setStoreAsync("resetPhoneNumDate",i),s.setData({resetPhoneNumDate:i});var c=o;if(c&&s.setData({userPhoneNumber:a}),r||c||t(e,!1,a),!r&&c&&t(e,!0,a),r&&c&&t(e,!0,a),r&&!c){var f=u||"绑定手机号失败请重新授权绑定";s.toast(f)}})).catch((function(){})));case 4:case"end":return o.stop()}}),o,s)})))()},setStoreAsync:function(e,t){return new Promise((function(n){wx.setStorage({key:e,data:t,success:function(e){n()}})}))},getStoreAsync:function(e){return new Promise((function(t){wx.getStorage({key:e,success:function(e){t(e.data)}})}))},resetBindPhoneNumberDate:function(){var e=t.default.get("resetPhoneNumDate")||0;(new Date).getTime()>=e?(t.default.set("resetPhoneNumDate",null),this.setData({resetPhoneNumDate:null})):this.setData({resetPhoneNumDate:e})},toast:function(e){wx.showToast({title:e,icon:"none"}),setTimeout((function(){wx.hideToast()}),1e3)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/scripts/bindPhoneNumber.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/scripts/enums.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.pageEnums={TICKETSTRATEGY:"ticket-strategy"},exports.BUTTONSTATUS={PRESALE:2,ONSALE:3,SELLOUTPRE:4,SELLOUT:5},exports.typeMapToText={1:"早鸟",2:"折扣",3:"套票",4:"满折",5:"满减",6:"满减"},exports.DEGRADETYPE={STRATEGY:1,RECOMMEND:2,DERIVATION:3,COMMENT:4,POPUP:5,FAVOR:6,CALPRICE:7}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/scripts/enums.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/scripts/error.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={errorModal:function(r){var o=getApp().pages();wx.showModal({content:r||"项目不存在或已下架",showCancel:!1,confirmText:o.length>1?"返回":"更多精彩",success:function(r){r.confirm&&(o.length?wx.switchTab({url:"/pages/show/index/index"}):wx.navigateBack())}})},errorHandler:function(r,o){var n={noError:function(){},loadExpiredError:function(){this.errorModal()},loadUnknownError:function(){this.errorModal("系统君刚刚走神了～稍后再试试")},loadNetworkError:function(){},loadCrowded:function(){},limitRefresh:function(){},reactionServerError:function(r){this.toast(r)},reactionNetworkError:function(r){this.toast(r)},zonestRefresh:function(){}}[r];n?n.call(this,o):console.log('corresponding error handler is not exist, please define appropiate handler in "errorHandler"!')}}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/scripts/error.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/scripts/time.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../scripts/utils"),n=(e=t)&&e.__esModule?e:{default:e},a={formatOnSaleTime:function(e){var t=new Date(e),n=t.getMonth()+1,a=t.getDate(),r=t.getHours(),u=t.getMinutes(),i=t.getSeconds(),s=r>9?r:"0"+r,o=u>9?u:"0"+u,f=i>9?i:"0"+i;return{onSaleTime:n+"月"+a+"日 "+s+":"+o+":"+f,onSaleTimeInfo:{yearText:t.getFullYear(),monthText:n,dayText:a,hourText:s,minuteText:o,secondText:f}}},fomatRemainText:function(e,t,n){var a=n-(t-e);return this.fomatLeftTime(a)},getRemainTime:function(e,t,n){return n-(t-e)},getRemainDays:function(e){return parseInt(e/1e3/60/60/24,10)},getRemainHours:function(e){return parseInt(e/1e3/60/60%24,10)},getRemainMinutes:function(e){return parseInt(e/1e3/60%60,10)},getRemainSeconds:function(e){return parseInt(e/1e3%60,10)},fomatLeftTime:function(e){return{allHours:e/1e3/60/60,leftDays:this._pad(parseInt(e/1e3/60/60/24,10)),leftHours:this._pad(parseInt(e/1e3/60/60%24,10)),leftMinutes:this._pad(parseInt(e/1e3/60%60,10)),leftSeconds:this._pad(parseInt(e/1e3%60,10))}},calculateLeftDays:function(e,t){var a=n.default.formatDate(new Date(e),"yyyy/MM/dd"),r=n.default.formatDate(new Date(t),"yyyy/MM/dd");return(Date.parse(a)-Date.parse(r))/864e5},_pad:function(e){return(e=+e)<10&&e>=0?"0"+e:e}};module.exports=a}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/scripts/time.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/scripts/update.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(){a&&o&&wx.showModal({title:"更新提示",content:"新版本已经准备好，是否重启应用？",success:function(e){e.confirm?a.applyUpdate():wx.navigateBack()}})}function t(e,t){try{return/(\d+)\.(\d+)\.(\d+)$/.exec(e).slice(1,4).map((function(e,t){return+e*Math.pow(10,5*(2-t))})).reduce((function(e,t){return e+t}))</(\d+)\.(\d+)\.(\d+)$/.exec(t).slice(1,4).map((function(e,t){return+e*Math.pow(10,5*(2-t))})).reduce((function(e,t){return e+t}))}catch(e){return!1}}var n,r=(n=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(o,a){try{var c=t[o](a),u=c.value}catch(e){return void n(e)}if(!c.done)return Promise.resolve(u).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(u)}("next")}))}}(regeneratorRuntime.mark((function n(){var r,c,u,i,s;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(n.prev=0,!wx||wx.getUpdateManager){n.next=3;break}return n.abrupt("return");case 3:if(r=getApp(),c=/(^wallet-v)(.*)/g.exec(r.version).pop(),u=r.store.get("show-forceUpdate")){n.next=13;break}return n.next=9,r.request().get("/maoyansh/myshow/ajax/config/maoyan-show-m-web.frontEnd.config.forceUpdate").host().end().then((function(e){return e.body}));case 9:i=n.sent,s=i.data,u=JSON.parse(s||""),r.store.set("show-forceUpdate",u,{expires:600});case 13:if(u){n.next=15;break}return n.abrupt("return");case 15:u.open&&t(c,u.version)&&(a&&o?e():wx.showModal({title:"温馨提示",content:"为了保障你的购票体验，请更新至最新版",success:function(t){t.confirm?(a=wx.getUpdateManager())&&a.onUpdateReady((function(){o=!0,e()})):wx.navigateBack()}})),n.next=20;break;case 18:n.prev=18,n.t0=n.catch(0);case 20:case"end":return n.stop()}}),n,this,[[0,18]])}))),function(){return n.apply(this,arguments)}),o=!1,a=void 0;module.exports=r}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/scripts/update.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/uimixins/ad.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={methods:{navigateByAdSetting:function(){var e=this.data.performanceInfo.projectServing;if(e){var i=e.servingType,t=e.servingURL;if(1===i){var a="/pages/show/detail/index?id="+t;this.leavePageTo(a)}else if(2===i){var n=t;t.indexOf("http")>-1&&(n=this.jumpToWebview(t)),this.leavePageTo(n)}}}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/uimixins/ad.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/uimixins/anchor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t={data:{anchorStatus:[],showAnchor:!1,selectedAnchor:"other",anchorchanging:!1,anchorAnimationData:{},anchorOpacity:0,isShowDetail:!1,isShowBrightPoint:!1,isShowVideoList:!1,isShowStageList:!1,isShowVideoListComponent:!1,isShowMusicListComponent:!1,isShowDetailComponent:!1,isShowComment:!0,isShowNoteComponent:!1,isShowRecommand:!1,componentIds:{detail:"xiangqingText",ticketNotes:"goupiaoText",light:"lightComponent",vedio:"vedioList",music:"musicList",recommand:"recommandComponent",comment:"comment"},componentInPage:[],componentReady:[],excutedTaskCount:0,successedTask:0,rectTaskSuccess:!1,getRectErr:!1,getRecommandRectSuccess:!1,getDetailRectSuccess:!1,getNoticeRectSuccess:!1,getCommentRectSuccess:!1,getScrollViewTopSuccess:!1,detailRect:{},noticeRect:{},commentRect:{},recommandRect:{},topPositionExtra:50,scrollViewTop:0},methods:{initAnchorAnimation:function(){var t=wx.createAnimation({duration:200,timingFunction:"linear"});this.anchorAnimation=t},showAnchorAnimate:function(){var t=this;wx.createSelectorQuery().select("#customNavigtaion").boundingClientRect((function(o){var e=o.height;t.anchorAnimation.top(e).opacity(1).step(),t.setData({anchorAnimationData:t.anchorAnimation.export()})})).exec()},hideAnchorAnimate:function(){this.anchorAnimation.top("-80px").opacity(0).step(),this.setData({anchorAnimationData:this.anchorAnimation.export()})},getIsShowBrightPoint:function(t){return t.length>0},getIsShowVideoList:function(t){return t.length>0},getIsShowStageList:function(t){return t.length>0},getIsShowVideoListComponent:function(t,o){return!(!t&&!o)},getIsShowMusicListComponent:function(t){return t&&t.length>=3},getIsShowDetailComponent:function(){return!0},getIsShowDetail:function(t,o,e,n){return n||o||t||e},getIsShowNotesComponent:function(t){return!(!t||!t.ticketNotes)},getIsShowRecommand:function(t,o){return t&&!t.salesWay&&o&&o.length>0},getWhatComponentIsInPage:function(t,o,e){var n=this.data.componentIds,c=[],i=t.isShowDetail,s=t.isShowVideoListComponent,a=t.isShowBrightPoint,r=t.isShowDetailComponent,h=t.isShowMusicListComponent,m=t.isShowComment,u=o.isShowNoteComponent,l=e.isShowRecommand;return i&&(a&&c.push(n.light),s&&c.push(n.vedio),h&&c.push(n.music),r&&c.push(n.detail)),u&&c.push(n.ticketNotes),l&&c.push(n.recommand),m&&c.push(n.comment),c},getAnchorStatus:function(t,o,e,n){var c=[];return t&&c.push({text:"演出介绍",id:"project-detail"}),n&&c.push({text:"评价",id:"project-comment"}),o&&c.push({text:"购票须知",id:"project-notes"}),e&&c.push({text:"推荐",id:"project-recommand"}),c},getIsShowAnchor:function(t){return t.length>1},getIsShowComment:function(){var t=this.data.commentInfo;return t.scoreStatus&&t.userComments&&t.userComments.commentList||t.queryComments&&t.queryComments.commentList},onComponentReady:function(t){var o=t.detail;this.recordReadyComponentAndGetRect(o)},recordReadyComponentAndGetRect:function(t){var o=this,e=this.data.componentReady,n=[].concat(function(t){if(Array.isArray(t)){for(var o=0,e=Array(t.length);o<t.length;o++)e[o]=t[o];return e}return Array.from(t)}(e));n.push(t);var c=this;this.setData({componentReady:n},(function(){var t=c.data.componentInPage;n.length===t.length&&(o.getRectTimeout=setTimeout((function(){c.getComponentRect(!0)}),1e3))}))},clearGetComponentRectTimeout:function(){this.getRectTimeout&&clearTimeout(this.getRectTimeout)},getComponentRect:function(t){var o=this,e=this.data,n=e.showAnchor,c=e.anchorStatus,i=this;n&&(this.getScrollViewTop(),c.forEach((function(e){var n=e.id,c="#"+n;try{wx.createSelectorQuery().select(c).boundingClientRect((function(e){e&&("project-detail"===n&&o.setData({detailRect:e,getDetailRectSuccess:!0,isNeedMoreInDetail:e.height>1448},(function(){t&&i.getRectTask({count:1,success:1})})),"project-comment"===n&&o.setData({commentRect:e,getCommentRectSuccess:!0},(function(){t&&i.getRectTask({count:1,success:1})})),"project-notes"===n&&o.setData({noticeRect:e,getNoticeRectSuccess:!0,isNeedMoreInNotes:e.height>400},(function(){t&&i.getRectTask({count:1,success:1})})),"project-recommand"===n&&o.setData({recommandRect:e,getRecommandRectSuccess:!0},(function(){t&&i.getRectTask({count:1,success:1})})))})).exec()}catch(t){o.setData({getRectErr:!0})}})))},getRectTask:function(t){var o=t.count,e=t.success,n=this.data,c=n.excutedTaskCount,i=n.anchorStatus,s=n.successedTask;c+o===i.length&&s+e===i.length&&this.setData({rectTaskSuccess:!0}),this.setData({excutedTaskCount:c+o,successedTask:s+e})},getScrollViewTop:function(){var t=this;wx.createSelectorQuery().select("#scroll-view").boundingClientRect((function(o){if(o){var e=o.top;t.setData({getScrollViewTopSuccess:!0,scrollViewTop:e})}})).exec()},onAnchorClick:function(t){var o=this,e=this.data,n=e.anchorOpacity,c=e.showAnchor,i=e.getRectErr,s=e.getScrollViewTopSuccess;if(0!==n&&c&&!i&&s){var a=t.detail;this.changeAnchor(a),this.setData({anchorchanging:!0},(function(){o.scrollToViewFn(a)}))}},scrollToViewFn:function(t){var o=this.data.topPositionExtra,e=this.data.scrollViewTop;if("project-recommand"===t){var n=this.data.recommandRect.top;if(n){var c=n-o-e;wx.pageScrollTo({scrollTop:c})}}if("project-detail"===t){var i=this.data.detailRect.top;if(i){var s=i-o-e;wx.pageScrollTo({scrollTop:s})}}if("project-notes"===t){var a=this.data.noticeRect.top;if(a){var r=a-o-e;wx.pageScrollTo({scrollTop:r})}}if("project-comment"===t){var h=this.data.commentRect.top;if(h){var m=h-o-e;wx.pageScrollTo({scrollTop:m})}}},anchorChangeOnScroll:function(t){var o=this;if(this.data.anchorchanging)return o.toggleAnchorByScrollTop(t),void this.setData({anchorchanging:!1});o.scrollTaskTimer&&(clearTimeout(o.scrollTaskTimer),o.scrollTaskTimer=null),o.scrollTaskTimer=setTimeout((function(){o.toggleAnchorByScrollTop(t),o.setSelectedAnchorByScrollTop(t)}),51)},clearScrollTaskTimer:function(){this.scrollTaskTimer&&clearTimeout(this.scrollTaskTimer)},toggleAnchorByScrollTop:function(t){var o=this.data,e=o.getRectErr,n=o.showAnchor,c=o.rectTaskSuccess,i=o.getScrollViewTopSuccess;if(!e&&n&&c&&i){var s=void 0;t<300?(s=t/300,1===this.data.anchorOpacity&&this.hideAnchorAnimate()):(s=1,1!==this.data.anchorOpacity&&this.showAnchorAnimate()),this.setData({anchorOpacity:s})}},setSelectedAnchorByScrollTop:function(t){var o=this.data,e=o.topPositionExtra,n=o.recommandRect,c=o.detailRect,i=o.noticeRect,s=o.commentRect,a=o.getRectErr,r=o.getRecommandRectSuccess,h=o.getDetailRectSuccess,m=o.getNoticeRectSuccess,u=o.getCommentRectSuccess,l=o.showAnchor,p=o.rectTaskSuccess,d=o.getScrollViewTopSuccess,g=o.scrollViewTop;if(!a&&l&&p&&d){var S=void 0,w=void 0,f=void 0,T=void 0,R=void 0,v=void 0,C=void 0,A=void 0,I=[],D=[];h&&(f=Math.floor(c.top),T=Math.floor(c.bottom),I.push({top:f,bottom:T}),D.push("project-detail")),m&&(R=Math.floor(i.top),v=Math.floor(i.bottom),I.push({top:R,bottom:v}),D.push("project-notes")),r&&(S=Math.floor(n.top),w=Math.floor(n.bottom),I.push({top:S,bottom:w}),D.push("project-recommand")),u&&(C=Math.floor(s.top),A=Math.floor(s.bottom),I.push({top:C,bottom:A}),D.push("project-comment"));for(var x=[],y=0;y<I.length-1;y++){var k=I[y],L=I[y+1];x.push({top:k.bottom,bottom:L.top})}var V=e+g,j=I.findIndex((function(o){return t>=o.top-V&&t<=o.bottom-V})),M=-1!==j,N=x.findIndex((function(o){return t>o.top-V&&t<o.bottom-V})),b=-1!==N;if(M){var P=D[j];this.changeAnchor(P)}else if(b){var B=D[N+1];this.changeAnchor(B)}else{var E=this.data.anchorStatus[0].id,O=void 0;"project-recommand"===E&&(O=S-V),"project-detail"===E&&(O=f-V),"project-notes"===E&&(O=R-V),O>t&&this.changeAnchor(E)}}},changeAnchor:function(t){this.data.selectedAnchor!==t&&this.setData({selectedAnchor:t})},anchorLoad:function(t,o,e,n,c,i,s){var a=this.getIsShowBrightPoint(t),r=this.getIsShowVideoList(o),h=this.getIsShowStageList(e),m=this.getIsShowVideoListComponent(r,h),u=this.getIsShowMusicListComponent(n),l=this.getIsShowDetailComponent(),p=this.getIsShowDetail(a,m,u,l),d=this.getIsShowNotesComponent(c),g=this.getIsShowRecommand(s,i),S=this.getIsShowComment(),w=this.getWhatComponentIsInPage({isShowDetail:p,isShowVideoListComponent:m,isShowBrightPoint:a,isShowMusicListComponent:u,isShowDetailComponent:l,isShowComment:S},{isShowNoteComponent:d},{isShowRecommand:g}),f=this.getAnchorStatus(p,d,g,S),T=this.getIsShowAnchor(f);this.initAnchorAnimation();var R=f[0].id;this.setData({isShowBrightPoint:a,isShowVideoList:r,isShowStageList:h,isShowVideoListComponent:m,isShowMusicListComponent:u,isShowDetailComponent:l,isShowDetail:p,isShowNoteComponent:d,isShowRecommand:g,componentInPage:w,anchorStatus:f,showAnchor:T,selectedAnchor:R})},anchorUnload:function(){this.clearGetComponentRectTimeout(),this.clearScrollTaskTimer()}}};module.exports=t}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/uimixins/anchor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/uimixins/fbfg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function i(a,r){try{var o=e[a](r),s=o.value}catch(t){return void n(t)}if(!o.done)return Promise.resolve(s).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(s)}("next")}))}}var e,n=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},i=require("../scripts/time"),a=(e=i)&&e.__esModule?e:{default:e},r={data:{isFirstBuyFirstGetProject:!1,firstBuyTimeInfo:{onSaleTime:null,onSaleTimeEnd:null},firstGetTimeInfo:{onSaleTime:null,onSaleTimeEnd:null},fbfgActivityTimeInfo:{fbfgActivityStartTime:null,fbfgActivityEndTime:null},firstGetPermission:!1,fbfgRoundId:"",fbfgJoin:!1,fbfgGuide:[],fbfgRule:"",fbfgGroup:!1},methods:{setAsFirstBuyFirstGetProject:function(t){if(7===t||8===t||9===t||10===t||11===t||12===t)return!0},getFirstBuyTimeInfo:function(t){return{onSaleTime:t.prePayStartTime,onSaleTimeEnd:t.prePayEndTime}},getFirstGetTimeInfo:function(t){return{onSaleTime:t.countdownTime,onSaleTimeEnd:t.preBuyEndTime}},getActivityTimeInfo:function(t){var e=t.preBuyStartTime,n=t.preBuyEndTime,i=void 0,r=void 0;return e&&(i=a.default.formatOnSaleTime(e)),n&&(r=a.default.formatOnSaleTime(n)),{fbfgActivityStartTime:e,fbfgActivityEndTime:n,preBuyStartTimeFormatted:i,preBuyEndTimeFormatted:r}},getFirstGetPermissionStatus:function(t){return t.pay||!1},getRoundId:function(t){return t.roundId},getJoin:function(t){return t.join},getFbfgGuide:function(t){return t.prepayCopyWriteVOList},getFbfgRule:function(t){return t.detailCopyWrite},getFbfgGroup:function(t){return t.group},caculateFirstBuyFirstGetStatus:function(t,e){var n=t.saleStatus,i=t.onSaleStatus,a=e.firstGetPermission,r=e.firstGetTimeInfo,o=e.join,s=e.group,u=void 0;if(7===n)return{btnText:u="预约抢票",reaction:"showRemindModal",btnType:"yuyuexianfu"};if(8===n){var f=void 0;return 1===i?(u="立即购票",f="xianfujinxing_lijigoupiao"):(u="立即预订",f="xianfujinxing_lijiyuding"),{btnText:u,reaction:"jumpToSelectTicketsPage",btnType:f}}if(9===n){var c=this.data.isLogin,l=e.firstGetPermission;return c?l?{btnText:u="先付结束，等待抢座",reaction:"noop",btnType:"xianfujieshu_daiqiangzuo_login_hasPermission"}:{btnText:u="先付结束，预约抢票",reaction:"showRemindModal",btnType:"xianfujieshu_daiqiangzuo_login_noPermission"}:{btnText:u="先付结束，预约抢票",reaction:"noop",btnType:"xianfujieshu_shijiandaiding_nologin"}}if(12===n)return{btnText:u="先付先抢结束，预约抢票",reaction:"showRemindModal",btnType:"xianqiangjieshu"};var g=this.data.isLogin;return g&&a?o?{btnText:u="立即抢座",reaction:"reactionAccordingFirstBuyCounts",btnType:"xianqiang_lijiqiangzuo"}:r.onSaleTime?{btnText:u="先付结束，等待抢座",reaction:"noop",btnType:"xianqiang_bunengqiang_youdaojishi"}:s?{btnText:u="已完成抢座",reaction:"noop",btnType:"xianqiang_yiwanchengqiangzuo"}:{btnText:u="先付结束，等待抢座",reaction:"noop",btnType:"xianqiang_bunengqiang_meidaojishi"}:g?10===n?{btnText:u="先付结束，预约抢票",reaction:"showRemindModal",btnType:"xianqiangkaishiqian_login_nopermission"}:11===n?{btnText:u="无先付先抢资格，可预约抢票",reaction:"showRemindModal",btnType:"xianqiangjinxingzhong_login_nopermission"}:void 0:{btnText:u="先付结束,预约抢票",reaction:"noop",btnType:"xianqiang_meiyoudenglu"}},setFirstBuyCountDown:function(t,e){var n=this,i=e.onSaleTime,a=e.onSaleTimeEnd,r=this;if((7===t||8===t)&&i&&a){var o=this.data.mistiming;this.clearFirstBuyCountDown();var s=setInterval((function(){var t=(new Date).getTime(),e=t-o,s=r.data.saleStatus;if(e>i&&e<a&&7===s){var u={saleStatus:8,onSaleStatus:r.data.beforeSaleStatus.onSaleStatus},f=r.caculateFirstBuyFirstGetStatus(u,{}),c=f.btnText,l=f.btnType,g=f.reaction;r.setData({btnText:c,btnType:l,reaction:g,saleStatus:8})}if(e>=a){var d={saleStatus:9,onSaleStatus:r.data.beforeSaleStatus.onSaleStatus},b=r.data,T={firstGetPermission:b.firstGetPermission,firstGetTimeInfo:b.firstGetTimeInfo,join:b.fbfgJoin,group:b.fbfgGroup},p=r.caculateFirstBuyFirstGetStatus(d,T),m=p.btnText,y=p.btnType,S=p.reaction;clearInterval(n.firstBuyInterval),r.setData({btnText:m,btnType:y,reaction:S,saleStatus:9})}r.setData({currentTime:t,nowTime:e})}),50);this.firstBuyInterval=s}},setFirstGetCountDown:function(t,e,n){var i=this,a=e.onSaleTime,r=e.onSaleTimeEnd,o=this;if(10===t||11===t){var s=this.data.mistiming,u=void 0;"xianqiang_lijiqiangzuo"!==n&&"xianqiang_yiwanchengqiangzuo"!==n&&"xianqiang_bunengqiang_meidaojishi"!==n&&"xianqiang_meiyoudenglu"!==n&&"xianqiangjinxingzhong_login_nopermission"!==n||(this.clearFirstGetCountDown(),u=setInterval((function(){var t=(new Date).getTime(),e=t-s;if(e>=r){var n={saleStatus:12,onSaleStatus:o.data.beforeSaleStatus.onSaleStatus},a=o.caculateFirstBuyFirstGetStatus(n,{}),u=a.btnText,f=a.btnType,c=a.reaction;clearInterval(i.firstGetInterval),o.setData({btnText:u,btnType:f,reaction:c,saleStatus:12})}o.setData({currentTime:t,nowTime:e})}),50)),"xianqiang_bunengqiang_youdaojishi"===n&&(this.clearFirstGetCountDown(),u=setInterval((function(){var t=(new Date).getTime(),n=t-s;if(n>a&&n<r&&"xianqiang_bunengqiang_youdaojishi"===i.data.btnType){var u=o.data,f=u.firstGetPermission,c=u.fbfgGroup,l={saleStatus:11,onSaleStatus:i.data.beforeSaleStatus.onSaleStatus},g={firstGetPermission:f,firstGetTimeInfo:e,join:!0,group:c},d=o.caculateFirstBuyFirstGetStatus(l,g),b=d.btnText,T=d.btnType,p=d.reaction;o.setData({btnText:b,btnType:T,reaction:p,saleStatus:11})}if(n>=r){var m={saleStatus:12,onSaleStatus:i.data.beforeSaleStatus.onSaleStatus},y=o.caculateFirstBuyFirstGetStatus(m,{}),S=y.btnText,h=y.btnType,x=y.reaction;clearInterval(i.firstGetInterval),o.setData({btnText:S,btnType:h,reaction:x,saleStatus:12})}o.setData({currentTime:t,nowTime:n})}),50)),"xianqiangkaishiqian_login_nopermission"===n&&(this.clearFirstGetCountDown(),u=setInterval((function(){var t=(new Date).getTime(),n=t-s;if(n>i.data.fbfgActivityTimeInfo.fbfgActivityStartTime&&n<r&&10===i.data.saleStatus){var a=o.data,u=a.firstGetPermission,f=a.fbfgJoin,c=a.fbfgGroup,l={firstGetPermission:u,firstGetTimeInfo:e,join:f,group:c},g=o.caculateFirstBuyFirstGetStatus({saleStatus:11},l),d=g.btnText,b=g.btnType,T=g.reaction;o.setData({btnText:d,btnType:b,reaction:T,saleStatus:11})}if(n>=r){var p=o.caculateFirstBuyFirstGetStatus({saleStatus:12},{}),m=p.btnText,y=p.btnType,S=p.reaction;clearInterval(i.firstGetInterval),o.setData({btnText:m,btnType:y,reaction:S,saleStatus:12})}o.setData({currentTime:t,nowTime:n})}),50)),this.firstGetInterval=u}},clearFirstBuyCountDown:function(){this.firstBuyInterval&&clearInterval(this.firstBuyInterval)},clearFirstGetCountDown:function(){this.firstGetInterval&&clearInterval(this.firstGetInterval)},reactionAccordingFirstBuyCounts:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,a,r,o,s,u,f,c,l,g,d,b,T,p,m,y,S,h,x,v,G,F,I,w,j,B,q,D,_,P,k,R,A;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=getApp(),a=e.data,r=a.id,o=a.fbfgRoundId,s={performanceId:r,roundId:o},t.next=5,i.request().post("/myshow/ajax/tx/prepay/getAuthor").host("showApi").header("content-type","application/json").query({token:i.$user.token,sellChannel:7}).send(n({},s)).end();case 5:if(u=t.sent,f=u.body,c=f.code,f.msg,l=f.data,t.prev=10,200!==c){t.next=48;break}if(g=l.isPay,d=l.countDownTime,b=l.join,T=l.group,p=g,y=T,!(m=b)){t.next=35;break}return t.next=19,e.getFirstBuyRecords();case 19:if(S=t.sent,h=e.data.mistiming,x=S.filter((function(t){return(new Date).getTime()-h>t.joinTime&&0===t.seatSelectionType})),v=void 0,1!==x.length){t.next=31;break}return G=x[0],F={buyTicketId:G.projectTicketId,buyTicketNum:G.buyQuantity,buyOrderId:G.orderId},t.next=28,e.reactionAccordingAreaInfo(G.projectShowId,F);case 28:v=t.sent,t.next=32;break;case 31:v=e.goFirstBuyOrderListPage();case 32:return t.abrupt("return",v);case 35:return(I=n({},e.data.firstGetTimeInfo)).onSaleTime=d||null,w=e.data,j=w.saleStatus,B=w.beforeSaleStatus,q=B.onSaleStatus,D={saleStatus:j,onSaleStatus:q},_={firstGetPermission:p,firstGetTimeInfo:I,join:m,group:y},P=e.caculateFirstBuyFirstGetStatus(D,_),k=P.btnText,R=P.reaction,A=P.btnType,e.clearFirstGetCountDown(),e.setFirstGetCountDown(j,I,A),e.setData({btnText:k,reaction:R,btnType:A,firstGetTimeInfo:I,fbfgJoin:m,firstGetPermission:p,fbfgGroup:y}),t.abrupt("return",void 0);case 46:t.next=49;break;case 48:throw new Error("unlogin");case 49:t.next=55;break;case 51:return t.prev=51,t.t0=t.catch(10),"unlogin"===t.t0.message?e.toast("请先登录"):"server error"===t.t0.message||"request showinfo error"===t.t0.message?e.toast("网络错误"):e.toast("未知错误"),t.abrupt("return",void 0);case 55:case"end":return t.stop()}}),t,e,[[10,51]])})))()},refreshFirstGetStatus:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var i,a,r,o,s,u,f,c,l,g,d,b,T,p,m,y,S,h,x,v,G,F,I,w,j,B;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(10!==(i=e.data.saleStatus)&&11!==i){t.next=36;break}return t.prev=2,a=getApp(),r=e.data,o=r.id,s=r.fbfgRoundId,u={performanceId:o,roundId:s},t.next=8,a.request().post("/myshow/ajax/tx/prepay/getAuthor").host("showApi").header("content-type","application/json").query({token:a.$user.token,sellChannel:7}).send(n({},u)).end();case 8:if(f=t.sent,c=f.body,l=c.code,c.msg,g=c.data,200!==l){t.next=30;break}d=g.isPay,b=g.countDownTime,T=g.join,p=g.group,(m=n({},e.data.firstGetTimeInfo)).onSaleTime=b||null,y=d,S=T,h=p,x=e.data.beforeSaleStatus,v=x.onSaleStatus,G={saleStatus:i,onSaleStatus:v},F={firstGetPermission:y,firstGetTimeInfo:m,join:S,group:h},I=e.caculateFirstBuyFirstGetStatus(G,F),w=I.btnText,j=I.reaction,B=I.btnType,e.clearFirstGetCountDown(),e.setFirstGetCountDown(i,B),e.setData({btnText:w,reaction:j,btnType:B,firstGetPermission:y,firstGetTimeInfo:m,fbfgJoin:S,fbfgGroup:h}),t.next=31;break;case 30:throw new Error("unlogin");case 31:t.next=36;break;case 33:t.prev=33,t.t0=t.catch(2),"unlogin"===t.t0.message?e.toast("请先登录"):e.toast("未知错误");case 36:case"end":return t.stop()}}),t,e,[[2,33]])})))()},goFbFgRulesPage:function(){wx.navigateTo({url:"/pages/showsubs/fbfgrule/index"})},goFirstBuyOrderListPage:function(){var t=this.data,e=t.fbfgRoundId;return"/pages/showsubs/prepay-preselect/orderlist/index/index?projectId="+t.id+"&roundId="+e},fbfgLoad:function(t,e,n){var i=t.prepaySale,a=this.setAsFirstBuyFirstGetProject(e),r=this.getFirstBuyTimeInfo(i),o=this.getFirstGetTimeInfo(i),s=this.getActivityTimeInfo(i),u=this.getFirstGetPermissionStatus(i),f=this.getRoundId(i),c=this.getJoin(i),l=this.getFbfgGuide(i),g=this.getFbfgRule(i),d=this.getFbfgGroup(i),b={saleStatus:e,onSaleStatus:n.onSaleStatus},T={firstGetPermission:u,firstGetTimeInfo:o,join:c,group:d},p=this.caculateFirstBuyFirstGetStatus(b,T),m=p.btnText,y=p.reaction,S=p.btnType;this.setData({isFirstBuyFirstGetProject:a,firstBuyTimeInfo:r,firstGetTimeInfo:o,fbfgActivityTimeInfo:s,firstGetPermission:u,fbfgRoundId:f,fbfgJoin:c,fbfgGuide:l,fbfgRule:g,fbfgGroup:d}),this.setFirstBuyCountDown(e,r),this.setFirstGetCountDown(e,o,S);var h=getApp();return i.detailCopyWrite?h.set("fbfgrules",i.detailCopyWrite):h.remove("fbfgrules"),{btnText:m,reaction:y,btnType:S}},fbfgUnload:function(){this.clearFirstBuyCountDown(),this.clearFirstGetCountDown()},getFirstBuyRecords:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,i,a,r,o,s,u;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,i=n.id,a=n.fbfgRoundId,r=getApp(),t.next=4,r.request().get("/myshow/ajax/tx/prepay/getQueueInfo").host("showApi").query({sellChannel:7,projectId:i,roundId:a,token:r.$user.token}).end().then((function(t){return t.body}));case 4:if(o=t.sent,s=o.code,u=o.data,200!==s){t.next=8;break}return t.abrupt("return",u);case 8:throw new Error("unlogin");case 9:case"end":return t.stop()}}),t,e)})))()}}};module.exports=r}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/uimixins/fbfg.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/detail/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.detailScrollthrottle=function(e,t){function n(t){e.apply(t,u),r=Date.now(),o=null}var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=0,o=void 0,u=void 0,l=i.leading,a=void 0===l||l,s=i.trailing,c=void 0===s||s;return function(){for(var e=this,i=Date.now(),l=arguments.length,s=Array(l),v=0;v<l;v++)s[v]=arguments[v];if(!r&&a)u=s,n(this);else{u=s;var f=t-(i-r);f<=0?(o&&(clearTimeout(o),o=null),n(this)):c&&!o&&(o=setTimeout((function(){n(e)}),f))}}};exports.getMis=function(e){return new Date-e},exports.getNowTime=function(e,t){return e-t},exports.caculateTapStatus=function(e){if(!e)return"";var t=e.self,n=e.generalAgent,i=e.exclusive;return t?n&&i?"exclusive-agent":n&&!i?"generalAgent":!n&&i?"exclusive":void 0:""}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/detail/utils.js'});$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'config']])
Z([[7],[3,'buttonDisable']])
Z([[7],[3,'showRealNameModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./pages/show/detail/components/announcement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var cF=_v()
_(oD,cF)
if(_oz(z,1,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var hG=_n('real-name-modal')
_(fE,hG)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = [$gwx16_XC_0, './pages/show/detail/components/announcement/index.wxml'];else __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = $gwx16_XC_0( './pages/show/detail/components/announcement/index.wxml' );
	;__wxRoute = "pages/show/detail/components/announcement/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/announcement/index.js";define("pages/show/detail/components/announcement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=function(e){return"show_announcement_projectId_"+e};e.MovieComponent({properties:{projectId:{type:Number},needRealName:Boolean,isDegradePopup:{type:Boolean,value:!1}},data:{buttonDisable:!1,config:null,showRealNameModal:!1},ready:function(){this.data.isDegradePopup?this.realNamePopFn():this.init()},methods:{init:function(){var n=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,o){try{var i=t[a](o),u=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(u).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(u)}("next")}))}}(regeneratorRuntime.mark((function r(){var a,o,i,u,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(r.prev=0,a=n.data.projectId){r.next=4;break}return r.abrupt("return");case 4:if(o=t(a),!e.store.get(o)){r.next=8;break}return r.abrupt("return");case 8:return r.next=10,e.request().get("/project/popup").host("showNew").query({projectId:a}).end().then((function(e){return e.body}));case 10:if(i=r.sent,u=i.code,s=i.data,200===u&&s){r.next=16;break}return n.realNamePopFn(),r.abrupt("return");case 16:n.setData({buttonDisable:!1,config:s,showRealNameModal:!1},n.checkHeight),"0"!==s.expireHour&&e.store.set(o,a,{expires:60*+s.expireHour*60}),r.next=23;break;case 20:r.prev=20,r.t0=r.catch(0),n.setData({config:null,showRealNameModal:!1});case 23:case"end":return r.stop()}}),r,n,[[0,20]])})))()},realNamePopFn:function(){var t=this.data,n=t.projectId;if(t.needRealName){var r=function(e){return"show_announcement_realname_projectId_"+e}(n);if(e.store.get(r))return;this.setData({config:null,showRealNameModal:!0}),e.store.set(r,n,{expires:(this.getNextDayTime()-Date.now())/1e3})}},handleScroll:function(){this.setData({buttonDisable:!1})},close:function(){this.data.buttonDisable||this.setData({config:null})},checkHeight:function(){var t=this;this.createSelectorQuery().select("#richContent").boundingClientRect((function(n){var r=n.height;r&&r>e.rpx2px(620)+10&&t.setData({buttonDisable:!0})})).exec()},getNextDayTime:function(){var e=Date.now(),t=new Date(e);return t.setDate(t.getDate()+1),t.setHours(0,0,0,0),t.getTime()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/announcement/index.js'});require("pages/show/detail/components/announcement/index.js");$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./pages/show/detail/components/assemble-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/assemble-button/index.wxml'] = [$gwx16_XC_1, './pages/show/detail/components/assemble-button/index.wxml'];else __wxAppCode__['pages/show/detail/components/assemble-button/index.wxml'] = $gwx16_XC_1( './pages/show/detail/components/assemble-button/index.wxml' );
	;__wxRoute = "pages/show/detail/components/assemble-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/assemble-button/index.js";define("pages/show/detail/components/assemble-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{discount:{type:String}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/assemble-button/index.js'});require("pages/show/detail/components/assemble-button/index.js");$gwx16_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
function gz$gwx16_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_2=true;
var x=['./pages/show/detail/components/bomb/AnimatedCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/AnimatedCard/index.wxml'] = [$gwx16_XC_2, './pages/show/detail/components/bomb/AnimatedCard/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/AnimatedCard/index.wxml'] = $gwx16_XC_2( './pages/show/detail/components/bomb/AnimatedCard/index.wxml' );
	;__wxRoute = "pages/show/detail/components/bomb/AnimatedCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/bomb/AnimatedCard/index.js";define("pages/show/detail/components/bomb/AnimatedCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{animation:{type:String},digit:{type:String}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/bomb/AnimatedCard/index.js'});require("pages/show/detail/components/bomb/AnimatedCard/index.js");$gwx16_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_3 || [];
function gz$gwx16_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'flipUnitContainer my-class'])
Z([[7],[3,'currentDigit']])
Z([3,'upperCard'])
Z([[7],[3,'previousDigit']])
Z([3,'lowerCard'])
Z([[7],[3,'animation1']])
Z([[7],[3,'digit1']])
Z([[7],[3,'animation2']])
Z([[7],[3,'digit2']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_3=true;
var x=['./pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_3_1()
var lK=_n('view')
_rz(z,lK,'class',0,e,s,gg)
var aL=_mz(z,'static-card',['digit',1,'position',1],[],e,s,gg)
_(lK,aL)
var tM=_mz(z,'static-card',['digit',3,'position',1],[],e,s,gg)
_(lK,tM)
var eN=_mz(z,'animated-card',['animation',5,'digit',1],[],e,s,gg)
_(lK,eN)
var bO=_mz(z,'animated-card',['animation',7,'digit',1],[],e,s,gg)
_(lK,bO)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'] = [$gwx16_XC_3, './pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'] = $gwx16_XC_3( './pages/show/detail/components/bomb/FlipUnitContainer/index.wxml' );
	;__wxRoute = "pages/show/detail/components/bomb/FlipUnitContainer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/bomb/FlipUnitContainer/index.js";define("pages/show/detail/components/bomb/FlipUnitContainer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({externalClasses:["my-class"],properties:{digit:{type:Number,observer:function(t){var i=this.getCurrentDigit(t),e=this.getPreviousDigit(t);this.setData({currentDigit:i,previousDigit:e})}},shuffle:{type:Boolean,value:!0,observer:function(t){var i=this.getDigit1(t),e=this.getDigit2(t),a=this.getAnimation1(t),n=this.getAnimation2(t);this.setData({digit1:i,digit2:e,animation1:a,animation2:n})}},unit:{type:String},time:{type:Boolean,value:!0},mode:{type:String,value:"reduce"},previousDigitProps:{type:Number,value:null},currentDigit:{type:String,value:"00"},previousDigit:{type:String,value:"00"},digit1:{type:String,value:"00"},digit2:{type:String,value:"00"}},data:{animation1:"",animation2:""},created:function(){this.initData()},methods:{initData:function(){var t=this,i=this.getCurrentDigit(this.data.digit),e=this.getPreviousDigit(this.data.digit);this.setData({currentDigit:i,previousDigit:e},(function(){var i=t.getDigit1(t.data.shuffle),e=t.getDigit2(t.data.shuffle);t.setData({digit1:i,digit2:e})}))},getCurrentDigit:function(t){var i=t;return this.data.time&&i<10&&(i="0"+i),i.toString()},getPreviousDigit:function(t){var i=void 0;"add"===this.data.mode?i=t-1:"reduce"===this.data.mode?i=t+1:"jump"===this.data.mode&&(i=this.data.previousDigitProps);var e=this.data.unit;return i="minutes"===e||"seconds"===e?60===i?0:i:"hours"===e?24===i?0:i:9===i?0:i,this.data.time&&i<10&&(i="0"+i),i.toString()},getDigit1:function(t){var i=this.data,e=i.previousDigit,a=i.currentDigit;return t?e:a},getDigit2:function(t){var i=this.data,e=i.previousDigit,a=i.currentDigit;return t?a:e},getAnimation1:function(t){return t?"fold":"unfold"},getAnimation2:function(t){return t?"unfold":"fold"}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/bomb/FlipUnitContainer/index.js'});require("pages/show/detail/components/bomb/FlipUnitContainer/index.js");$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./pages/show/detail/components/bomb/StaticCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/StaticCard/index.wxml'] = [$gwx16_XC_4, './pages/show/detail/components/bomb/StaticCard/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/StaticCard/index.wxml'] = $gwx16_XC_4( './pages/show/detail/components/bomb/StaticCard/index.wxml' );
	;__wxRoute = "pages/show/detail/components/bomb/StaticCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/bomb/StaticCard/index.js";define("pages/show/detail/components/bomb/StaticCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{position:{type:String},digit:{type:String}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/bomb/StaticCard/index.js'});require("pages/show/detail/components/bomb/StaticCard/index.js");$gwx16_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
function gz$gwx16_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAnimationWrap']])
Z([[2,'!'],[[2,'!'],[[7],[3,'componentReady']]]])
Z([[7],[3,'animationData']])
Z([3,'bomb-component-container'])
Z([[2,'==='],[[7],[3,'mode']],[1,'firstGet']])
Z([[7],[3,'showCountDown']])
Z([3,'bomb-component-countdown'])
Z([[2,'>'],[[6],[[7],[3,'leftTimeInfo']],[3,'allHours']],[1,24]])
Z([[7],[3,'days']])
Z([[7],[3,'daysShuffle']])
Z([3,'days'])
Z(z[7])
Z([[7],[3,'hours']])
Z([[7],[3,'hoursShuffle']])
Z([3,'hours'])
Z([[7],[3,'minutes']])
Z([[7],[3,'minutesShuffle']])
Z([3,'minutes'])
Z([[7],[3,'seconds']])
Z([[7],[3,'secondsShuffle']])
Z([3,'seconds'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_5=true;
var x=['./pages/show/detail/components/bomb/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_5_1()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
var fS=_v()
_(oR,fS)
if(_oz(z,1,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['animation',2,'class',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,5,e,s,gg)){oV.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',6,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,7,e,s,gg)){oX.wxVkey=1
var aZ=_mz(z,'flip-unit',['digit',8,'shuffle',1,'unit',2],[],e,s,gg)
_(oX,aZ)
}
var lY=_v()
_(cW,lY)
if(_oz(z,11,e,s,gg)){lY.wxVkey=1
}
var t1=_mz(z,'flip-unit',['digit',12,'shuffle',1,'unit',2],[],e,s,gg)
_(cW,t1)
var e2=_mz(z,'flip-unit',['digit',15,'shuffle',1,'unit',2],[],e,s,gg)
_(cW,e2)
var b3=_mz(z,'flip-unit',['digit',18,'shuffle',1,'unit',2],[],e,s,gg)
_(cW,b3)
oX.wxXCkey=1
oX.wxXCkey=3
lY.wxXCkey=1
_(oV,cW)
}
hU.wxXCkey=1
oV.wxXCkey=1
oV.wxXCkey=3
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
}
oR.wxXCkey=1
oR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/index.wxml'] = [$gwx16_XC_5, './pages/show/detail/components/bomb/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/index.wxml'] = $gwx16_XC_5( './pages/show/detail/components/bomb/index.wxml' );
	;__wxRoute = "pages/show/detail/components/bomb/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/bomb/index.js";define("pages/show/detail/components/bomb/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t},e=require("../../scripts/time");Component({properties:{saleStatus:{type:Number},beforeSaleStatus:{type:Object},mistiming:{type:Number},mode:{type:String,value:"normal"},currentTime:{type:Number,value:0,observer:function(n){if(0!==n){var a=this.data,i=a.mistiming,s=a.beforeSaleStatus.onSaleTime,o=e.fomatRemainText(i,n,s),u=this.updateTime(i,n,s);this.setData(t({showCountDown:!0,leftTimeInfo:o},u))}}},isCountDownEnd:{type:Boolean,value:!1},show:{type:Boolean,value:!0,observer:function(t){this.data.showStatus!==t&&(t?this.showAnimation():this.hideAnimation(),this.setData({showStatus:t}))}}},data:{onSaleTimeInfo:{},componentReady:!1,showCountDown:!1,leftTimeInfo:{},animationData:{},showStatus:!0,days:0,daysShuffle:!0,hours:0,hoursShuffle:!0,minutes:0,minutesShuffle:!0,seconds:0,secondsShuffle:!0,showAnimationWrap:!0},created:function(){var t=wx.createAnimation({duration:400,timingFunction:"linear"});this.animation=t},attached:function(){var t=this.data.beforeSaleStatus.onSaleTime,n=e.formatOnSaleTime(t).onSaleTimeInfo,a=this;this.setData({onSaleTimeInfo:n},(function(){a.setData({componentReady:!0})})),this.triggerEvent("show")},methods:{hideAnimation:function(){var t=this;this.animation.top("150%").step(),this.setData({animationData:this.animation.export()}),setTimeout((function(){t.setData({showAnimationWrap:!1})}),450)},showAnimation:function(){var t=this;this.setData({showAnimationWrap:!0},(function(){t.animation.top(0).step(),t.setData({animationData:t.animation.export()})}))},getNowTime:function(t,n,a){var i=e.getRemainTime(t,n,a);return{days:e.getRemainDays(i),hours:e.getRemainHours(i),minutes:e.getRemainMinutes(i),seconds:e.getRemainSeconds(i)}},updateTime:function(t,e,n){var a=this.data,i=a.days,s=a.daysShuffle,o=a.hours,u=a.hoursShuffle,r=a.minutes,m=a.minutesShuffle,h=a.seconds,f=a.secondsShuffle,c=this.getNowTime(t,e,n),d={};return c.days!==i&&(d.days=c.days,d.daysShuffle=!s),c.hours!==o&&(d.hours=c.hours,d.hoursShuffle=!u),c.minutes!==r&&(d.minutes=c.minutes,d.minutesShuffle=!m),c.seconds!==h&&(d.seconds=c.seconds,d.secondsShuffle=!f),d}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/bomb/index.js'});require("pages/show/detail/components/bomb/index.js");$gwx16_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_6 || [];
function gz$gwx16_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'performanceInfo']])
Z([3,'right'])
Z([a,[3,'rTop '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]],[[2,'!'],[[7],[3,'nameMore']]]],[1,'has-icon'],[1,'']]])
Z([3,'name-con'])
Z([3,'show-name-con'])
Z([a,[3,'name '],[[7],[3,'nameClass']],[3,' '],[[2,'?:'],[[7],[3,'nameMore']],[1,'has-more'],[1,'']]])
Z([3,'nameConEL'])
Z([[7],[3,'showExclusiveAgentIcon']])
Z([[7],[3,'showGeneralAgentIcon']])
Z([[7],[3,'nameMore']])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]])
Z(z[9])
Z([1,true])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']])
Z([[6],[[7],[3,'performanceInfo']],[3,'showTimeRange']])
Z([[7],[3,'performanceDuration']])
Z([[7],[3,'detailActivityTagUrl']])
Z([3,'rBottom'])
Z([3,'discountInfo'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,1]])
Z([[2,'!'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']]])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z([[6],[[7],[3,'performanceInfo']],[3,'seatUrl']])
Z(z[18])
Z([a,[3,'priceWarp '],[[2,'?:'],[[7],[3,'priceWarpFlex']],[1,'priceWarpFlex'],[1,'']]])
Z([a,[3,'price-con '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,'pending'],[1,'']]])
Z(z[21])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z(z[20])
Z([[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'discountPriceStr']],[[7],[3,'discountHtmlSnip']]])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_6=true;
var x=['./pages/show/detail/components/category/basic-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_6_1()
var x5=_v()
_(r,x5)
if(_oz(z,0,e,s,gg)){x5.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',1,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',2,e,s,gg)
var oBB=_mz(z,'view',['class',3,'id',1],[],e,s,gg)
var aDB=_mz(z,'view',['class',5,'id',1],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,7,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,8,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,9,e,s,gg)){bGB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
_(oBB,aDB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,10,e,s,gg)){lCB.wxVkey=1
var oHB=_mz(z,'license-info-icon',['nameMore',11,'newDetail',1,'performanceId',2],[],e,s,gg)
_(lCB,oHB)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
_(c8,oBB)
var h9=_v()
_(c8,h9)
if(_oz(z,14,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,15,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,16,e,s,gg)){cAB.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
_(o6,c8)
var f7=_v()
_(o6,f7)
if(_oz(z,17,e,s,gg)){f7.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',18,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',19,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,20,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,21,e,s,gg)){hMB.wxVkey=1
var oNB=_v()
_(hMB,oNB)
if(_oz(z,22,e,s,gg)){oNB.wxVkey=1
}
oNB.wxXCkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,23,e,s,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
_(f7,xIB)
}
else{f7.wxVkey=2
var cOB=_n('view')
_rz(z,cOB,'class',24,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',25,e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',26,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,27,e,s,gg)){eTB.wxVkey=1
var oVB=_v()
_(eTB,oVB)
if(_oz(z,28,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,29,e,s,gg)){bUB.wxVkey=1
}
eTB.wxXCkey=1
bUB.wxXCkey=1
_(lQB,tSB)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,30,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
_(cOB,lQB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,31,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
_(f7,cOB)
}
f7.wxXCkey=1
_(x5,o6)
}
x5.wxXCkey=1
x5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/basic-info/index.wxml'] = [$gwx16_XC_6, './pages/show/detail/components/category/basic-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/basic-info/index.wxml'] = $gwx16_XC_6( './pages/show/detail/components/category/basic-info/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/basic-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/basic-info/index.js";define("pages/show/detail/components/category/basic-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../utils"),t=require("miniprogram-computed"),n=getApp();n.MovieComponent({behaviors:[t],properties:{performanceInfo:Object,tooltipEl:Object,showNameToolTips:Boolean,performanceDuration:String},data:{nameMore:!1,openName:!1,defaultNameClass:"",isIphone:null},ready:function(){this.initNameStr(),this.data.performanceInfo&&this.data.performanceInfo.discountPriceStr&&this.stats("view","b_movie_rmdy3t3g_mv",{performance_id:this.data.performanceInfo.performanceId}),this.setData({isIphone:n.isIphone})},computed:{smallTag:function(e){return e.performanceInfo&&e.performanceInfo.sellPriceList&&e.performanceInfo.sellPriceList[0]&&e.performanceInfo.sellPriceList[1]&&e.performanceInfo.sellPriceList[0].length+e.performanceInfo.sellPriceList[1].length>7},detailActivityTagUrl:function(e){var t=e.performanceInfo;if(!t)return"";var n=t.couponActivityTagVO,r=t.promotional,o=t.detailActivityTagUrl;return n&&n.detailActivityTagUrl||o?o||n&&n.detailActivityTagUrl:r&&r.promotionDetails&&r.promotionDetails.some((function(e){return 1===e.type}))?"https://p0.pipi.cn/rock/prod/common/image/5130b368a27d0b1257dd84f4f734df49.png?imageMogr2/thumbnail/2500x2500%3E":""},showGeneralAgentIcon:function(t){return"generalAgent"===(0,e.caculateTapStatus)(t.performanceInfo)},showExclusiveAgentIcon:function(t){return["exclusive","exclusive-agent"].includes((0,e.caculateTapStatus)(t.performanceInfo))},tagType:function(t){return(0,e.caculateTapStatus)(t.performanceInfo)},tagWidth:function(t){var n=(0,e.caculateTapStatus)(t.performanceInfo);return"generalAgent"===n?80:"exclusive"===n||"exclusive-agent"===n?68:0},nameMax2Line:function(e){return!(!e.performanceInfo||!e.performanceInfo.billBoardVO)},nameClass:function(e){return e.defaultNameClass?e.defaultNameClass:e.nameMore?e.nameMax2Line?"line-2":"line-3":""},priceWarpFlex:function(e){var t=e.performanceInfo;if(t&&t.discountPriceStr)return t.seatUrl?t.discountPriceStr&&t.discountPriceStr.length<12:t.discountPriceStr&&t.discountPriceStr.length<20},discountHtmlSnip:function(e){var t=e.performanceInfo&&e.performanceInfo.discountPriceStr;if(!e.performanceInfo||!t)return"";try{return t.includes("折后")?"":e.performanceInfo.discountPriceStr.includes("张 | ")?'<span style="margin-right: 2px;font-weight: bold">套票</span>'+e.performanceInfo.discountPriceStr.split(" | ")[1].split("元")[0]+'<span style="margin-left: 2px;font-weight: bold">元<span style="margin:0 2px">/</span>张</span>':e.performanceInfo&&e.performanceInfo.discountPriceStr?e.performanceInfo.discountPriceStr.split("/").map((function(e){return e.trim()})).join('<span style="padding: 0 2px">/</span>').split("|").map((function(e){return e.trim()})).join('<span style="padding: 0 3px 0 2px">|</span>'):""}catch(e){return null}}},methods:{getElById:function(e){var t=this;return new Promise((function(n,r){t.createSelectorQuery().select("#"+e).boundingClientRect((function(e){n(e)})).exec()}))},initNameStr:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(o,i){try{var a=t[o](i),c=a.value}catch(e){return void n(e)}if(!a.done)return Promise.resolve(c).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.createSelectorQuery().in(e).select("#nameConEL").boundingClientRect((function(t){if(t){var n,r=34*(wx.getSystemInfoSync().screenWidth/750),o=t.height,i=Math.floor(o/r);(n=e.data.nameMax2Line?i>2:i>3)||e.setData({defaultNameClass:"line-3"}),e.setData({nameMore:n})}})).exec();case 1:case"end":return t.stop()}}),t,e)})))()},openCouponModal:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_rmdy3t3g_mc",performance_id:this.data.performanceInfo.performanceId}}),this.stats("b_movie_rmdy3t3g_mc",{performance_id:this.data.performanceInfo.performanceId}),this.triggerEvent("popupDiscountDetail")},seatPreview:function(e){var t=this.data.performanceInfo.seatUrl;t&&t.length>0&&wx.previewImage({current:t,urls:[t]}),this.triggerEvent("statsView")},posterPreview:function(){wx.previewImage({current:this.data.performanceInfo.posterUrl,urls:[this.data.performanceInfo.posterUrl]})},gotoTop:function(e){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_7973vwvx_mc",performance_id:this.data.performanceInfo.performanceId}}),this.stats("b_movie_7973vwvx_mc",{performance_id:this.data.performanceInfo.performanceId});var t=e.currentTarget.dataset,r=t.attrtype,o=t.categoryid,i=this.data.performanceInfo.cityId||0;n.goto("/pages/showsubs/top/index?type=2&attr="+r+"&city="+i+"&id="+o)},handleClickToolTip:function(e){var t=this,n=this.createSelectorQuery();n.select("#"+e.currentTarget.id).boundingClientRect(),n.selectViewport().scrollOffset(),this.properties.showNameToolTips?this.triggerEvent("hideTooltip"):n.exec((function(e){var n=e[0],r=n.top+e[1].scrollTop+15,o=n.left+n.width/2+3;t.triggerEvent("showTooltip",{left:o,top:r})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/basic-info/index.js'});require("pages/show/detail/components/category/basic-info/index.js");$gwx16_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_7 || [];
function gz$gwx16_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_7=true;
var x=['./pages/show/detail/components/category/comment/comment-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/comment/comment-tips/index.wxml'] = [$gwx16_XC_7, './pages/show/detail/components/category/comment/comment-tips/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/comment/comment-tips/index.wxml'] = $gwx16_XC_7( './pages/show/detail/components/category/comment/comment-tips/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/comment/comment-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/comment/comment-tips/index.js";define("pages/show/detail/components/category/comment/comment-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({methods:{onClose:function(){this.triggerEvent("onClose")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/comment/comment-tips/index.js'});require("pages/show/detail/components/category/comment/comment-tips/index.js");$gwx16_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
function gz$gwx16_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowCommentTips']])
Z([3,'triggerCommentTip'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_8=true;
var x=['./pages/show/detail/components/category/comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_8_1()
var fYB=_v()
_(r,fYB)
if(_oz(z,0,e,s,gg)){fYB.wxVkey=1
var cZB=_n('comment-tips')
_rz(z,cZB,'bind:onClose',1,e,s,gg)
_(fYB,cZB)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/comment/index.wxml'] = [$gwx16_XC_8, './pages/show/detail/components/category/comment/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/comment/index.wxml'] = $gwx16_XC_8( './pages/show/detail/components/category/comment/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/comment/index.js";define("pages/show/detail/components/category/comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e="https://obj.pipi.cn/festatic/common/image/90104c1142aea6125910ea07eaa24a72.png",a="https://obj.pipi.cn/festatic/common/image/c643d4d2efb9a6e1049261f8f8cd2285.png",i="https://obj.pipi.cn/festatic/common/image/80017ae5a9b91b0a134c4de386734daa.png",s=getApp();s.MovieComponent({properties:{scoreInfo:{type:Object,default:function(){return{}}},commentInfo:{type:Object,default:function(){return{}}},projectId:{type:Number,default:null},isShowComment:{type:Boolean,default:!1},tabCounts:{type:Object,default:function(){return[]}},commentList:{type:Array,default:function(){return[]}},isSeen:{type:Boolean,default:!1}},data:{stars:[],info:!1,carousel:"",currentIndex:0,scoreText:"",afterPushFirstcommentList:[],style:"",height:"126rpx",isShowCommentTips:!1,userImglist:[]},pageLifetimes:{show:function(){this.setCarousel()},hide:function(){this.clearCarousel()}},attached:function(){var t=this;this.stats("view","b_movie_ncwcx7b9_mv",{performance_id:this.data.projectId}),(this.data.commentInfo.commentStatus&&!this.data.commentList.length||this.data.commentList.length&&this.data.commentInfo.commentStatus&&!this.data.commentInfo.commented)&&this.stats("view","b_movie_pc9ixl7n_mv",{performance_id:this.data.projectId});var e=this.data.commentList,a=e.length&&[].concat(function(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}(e),[e[0]])||[],i=a.map((function(e){return t.getStars(e.score)}));this.setData({stars:i,afterPushFirstcommentList:a}),wx.getSystemInfo({success:function(e){var a=e.windowWidth/750,i=33*a+"px";t.setData({height:i,radio:a})}}),this.setCarousel(),this.data.commentList&&this.data.commentList.length&&this.setData({userImglist:this.data.commentList.slice(0,3)})},detached:function(){this.clearCarousel()},methods:{getStars:function(t){if(t)return t=Math.ceil(t),{0:[i,i,i,i,i],1:[a,i,i,i,i],2:[e,i,i,i,i],3:[e,a,i,i,i],4:[e,e,i,i,i],5:[e,e,a,i,i],6:[e,e,e,i,i],7:[e,e,e,a,i],8:[e,e,e,e,i],9:[e,e,e,e,a],10:[e,e,e,e,e]}[t.toString()]},showInfo:function(){this.setData({info:!this.data.info})},hideInfo:function(){this.setData({info:!1})},setCarousel:function(){var t=this;this.clearCarousel();var e=this.data.afterPushFirstcommentList,a=this.data.radio,i=e.length;if(!(i<=1)){var s="",n=setInterval((function(){if(s&&(clearTimeout(s),s=""),i&&t.data.currentIndex<i-1){var e=t.data.currentIndex,n="transform: translateY("+33*-(e+1)+"px);transition:transform 1200ms;";a&&(n="transform: translateY("+66*-(e+1)*a+"px);transition:transform 1200ms;height:"+66*a+"px"),t.setData({currentIndex:e+1,style:n}),e+1===i-1&&(s=setTimeout((function(){t.setData({currentIndex:0,style:""})}),1200))}else t.setData({currentIndex:0,style:""})}),5e3);this.setData({carousel:n})}},clearCarousel:function(){var t=this.data.carousel;t&&(clearInterval(t),this.setData({carousel:""}))},statsHandler:function(e){var a=this,i={city_id:s.getPropSafely("$location.city.id",s,10),performance_id:this.data.projectId},n={commentView:function(){a.stats("view","b_movie_ys7qro2b_mv",i)},commentClick:function(){a.setTag("movie",{c_c21utqjf:t({bid:"b_movie_ys7qro2b_mc"},i)}),a.stats("b_movie_ys7qro2b_mc",i)}}[e];n&&n()},triggerCommentTip:function(){this.setData({isShowCommentTips:!this.data.isShowCommentTips})},gotoWrite:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_pc9ixl7n_mc",performance_id:this.data.projectId}}),this.stats("b_movie_pc9ixl7n_mc",{performance_id:this.data.projectId}),this.triggerEvent("postComment")},goTomyComment:function(){this.triggerEvent("toMyCommentList")},toCommentList:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_ncwcx7b9_mc",performance_id:this.data.projectId}}),this.stats("b_movie_ncwcx7b9_mc",{performance_id:this.data.projectId}),wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.data.projectId+"&type=list"})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/comment/index.js'});require("pages/show/detail/components/category/comment/index.js");$gwx16_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
function gz$gwx16_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([3,'discount'])
Z([3,'ticket-scroll-wrap'])
Z([[2,'&&'],[[7],[3,'promotionTitleHtml']],[[2,'>'],[[6],[[7],[3,'promotionTitleHtml']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'getbusinessBatchList']],[[2,'>'],[[6],[[7],[3,'getbusinessBatchList']],[3,'length']],[1,0]]])
Z([[7],[3,'businessBatchNum']])
Z([a,[3,'right '],[[2,'?:'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,2]],[1,'line-2'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,1]],[1,'line-1'],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,2]],[[7],[3,'showShandow']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,1]],[[7],[3,'showShandow']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_9=true;
var x=['./pages/show/detail/components/category/discount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_9_1()
var o2B=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var c3B=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,4,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,5,e,s,gg)){l5B.wxVkey=1
var a6B=_v()
_(l5B,a6B)
if(_oz(z,6,e,s,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
}
o4B.wxXCkey=1
l5B.wxXCkey=1
_(o2B,c3B)
var t7B=_n('view')
_rz(z,t7B,'class',7,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,8,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,9,e,s,gg)){b9B.wxVkey=1
}
e8B.wxXCkey=1
b9B.wxXCkey=1
_(o2B,t7B)
_(r,o2B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/discount/index.wxml'] = [$gwx16_XC_9, './pages/show/detail/components/category/discount/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/discount/index.wxml'] = $gwx16_XC_9( './pages/show/detail/components/category/discount/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/discount/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/discount/index.js";define("pages/show/detail/components/category/discount/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var n=0,e=Array(t.length);n<t.length;n++)e[n]=t[n];return e}return Array.from(t)}var n=Object.assign||function(t){for(var n=1;n<arguments.length;n++){var e=arguments[n];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},e=require("miniprogram-computed"),o=require("../../../scripts/enums").typeMapToText,r=getApp(),i={AVAILABLE:1,RECEIVED:2,ROBBED:3};r.MovieComponent({behaviors:[e],properties:{promotional:{type:Object},promotionFloorTitles:{type:Array}},data:{showName:"",nameMore:!1,openName:!1,showMask:!1,typeMapToText:o,showShandow:!1},ready:function(){this.triggerEvent("statsView"),this.setShowMask(),this.calcshowShandow()},computed:{hasDiscount:function(t){var n=(t.promotional||{}).promotionDetails;return n&&n.length>0},sliceDiscountList:function(t){var n=(t.promotional||{}).promotionDetails;return n&&n.length>0?n.slice(0,2):[]},businessBatchNum:function(t){return t.promotional&&t.promotional&&t.promotional.businessBatchList&&t.promotional.businessBatchList.length||0},getbusinessBatchList:function(e){if(!e.promotional||!e.promotional.businessBatchList)return[];var o=e.promotional.businessBatchList.filter((function(t){return 2!==t.type})).reduce((function(t,n){return t.find((function(t){return t.batchId===n.batchId}))||(n.receive=1!==n.status,t=t.concat(n)),t}),[]).map((function(t){if(t.couponTagStr.match(/[0-9]+(\.[0-9]+)?/))return n({},t,{couponTagStr:t.couponTagStr.replace(/[0-9]+(\.[0-9]+)?/g,(function(t){return" "+t+" "}))})})),r=e.promotional.businessBatchList.filter((function(t){return 2===t.type}));if(0===r.length)return o;var i=r.filter((function(t){return 1===t.status})),s=i.length>0?[{type:2,couponTagStr:i.length+" 张兑换券",status:1}]:[],a=r.filter((function(t){return 2===t.status})),c=a.length>0?[{type:2,couponTagStr:a.length+" 张兑换券",status:2,receive:!0}]:[],u=o.filter((function(t){return 1===t.status})),l=o.filter((function(t){return 2===t.status}));return[].concat(s,t(u),c,t(l))},canReceive:function(t){return!!t.businessBatchNum&&t.promotional.businessBatchList.some((function(t){return![i.RECEIVED,i.ROBBED].includes(t.status)}))},promotionTitleHtml:function(t){return t.promotionFloorTitles?t.promotionFloorTitles.map((function(t){var n=t.promotionShowText,e=t.ticketShowText;return{promotionShowText:n.replace(/[0-9]+(.[0-9]+)?/g,(function(t){return" "+t+" "})),ticketShowText:e.replace(/[0-9]+(.[0-9]+)?/g,(function(t){return" "+t+" "}))}})):null},discountFloorLength:function(t){var n=0;return t.promotionTitleHtml&&t.promotionTitleHtml.length>0&&n++,t.getbusinessBatchList&&t.getbusinessBatchList.length>0&&n++,n}},methods:{togglePromotion:function(){this.triggerEvent("popupDiscountDetail")},calcshowShandow:function(){var t=this;try{var n=wx.createSelectorQuery().in(this);n.selectAll(".ticket-item").boundingClientRect(),n.selectAll("#ticket-scroll-wrap").boundingClientRect(),n.selectAll(".businessBatchTag").boundingClientRect(),n.exec((function(n){var e=0,o=0;n[0].length>0&&(e=n[0][n[0].length-1].right),n[2].length>0&&(o=n[2][n[2].length-1].right);var r=n[1][0].right;(e>r||o>r)&&t.setData({showShandow:!0})}))}catch(t){this.reportError(err)}},setShowMask:function(){var t=this;wx.createSelectorQuery().in(this).select("#discountTagCon").boundingClientRect((function(n){if(n){var e=wx.getSystemInfoSync().windowWidth-80,o=!1;n.width>e&&(o=!0),t.setData({showMask:o})}})).exec()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/discount/index.js'});require("pages/show/detail/components/category/discount/index.js");$gwx16_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
function gz$gwx16_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'category-group-buying'])
Z([a,[3,'content '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'originList']],[3,'length']],[1,1]],[1,'only-one-item'],[1,'']]])
Z([3,'item'])
Z([[7],[3,'showList']])
Z([3,'productId'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]])
Z([[7],[3,'item']])
Z([[7],[3,'performanceId']])
Z([[2,'&&'],[[2,'<'],[[6],[[7],[3,'originList']],[3,'length']],[1,5]],[[7],[3,'showUpDown']]])
Z([3,'handleClickUpDown'])
Z([3,'show-up-down'])
Z([[7],[3,'isUp']])
Z([[2,'!'],[[7],[3,'isUp']]])
Z([[2,'>='],[[6],[[7],[3,'originList']],[3,'length']],[1,5]])
Z([[7],[3,'show']])
Z([3,'handleClose'])
Z([1,true])
Z([[7],[3,'popupInfo']])
Z([3,'index'])
Z(z[2])
Z([[7],[3,'originList']])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'originList']],[3,'length']],[1,1]]])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_10=true;
var x=['./pages/show/detail/components/category/group-buying/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_10_1()
var xAC=_n('view')
_rz(z,xAC,'class',0,e,s,gg)
var fCC=_n('view')
_rz(z,fCC,'class',1,e,s,gg)
var oFC=_v()
_(fCC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_mz(z,'item',['bind:onCountDownFinish',5,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],lIC,oHC,gg)
_(aJC,eLC)
return aJC
}
oFC.wxXCkey=4
_2z(z,3,cGC,e,s,gg,oFC,'item','index','productId')
var cDC=_v()
_(fCC,cDC)
if(_oz(z,10,e,s,gg)){cDC.wxVkey=1
var bMC=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,13,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,14,e,s,gg)){xOC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(cDC,bMC)
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,15,e,s,gg)){hEC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,16,e,s,gg)){oBC.wxVkey=1
var oPC=_mz(z,'popup',['bind:tapclose',17,'hasMask',1,'info',2],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_mz(z,'item',['bind:onCountDownFinish',24,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],oTC,hSC,gg)
_(cUC,lWC)
return cUC
}
fQC.wxXCkey=4
_2z(z,22,cRC,e,s,gg,fQC,'item','index','productId')
_(oBC,oPC)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/group-buying/index.wxml'] = [$gwx16_XC_10, './pages/show/detail/components/category/group-buying/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/group-buying/index.wxml'] = $gwx16_XC_10( './pages/show/detail/components/category/group-buying/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/group-buying/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/group-buying/index.js";define("pages/show/detail/components/category/group-buying/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed");getApp().MovieComponent({behaviors:[t],properties:{list:{type:Array,value:[]},performanceId:{type:Number},cityId:{type:Number,observer:function(t){this.setData({cityId:t})}}},data:{originList:[],isUp:!1,show:!1,showList:[],showUpDown:!1,popupInfo:{title:"全部团购",class:"group-buy-popup"}},methods:{handleClickUpDown:function(){this.data.isUp?this.showTop1():(this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.setData({showList:this.data.originList})),this.setData({isUp:!this.data.isUp})},showTop1:function(){this.setData({showList:this.data.originList.slice(0,1)})},handleOpenPopup:function(){this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_u1qm498q_mv",{performance_id:this.properties.performanceId}),this.setData({show:!0}),this.triggerEvent("getGroupBuy")},handleClose:function(){this.setData({show:!1})},handleShowUpDown:function(){this.setData({showUpDown:!0})},onCountDownFinish:function(){this.triggerEvent("onCountDownFinish")}},computed:{showList:function(t){var i=t.list;return i.length>1?i.slice(0,1):i},showUpDown:function(t){return t.list.length>1},originList:function(t){return t.list}},ready:function(){this.properties.list.length>1&&this.stats("view","b_movie_yau8a1ro_mv",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_ztrcbf6r_mv",{performance_id:this.properties.performanceId})}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/group-buying/index.js'});require("pages/show/detail/components/category/group-buying/index.js");$gwx16_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
function gz$gwx16_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'group-buying-item '],[[2,'?:'],[[7],[3,'isLastChild']],[1,'last-child'],[1,'']]])
Z([3,'labels__wrapper'])
Z([3,'lIndex'])
Z([3,'lItem'])
Z([[7],[3,'limitLabels']])
Z([3,'productId'])
Z([[2,'!=='],[[7],[3,'lIndex']],[[2,'-'],[[6],[[7],[3,'limitLabels']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'item']],[3,'sellNumDesc']])
Z([3,'right-btn'])
Z([3,'discount__wrapper'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'sellPrice']],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z(z[11])
Z([3,'on-sale'])
Z([[2,'!'],[[7],[3,'timeIsEnd']]])
Z([[7],[3,'timeIsEnd']])
Z([[7],[3,'item']])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'item']],[3,'currentTime']])
Z([[6],[[7],[3,'item']],[3,'endTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_11=true;
var x=['./pages/show/detail/components/category/group-buying/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_11_1()
var tYC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',2,e,s,gg)
var o2C=_v()
_(eZC,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_v()
_(c6C,o8C)
if(_oz(z,7,f5C,o4C,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
return c6C
}
o2C.wxXCkey=2
_2z(z,5,x3C,e,s,gg,o2C,'lItem','lIndex','productId')
var b1C=_v()
_(eZC,b1C)
if(_oz(z,8,e,s,gg)){b1C.wxVkey=1
}
b1C.wxXCkey=1
_(tYC,eZC)
var c9C=_n('view')
_rz(z,c9C,'class',9,e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',10,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,11,e,s,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,12,e,s,gg)){aBD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
_(c9C,o0C)
var tCD=_n('view')
_rz(z,tCD,'class',13,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,14,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,15,e,s,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
if(_oz(z,16,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'group-purchase-count-down',['isCategory',-1,'bind:onCountDownFinish',17,'currentTime',1,'endTime',2],[],e,s,gg)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
}
eDD.wxXCkey=1
bED.wxXCkey=1
bED.wxXCkey=3
_(c9C,tCD)
_(tYC,c9C)
_(r,tYC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/group-buying/item/index.wxml'] = [$gwx16_XC_11, './pages/show/detail/components/category/group-buying/item/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/group-buying/item/index.wxml'] = $gwx16_XC_11( './pages/show/detail/components/category/group-buying/item/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/group-buying/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/group-buying/item/index.js";define("pages/show/detail/components/category/group-buying/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../../../scripts/date2"),i=(e=t)&&e.__esModule?e:{default:e},r=require("miniprogram-computed"),n=getApp();n.MovieComponent({properties:{item:{type:Object,value:{},observer:function(e){var t=e.currentTime,i=e.startTime,r=i-t;t>=i?this.setData({timeIsEnd:!0}):r<3e5&&this.startCountTime(r),e.labels&&this.setData({limitLabels:e.labels.slice(0,3)})}},onlyOneItem:{type:Boolean,value:!1},performanceId:{type:Number},cityId:{type:Number},isLastChild:{type:Boolean}},behaviors:[r],data:{interval:null,timeIsEnd:!1,sellTime:""},methods:{startCountTime:function(e){var t=this;clearInterval(this.data.interval);var i=e/1e3,r=0,n=setInterval((function(){++r>=i&&(t.setData({timeIsEnd:!0}),clearInterval(t.data.interval))}),1e3);this.setData({interval:n})},queryUrl:function(e,t){var i=e;return Object.keys(t).forEach((function(e){i=i.includes("?")?i+"&"+e+"="+t[e]:i+"?"+e+"="+t[e]})),i},handleClick:function(){this.data.timeIsEnd?this.stats("b_movie_ip0qmmzc_mc",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}):this.stats("b_movie_xgsgiwnt_mc",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}),n.goto("/pages/webview/webview?url="+encodeURIComponent(this.queryUrl(this.properties.item.detailLink,{cityId:this.properties.cityId})))},onCountDownFinish:function(){this.triggerEvent("onCountDownFinish")}},ready:function(){this.data.timeIsEnd?this.stats("view","b_movie_ip0qmmzc_mv",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}):this.stats("view","b_movie_xgsgiwnt_mv",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId})},lifetimes:{detached:function(){clearInterval(this.data.interval)}},computed:{sellDate:function(e){return new i.default(e.item&&e.item.startTime).toString("MM月dd日")},sellTime:function(e){return new i.default(e.item&&e.item.startTime).toString("HH:mm")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/group-buying/item/index.js'});require("pages/show/detail/components/category/group-buying/item/index.js");$gwx16_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
function gz$gwx16_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'click'])
Z([a,[3,'category-showServiceCon '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'detail']],[1,'detailCon'],[1,'']]])
Z([[7],[3,'showMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_12=true;
var x=['./pages/show/detail/components/category/service-title/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_12_1()
var fID=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,2,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
_(r,fID)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/service-title/index.wxml'] = [$gwx16_XC_12, './pages/show/detail/components/category/service-title/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/service-title/index.wxml'] = $gwx16_XC_12( './pages/show/detail/components/category/service-title/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/service-title/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/service-title/index.js";define("pages/show/detail/components/category/service-title/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({options:{styleIsolation:"shared"},properties:{serviceTitleList:Array,performanceId:Number,isOrder:Boolean},data:{showMask:!1},ready:function(){this.stats("view","b_movie_0dbmwuju_mv",{performance_id:this.data.performanceId}),this.setShowMask()},methods:{click:function(){this.triggerEvent("click")},setShowMask:function(){var e=this;wx.createSelectorQuery().in(this).select("#leftWrapper").boundingClientRect((function(t){if(t){var i=wx.getSystemInfoSync().windowWidth-48,s=!1;t.width>i&&(s=!0),e.data.isOrder?t.width>i-9-35&&(s=!0):t.width>i&&(s=!0),e.setData({showMask:s})}})).exec()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/service-title/index.js'});require("pages/show/detail/components/category/service-title/index.js");$gwx16_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_13 || [];
function gz$gwx16_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'click'])
Z([3,'category-showAddressCon'])
Z([[2,'!'],[[7],[3,'isFromMtwxapp']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_13=true;
var x=['./pages/show/detail/components/category/show-adress/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_13_1()
var oLD=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,2,e,s,gg)){cMD.wxVkey=1
}
cMD.wxXCkey=1
_(r,oLD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/show-adress/index.wxml'] = [$gwx16_XC_13, './pages/show/detail/components/category/show-adress/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/show-adress/index.wxml'] = $gwx16_XC_13( './pages/show/detail/components/category/show-adress/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/show-adress/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/show-adress/index.js";define("pages/show/detail/components/category/show-adress/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../../../../scripts/store");getApp().MovieComponent({properties:{shopName:String,cityName:String,address:String,lat:Number,lng:Number,guideInfo:{type:Object,value:{}},performanceId:Number},ready:function(){this.stats("view","b_movie_b_q9p6kdod_mv",{performance_id:this.data.performanceId})},methods:{click:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_q9p6kdod",performance_id:this.data.performanceId}}),this.stats("b_q9p6kdod",{performance_id:this.data.performanceId});var e=this.data,t=e.lat,a=e.lng,d=e.shopName,i=e.address;t&&a&&wx.openLocation({latitude:t,longitude:a,name:d,address:i})},setGuideInfo:function(){var t=this.data,a=t.lat,d=(t.lng,t.shopName),i=t.address,r=t.guideInfo;e.set("_guide_info",{name:d,address:i,latitude:a,guideInfo:r})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/show-adress/index.js'});require("pages/show/detail/components/category/show-adress/index.js");$gwx16_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_14 || [];
function gz$gwx16_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_14=true;
var x=['./pages/show/detail/components/category/tool-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/tool-tip/index.wxml'] = [$gwx16_XC_14, './pages/show/detail/components/category/tool-tip/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/tool-tip/index.wxml'] = $gwx16_XC_14( './pages/show/detail/components/category/tool-tip/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/tool-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/tool-tip/index.js";define("pages/show/detail/components/category/tool-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{content:{type:String,value:""},potision:{}},data:{tooltipStyle:""},methods:{showTooltip:function(t){var o=wx.getSystemInfoSync(),i=t.left+o.windowWidth/750*t.width,e=t.top+o.windowHeight/750*t.height;this.setData({tooltipStyle:"top: "+(e+25)+"px; right: "+(o.windowWidth-i-17)+"px; opacity: 1;"})},hideTooltip:function(){this.setData({tooltipStyle:"opacity: 0;"})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/tool-tip/index.js'});require("pages/show/detail/components/category/tool-tip/index.js");$gwx16_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_15 || [];
function gz$gwx16_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toComment'])
Z([3,'comment-item'])
Z([[2,'==='],[[6],[[7],[3,'commentData']],[3,'featured']],[1,1]])
Z([3,'item-body'])
Z([[2,'&&'],[[7],[3,'isOverFlow']],[[2,'!'],[[7],[3,'isShowMore']]]])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_15=true;
var x=['./pages/show/detail/components/comment-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_15_1()
var aPD=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,2,e,s,gg)){tQD.wxVkey=1
}
var eRD=_n('view')
_rz(z,eRD,'class',3,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,4,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,5,e,s,gg)){oTD.wxVkey=1
}
bSD.wxXCkey=1
oTD.wxXCkey=1
_(aPD,eRD)
tQD.wxXCkey=1
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/comment-item/index.wxml'] = [$gwx16_XC_15, './pages/show/detail/components/comment-item/index.wxml'];else __wxAppCode__['pages/show/detail/components/comment-item/index.wxml'] = $gwx16_XC_15( './pages/show/detail/components/comment-item/index.wxml' );
	;__wxRoute = "pages/show/detail/components/comment-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/comment-item/index.js";define("pages/show/detail/components/comment-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../../../config/show/showConfig"),t="https://p0.meituan.net/scarlett/3c0ede79eada44166e3c2f91c653d551653.png",n="https://p0.meituan.net/scarlett/58d381a026a5310ee9ce3fb811aea782933.png",a=getApp();Component({ready:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function a(r,i){try{var o=t[r](i),s=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function t(){var n,a,r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getClientHeight(".text1");case 2:return n=t.sent,t.next=5,e.getClientHeight(".text2");case 5:t.sent>n&&e.setData({isOverFlow:!0}),a=new Date(e.properties.commentData.updateTime).getMonth()+1+"月"+new Date(e.properties.commentData.updateTime).getDate()+"日",r=e.properties.commentData.commentCity,e.setData({info:(a||"")+"  "+(r||"")}),e.handleStars(),e.setData({list:e.properties.commentData.images?e.properties.commentData.images.map((function(e){return e.mediaUrl})):[]});case 12:case"end":return t.stop()}}),t,e)})))()},properties:{commentData:{type:Object,default:function(){return{}}},noTopWarn:{type:Boolean,default:!1}},data:{stars:[],list:[],text:"",isShowMore:!1,isOverFlow:!1,info:null},methods:{handleStars:function(){var e=[];if(this.properties.commentData.score)switch(this.properties.commentData.score){case 1:e=[n];break;case 2:e=[t];break;case 3:e=[t,n];break;case 4:e=[t,t];break;case 5:e=[t,t,n];break;case 6:e=[t,t,t];break;case 7:e=[t,t,t,n];break;case 8:e=[t,t,t,t];break;case 9:e=[t,t,t,t,n];break;case 10:e=[t,t,t,t,t]}for(;e.length<5;)e.push("https://p0.meituan.net/scarlett/c3561344a11226568586725622db7095842.png");this.setData({stars:e})},getClientHeight:function(e){var t=this;return new Promise((function(n,a){wx.createSelectorQuery().in(t).select(e).boundingClientRect((function(e){e.height?n(e.height):a()})).exec()}))},onShowMore:function(){this.setData({isShowMore:!0})},previewImage:function(e){this.statsHandler("commentImgClick");var t=e.currentTarget.dataset.src;wx.previewImage({current:t,urls:this.data.list})},toComment:function(){var t=(0,e.getYanchuUrlPrefix)()+"/comments/detail/"+this.properties.commentData.commentId,n=this.properties.noTopWarn;this.statsHandler("commentClick"),n&&(t+="?noTopWarn=1"),wx.navigateTo({url:"/pages/showsubs/webview/webview?url="+encodeURIComponent(t)})},statsHandler:function(e){var t={city_id:a.getPropSafely("$location.city.id",a,10),performance_id:this.data.commentData.projectId,commentId:this.data.commentData.commentId};this.triggerEvent("statsHandler",e,t)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/comment-item/index.js'});require("pages/show/detail/components/comment-item/index.js");$gwx16_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_16 || [];
function gz$gwx16_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'comment-score-card '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'game-project'],[1,'']]])
Z([[7],[3,'info']])
Z([3,'toList'])
Z([3,'body-right'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([3,'isShowComment'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_16=true;
var x=['./pages/show/detail/components/comment-score-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_16_1()
var oVD=_n('view')
_rz(z,oVD,'class',0,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,1,e,s,gg)){fWD.wxVkey=1
}
var cXD=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,5,e,s,gg)){hYD.wxVkey=1
}
hYD.wxXCkey=1
_(oVD,cXD)
fWD.wxXCkey=1
_(r,oVD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/comment-score-card/index.wxml'] = [$gwx16_XC_16, './pages/show/detail/components/comment-score-card/index.wxml'];else __wxAppCode__['pages/show/detail/components/comment-score-card/index.wxml'] = $gwx16_XC_16( './pages/show/detail/components/comment-score-card/index.wxml' );
	;__wxRoute = "pages/show/detail/components/comment-score-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/comment-score-card/index.js";define("pages/show/detail/components/comment-score-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}var e,a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},r="https://obj.pipi.cn/festatic/common/image/90104c1142aea6125910ea07eaa24a72.png",n="https://obj.pipi.cn/festatic/common/image/c643d4d2efb9a6e1049261f8f8cd2285.png",i="https://obj.pipi.cn/festatic/common/image/80017ae5a9b91b0a134c4de386734daa.png",s=getApp();s.MovieComponent((t(e={properties:{isGameProject:{type:Boolean,value:!1}},data:{stars:[],info:!1,carousel:"",currentIndex:0,scoreText:"",afterPushFirstcommentList:[],style:"",height:"126rpx",radio:0}},"properties",{scoreInfo:{type:Object,default:function(){return{}}},projectId:{type:Number,default:null},isShowComment:{type:Boolean,default:!1},tabCounts:{type:Object,default:function(){return[]}},commentList:{type:Array,default:function(){return[]}}}),t(e,"pageLifetimes",{show:function(){this.setCarousel()},hide:function(){this.clearCarousel()}}),t(e,"attached",(function(){var t=this;this.statsHandler("commentView");var e=this.data.commentList,a=e.length&&[].concat(function(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}(e),[e[0]])||[],r=a.map((function(e){return t.getStars(e.score)}));this.setData({stars:r,afterPushFirstcommentList:a}),wx.getSystemInfo({success:function(e){var a=e.windowWidth/750,r=126*a+"px";t.setData({height:r,radio:a})}}),this.setCarousel()})),t(e,"detached",(function(){this.clearCarousel()})),t(e,"methods",{getStars:function(t){if(t)return t=Math.ceil(t),{0:[i,i,i,i,i],1:[n,i,i,i,i],2:[r,i,i,i,i],3:[r,n,i,i,i],4:[r,r,i,i,i],5:[r,r,n,i,i],6:[r,r,r,i,i],7:[r,r,r,n,i],8:[r,r,r,r,i],9:[r,r,r,r,n],10:[r,r,r,r,r]}[t.toString()]},showInfo:function(){this.setData({info:!this.data.info})},hideInfo:function(){this.setData({info:!1})},toList:function(){this.statsHandler("commentClick"),wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.properties.projectId+"&type=list"})},setCarousel:function(){var t=this;this.clearCarousel();var e=this.data.afterPushFirstcommentList,a=this.data.radio,r=e.length;if(!(r<=2)){var n="",i=setInterval((function(){if(n&&(clearTimeout(n),n=""),r&&t.data.currentIndex<r-1){var e=t.data.currentIndex,i="transform: translateY("+166*-(e+1)+"rpx);transition:transform 1200ms;";a&&(i="transform: translateY("+166*-(e+1)*a+"px);transition:transform 1200ms;margin-bottom: "+40*a+"px;height:"+126*a+"px"),t.setData({currentIndex:e+1,style:i}),e+1===r-1&&(n=setTimeout((function(){t.setData({currentIndex:0,style:""})}),1200))}else t.setData({currentIndex:0,style:""})}),2e3);this.setData({carousel:i})}},clearCarousel:function(){var t=this.data.carousel;t&&(clearInterval(t),this.setData({carousel:""}))},statsHandler:function(t){var e=this,r={city_id:s.getPropSafely("$location.city.id",s,10),performance_id:this.data.projectId},n={commentView:function(){e.stats("view","b_movie_ys7qro2b_mv",r)},commentClick:function(){e.setTag("movie",{c_c21utqjf:a({bid:"b_movie_ys7qro2b_mc"},r)}),e.stats("b_movie_ys7qro2b_mc",r)}}[t];n&&n()}}),e))}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/comment-score-card/index.js'});require("pages/show/detail/components/comment-score-card/index.js");$gwx16_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_17 || [];
function gz$gwx16_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item'])
Z([3,'coupon'])
Z([a,[3,'left normal__bg-left '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,3]],[1,'disabled__left'],[1,'']]])
Z([[2,'==='],[[7],[3,'couponIconType']],[1,1]])
Z([3,'left__discount'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([[2,'==='],[[7],[3,'type']],[1,4]])
Z([[2,'==='],[[7],[3,'couponIconType']],[1,2]])
Z([a,[3,'right \x27normal__bg-right\x27 '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'!=='],[[7],[3,'type']],[1,2]]],[1,'received__bg'],[1,'']],[3,', '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'==='],[[7],[3,'type']],[1,2]]],[1,'received__bg2'],[1,'']],[3,', '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,3]],[1,'disabled__bg'],[1,'']],[3,',']])
Z([[7],[3,'labelType']])
Z([[7],[3,'showBtn']])
Z([[7],[3,'rules']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_17=true;
var x=['./pages/show/detail/components/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_17_1()
var c1D=_n('view')
_rz(z,c1D,'class',0,e,s,gg)
var o2D=_n('view')
_rz(z,o2D,'class',1,e,s,gg)
var l3D=_n('view')
_rz(z,l3D,'class',2,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,3,e,s,gg)){a4D.wxVkey=1
var e6D=_n('view')
_rz(z,e6D,'class',4,e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,5,e,s,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,6,e,s,gg)){o8D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
_(a4D,e6D)
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,7,e,s,gg)){t5D.wxVkey=1
}
a4D.wxXCkey=1
t5D.wxXCkey=1
_(o2D,l3D)
var x9D=_n('view')
_rz(z,x9D,'class',8,e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,9,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,10,e,s,gg)){fAE.wxVkey=1
}
o0D.wxXCkey=1
fAE.wxXCkey=1
_(o2D,x9D)
_(c1D,o2D)
var cBE=_v()
_(c1D,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_v()
_(oFE,aHE)
if(_oz(z,13,cEE,oDE,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
return oFE
}
cBE.wxXCkey=2
_2z(z,11,hCE,e,s,gg,cBE,'item','index','index')
_(r,c1D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/coupon-item/index.wxml'] = [$gwx16_XC_17, './pages/show/detail/components/coupon-item/index.wxml'];else __wxAppCode__['pages/show/detail/components/coupon-item/index.wxml'] = $gwx16_XC_17( './pages/show/detail/components/coupon-item/index.wxml' );
	;__wxRoute = "pages/show/detail/components/coupon-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/coupon-item/index.js";define("pages/show/detail/components/coupon-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{batchInfo:{type:Object,observer:function(t){var o,e,n=t.status,i=t.type,u=t.discountValue,a=t.priceLimitLow,l=t.batchName,s=t.activityId,c=t.amountThreshold,r=t.endTimeInfo,h=t.rules,p=t.couponTypeName,m=t.labelType,d=t.voucherEndTime,f=t.couponIconType,T=t.couponIconUrl;o=t.userCount>0?"继续领取":"立即领取",e=![2,3].includes(n),u.toString().length,this.setData({showText:o,status:n,type:i,discountValue:u,priceLimitLow:a,batchName:l,activityId:s,showBtn:e,amountThreshold:c,couponTypeName:p,endTimeInfo:r,rules:h,labelType:m,couponIconType:f,couponIconUrl:T}),this.controlCountDown(r.endTimeType,d)}}},data:{status:null,type:null,discountValue:null,priceLimitLow:null,batchName:null,showText:null,activityId:null,showBtn:null,showMaxText:null,couponTypeName:null,amountThreshold:null,showDetial:!1,endTimeInfo:{},rules:[],labelType:null,timeStr:""},detached:function(){this.stopCount()},methods:{receiveCoupon:function(){this.triggerEvent("receiveCoupon",{activityId:this.data.activityId})},showRule:function(){this.setData({showDetial:!this.data.showDetial})},countDown:function(t,o,e){var n=this,i=function(){var i=Math.floor((t-Date.now())/1e3);if(i<0||isNaN(i))return n.stopCount(),e();o(""+Math.floor(i/3600),""+Math.floor(i%3600/60),""+i%60)};i(),this.stopCount(),this.timeID=setInterval(i,1e3)},stopCount:function(){this.timeID&&clearInterval(this.timeID)},controlCountDown:function(t,o){var e=this;if(3===t){var n=o;this.countDown(n,(function(t,o,n){"0"!==t?e.setData({timeStr:t+"小时"+o+"分钟后到期"}):e.setData({timeStr:o+"分钟"+n+"秒后到期"})}),(function(){e.triggerEvent("changeCouponState")}))}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/coupon-item/index.js'});require("pages/show/detail/components/coupon-item/index.js");$gwx16_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_18 || [];
function gz$gwx16_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'date-card'])
Z([[7],[3,'hasMore']])
Z([a,[3,'cardContainer '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'myDateCardList']],[3,'length']],[1,2]],[1,'only-two'],[1,'']]])
Z([3,'true'])
Z([[7],[3,'scrollLeft']])
Z(z[3])
Z([[7],[3,'myDateCardList']])
Z([3,'day'])
Z([3,'handleClickDate'])
Z([a,[3,'list-item '],[[6],[[7],[3,'item']],[3,'customClass']]])
Z([[6],[[7],[3,'item']],[3,'dateStr']])
Z([[6],[[7],[3,'item']],[3,'dateStatusTag']])
Z([[6],[[7],[3,'item']],[3,'customId']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'price']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'promotionTag']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_18=true;
var x=['./pages/show/detail/components/date-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_18_1()
var eJE=_n('view')
_rz(z,eJE,'class',0,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,1,e,s,gg)){bKE.wxVkey=1
}
var oLE=_mz(z,'scroll-view',['class',2,'enableFlex',1,'scrollLeft',2,'scrollX',3],[],e,s,gg)
var oNE=_v()
_(oLE,oNE)
var fOE=function(hQE,cPE,oRE,gg){
var oTE=_mz(z,'view',['bindtap',8,'class',1,'data-date',2,'data-status',3,'id',4],[],hQE,cPE,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,13,hQE,cPE,gg)){lUE.wxVkey=1
}
else{lUE.wxVkey=2
var aVE=_v()
_(lUE,aVE)
if(_oz(z,14,hQE,cPE,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
}
lUE.wxXCkey=1
_(oRE,oTE)
return oRE
}
oNE.wxXCkey=2
_2z(z,6,fOE,e,s,gg,oNE,'item','index','day')
var xME=_v()
_(oLE,xME)
if(_oz(z,15,e,s,gg)){xME.wxVkey=1
}
xME.wxXCkey=1
_(eJE,oLE)
bKE.wxXCkey=1
_(r,eJE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/date-card/index.wxml'] = [$gwx16_XC_18, './pages/show/detail/components/date-card/index.wxml'];else __wxAppCode__['pages/show/detail/components/date-card/index.wxml'] = $gwx16_XC_18( './pages/show/detail/components/date-card/index.wxml' );
	;__wxRoute = "pages/show/detail/components/date-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/date-card/index.js";define("pages/show/detail/components/date-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(i,o){try{var s=t[i](o),n=s.value}catch(e){return void a(e)}if(!s.done)return Promise.resolve(n).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(n)}("next")}))}}var t=getApp(),a=["日","一","二","三","四","五","六"],r={DELAY:1,CANCEL:2,TO_SALE:3,STOCK_OUT:4,SOLD_OUT:5,NORMAL:6,PRE:7};t.MovieComponent({properties:{dateCardList:{type:Array},hasMore:{type:Boolean},performanceId:{type:Number},modelStyle:{type:Number},isDegradeCalPrice:{type:Boolean}},observers:{dateCardList:function(e){this.setDateCardList(e)}},data:{myDateCardList:[]},ready:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setDateCardList(t.properties.dateCardList);case 1:case"end":return e.stop()}}),e,t)})))()},created:function(){"android"===wx.getSystemInfoSync().platform&&wx.loadFontFace({family:"HelveticaNeue-Medium",source:'url("https://obj.pipi.cn/festatic/common/media/1664353112901-MaoYanHeiTi-H1.otf")'})},methods:{setDateCardList:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var r,i,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=[],e.prev=1,e.next=4,require.async("../../../../showsubs/new-calendar/day.js");case 4:i=e.sent,a.dayjs=i.default,r=a.processDateCardList(t),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),a.reportError(e.t0);case 12:a.setData({myDateCardList:r,scrollLeft:0}),(o=wx.createSelectorQuery().in(a)).select("#view-card").boundingClientRect(),o.exec((function(e){e&&e[0]&&a.setData({scrollLeft:e[0].left-15})})),a.hasMore&&a.stats("view","b_movie_rk4d19v6_mv",{performance_id:a.properties.performanceId}),a.stats("view","b_movie_tztra8n3_mv",{performance_id:a.properties.performanceId});case 18:case"end":return e.stop()}}),e,a,[[1,9]])})))()},isToday:function(e){var t=new Date;return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()},processDateCardList:function(e){var t=this;if(!e||0===e.length)return[];var i=!1;return e.slice(0,7).map((function(o,s){var n=t.isToday(new Date(o.day)),c=o.performances,d="",u="",p="",m="";o.dateStatusTag===r.NORMAL&&(i||(i=!0,m="view-card"),p=o.minSellPrice),o.dateStatusTag===r.SOLD_OUT&&(d="售罄",u="disabled"),o.dateStatusTag===r.STOCK_OUT&&(d="缺货登记",u="outOfStock"),o.dateStatusTag===r.TO_SALE&&(i||(i=!0,m="view-card"),d="即将开售",u="willSale"),o.dateStatusTag===r.DELAY&&(d="延期",u="disabled"),o.dateStatusTag===r.CANCEL&&(d="取消",u="disabled"),o.dateStatusTag===r.PRE&&(d="可预约",u="canPre");var l=t.dayjs.unix(o.day/1e3),f=t.dayjs().year(),g="MM-DD",h=2;l.year()!==f&&(g="YYYY-MM-DD",h=3),2===e.length&&(h=3);var v;return v=1===o.promotionTag?" priceClass1":2===o.promotionTag?" priceClass2":"",{date:t.dayjs(o.day).format(g),week:n?"今天":"周"+a[t.dayjs(o.day).day()],isToday:n,showsList:c.length<=h?c:c.slice(0,h).concat({showTime:"...",showId:"0"}),dateStr:t.dayjs(o.day).format("YYYY-MM-DD"),statusText:d,customClass:u,price:p,customId:m,priceClass:v,promotionTag:o.promotionTag,priceUrl:2===o.promotionTag?"https://p0.pipi.cn/rock/prod/common/image/985d55b33ac7e61fb987e25ab78a21af.png?imageMogr2/thumbnail/2500x2500%3E":"https://p0.pipi.cn/rock/prod/common/image/5ec34f94d13362b6654a03f12c3b0cc5.png?imageMogr2/thumbnail/2500x2500%3E",dateStatusTag:o.dateStatusTag}}))},handleClickDate:function(e){var a=e.currentTarget.dataset,i=a.date,o=a.status;[r.CANCEL,r.DELAY,r.SOLD_OUT].includes(o)||(this.setTag("movie",{c_movie_aq5xt2v5:{bid:"b_movie_tztra8n3_mc",performance_id:this.properties.performanceId}}),this.stats("b_movie_tztra8n3_mc",{performance_id:this.properties.performanceId}),t.goto("/pages/showsubs/ticket-level/v2/index?id="+this.data.performanceId+"&modelStyle="+this.data.modelStyle+"&cardSelectedDate="+i+"&fromDateCard=1&isNewPage=true&isHotProject="+Number(this.data.isDegradeCalPrice)))},handleClickAllDate:function(){this.stats("b_movie_rk4d19v6_mc",{performance_id:this.properties.performanceId}),t.goto("/pages/showsubs/ticket-level/v2/index?id="+this.data.performanceId+"&modelStyle="+this.data.modelStyle+"&isNewPage=true&isHotProject="+Number(this.data.isDegradeCalPrice))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/date-card/index.js'});require("pages/show/detail/components/date-card/index.js");$gwx16_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_19 || [];
function gz$gwx16_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'discount-detail'])
Z([3,'shutDown'])
Z([3,'detail-mask'])
Z([3,'detail-main'])
Z([[7],[3,'supportWenhui']])
Z([[7],[3,'wenhuiActivityUrl']])
Z([[7],[3,'promotionDetails']])
Z([3,'detailItem'])
Z([[6],[[7],[3,'item']],[3,'details']])
Z([3,'text'])
Z([[6],[[7],[3,'detailItem']],[3,'remain']])
Z([[7],[3,'showDiscountTips']])
Z([[2,'&&'],[[7],[3,'preferenceList']],[[2,'>'],[[6],[[7],[3,'preferenceList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'businessBatchList']],[[2,'>'],[[6],[[7],[3,'businessBatchList']],[3,'length']],[1,0]]])
Z([[7],[3,'businessBatchList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'changeCouponState'])
Z([3,'receiveCoupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_19=true;
var x=['./pages/show/detail/components/discount-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_19_1()
var eXE=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var bYE=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oZE=_mz(z,'scroll-view',['scrollY',-1,'class',4],[],e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,5,e,s,gg)){x1E.wxVkey=1
var h5E=_v()
_(x1E,h5E)
if(_oz(z,6,e,s,gg)){h5E.wxVkey=1
}
h5E.wxXCkey=1
}
var o6E=_v()
_(oZE,o6E)
var c7E=function(l9E,o8E,a0E,gg){
var eBF=_v()
_(a0E,eBF)
var bCF=function(xEF,oDF,oFF,gg){
var cHF=_v()
_(oFF,cHF)
if(_oz(z,11,xEF,oDF,gg)){cHF.wxVkey=1
}
cHF.wxXCkey=1
return oFF
}
eBF.wxXCkey=2
_2z(z,9,bCF,l9E,o8E,gg,eBF,'detailItem','index','text')
return a0E
}
o6E.wxXCkey=2
_2z(z,7,c7E,e,s,gg,o6E,'item','index','')
var o2E=_v()
_(oZE,o2E)
if(_oz(z,12,e,s,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(oZE,f3E)
if(_oz(z,13,e,s,gg)){f3E.wxVkey=1
}
var c4E=_v()
_(oZE,c4E)
if(_oz(z,14,e,s,gg)){c4E.wxVkey=1
var hIF=_v()
_(c4E,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_mz(z,'coupon-item',['batchInfo',17,'bind:changeCouponState',1,'bind:receiveCoupon',2],[],oLF,cKF,gg)
_(lMF,tOF)
return lMF
}
hIF.wxXCkey=4
_2z(z,15,oJF,e,s,gg,hIF,'item','index','index')
}
x1E.wxXCkey=1
o2E.wxXCkey=1
f3E.wxXCkey=1
c4E.wxXCkey=1
c4E.wxXCkey=3
_(bYE,oZE)
_(eXE,bYE)
_(r,eXE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/discount-detail/index.wxml'] = [$gwx16_XC_19, './pages/show/detail/components/discount-detail/index.wxml'];else __wxAppCode__['pages/show/detail/components/discount-detail/index.wxml'] = $gwx16_XC_19( './pages/show/detail/components/discount-detail/index.wxml' );
	;__wxRoute = "pages/show/detail/components/discount-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/discount-detail/index.js";define("pages/show/detail/components/discount-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../../../scripts/show/user"),o=(t=e)&&t.__esModule?t:{default:t},n=require("../../scripts/enums"),i=require("miniprogram-computed"),r=getApp();r.MovieComponent({behaviors:[i],properties:{performanceId:{type:Number,value:0},promotional:{type:Object,observer:function(t){var e=t.promotionDetails,o=t.projectGiftVO,n=t.preferenceList,i=t.supportWenhui,r=t.wenhuiActivityUrl,s=t.businessBatchList;this.setData({promotionDetails:e||[],projectGiftVO:o||[],preferenceList:n||[],supportWenhui:i,wenhuiActivityUrl:r,businessBatchList:s||[]})}}},data:{promotionDetails:[],projectGiftVO:null,preferenceList:null,businessBatchList:null,showBottom:!0,scrollTop:0,trueTop:0,supportWenhui:!1,wenhuiActivityUrl:"",typeMapToText:n.typeMapToText},computed:{showDiscountTips:function(t){return t.supportWenhui||t.promotionDetails&&t.promotionDetails.length>0}},methods:{shutDown:function(){this.triggerEvent("shutDiscountDetail")},lookActivity:function(t){var e=t.target.dataset.url;getApp().goto("/pages/showsubs/webview/webview?url="+encodeURIComponent(e))},receiveCoupon:function(t){var e=this,n={activityId:t.detail.activityId,userAgent:"wxapp",clientType:9,projectId:this.data.performanceId},i=(0,o.default)(r.$user)||{};r.request().post("/myshow/ajax/tx/performance/applyDiscountBatch").host("showApi").header({token:i.token,"content-type":"application/json"}).send(n).end().then((function(t){return t.body})).then((function(o){var n=o.code,i=o.msg;200===n?(wx.showToast({title:"领取成功\r\n优惠券正在路上~",icon:"none"}),setTimeout((function(){e.triggerEvent("changeCouponStatus")}),2e3)):403===n?e.goToLogin(t):(wx.showToast({title:i||"领取失败",icon:"none"}),e.triggerEvent("changeCouponStatus"))}))},convertText:function(t){var e=["一","双","三","四","五","六","七","八","九","十"];if(t)return e[t-1]?e[t-1]:t},changeCouponState:function(){this.triggerEvent("changeCouponStatus")},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/discount-detail/index.js'});require("pages/show/detail/components/discount-detail/index.js");$gwx16_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_20 || [];
function gz$gwx16_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'lookMore'])
Z([a,[3,'discount-information '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'isGameProject']],[1,'game-discount-information'],[1,'']]])
Z([3,'discount-main'])
Z([[7],[3,'supportWenhui']])
Z([[7],[3,'wenhuiActivityUrl']])
Z([[2,'&&'],[[7],[3,'setTicketList']],[[2,'>'],[[6],[[7],[3,'setTicketList']],[3,'length']],[1,0]]])
Z([[7],[3,'setTicketList']])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[2,'&&'],[[7],[3,'discountList']],[[2,'>'],[[6],[[7],[3,'discountList']],[3,'length']],[1,0]]])
Z([[7],[3,'discountList']])
Z(z[8])
Z(z[9])
Z([[2,'&&'],[[7],[3,'preferenceList']],[[2,'>'],[[6],[[7],[3,'preferenceList']],[3,'length']],[1,0]]])
Z([[7],[3,'preferenceList']])
Z(z[8])
Z(z[9])
Z([[2,'&&'],[[7],[3,'businessBatchList']],[[2,'>'],[[6],[[7],[3,'businessBatchList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_20=true;
var x=['./pages/show/detail/components/discount-information/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_20_1()
var bQF=_v()
_(r,bQF)
if(_oz(z,0,e,s,gg)){bQF.wxVkey=1
var oRF=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',3,e,s,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,4,e,s,gg)){oTF.wxVkey=1
var cYF=_v()
_(oTF,cYF)
if(_oz(z,5,e,s,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
}
var fUF=_v()
_(xSF,fUF)
if(_oz(z,6,e,s,gg)){fUF.wxVkey=1
var oZF=_v()
_(fUF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_v()
_(e4F,o6F)
if(_oz(z,9,t3F,a2F,gg)){o6F.wxVkey=1
}
o6F.wxXCkey=1
return e4F
}
oZF.wxXCkey=2
_2z(z,7,l1F,e,s,gg,oZF,'item','index','{{index}}')
}
var cVF=_v()
_(xSF,cVF)
if(_oz(z,10,e,s,gg)){cVF.wxVkey=1
var x7F=_v()
_(cVF,x7F)
var o8F=function(c0F,f9F,hAG,gg){
var cCG=_v()
_(hAG,cCG)
if(_oz(z,13,c0F,f9F,gg)){cCG.wxVkey=1
}
cCG.wxXCkey=1
return hAG
}
x7F.wxXCkey=2
_2z(z,11,o8F,e,s,gg,x7F,'item','index','{{index}}')
}
var hWF=_v()
_(xSF,hWF)
if(_oz(z,14,e,s,gg)){hWF.wxVkey=1
var oDG=_v()
_(hWF,oDG)
var lEG=function(tGG,aFG,eHG,gg){
var oJG=_v()
_(eHG,oJG)
if(_oz(z,17,tGG,aFG,gg)){oJG.wxVkey=1
}
oJG.wxXCkey=1
return eHG
}
oDG.wxXCkey=2
_2z(z,15,lEG,e,s,gg,oDG,'item','index','{{index}}')
}
var oXF=_v()
_(xSF,oXF)
if(_oz(z,18,e,s,gg)){oXF.wxVkey=1
}
oTF.wxXCkey=1
fUF.wxXCkey=1
cVF.wxXCkey=1
hWF.wxXCkey=1
oXF.wxXCkey=1
_(oRF,xSF)
_(bQF,oRF)
}
bQF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/discount-information/index.wxml'] = [$gwx16_XC_20, './pages/show/detail/components/discount-information/index.wxml'];else __wxAppCode__['pages/show/detail/components/discount-information/index.wxml'] = $gwx16_XC_20( './pages/show/detail/components/discount-information/index.wxml' );
	;__wxRoute = "pages/show/detail/components/discount-information/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/discount-information/index.js";define("pages/show/detail/components/discount-information/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{performanceInfo:{type:Object,value:null},promotional:{type:Object,observer:function(t){var e=t.discountList,i=t.setTicketList,s=t.projectGiftVO,n=t.preferenceList,o=t.supportWenhui,c=t.wenhuiActivityUrl,r=t.businessBatchList,u=e&&e.length||0,l=i&&i.length||0,p=s&&s.length||0,a=n&&n.length||0,h=r&&r.length||0,f=u+l+p+a+h;this.setData({discountList:e,setTicketList:i,projectGiftVO:s,preferenceList:n,supportWenhui:o,wenhuiActivityUrl:c,businessBatchList:r,batchList:h>5?r.slice(0,5):r,isShow:!!(e||i||s||n||o||r),total:f})}}},data:{isShow:!1,discountList:null,setTicketList:null,projectGiftVO:null,preferenceList:null,businessBatchList:null,total:0,supportWenhui:!1,wenhuiActivityUrl:""},methods:{lookMore:function(t){this.triggerEvent("popupDiscountDetail")},lookActivity:function(t){var e=t.target.dataset.url;getApp().goto("/pages/showsubs/webview/webview?url="+encodeURIComponent(e))}},attached:function(){this.triggerEvent("statsView")}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/discount-information/index.js'});require("pages/show/detail/components/discount-information/index.js");$gwx16_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_21 || [];
function gz$gwx16_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fansWrap'])
Z([3,'goSign'])
Z([3,'item early'])
Z([3,'b_movie_hgsz1xj6_mv'])
Z([[8],'custom',[[9],[[8],'performance_id',[[7],[3,'performanceId']]],[[8],'activityId',[[6],[[7],[3,'privilegeActivityVo']],[3,'activityId']]]]])
Z([[2,'&&'],[[7],[3,'showEarlyTime']],[[7],[3,'earlyTimeLimit']]])
Z([3,'#FFEAD8'])
Z([[7],[3,'mistiming']])
Z([[7],[3,'now']])
Z([[7],[3,'earlySaleTime']])
Z([3,'row t3 sp'])
Z([[2,'!'],[[7],[3,'showEarlyTime']]])
Z([[7],[3,'showEarlyTime']])
Z(z[12])
Z([3,'item normal'])
Z([3,'b_movie_mzrl1uns_mv'])
Z([[8],'custom',[[8],'performance_id',[[7],[3,'performanceId']]]])
Z([[7],[3,'showNormalTime']])
Z([3,'#ffe0dc'])
Z(z[7])
Z(z[8])
Z([[7],[3,'onSaleTime']])
Z([[7],[3,'isNeedOnSaleRemind']])
Z([3,'closeOnSaleRemindModal'])
Z([[7],[3,'mobile']])
Z([[7],[3,'showSalRemindModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_21=true;
var x=['./pages/show/detail/components/fans-bomb/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_21_1()
var oLG=_n('view')
_rz(z,oLG,'class',0,e,s,gg)
var fMG=_mz(z,'view',['bindtap',1,'class',1,'data-view_bid',2,'data-view_lab',3],[],e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,5,e,s,gg)){cNG.wxVkey=1
var hOG=_mz(z,'timer',['bg',6,'mistiming',1,'now',2,'onSaleTime',3],[],e,s,gg)
_(cNG,hOG)
}
var oPG=_n('view')
_rz(z,oPG,'class',10,e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,11,e,s,gg)){cQG.wxVkey=1
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,12,e,s,gg)){oRG.wxVkey=1
}
var lSG=_v()
_(oPG,lSG)
if(_oz(z,13,e,s,gg)){lSG.wxVkey=1
}
cQG.wxXCkey=1
oRG.wxXCkey=1
lSG.wxXCkey=1
_(fMG,oPG)
cNG.wxXCkey=1
cNG.wxXCkey=3
_(oLG,fMG)
var aTG=_mz(z,'view',['class',14,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,17,e,s,gg)){tUG.wxVkey=1
var bWG=_mz(z,'timer',['bg',18,'mistiming',1,'now',2,'onSaleTime',3],[],e,s,gg)
_(tUG,bWG)
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,22,e,s,gg)){eVG.wxVkey=1
}
tUG.wxXCkey=1
tUG.wxXCkey=3
eVG.wxXCkey=1
_(oLG,aTG)
var oXG=_mz(z,'remind-modal',['bind:closeRemind',23,'mobile',1,'show',2],[],e,s,gg)
_(oLG,oXG)
_(r,oLG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fans-bomb/index.wxml'] = [$gwx16_XC_21, './pages/show/detail/components/fans-bomb/index.wxml'];else __wxAppCode__['pages/show/detail/components/fans-bomb/index.wxml'] = $gwx16_XC_21( './pages/show/detail/components/fans-bomb/index.wxml' );
	;__wxRoute = "pages/show/detail/components/fans-bomb/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/fans-bomb/index.js";define("pages/show/detail/components/fans-bomb/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../config/show/showConfig"),i=e(require("../../../../../scripts/show/user")),a=e(require("./utils")),n=require("miniprogram-computed"),o=getApp();o.MovieComponent({behaviors:[n],properties:{privilegeActivityVo:{type:Object},earlySaleTime:{type:Number,default:0},onSaleTime:{type:Number},now:{type:Number,observer:function(e){this.handleEarlyLimit(e),this.judgeShowEarlyTime(e)}},mistiming:{type:Number},countdownTime:{type:Number},isNeedOnSaleRemind:{type:Number},performanceId:{type:Number},isNeedShowCountDownComponent:{type:Boolean},countDownEnd:{type:Boolean,observer:function(e){this.setData({showNormalTime:this.data.isNeedShowCountDownComponent&&!e&&this.data.now>this.data.countdownTime})}}},lifetimes:{attached:function(){this.setData({showEarlyTime:this.data.now<this.data.earlySaleTime,showNormalTime:this.data.isNeedShowCountDownComponent&&!this.data.countDownEnd&&this.data.now>this.data.countdownTime})}},data:{showSalRemindModal:!1,mobile:null,showEarlyTime:!1,earlyTimeLimit:!1,showNormalTime:!1},computed:{normalTimeStr:function(e){return(0,a.default)(e.onSaleTime).format("MM")+"月"+(0,a.default)(e.onSaleTime).format("DD")+"日 "+(0,a.default)(e.onSaleTime).format("HH:mm")},earlyTimeStr:function(e){return(0,a.default)(e.earlySaleTime).format("MM")+"月"+(0,a.default)(e.earlySaleTime).format("DD")+"日 "+(0,a.default)(e.earlySaleTime).format("HH:mm")}},methods:{judgeShowEarlyTime:function(e){this.setData({showEarlyTime:e<this.data.earlySaleTime})},handleEarlyLimit:function(e){var t=this.data.earlySaleTime-e,i=t<2592e5||2592e5===t;this.setData({earlyTimeLimit:i})},handleRemind:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function a(n,o){try{var r=t[n](o),s=r.value}catch(e){return void i(e)}if(!r.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function a(){var n,r,s,u;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!e.currentTarget.dataset.dis){a.next=3;break}return a.abrupt("return");case 3:return n=o.page(),a.next=6,n.requestSubscribeMessage({tplKey:"show_sale_remind",biz:"show",isShowGuide:!1}).catch((function(e){return e}));case 6:if((r=a.sent)&&r.success&&r.allAccept){a.next=10;break}return wx.showToast({title:"预约失败，请在右上角-设置-订阅消息中选择接收",icon:"none",duration:5e3}),a.abrupt("return");case 10:s=Number(e.target.dataset.type),u=s?"b_movie_ppfx82b3_mc":"b_movie_q7kprp9c_mc",t.setTag("movie",{c_c21utqjf:{bid:u,performance_id:t.data.performanceId,activityId:t.data.privilegeActivityVo.activityId}}),t.stats(u,{custom:{performance_id:t.data.performanceId,activityId:t.data.privilegeActivityVo.activityId}}),o.request().post("/my/odea/priority/purchase/reserveReminder").query({sellChannel:7,token:(0,i.default)(o.$user).token}).header({"content-type":"application/json"}).host("myodea").allowErrObj().send({projectId:t.data.performanceId,type:s,openId:o.$user.openId}).end().then((function(e){return e.body})).then((function(e){var i=(e.data,e.success),a=e.error;e.attrMaps,i?(wx.showToast({title:"预约成功",icon:"none",duration:3e3}),t.triggerEvent("changePrivilegeStatus",s)):wx.showToast({title:a.message||"接口异常",icon:"none",duration:3e3})})).catch((function(e){wx.showToast({title:e.message,icon:"none",duration:3e3})}));case 15:case"end":return a.stop()}}),a,t)})))()},closeOnSaleRemindModal:function(){this.setData({showSalRemindModal:!1})},jumpToWebview:function(e){o.goto("/pages/showsubs/webview/webview?url="+encodeURIComponent(e))},goSign:function(){this.setTag("movie",{b_movie_nnjw5e28_mc:{bid:"b_movie_nnjw5e28_mv",performance_id:this.data.performanceId,activityId:this.data.privilegeActivityVo.activityId}}),this.stats("b_movie_nnjw5e28_mc",{performance_id:this.data.performanceId,activityId:this.data.privilegeActivityVo.activityId});var e=(0,t.getH5Domain)();return wx.getStorageSync("webview-swimlane")&&(e="https://"+wx.getStorageSync("webview-swimlane")+"-sl-h5.51ping.com"),this.jumpToWebview(function(e,t){var i=e;return Object.keys(t).forEach((function(e){null!=t[e]&&(i+=i.includes("?")?"&"+e+"="+t[e]:"?"+e+"="+t[e])})),i}(e+"/myshowfe/trade/priorityPurchase",{projectId:this.data.performanceId}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/fans-bomb/index.js'});require("pages/show/detail/components/fans-bomb/index.js");$gwx16_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_22 || [];
function gz$gwx16_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'timeInfo']],[3,'days']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_22=true;
var x=['./pages/show/detail/components/fans-timer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_22_1()
var oZG=_v()
_(r,oZG)
if(_oz(z,0,e,s,gg)){oZG.wxVkey=1
}
oZG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fans-timer/index.wxml'] = [$gwx16_XC_22, './pages/show/detail/components/fans-timer/index.wxml'];else __wxAppCode__['pages/show/detail/components/fans-timer/index.wxml'] = $gwx16_XC_22( './pages/show/detail/components/fans-timer/index.wxml' );
	;__wxRoute = "pages/show/detail/components/fans-timer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/fans-timer/index.js";define("pages/show/detail/components/fans-timer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/time");Component({properties:{onSaleTime:{type:Number},mistiming:{type:Number},bg:{type:String},now:{type:Number,value:0,observer:function(e){if(!(0===e||e-this.data.onSaleTime>0)){var t=this.updateTime();this.setData({timeInfo:t})}}}},data:{timeInfo:{}},lifetimes:{detached:function(){},attached:function(){var e=this.getNowTime();this.setData({timeInfo:e})}},methods:{getNowTime:function(){var t=this.data,i=t.onSaleTime,n=t.now,a=t.mistiming,m=e.getRemainTime(a,n,i),s=e.getRemainDays(m),o=e.getRemainHours(m),r=e.getRemainMinutes(m),u=e.getRemainSeconds(m);return{days:s,hours:e._pad(o),minutes:e._pad(r),seconds:e._pad(u)}},updateTime:function(){return this.getNowTime()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/fans-timer/index.js'});require("pages/show/detail/components/fans-timer/index.js");$gwx16_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_23 || [];
function gz$gwx16_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_23=true;
var x=['./pages/show/detail/components/fill-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fill-info/index.wxml'] = [$gwx16_XC_23, './pages/show/detail/components/fill-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/fill-info/index.wxml'] = $gwx16_XC_23( './pages/show/detail/components/fill-info/index.wxml' );
	;__wxRoute = "pages/show/detail/components/fill-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/fill-info/index.js";define("pages/show/detail/components/fill-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{flag:{type:Boolean,value:!1},remindFlag:{type:Boolean,value:!1},pid:{type:Number,value:0}},ready:function(){},methods:{openFillInfo:function(){wx.navigateTo({url:"/pages/showsubs/general-info/index?id="+this.data.pid})}},attached:function(){this.triggerEvent("statsView")}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/fill-info/index.js'});require("pages/show/detail/components/fill-info/index.js");$gwx16_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_24 || [];
function gz$gwx16_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldShowFoldBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_24=true;
var x=['./pages/show/detail/components/fold-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_24_1()
var h3G=_v()
_(r,h3G)
if(_oz(z,0,e,s,gg)){h3G.wxVkey=1
}
h3G.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fold-card/index.wxml'] = [$gwx16_XC_24, './pages/show/detail/components/fold-card/index.wxml'];else __wxAppCode__['pages/show/detail/components/fold-card/index.wxml'] = $gwx16_XC_24( './pages/show/detail/components/fold-card/index.wxml' );
	;__wxRoute = "pages/show/detail/components/fold-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/fold-card/index.js";define("pages/show/detail/components/fold-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({externalClasses:[],properties:{label:{type:String},fold:{type:Boolean,value:!0,observer:function(t){this.setData({showAll:!t})}},foldTxt:{type:String,value:"收起"},unFoldTxt:{type:String,value:"展开"},maxLines:{type:Number,value:3},contentTxt:{type:String,value:"",observer:function(t){setTimeout(this.checkFold.bind(this),10)}}},data:{showAll:!1,shouldShowFoldBtn:!0},pageLifetimes:{},ready:function(){this.checkFold()},methods:{toggleFold:function(){this.setData({showAll:!this.data.showAll})},checkFold:function(){var t=this,e=this.createSelectorQuery();e.select("#content-wrapper").boundingClientRect(),e.exec((function(e){var o=e[0],n=!0;o&&o.height<20*t.data.maxLines-5&&(n=!1),t.setData({shouldShowFoldBtn:n})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/fold-card/index.js'});require("pages/show/detail/components/fold-card/index.js");$gwx16_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_25 || [];
function gz$gwx16_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'foldStatus']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_25=true;
var x=['./pages/show/detail/components/fold-mask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_25_1()
var c5G=_v()
_(r,c5G)
if(_oz(z,0,e,s,gg)){c5G.wxVkey=1
}
c5G.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fold-mask/index.wxml'] = [$gwx16_XC_25, './pages/show/detail/components/fold-mask/index.wxml'];else __wxAppCode__['pages/show/detail/components/fold-mask/index.wxml'] = $gwx16_XC_25( './pages/show/detail/components/fold-mask/index.wxml' );
	;__wxRoute = "pages/show/detail/components/fold-mask/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/fold-mask/index.js";define("pages/show/detail/components/fold-mask/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{foldStatus:Boolean,isDetail:Boolean,id:Number},ready:function(){this.data.isDetail&&this.stats("view","b_movie_9rec7wnu_mv",{performance_id:this.data.id})},methods:{toggleFoldMask:function(){this.triggerEvent("toggleFoldMask"),this.data.isDetail&&(this.setTag("movie",{c_c21utqjf:{bid:"b_movie_9rec7wnu_mc",performance_id:this.data.id}}),this.stats("b_movie_9rec7wnu_mc",{performance_id:this.data.id}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/fold-mask/index.js'});require("pages/show/detail/components/fold-mask/index.js");$gwx16_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_26 || [];
function gz$gwx16_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group-buying'])
Z([a,[3,'content '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'originList']],[3,'length']],[1,1]],[1,'only-one-item'],[1,'']]])
Z([3,'item'])
Z([[7],[3,'showList']])
Z([3,'productId'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]])
Z([[7],[3,'item']])
Z([[7],[3,'performanceId']])
Z([[2,'&&'],[[2,'<'],[[6],[[7],[3,'originList']],[3,'length']],[1,5]],[[7],[3,'showUpDown']]])
Z([3,'handleClickUpDown'])
Z([3,'show-up-down'])
Z([[7],[3,'isUp']])
Z([[2,'!'],[[7],[3,'isUp']]])
Z([[2,'>='],[[6],[[7],[3,'originList']],[3,'length']],[1,5]])
Z([[7],[3,'show']])
Z([3,'handleClose'])
Z([1,true])
Z([[7],[3,'popupInfo']])
Z([3,'index'])
Z(z[2])
Z([[7],[3,'originList']])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'originList']],[3,'length']],[1,1]]])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_26=true;
var x=['./pages/show/detail/components/group-buying/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_26_1()
var l7G=_n('view')
_rz(z,l7G,'class',0,e,s,gg)
var t9G=_n('view')
_rz(z,t9G,'class',1,e,s,gg)
var oBH=_v()
_(t9G,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_mz(z,'item',['bind:onCountDownFinish',5,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],fEH,oDH,gg)
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=4
_2z(z,3,xCH,e,s,gg,oBH,'item','index','productId')
var e0G=_v()
_(t9G,e0G)
if(_oz(z,10,e,s,gg)){e0G.wxVkey=1
var cIH=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,13,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,14,e,s,gg)){lKH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(e0G,cIH)
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,15,e,s,gg)){bAH.wxVkey=1
}
e0G.wxXCkey=1
bAH.wxXCkey=1
_(l7G,t9G)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,16,e,s,gg)){a8G.wxVkey=1
var aLH=_mz(z,'popup',['bind:tapclose',17,'hasMask',1,'info',2],[],e,s,gg)
var tMH=_v()
_(aLH,tMH)
var eNH=function(oPH,bOH,xQH,gg){
var fSH=_mz(z,'item',['bind:onCountDownFinish',24,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],oPH,bOH,gg)
_(xQH,fSH)
return xQH
}
tMH.wxXCkey=4
_2z(z,22,eNH,e,s,gg,tMH,'item','index','productId')
_(a8G,aLH)
}
a8G.wxXCkey=1
a8G.wxXCkey=3
_(r,l7G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/group-buying/index.wxml'] = [$gwx16_XC_26, './pages/show/detail/components/group-buying/index.wxml'];else __wxAppCode__['pages/show/detail/components/group-buying/index.wxml'] = $gwx16_XC_26( './pages/show/detail/components/group-buying/index.wxml' );
	;__wxRoute = "pages/show/detail/components/group-buying/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/group-buying/index.js";define("pages/show/detail/components/group-buying/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed");getApp().MovieComponent({behaviors:[t],properties:{list:{type:Array,value:[]},performanceId:{type:Number},cityId:{type:Number,observer:function(t){this.setData({cityId:t})}}},data:{originList:[],isUp:!1,show:!1,showList:[],showUpDown:!1,popupInfo:{title:"全部团购",class:"group-buy-popup"}},methods:{handleClickUpDown:function(){this.data.isUp?this.showTop1():(this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.setData({showList:this.data.originList})),this.setData({isUp:!this.data.isUp})},showTop1:function(){this.setData({showList:this.data.originList.slice(0,1)})},handleOpenPopup:function(){this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_u1qm498q_mv",{performance_id:this.properties.performanceId}),this.setData({show:!0}),this.triggerEvent("getGroupBuy")},handleClose:function(){this.setData({show:!1})},handleShowUpDown:function(){this.setData({showUpDown:!0})},onCountDownFinish:function(){this.triggerEvent("onCountDownFinish")}},computed:{showList:function(t){var i=t.list;return i.length>1?i.slice(0,1):i},showUpDown:function(t){return t.list.length>1},originList:function(t){return t.list}},ready:function(){this.properties.list.length>1&&this.stats("view","b_movie_yau8a1ro_mv",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_ztrcbf6r_mv",{performance_id:this.properties.performanceId})}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/group-buying/index.js'});require("pages/show/detail/components/group-buying/index.js");$gwx16_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_27 || [];
function gz$gwx16_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'group-buying-item '],[[2,'?:'],[[7],[3,'isLastChild']],[1,'last-child'],[1,'']]])
Z([3,'left-info'])
Z([3,'lIndex'])
Z([3,'lItem'])
Z([[6],[[7],[3,'item']],[3,'labels']])
Z([3,'productId'])
Z([[2,'!=='],[[7],[3,'lIndex']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'labels']],[3,'length']],[1,1]]])
Z([3,'price-group'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'sellPrice']],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z(z[9])
Z([[2,'!'],[[7],[3,'timeIsEnd']]])
Z([[7],[3,'timeIsEnd']])
Z([3,'right-btn time-end'])
Z([[6],[[7],[3,'item']],[3,'sellNumDesc']])
Z([[7],[3,'item']])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'item']],[3,'currentTime']])
Z([[6],[[7],[3,'item']],[3,'endTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_27=true;
var x=['./pages/show/detail/components/group-buying/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_27_1()
var hUH=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oXH=_n('view')
_rz(z,oXH,'class',2,e,s,gg)
var lYH=_v()
_(oXH,lYH)
var aZH=function(e2H,t1H,b3H,gg){
var x5H=_v()
_(b3H,x5H)
if(_oz(z,7,e2H,t1H,gg)){x5H.wxVkey=1
}
x5H.wxXCkey=1
return b3H
}
lYH.wxXCkey=2
_2z(z,5,aZH,e,s,gg,lYH,'lItem','lIndex','productId')
var o6H=_n('view')
_rz(z,o6H,'class',8,e,s,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,9,e,s,gg)){f7H.wxVkey=1
}
var c8H=_v()
_(o6H,c8H)
if(_oz(z,10,e,s,gg)){c8H.wxVkey=1
}
f7H.wxXCkey=1
c8H.wxXCkey=1
_(oXH,o6H)
_(hUH,oXH)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,11,e,s,gg)){oVH.wxVkey=1
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,12,e,s,gg)){cWH.wxVkey=1
var h9H=_n('view')
_rz(z,h9H,'class',13,e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,14,e,s,gg)){o0H.wxVkey=1
}
var cAI=_v()
_(h9H,cAI)
if(_oz(z,15,e,s,gg)){cAI.wxVkey=1
var oBI=_mz(z,'group-purchase-count-down',['bind:onCountDownFinish',16,'currentTime',1,'endTime',2],[],e,s,gg)
_(cAI,oBI)
}
o0H.wxXCkey=1
cAI.wxXCkey=1
cAI.wxXCkey=3
_(cWH,h9H)
}
oVH.wxXCkey=1
cWH.wxXCkey=1
cWH.wxXCkey=3
_(r,hUH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/group-buying/item/index.wxml'] = [$gwx16_XC_27, './pages/show/detail/components/group-buying/item/index.wxml'];else __wxAppCode__['pages/show/detail/components/group-buying/item/index.wxml'] = $gwx16_XC_27( './pages/show/detail/components/group-buying/item/index.wxml' );
	;__wxRoute = "pages/show/detail/components/group-buying/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/group-buying/item/index.js";define("pages/show/detail/components/group-buying/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../../scripts/date2"),i=(e=t)&&e.__esModule?e:{default:e},r=require("miniprogram-computed"),n=getApp();n.MovieComponent({properties:{item:{type:Object,value:{},observer:function(e){var t=e.currentTime,i=e.startTime,r=i-t;t>=i?this.setData({timeIsEnd:!0}):r<3e5&&this.startCountTime(r)}},onlyOneItem:{type:Boolean,value:!1},performanceId:{type:Number},cityId:{type:Number},isLastChild:{type:Boolean}},behaviors:[r],data:{interval:null,timeIsEnd:!1,sellTime:""},methods:{startCountTime:function(e){var t=this;this.setData({interval:null}),clearInterval(this.data.interval);var i=e/1e3,r=0,n=setInterval((function(){++r>=i&&(t.setData({timeIsEnd:!0,interval:null}),clearInterval(t.data.interval))}),1e3);this.setData({interval:n})},queryUrl:function(e,t){var i=e;return Object.keys(t).forEach((function(e){i=i.includes("?")?i+"&"+e+"="+t[e]:i+"?"+e+"="+t[e]})),i},handleClick:function(){this.data.timeIsEnd?this.stats("b_movie_ip0qmmzc_mc",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}):this.stats("b_movie_xgsgiwnt_mc",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}),n.goto("/pages/webview/webview?url="+encodeURIComponent(this.queryUrl(this.properties.item.detailLink,{cityId:this.properties.cityId})))},onCountDownFinish:function(){this.triggerEvent("onCountDownFinish")}},ready:function(){this.data.timeIsEnd?this.stats("view","b_movie_ip0qmmzc_mv",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId}):this.stats("view","b_movie_xgsgiwnt_mv",{performance_id:this.properties.performanceId,groupbuying_id:this.properties.item.productId})},lifetimes:{detached:function(){this.setData({interval:null}),clearInterval(this.data.interval)}},computed:{sellTime:function(e){return new i.default(e.item.startTime).toString("MM月dd日 HH:mm开抢")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/group-buying/item/index.js'});require("pages/show/detail/components/group-buying/item/index.js");$gwx16_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_28 || [];
function gz$gwx16_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'show-info '],[[2,'?:'],[[7],[3,'isGameProject']],[1,''],[1,'heightNormal']]])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'billBoardVO']],[[2,'!'],[[7],[3,'isGameProject']]]],[1,'infoFlex'],[1,'']])
Z([a,[3,'show-name '],[[2,'?:'],[[6],[[7],[3,'performance']],[3,'self']],[1,'show-name-has-tap'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'self']],[[6],[[7],[3,'performance']],[3,'generalAgent']]],[[6],[[7],[3,'performance']],[3,'exclusive']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'self']],[[2,'!'],[[6],[[7],[3,'performance']],[3,'generalAgent']]]],[[6],[[7],[3,'performance']],[3,'exclusive']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'self']],[[6],[[7],[3,'performance']],[3,'generalAgent']]],[[2,'!'],[[6],[[7],[3,'performance']],[3,'exclusive']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'projectType']],[1,1]],[1,false]])
Z([[7],[3,'isGameProject']])
Z([3,'game-project-txt-wrapper'])
Z([[7],[3,'gameProjectPlayStr']])
Z([[7],[3,'normalTagsStr']])
Z([[6],[[7],[3,'performance']],[3,'billBoardVO']])
Z([[2,'!'],[[7],[3,'isGameProject']]])
Z([3,'show-price'])
Z([[2,'!'],[[6],[[7],[3,'performance']],[3,'priceRangeType']]])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'performance']],[3,'priceList']]]],[[2,'>='],[[6],[[6],[[7],[3,'performance']],[3,'priceList']],[3,'length']],[1,2]]])
Z([[2,'==='],[[6],[[7],[3,'performance']],[3,'priceRangeType']],[1,1]])
Z([[6],[[7],[3,'performance']],[3,'seatUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_28=true;
var x=['./pages/show/detail/components/header-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_28_1()
var aDI=_n('view')
_rz(z,aDI,'class',0,e,s,gg)
var eFI=_n('view')
_rz(z,eFI,'class',1,e,s,gg)
var xII=_n('view')
_rz(z,xII,'class',2,e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,3,e,s,gg)){oJI.wxVkey=1
}
var fKI=_v()
_(xII,fKI)
if(_oz(z,4,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(xII,cLI)
if(_oz(z,5,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(xII,hMI)
if(_oz(z,6,e,s,gg)){hMI.wxVkey=1
}
oJI.wxXCkey=1
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
_(eFI,xII)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,7,e,s,gg)){bGI.wxVkey=1
var oNI=_n('view')
_rz(z,oNI,'class',8,e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,9,e,s,gg)){cOI.wxVkey=1
}
var oPI=_v()
_(oNI,oPI)
if(_oz(z,10,e,s,gg)){oPI.wxVkey=1
}
cOI.wxXCkey=1
oPI.wxXCkey=1
_(bGI,oNI)
}
var oHI=_v()
_(eFI,oHI)
if(_oz(z,11,e,s,gg)){oHI.wxVkey=1
}
bGI.wxXCkey=1
oHI.wxXCkey=1
_(aDI,eFI)
var lQI=_n('slot')
_(aDI,lQI)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,12,e,s,gg)){tEI.wxVkey=1
var aRI=_n('view')
_rz(z,aRI,'class',13,e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,14,e,s,gg)){tSI.wxVkey=1
var bUI=_v()
_(tSI,bUI)
if(_oz(z,15,e,s,gg)){bUI.wxVkey=1
}
bUI.wxXCkey=1
}
else if(_oz(z,16,e,s,gg)){tSI.wxVkey=2
}
var eTI=_v()
_(aRI,eTI)
if(_oz(z,17,e,s,gg)){eTI.wxVkey=1
}
tSI.wxXCkey=1
eTI.wxXCkey=1
_(tEI,aRI)
}
tEI.wxXCkey=1
_(r,aDI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/header-info/index.wxml'] = [$gwx16_XC_28, './pages/show/detail/components/header-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/header-info/index.wxml'] = $gwx16_XC_28( './pages/show/detail/components/header-info/index.wxml' );
	;__wxRoute = "pages/show/detail/components/header-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/header-info/index.js";define("pages/show/detail/components/header-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("miniprogram-computed"),r=getApp();r.MovieComponent({externalClasses:["header-info-class"],behaviors:[e],properties:{performance:Object,pixelRatio:Number,projectType:Number},data:{imagePath:null},computed:{normalTagsStr:function(e){var r=e.performance;return r&&(r.normalTags||[]).join(" / ")},gameProjectPlayStr:function(e){var r=e.performance;if(!r)return"";var t=r.playerMaxNumLimit,a=r.playerMinNumLimit,o=r.playTime,i=r.saleType;return 14!==r.categoryId?"":1===i?a+"-"+t+" 人 / "+o+" 分钟":o+" 分钟"},isGameProject:function(e){var r=e.performance;return r&&14===r.categoryId}},methods:{onTapPhoto:function(e){var r=this.properties.performance.seatUrl;r&&r.length>0&&wx.previewImage({current:r,urls:[r]}),this.triggerEvent("statsView")},goToshop:function(){var e=this.data.performance,r=e.lat,t=e.lng,a=e.address,o=e.shopName;r&&t&&wx.openLocation({latitude:r,longitude:t,name:o,address:a})},gotoTop:function(e){var t=e.currentTarget.dataset,a=t.attrtype,o=t.categoryid;this.setTag("movie",{c_c21utqjf:{bid:"b_movie_7973vwvx_mc",performance_id:this.data.performance.performanceId}}),this.stats("b_movie_7973vwvx_mc",{performance_id:this.data.performance.performanceId});var i=this.data.performance.cityId||0;r.goto("/pages/showsubs/top/index?type=2&attr="+a+"&id="+o+"&city="+i)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/header-info/index.js'});require("pages/show/detail/components/header-info/index.js");$gwx16_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_29 || [];
function gz$gwx16_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_29=true;
var x=['./pages/show/detail/components/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_29_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/home/index.wxml'] = [$gwx16_XC_29, './pages/show/detail/components/home/index.wxml'];else __wxAppCode__['pages/show/detail/components/home/index.wxml'] = $gwx16_XC_29( './pages/show/detail/components/home/index.wxml' );
	;__wxRoute = "pages/show/detail/components/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/home/index.js";define("pages/show/detail/components/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{},methods:{goHome:function(){this.triggerEvent("statsClick"),wx.switchTab({url:"/pages/show/index/index"})}},attached:function(){this.triggerEvent("statsView")}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/home/index.js'});require("pages/show/detail/components/home/index.js");$gwx16_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_30 || [];
function gz$gwx16_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'tabList']],[[6],[[7],[3,'tabList']],[3,'length']]])
Z([3,'index-tab-wrapper'])
Z([[2,'!'],[[7],[3,'hideHeader']]])
Z([3,'index-tab-content'])
Z([[7],[3,'tabList']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'id']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_30=true;
var x=['./pages/show/detail/components/index-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_30_1()
var oXI=_v()
_(r,oXI)
if(_oz(z,0,e,s,gg)){oXI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'class',1,e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,2,e,s,gg)){cZI.wxVkey=1
}
var h1I=_n('view')
_rz(z,h1I,'class',3,e,s,gg)
var o2I=_v()
_(h1I,o2I)
var c3I=function(l5I,o4I,a6I,gg){
var e8I=_n('slot')
_rz(z,e8I,'name',6,l5I,o4I,gg)
_(a6I,e8I)
return a6I
}
o2I.wxXCkey=2
_2z(z,4,c3I,e,s,gg,o2I,'item','index','id')
var b9I=_n('slot')
_(h1I,b9I)
_(fYI,h1I)
cZI.wxXCkey=1
_(oXI,fYI)
}
oXI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/index-tab/index.wxml'] = [$gwx16_XC_30, './pages/show/detail/components/index-tab/index.wxml'];else __wxAppCode__['pages/show/detail/components/index-tab/index.wxml'] = $gwx16_XC_30( './pages/show/detail/components/index-tab/index.wxml' );
	;__wxRoute = "pages/show/detail/components/index-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/index-tab/index.js";define("pages/show/detail/components/index-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({externalClasses:[],options:{multipleSlots:!0},properties:{tabList:{type:Array,value:[],observer:function(){}},fixedTop:{type:Number,value:0},scrollWrapperId:{type:String,value:""},isNewDetail:{type:Boolean,value:!0},hideHeader:{type:Boolean}},data:{activeId:""},ready:function(){var e=(this.data.tabList[0]||{}).id;this.setData({activeId:e}),this.triggerEvent("tabChange",e),this.handelPageScroll()},methods:{handelPageScroll:function(){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(a,i){try{var o=t[a](i),c=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function r(){var n,a,i,o,c,u,s,l,p,d;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=wx.getSystemInfoSync(),a=n.windowHeight,i=t.data.fixedTop+e.rpx2px(100),o=!0,c=!1,u=void 0,r.prev=5,s=regeneratorRuntime.mark((function e(){var r,n,o,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=p.value,e.next=3,new Promise((function(e,t){wx.createSelectorQuery().select("#"+r.id).boundingClientRect().exec((function(t){e(t[0])}))}));case 3:if(n=e.sent){e.next=6;break}return e.abrupt("return","continue");case 6:if(o=n.top,c=n.height,!(Math.min(a,o+c)-Math.max(i,o)>0)){e.next=12;break}return t.setData({activeId:r.id}),t.triggerEvent("tabChange",r.id),e.abrupt("return","break");case 12:case"end":return e.stop()}}),e,t)})),l=t.data.tabList[Symbol.iterator]();case 8:if(o=(p=l.next()).done){r.next=19;break}return r.delegateYield(s(),"t0",10);case 10:d=r.t0,r.t1=d,r.next="continue"===r.t1?14:"break"===r.t1?15:16;break;case 14:return r.abrupt("continue",16);case 15:return r.abrupt("break",19);case 16:o=!0,r.next=8;break;case 19:r.next=25;break;case 21:r.prev=21,r.t2=r.catch(5),c=!0,u=r.t2;case 25:r.prev=25,r.prev=26,!o&&l.return&&l.return();case 28:if(r.prev=28,!c){r.next=31;break}throw u;case 31:return r.finish(28);case 32:return r.finish(25);case 33:case"end":return r.stop()}}),r,t,[[5,21,25,33],[26,,28,32]])})))()},handleTabClick:function(t){var r=(t.currentTarget.dataset||{}).id;if(r){var n=e.rpx2px(100);wx.createSelectorQuery().select("#"+this.data.scrollWrapperId).boundingClientRect().exec((function(e){if(e[0]){var t=e[0].top;wx.createSelectorQuery().select("#"+r).boundingClientRect().exec((function(e){if(e[0]){var a=e[0].top;wx.pageScrollTo({scrollTop:a-t-n})}else wx.pageScrollTo({selector:"#"+r})}))}else wx.pageScrollTo({selector:"#"+r})}))}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/index-tab/index.js'});require("pages/show/detail/components/index-tab/index.js");$gwx16_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_31 || [];
function gz$gwx16_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_31=true;
var x=['./pages/show/detail/components/kugou-music/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/kugou-music/index.wxml'] = [$gwx16_XC_31, './pages/show/detail/components/kugou-music/index.wxml'];else __wxAppCode__['pages/show/detail/components/kugou-music/index.wxml'] = $gwx16_XC_31( './pages/show/detail/components/kugou-music/index.wxml' );
	;__wxRoute = "pages/show/detail/components/kugou-music/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/kugou-music/index.js";define("pages/show/detail/components/kugou-music/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{artistName:String,artistAvatar:String,musicList:Array,componentId:String},ready:function(){var t=this.data.componentId;this.triggerEvent("ready",t)},attached:function(){this.triggerEvent("statsView")},methods:{goToMusic:function(t){var r=t.currentTarget.dataset.url;this.triggerEvent("goToMusic",{url:r})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/kugou-music/index.js'});require("pages/show/detail/components/kugou-music/index.js");$gwx16_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_32 || [];
function gz$gwx16_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'lightList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_32=true;
var x=['./pages/show/detail/components/light/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_32_1()
var oBJ=_v()
_(r,oBJ)
if(_oz(z,0,e,s,gg)){oBJ.wxVkey=1
}
oBJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/light/index.wxml'] = [$gwx16_XC_32, './pages/show/detail/components/light/index.wxml'];else __wxAppCode__['pages/show/detail/components/light/index.wxml'] = $gwx16_XC_32( './pages/show/detail/components/light/index.wxml' );
	;__wxRoute = "pages/show/detail/components/light/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/light/index.js";define("pages/show/detail/components/light/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{brightName:String,lightList:Array,componentId:String,isCategory:Boolean},ready:function(){var t=this.data.componentId;this.triggerEvent("ready",t)},attached:function(){this.triggerEvent("statsView")}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/light/index.js'});require("pages/show/detail/components/light/index.js");$gwx16_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_33 || [];
function gz$gwx16_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_33=true;
var x=['./pages/show/detail/components/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_33_1()
var cDJ=_v()
_(r,cDJ)
if(_oz(z,0,e,s,gg)){cDJ.wxVkey=1
}
cDJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/loading/index.wxml'] = [$gwx16_XC_33, './pages/show/detail/components/loading/index.wxml'];else __wxAppCode__['pages/show/detail/components/loading/index.wxml'] = $gwx16_XC_33( './pages/show/detail/components/loading/index.wxml' );
	;__wxRoute = "pages/show/detail/components/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/loading/index.js";define("pages/show/detail/components/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{marginTop:{type:Number,value:0}},data:{show:!1},detached:function(){this.clearTimerId()},methods:{showLoading:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.setData({show:!0}),this.clearTimerId(),i>0&&(this.timerId=setTimeout((function(){t.timerId=null,t.setData({show:!1})}),i))},hideLoading:function(){this.setData({show:!1}),this.clearTimerId()},clearTimerId:function(){this.timerId&&(clearTimeout(this.timerId),this.timerId=null)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/loading/index.js'});require("pages/show/detail/components/loading/index.js");$gwx16_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_34 || [];
function gz$gwx16_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'performanceInfo']])
Z([3,'right'])
Z([a,[3,'rTop '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]],[1,'has-icon'],[1,'']]])
Z([3,'name-con'])
Z([3,'show-name-con'])
Z([3,'openAllName'])
Z([a,[3,'name '],[[7],[3,'nameClass']]])
Z([3,'nameConEL'])
Z([[7],[3,'showExclusiveAgentIcon']])
Z([[7],[3,'showGeneralAgentIcon']])
Z([[7],[3,'nameMore']])
Z([[2,'&&'],[[7],[3,'nameMore']],[[7],[3,'openName']]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']])
Z([[7],[3,'detailActivityTagUrl']])
Z([3,'rBottom'])
Z([3,'discountInfo'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,1]])
Z([[2,'!'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']]])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z([[6],[[7],[3,'performanceInfo']],[3,'seatUrl']])
Z(z[16])
Z([a,[3,'priceWarp '],[[2,'?:'],[[7],[3,'priceWarpFlex']],[1,'priceWarpFlex'],[1,'']]])
Z([a,[3,'price-con '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,'pending'],[1,'']]])
Z(z[19])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z(z[18])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'discountPriceStr']]],[[7],[3,'discountHtmlSnip']]])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_34=true;
var x=['./pages/show/detail/components/new/basic-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_34_1()
var oFJ=_v()
_(r,oFJ)
if(_oz(z,0,e,s,gg)){oFJ.wxVkey=1
var cGJ=_n('view')
_rz(z,cGJ,'class',1,e,s,gg)
var lIJ=_n('view')
_rz(z,lIJ,'class',2,e,s,gg)
var tKJ=_mz(z,'view',['class',3,'id',1],[],e,s,gg)
var oNJ=_mz(z,'view',['bindtap',5,'class',1,'id',2],[],e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,8,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(oNJ,oPJ)
if(_oz(z,9,e,s,gg)){oPJ.wxVkey=1
}
var fQJ=_v()
_(oNJ,fQJ)
if(_oz(z,10,e,s,gg)){fQJ.wxVkey=1
}
xOJ.wxXCkey=1
oPJ.wxXCkey=1
fQJ.wxXCkey=1
_(tKJ,oNJ)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,11,e,s,gg)){eLJ.wxVkey=1
}
var bMJ=_v()
_(tKJ,bMJ)
if(_oz(z,12,e,s,gg)){bMJ.wxVkey=1
var cRJ=_n('license-info-icon')
_rz(z,cRJ,'performanceId',13,e,s,gg)
_(bMJ,cRJ)
}
eLJ.wxXCkey=1
bMJ.wxXCkey=1
bMJ.wxXCkey=3
_(lIJ,tKJ)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,14,e,s,gg)){aJJ.wxVkey=1
}
aJJ.wxXCkey=1
_(cGJ,lIJ)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,15,e,s,gg)){oHJ.wxVkey=1
var hSJ=_n('view')
_rz(z,hSJ,'class',16,e,s,gg)
var cUJ=_n('view')
_rz(z,cUJ,'class',17,e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,18,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_v()
_(cUJ,lWJ)
if(_oz(z,19,e,s,gg)){lWJ.wxVkey=1
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,20,e,s,gg)){aXJ.wxVkey=1
}
aXJ.wxXCkey=1
}
oVJ.wxXCkey=1
lWJ.wxXCkey=1
_(hSJ,cUJ)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,21,e,s,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
_(oHJ,hSJ)
}
else{oHJ.wxVkey=2
var tYJ=_n('view')
_rz(z,tYJ,'class',22,e,s,gg)
var b1J=_n('view')
_rz(z,b1J,'class',23,e,s,gg)
var x3J=_n('view')
_rz(z,x3J,'class',24,e,s,gg)
var o4J=_v()
_(x3J,o4J)
if(_oz(z,25,e,s,gg)){o4J.wxVkey=1
var c6J=_v()
_(o4J,c6J)
if(_oz(z,26,e,s,gg)){c6J.wxVkey=1
}
c6J.wxXCkey=1
}
var f5J=_v()
_(x3J,f5J)
if(_oz(z,27,e,s,gg)){f5J.wxVkey=1
}
o4J.wxXCkey=1
f5J.wxXCkey=1
_(b1J,x3J)
var o2J=_v()
_(b1J,o2J)
if(_oz(z,28,e,s,gg)){o2J.wxVkey=1
}
o2J.wxXCkey=1
_(tYJ,b1J)
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,29,e,s,gg)){eZJ.wxVkey=1
}
eZJ.wxXCkey=1
_(oHJ,tYJ)
}
oHJ.wxXCkey=1
_(oFJ,cGJ)
}
oFJ.wxXCkey=1
oFJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/basic-info/index.wxml'] = [$gwx16_XC_34, './pages/show/detail/components/new/basic-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/basic-info/index.wxml'] = $gwx16_XC_34( './pages/show/detail/components/new/basic-info/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/basic-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/basic-info/index.js";define("pages/show/detail/components/new/basic-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../utils"),t=require("miniprogram-computed"),n=getApp();n.MovieComponent({behaviors:[t],properties:{performanceInfo:Object},data:{nameMore:!1,openName:!1,defaultNameClass:""},ready:function(){this.initNameStr(),this.data.performanceInfo&&this.data.performanceInfo.discountPriceStr&&this.stats("view","b_movie_rmdy3t3g_mv",{performance_id:this.data.performanceInfo.performanceId})},computed:{smallTag:function(e){return e.performanceInfo&&e.performanceInfo.sellPriceList&&e.performanceInfo.sellPriceList[0]&&e.performanceInfo.sellPriceList[1]&&e.performanceInfo.sellPriceList[0].length+e.performanceInfo.sellPriceList[1].length>7},detailActivityTagUrl:function(e){var t=e.performanceInfo;if(!t)return"";var n=t.couponActivityTagVO,r=t.promotional,a=t.detailActivityTagUrl;return n&&n.detailActivityTagUrl||a?a||n&&n.detailActivityTagUrl:r&&r.promotionDetails&&r.promotionDetails.some((function(e){return 1===e.type}))?"https://p0.pipi.cn/rock/prod/common/image/5130b368a27d0b1257dd84f4f734df49.png?imageMogr2/thumbnail/2500x2500%3E":""},showGeneralAgentIcon:function(t){return"generalAgent"===(0,e.caculateTapStatus)(t.performanceInfo)},showExclusiveAgentIcon:function(t){return["exclusive","exclusive-agent"].includes((0,e.caculateTapStatus)(t.performanceInfo))},tagType:function(t){return(0,e.caculateTapStatus)(t.performanceInfo)},tagWidth:function(t){var n=(0,e.caculateTapStatus)(t.performanceInfo);return"generalAgent"===n?80:"exclusive"===n||"exclusive-agent"===n?68:0},nameMax2Line:function(e){return!!(e.performanceInfo&&e.performanceInfo.billBoardVO&&e.performanceInfo.discountPriceStr)},nameClass:function(e){return e.defaultNameClass?e.defaultNameClass:e.nameMore?e.nameMax2Line?"line-2":"line-3":""},priceWarpFlex:function(e){var t=e.performanceInfo;if(t&&t.discountPriceStr)return t.seatUrl?t.discountPriceStr&&t.discountPriceStr.length<12:t.discountPriceStr&&t.discountPriceStr.length<20},discountHtmlSnip:function(e){try{return e.performanceInfo.discountPriceStr.includes("折后")?"":e.performanceInfo.discountPriceStr.includes("张 | ")?'<span style="margin-right: 2px;font-weight: bold">套票</span>'+e.performanceInfo.discountPriceStr.split(" | ")[1].split("元")[0]+'<span style="margin-left: 2px;font-weight: bold">元<span style="margin:0 2px">/</span>张</span>':e.performanceInfo&&e.performanceInfo.discountPriceStr?e.performanceInfo.discountPriceStr.split("/").map((function(e){return e.trim()})).join('<span style="padding: 0 2px">/</span>').split("|").map((function(e){return e.trim()})).join('<span style="padding: 0 3px 0 2px">|</span>'):""}catch(e){return null}}},methods:{getElById:function(e){var t=this;return new Promise((function(n,r){t.createSelectorQuery().select("#"+e).boundingClientRect((function(e){n(e)})).exec()}))},initNameStr:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,i){try{var o=t[a](i),c=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(c).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.createSelectorQuery().in(e).select("#nameConEL").boundingClientRect((function(t){if(t){var n=t.height>(e.data.nameMax2Line?54:76);n||e.setData({defaultNameClass:"line-3"}),e.setData({nameMore:n})}})).exec();case 1:case"end":return t.stop()}}),t,e)})))()},openAllName:function(){this.data.nameMore&&this.setData({openName:!this.data.openName})},openCouponModal:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_rmdy3t3g_mc",performance_id:this.data.performanceInfo.performanceId}}),this.stats("b_movie_rmdy3t3g_mc",{performance_id:this.data.performanceInfo.performanceId}),this.triggerEvent("popupDiscountDetail")},seatPreview:function(e){var t=this.data.performanceInfo.seatUrl;t&&t.length>0&&wx.previewImage({current:t,urls:[t]}),this.triggerEvent("statsView")},posterPreview:function(){wx.previewImage({current:this.data.performanceInfo.posterUrl,urls:[this.data.performanceInfo.posterUrl]})},gotoTop:function(e){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_7973vwvx_mc",performance_id:this.data.performanceInfo.performanceId}}),this.stats("b_movie_7973vwvx_mc",{performance_id:this.data.performanceInfo.performanceId});var t=e.currentTarget.dataset,r=t.attrtype,a=t.categoryid,i=this.data.performanceInfo.cityId||0;n.goto("/pages/showsubs/top/index?type=2&attr="+r+"&city="+i+"&id="+a)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/basic-info/index.js'});require("pages/show/detail/components/new/basic-info/index.js");$gwx16_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_35 || [];
function gz$gwx16_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_35=true;
var x=['./pages/show/detail/components/new/buy-instruction/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_35_1()
var o8J=_v()
_(r,o8J)
if(_oz(z,0,e,s,gg)){o8J.wxVkey=1
}
o8J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/buy-instruction/index.wxml'] = [$gwx16_XC_35, './pages/show/detail/components/new/buy-instruction/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/buy-instruction/index.wxml'] = $gwx16_XC_35( './pages/show/detail/components/new/buy-instruction/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/buy-instruction/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/buy-instruction/index.js";define("pages/show/detail/components/new/buy-instruction/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{ticketNotes:{type:Array},isCategory:Boolean},data:{showList:[],list:[],showPop:!1},ready:function(){var t=this.data.ticketNotes.map((function(t,o){return t.class=o%2==0?"paddingR":"paddingL",t.contentList=t.content.split("\n"),t.contentOrigin=t.content.replace(/\<br \/\>/g,""),t}));this.setData({list:t,showList:t.slice(0,8)}),this.triggerEvent("ready","goupiaoText"),this.triggerEvent("showBuyInstructionViewStats")},methods:{triggerPop:function(){this.setData({showPop:!this.data.showPop}),this.data.showPop&&this.triggerEvent("showBuyInstructionClickStats")},onClose:function(){this.setData({showPop:!1})},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/buy-instruction/index.js'});require("pages/show/detail/components/new/buy-instruction/index.js");$gwx16_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_36 || [];
function gz$gwx16_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_36=true;
var x=['./pages/show/detail/components/new/comment-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/comment-tips/index.wxml'] = [$gwx16_XC_36, './pages/show/detail/components/new/comment-tips/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/comment-tips/index.wxml'] = $gwx16_XC_36( './pages/show/detail/components/new/comment-tips/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/comment-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/comment-tips/index.js";define("pages/show/detail/components/new/comment-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({methods:{onClose:function(){this.triggerEvent("onClose")},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/comment-tips/index.js'});require("pages/show/detail/components/new/comment-tips/index.js");$gwx16_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_37 || [];
function gz$gwx16_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-comment-con'])
Z([[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]])
Z([[6],[[7],[3,'commentInfo']],[3,'commentStatus']])
Z([[7],[3,'isShowCommentTips']])
Z([3,'triggerCommentTip'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_37=true;
var x=['./pages/show/detail/components/new/comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_37_1()
var lAK=_n('view')
_rz(z,lAK,'class',0,e,s,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,1,e,s,gg)){aBK.wxVkey=1
var eDK=_v()
_(aBK,eDK)
if(_oz(z,2,e,s,gg)){eDK.wxVkey=1
}
eDK.wxXCkey=1
}
else{aBK.wxVkey=2
}
var tCK=_v()
_(lAK,tCK)
if(_oz(z,3,e,s,gg)){tCK.wxVkey=1
var bEK=_n('comment-tips')
_rz(z,bEK,'bind:onClose',4,e,s,gg)
_(tCK,bEK)
}
aBK.wxXCkey=1
tCK.wxXCkey=1
tCK.wxXCkey=3
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/comment/index.wxml'] = [$gwx16_XC_37, './pages/show/detail/components/new/comment/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/comment/index.wxml'] = $gwx16_XC_37( './pages/show/detail/components/new/comment/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/comment/index.js";define("pages/show/detail/components/new/comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e="https://obj.pipi.cn/festatic/common/image/90104c1142aea6125910ea07eaa24a72.png",a="https://obj.pipi.cn/festatic/common/image/c643d4d2efb9a6e1049261f8f8cd2285.png",i="https://obj.pipi.cn/festatic/common/image/80017ae5a9b91b0a134c4de386734daa.png",s=getApp();s.MovieComponent({properties:{scoreInfo:{type:Object,default:function(){return{}}},commentInfo:{type:Object,default:function(){return{}}},projectId:{type:Number,default:null},isShowComment:{type:Boolean,default:!1},tabCounts:{type:Object,default:function(){return[]}},commentList:{type:Array,default:function(){return[]}},isSeen:{type:Boolean,default:!1}},data:{stars:[],info:!1,carousel:"",currentIndex:0,scoreText:"",afterPushFirstcommentList:[],style:"",height:"126rpx",radio:0,isShowCommentTips:!1,userImglist:[]},pageLifetimes:{show:function(){this.setCarousel()},hide:function(){this.clearCarousel()}},attached:function(){var t=this;this.stats("view","b_movie_ncwcx7b9_mv",{performance_id:this.data.projectId}),(this.data.commentInfo.commentStatus&&!this.data.commentList.length||this.data.commentList.length&&this.data.commentInfo.commentStatus&&!this.data.commentInfo.commented)&&this.stats("view","b_movie_pc9ixl7n_mv",{performance_id:this.data.projectId});var e=this.data.commentList,a=e.length&&[].concat(function(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}(e),[e[0]])||[],i=a.map((function(e){return t.getStars(e.score)}));this.setData({stars:i,afterPushFirstcommentList:a}),wx.getSystemInfo({success:function(e){var a=e.windowWidth/750,i=126*a+"px";t.setData({height:i,radio:a})}}),this.setCarousel(),this.data.commentList&&this.data.commentList.length&&this.setData({userImglist:this.data.commentList.slice(0,3)})},detached:function(){this.clearCarousel()},methods:{getStars:function(t){if(t)return t=Math.ceil(t),{0:[i,i,i,i,i],1:[a,i,i,i,i],2:[e,i,i,i,i],3:[e,a,i,i,i],4:[e,e,i,i,i],5:[e,e,a,i,i],6:[e,e,e,i,i],7:[e,e,e,a,i],8:[e,e,e,e,i],9:[e,e,e,e,a],10:[e,e,e,e,e]}[t.toString()]},showInfo:function(){this.setData({info:!this.data.info})},hideInfo:function(){this.setData({info:!1})},setCarousel:function(){var t=this;this.clearCarousel();var e=this.data.afterPushFirstcommentList,a=this.data.radio,i=e.length;if(!(i<=2)){var s="",n=setInterval((function(){if(s&&(clearTimeout(s),s=""),i&&t.data.currentIndex<i-1){var e=t.data.currentIndex,n="transform: translateY("+166*-(e+1)+"rpx);transition:transform 1200ms;";a&&(n="transform: translateY("+166*-(e+1)*a+"px);transition:transform 1200ms;margin-bottom: "+40*a+"px;height:"+126*a+"px"),t.setData({currentIndex:e+1,style:n}),e+1===i-1&&(s=setTimeout((function(){t.setData({currentIndex:0,style:""})}),1200))}else t.setData({currentIndex:0,style:""})}),2e3);this.setData({carousel:n})}},clearCarousel:function(){var t=this.data.carousel;t&&(clearInterval(t),this.setData({carousel:""}))},statsHandler:function(e){var a=this,i={city_id:s.getPropSafely("$location.city.id",s,10),performance_id:this.data.projectId},n={commentView:function(){a.stats("view","b_movie_ys7qro2b_mv",i)},commentClick:function(){a.setTag("movie",{c_c21utqjf:t({bid:"b_movie_ys7qro2b_mc"},i)}),a.stats("b_movie_ys7qro2b_mc",i)}}[e];n&&n()},triggerCommentTip:function(){this.setData({isShowCommentTips:!this.data.isShowCommentTips})},gotoWrite:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_pc9ixl7n_mc",performance_id:this.data.projectId}}),this.stats("b_movie_pc9ixl7n_mc",{performance_id:this.data.projectId}),this.triggerEvent("postComment")},goTomyComment:function(){this.triggerEvent("toMyCommentList")},toCommentList:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_ncwcx7b9_mc",performance_id:this.data.projectId}}),this.stats("b_movie_ncwcx7b9_mc",{performance_id:this.data.projectId}),wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.data.projectId+"&type=list"})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/comment/index.js'});require("pages/show/detail/components/new/comment/index.js");$gwx16_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_38 || [];
function gz$gwx16_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([a,[3,'discount '],[[2,'?:'],[[2,'!'],[[7],[3,'hasDiscount']]],[1,'limitDiscount'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'businessBatchNum']],[1,'mb10'],[1,'']]])
Z([[7],[3,'hasDiscount']])
Z([[7],[3,'businessBatchNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_38=true;
var x=['./pages/show/detail/components/new/discount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_38_1()
var xGK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oHK=_n('view')
_rz(z,oHK,'class',2,e,s,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,3,e,s,gg)){fIK.wxVkey=1
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,4,e,s,gg)){cJK.wxVkey=1
}
fIK.wxXCkey=1
cJK.wxXCkey=1
_(xGK,oHK)
_(r,xGK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = [$gwx16_XC_38, './pages/show/detail/components/new/discount/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = $gwx16_XC_38( './pages/show/detail/components/new/discount/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/discount/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/discount/index.js";define("pages/show/detail/components/new/discount/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var n=0,e=Array(t.length);n<t.length;n++)e[n]=t[n];return e}return Array.from(t)}var n=require("miniprogram-computed"),e=require("../../../scripts/enums").typeMapToText,o=getApp(),i={AVAILABLE:1,RECEIVED:2,ROBBED:3};o.MovieComponent({behaviors:[n],properties:{promotional:{type:Object}},data:{showName:"",nameMore:!1,openName:!1,showMask:!1,typeMapToText:e},ready:function(){this.triggerEvent("statsView"),this.setShowMask()},computed:{hasDiscount:function(t){var n=(t.promotional||{}).promotionDetails;return n&&n.length>0},sliceDiscountList:function(t){var n=(t.promotional||{}).promotionDetails;return n&&n.length>0?n.slice(0,2):[]},businessBatchNum:function(t){return t.promotional&&t.promotional&&t.promotional.businessBatchList&&t.promotional.businessBatchList.length||0},getbusinessBatchList:function(n){if(!n.promotional||!n.promotional.businessBatchList)return[];var e=n.promotional.businessBatchList.filter((function(t){return 2!==t.type})).reduce((function(t,n){return t.find((function(t){return t.batchId===n.batchId}))||(n.receive=1!==n.status,t=t.concat(n)),t}),[]),o=n.promotional.businessBatchList.filter((function(t){return 2===t.type}));if(0===o.length)return e;var i=o.filter((function(t){return 1===t.status})),r=i.length>0?[{type:2,couponTagStr:i.length+"张兑换券",status:1}]:[],s=o.filter((function(t){return 2===t.status})),u=s.length>0?[{type:2,couponTagStr:s.length+"张兑换券",status:2,receive:!0}]:[],a=e.filter((function(t){return 1===t.status})),c=e.filter((function(t){return 2===t.status}));return[].concat(r,t(a),u,t(c))},canReceive:function(t){return!!t.businessBatchNum&&t.promotional.businessBatchList.some((function(t){return![i.RECEIVED,i.ROBBED].includes(t.status)}))}},methods:{togglePromotion:function(){this.triggerEvent("popupDiscountDetail")},setShowMask:function(){var t=this;wx.createSelectorQuery().in(this).select("#discountTagCon").boundingClientRect((function(n){if(n){var e=wx.getSystemInfoSync().windowWidth-80,o=!1;n.width>e&&(o=!0),t.setData({showMask:o})}})).exec()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/discount/index.js'});require("pages/show/detail/components/new/discount/index.js");$gwx16_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_39 || [];
function gz$gwx16_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoGrabPage'])
Z([3,'grabTicketsCon'])
Z([[7],[3,'needPreInput']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_39=true;
var x=['./pages/show/detail/components/new/grab-ticket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_39_1()
var oLK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,2,e,s,gg)){cMK.wxVkey=1
}
cMK.wxXCkey=1
_(r,oLK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/grab-ticket/index.wxml'] = [$gwx16_XC_39, './pages/show/detail/components/new/grab-ticket/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/grab-ticket/index.wxml'] = $gwx16_XC_39( './pages/show/detail/components/new/grab-ticket/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/grab-ticket/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/grab-ticket/index.js";define("pages/show/detail/components/new/grab-ticket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{prefillCompleted:Boolean,projectId:Number,needPreInput:Boolean,needPreSelect:Number,modelStyle:Number,isNew:Boolean,categoryId:Number},ready:function(){this.data.prefillCompleted||this.stats("view","b_movie_0j0meois_mv",{performance_id:this.data.projectId})},methods:{gotoGrabPage:function(){if(this.data.needPreInput&&(this.stats("b_movie_0j0meois_mc",{performance_id:this.data.projectId}),this.data.projectId)){var t="/pages/show/detail/ticket-strategy/index?projectId="+this.data.projectId+"&needPreTicket="+this.data.needPreSelect+"&modelStyle="+this.data.modelStyle+"&isNew="+this.data.isNew+"&categoryId="+this.data.categoryId;e.goto(t)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/grab-ticket/index.js'});require("pages/show/detail/components/new/grab-ticket/index.js");$gwx16_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_40 || [];
function gz$gwx16_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_40=true;
var x=['./pages/show/detail/components/new/license-info-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_40_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/license-info-icon/index.wxml'] = [$gwx16_XC_40, './pages/show/detail/components/new/license-info-icon/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/license-info-icon/index.wxml'] = $gwx16_XC_40( './pages/show/detail/components/new/license-info-icon/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/license-info-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/license-info-icon/index.js";define("pages/show/detail/components/new/license-info-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{performanceId:{type:Number,value:0},newDetail:{type:Boolean,value:!1},nameMore:{type:Boolean,value:!1}},ready:function(){this.stats("b_movie_udsu06t2_mv",{custom:{performance_id:this.data.performanceId}})},methods:{toPage:function(){this.stats("b_movie_udsu06t2_mc",{custom:{performance_id:this.data.performanceId}}),e.goto("/pages/show/detail/license-info-page/index?id="+this.data.performanceId)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/license-info-icon/index.js'});require("pages/show/detail/components/new/license-info-icon/index.js");$gwx16_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_41 || [];
function gz$gwx16_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([a,[3,'tagCon '],[[2,'?:'],[[7],[3,'showMask']],[1,'scroll'],[1,'']]])
Z([3,'discountTagCon'])
Z([[7],[3,'discountNum']])
Z([[7],[3,'setTicketNum']])
Z([[7],[3,'businessBatchNum']])
Z([[7],[3,'showMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_41=true;
var x=['./pages/show/detail/components/new/olddiscount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_41_1()
var aPK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eRK=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,4,e,s,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(eRK,oTK)
if(_oz(z,5,e,s,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(eRK,xUK)
if(_oz(z,6,e,s,gg)){xUK.wxVkey=1
}
bSK.wxXCkey=1
oTK.wxXCkey=1
xUK.wxXCkey=1
_(aPK,eRK)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,7,e,s,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
_(r,aPK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/olddiscount/index.wxml'] = [$gwx16_XC_41, './pages/show/detail/components/new/olddiscount/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/olddiscount/index.wxml'] = $gwx16_XC_41( './pages/show/detail/components/new/olddiscount/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/olddiscount/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/olddiscount/index.js";define("pages/show/detail/components/new/olddiscount/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed"),o=getApp(),n={AVAILABLE:1,RECEIVED:2,ROBBED:3};o.MovieComponent({behaviors:[t],properties:{promotional:Object},data:{showName:"",nameMore:!1,openName:!1,showMask:!1},ready:function(){this.triggerEvent("statsView"),this.setShowMask()},computed:{discountNum:function(t){return t.promotional&&t.promotional&&t.promotional.discountList&&t.promotional.discountList.length||0},setTicketNum:function(t){return t.promotional&&t.promotional&&t.promotional.setTicketList&&t.promotional.setTicketList.length||0},businessBatchNum:function(t){return t.promotional&&t.promotional&&t.promotional.businessBatchList&&t.promotional.businessBatchList.length||0},getbusinessBatchList:function(t){return t.promotional&&t.promotional.businessBatchList?t.promotional.businessBatchList.reduce((function(t,o){return t.find((function(t){return t.batchId===o.batchId}))||(t=t.concat(o)),t}),[]):[]},canReceive:function(t){return!!t.businessBatchNum&&t.promotional.businessBatchList.some((function(t){return![n.RECEIVED,n.ROBBED].includes(t.status)}))}},methods:{togglePromotion:function(){this.triggerEvent("popupDiscountDetail")},setShowMask:function(){var t=this;wx.createSelectorQuery().in(this).select("#discountTagCon").boundingClientRect((function(o){if(o){var n=wx.getSystemInfoSync().windowWidth-80,i=!1;o.width>n&&(i=!0),t.setData({showMask:i})}})).exec()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/olddiscount/index.js'});require("pages/show/detail/components/new/olddiscount/index.js");$gwx16_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_42 || [];
function gz$gwx16_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_42=true;
var x=['./pages/show/detail/components/new/pre-sale/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/pre-sale/index.wxml'] = [$gwx16_XC_42, './pages/show/detail/components/new/pre-sale/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/pre-sale/index.wxml'] = $gwx16_XC_42( './pages/show/detail/components/new/pre-sale/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/pre-sale/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/pre-sale/index.js";define("pages/show/detail/components/new/pre-sale/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/pre-sale/index.js'});require("pages/show/detail/components/new/pre-sale/index.js");$gwx16_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_43 || [];
function gz$gwx16_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_43=true;
var x=['./pages/show/detail/components/new/privilege/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/privilege/index.wxml'] = [$gwx16_XC_43, './pages/show/detail/components/new/privilege/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/privilege/index.wxml'] = $gwx16_XC_43( './pages/show/detail/components/new/privilege/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/privilege/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/privilege/index.js";define("pages/show/detail/components/new/privilege/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{isLogin:Boolean,validateResult:Boolean},methods:{click:function(){if(this.data.validateResult)wx.showToast({title:"您已完成校验,请耐心等待",icon:"none"});else{var i=this;if(!this.data.isLogin)return t.login().then((function(){return i.triggerEvent("btnClick")}));this.triggerEvent("btnClick")}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/privilege/index.js'});require("pages/show/detail/components/new/privilege/index.js");$gwx16_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_44 || [];
function gz$gwx16_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_44=true;
var x=['./pages/show/detail/components/new/show-adress/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_44_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/show-adress/index.wxml'] = [$gwx16_XC_44, './pages/show/detail/components/new/show-adress/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/show-adress/index.wxml'] = $gwx16_XC_44( './pages/show/detail/components/new/show-adress/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/show-adress/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/show-adress/index.js";define("pages/show/detail/components/new/show-adress/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../../../../scripts/store");getApp().MovieComponent({properties:{shopName:String,cityName:String,address:String,lat:Number,lng:Number,guideInfo:{type:Object,value:{}},performanceId:Number},ready:function(){this.stats("view","b_movie_b_q9p6kdod_mv",{performance_id:this.data.performanceId})},methods:{click:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_q9p6kdod",performance_id:this.data.performanceId}}),this.stats("b_q9p6kdod",{performance_id:this.data.performanceId});var e=this.data,t=e.lat,a=e.lng,d=e.shopName,i=e.address;t&&a&&wx.openLocation({latitude:t,longitude:a,name:d,address:i})},setGuideInfo:function(){var t=this.data,a=t.lat,d=t.lng,i=t.shopName,r=t.address,o=t.guideInfo;e.set("_guide_info",{name:i,address:r,latitude:a,longitude:d,guideInfo:o})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/show-adress/index.js'});require("pages/show/detail/components/new/show-adress/index.js");$gwx16_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_45 || [];
function gz$gwx16_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buttonClick'])
Z([a,[3,'showTimeCon '],[[2,'?:'],[[2,'!'],[[7],[3,'performanceDuration']]],[1,'showTimeConNoDuration'],[1,'']]])
Z([[7],[3,'performanceDuration']])
Z([[7],[3,'canClick']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_45=true;
var x=['./pages/show/detail/components/new/show-time/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_45_1()
var oZK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var c1K=_v()
_(oZK,c1K)
if(_oz(z,2,e,s,gg)){c1K.wxVkey=1
}
var o2K=_v()
_(oZK,o2K)
if(_oz(z,3,e,s,gg)){o2K.wxVkey=1
}
c1K.wxXCkey=1
o2K.wxXCkey=1
_(r,oZK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/show-time/index.wxml'] = [$gwx16_XC_45, './pages/show/detail/components/new/show-time/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/show-time/index.wxml'] = $gwx16_XC_45( './pages/show/detail/components/new/show-time/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/show-time/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/show-time/index.js";define("pages/show/detail/components/new/show-time/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{showTimeRange:String,performanceId:Number,canClick:Boolean,isLogin:Boolean,performanceDuration:String},ready:function(){this.stats("view","b_movie_y6007283_mv",{performance_id:this.data.performanceId})},methods:{buttonClick:function(){if(this.data.canClick){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_y6007283_mc",performance_id:this.data.performanceId}}),this.stats("b_movie_y6007283_mc",{performance_id:this.data.performanceId});var i=this;if(!this.data.isLogin)return t.login().then((function(){return i.triggerEvent("buttonClick")}));this.triggerEvent("buttonClick")}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/show-time/index.js'});require("pages/show/detail/components/new/show-time/index.js");$gwx16_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_46 || [];
function gz$gwx16_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOverHundredThousand']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_46=true;
var x=['./pages/show/detail/components/new/want-to-see/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_46_1()
var a4K=_v()
_(r,a4K)
if(_oz(z,0,e,s,gg)){a4K.wxVkey=1
}
a4K.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/want-to-see/index.wxml'] = [$gwx16_XC_46, './pages/show/detail/components/new/want-to-see/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/want-to-see/index.wxml'] = $gwx16_XC_46( './pages/show/detail/components/new/want-to-see/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/want-to-see/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/want-to-see/index.js";define("pages/show/detail/components/new/want-to-see/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var a=0,e=Array(t.length);a<t.length;a++)e[a]=t[a];return e}return Array.from(t)}var a=require("../../../randomAvatars");getApp().MovieComponent({properties:{wantToSeeCount:{type:Number},userAvatarList:{type:Array},isCollect:{type:Boolean,value:!1}},data:{isOverHundredThousand:!1,showNum:"",avatarList:[]},observers:{wantToSeeCount:function(t){this.init()}},attached:function(){this.init(!0)},methods:{init:function(e){if(this.data.wantToSeeCount>=1e5?this.setData({showNum:(this.data.wantToSeeCount/1e4).toFixed(1),isOverHundredThousand:!0}):this.setData({showNum:(this.data.wantToSeeCount+"").replace(/(?!^)(?=(\d{3})+$)/g,",")}),e){var r=this.data.userAvatarList?this.data.userAvatarList.filter((function(t){return t})):[];if(r.length<3){var n=3-r.length,i=(0,a.randomAvatars)(n);this.setData({avatarList:[].concat(t(r),t(i))})}else this.setData({avatarList:[].concat(t(r))})}},handleCollect:function(){this.triggerEvent("onCollect")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/want-to-see/index.js'});require("pages/show/detail/components/new/want-to-see/index.js");$gwx16_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_47 || [];
function gz$gwx16_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindSwiperChange'])
Z([3,'height: 100%'])
Z([[7],[3,'list']])
Z([3,'photoUrl'])
Z([3,'itemClick'])
Z([3,'video-item'])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_47=true;
var x=['./pages/show/detail/components/new/wonderful-scene/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_47_1()
var e6K=_mz(z,'swiper',['bindchange',0,'style',1],[],e,s,gg)
var b7K=_v()
_(e6K,b7K)
var o8K=function(o0K,x9K,fAL,gg){
var hCL=_mz(z,'view',['catchtap',4,'class',1,'data-index',2],[],o0K,x9K,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,7,o0K,x9K,gg)){oDL.wxVkey=1
}
oDL.wxXCkey=1
_(fAL,hCL)
return fAL
}
b7K.wxXCkey=2
_2z(z,2,o8K,e,s,gg,b7K,'item','index','photoUrl')
_(r,e6K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.wxml'] = [$gwx16_XC_47, './pages/show/detail/components/new/wonderful-scene/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.wxml'] = $gwx16_XC_47( './pages/show/detail/components/new/wonderful-scene/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/wonderful-scene/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/wonderful-scene/index.js";define("pages/show/detail/components/new/wonderful-scene/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}var t=require("miniprogram-computed"),r=getApp();r.MovieComponent({behaviors:[t],properties:{videoList:Array,photoStageList:Array,performanceId:Number},data:{swiperIndex:0,list:[]},watch:{"videoList, photoStageList":function(t,i){var a=[].concat(e(t),e(i)).map((function(e){return e.photoUrl=r.img(e.photoUrl,{w:750,h:320}),e}));this.setData({list:a})}},ready:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(a,n){try{var o=t[a](n),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.stats("view","b_movie_6id8y3ve_mv",{performance_id:e.data.performanceId});case 1:case"end":return t.stop()}}),t,e)})))()},methods:{bindSwiperChange:function(e){var t=e.detail.current;this.setData({swiperIndex:t})},goToPhoto:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_6id8y3ve_mc",performance_id:this.data.performanceId}}),this.stats("b_movie_6id8y3ve_mc",{performance_id:this.data.performanceId});var e="/pages/showsubs/photo/index?id="+this.data.performanceId;r.goto(e)},itemClick:function(e){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_6id8y3ve_mc",performance_id:this.data.performanceId}}),this.stats("b_movie_6id8y3ve_mc",{performance_id:this.data.performanceId});var t=e.currentTarget.dataset.index,i=this.data.list[t];if(1===i.type){var a="/pages/showsubs/video/index?id="+this.data.performanceId+"&vid="+i.id;r.goto(a)}else{var n=this.data.photoStageList.map((function(e){return e.photoUrl}));if(void 0===n)return;wx.previewImage({current:n[t],urls:n})}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/wonderful-scene/index.js'});require("pages/show/detail/components/new/wonderful-scene/index.js");$gwx16_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_48 || [];
function gz$gwx16_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'npcList']])
Z([3,'id'])
Z([3,'gotoCastDetail'])
Z([3,'npc-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'playRoleStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_48=true;
var x=['./pages/show/detail/components/npc-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_48_1()
var oFL=_v()
_(r,oFL)
var lGL=function(tIL,aHL,eJL,gg){
var oLL=_mz(z,'view',['bindtap',2,'class',1,'data-id',2],[],tIL,aHL,gg)
var xML=_v()
_(oLL,xML)
if(_oz(z,5,tIL,aHL,gg)){xML.wxVkey=1
}
xML.wxXCkey=1
_(eJL,oLL)
return eJL
}
oFL.wxXCkey=2
_2z(z,0,lGL,e,s,gg,oFL,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/npc-list/index.wxml'] = [$gwx16_XC_48, './pages/show/detail/components/npc-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/npc-list/index.wxml'] = $gwx16_XC_48( './pages/show/detail/components/npc-list/index.wxml' );
	;__wxRoute = "pages/show/detail/components/npc-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/npc-list/index.js";define("pages/show/detail/components/npc-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e=require("miniprogram-computed"),a=getApp();a.MovieComponent({behaviors:[e],properties:{list:{type:Array,value:[]}},data:{},computed:{npcList:function(e){var i=(e||{}).list;return(void 0===i?[]:i).map((function(e){var i=t({},e);return i.makeUpPhotoCutUrl=a.img(i.makeUpPhoto,{w:144,h:192}),i.playRole&&i.playRole.length>0&&(i.playRoleStr="饰 "+i.playRole[0]+(i.playRole.length>1?"等":"")),i}))}},pageLifetimes:{},ready:function(){this.stats("view","b_movie_1kh46axa_mv")},methods:{gotoCastDetail:function(t){var e=(t.currentTarget.dataset||{}).id;e&&(this.triggerEvent("item-click"),a.goto("/pages/showsubs/actor-detail/index?id="+e),this.setTag("movie",{c_c21utqjf:{bid:"b_movie_1kh46axa_mc"}}),this.stats("b_movie_1kh46axa_mc"))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/npc-list/index.js'});require("pages/show/detail/components/npc-list/index.js");$gwx16_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_49 || [];
function gz$gwx16_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasMask']])
Z([3,'onCloseTap'])
Z([3,'noop'])
Z([a,[3,'popup '],[[2,'?:'],[[6],[[7],[3,'info']],[3,'class']],[[6],[[7],[3,'info']],[3,'class']],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_49=true;
var x=['./pages/show/detail/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_49_1()
var fOL=_v()
_(r,fOL)
if(_oz(z,0,e,s,gg)){fOL.wxVkey=1
var cPL=_n('v-mask')
_rz(z,cPL,'bind:click',1,e,s,gg)
_(fOL,cPL)
}
var hQL=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,4,e,s,gg)){oRL.wxVkey=1
}
var cSL=_n('slot')
_(hQL,cSL)
oRL.wxXCkey=1
_(r,hQL)
fOL.wxXCkey=1
fOL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/popup/index.wxml'] = [$gwx16_XC_49, './pages/show/detail/components/popup/index.wxml'];else __wxAppCode__['pages/show/detail/components/popup/index.wxml'] = $gwx16_XC_49( './pages/show/detail/components/popup/index.wxml' );
	;__wxRoute = "pages/show/detail/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/popup/index.js";define("pages/show/detail/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({options:{multipleSlots:!0},properties:{info:{type:Object,value:null,observer:function(t){var i=this.data.history,s=i[i.length-1];(s&&s.type)!==t.type&&(i.push(t),this.setData({history:i}))}}},data:{hasMask:!0,history:[]},methods:{onBackTap:function(){var t=this.data.history;t.pop(),this.setData({history:t}),this.triggerEvent("flip",this._getTopOfHistory())},onCloseTap:function(){this.triggerEvent("tapclose"),this._clearHistory()},_clearHistory:function(){this.setData({history:[]})},_getTopOfHistory:function(){return this.data.history[this.data.history.length-1]},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/popup/index.js'});require("pages/show/detail/components/popup/index.js");$gwx16_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_50 || [];
function gz$gwx16_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_50=true;
var x=['./pages/show/detail/components/prior-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/prior-button/index.wxml'] = [$gwx16_XC_50, './pages/show/detail/components/prior-button/index.wxml'];else __wxAppCode__['pages/show/detail/components/prior-button/index.wxml'] = $gwx16_XC_50( './pages/show/detail/components/prior-button/index.wxml' );
	;__wxRoute = "pages/show/detail/components/prior-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/prior-button/index.js";define("pages/show/detail/components/prior-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({methods:{tap:function(){this.triggerEvent("tap")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/prior-button/index.js'});require("pages/show/detail/components/prior-button/index.js");$gwx16_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_51 || [];
function gz$gwx16_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_51=true;
var x=['./pages/show/detail/components/project-collect-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_51_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/project-collect-button/index.wxml'] = [$gwx16_XC_51, './pages/show/detail/components/project-collect-button/index.wxml'];else __wxAppCode__['pages/show/detail/components/project-collect-button/index.wxml'] = $gwx16_XC_51( './pages/show/detail/components/project-collect-button/index.wxml' );
	;__wxRoute = "pages/show/detail/components/project-collect-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/project-collect-button/index.js";define("pages/show/detail/components/project-collect-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{isCollect:{type:Boolean,value:!1}},data:{onCollectImg:"https://obj.pipi.cn/festatic/common/media/1662433050890-colected.png",unCollectImg:"https://obj.pipi.cn/festatic/common/image/c9a3b2483049a02884db08581d13d1d4.png"},attached:function(){this.statView()},methods:{handleCollect:function(){this.triggerEvent("onCollect")},statView:function(){this.stats("view","b_movie_b_ye0v08k2_mv")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/project-collect-button/index.js'});require("pages/show/detail/components/project-collect-button/index.js");$gwx16_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_52 || [];
function gz$gwx16_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'realNameModalVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_52=true;
var x=['./pages/show/detail/components/realNameModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_52_1()
var tWL=_v()
_(r,tWL)
if(_oz(z,0,e,s,gg)){tWL.wxVkey=1
}
tWL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/realNameModal/index.wxml'] = [$gwx16_XC_52, './pages/show/detail/components/realNameModal/index.wxml'];else __wxAppCode__['pages/show/detail/components/realNameModal/index.wxml'] = $gwx16_XC_52( './pages/show/detail/components/realNameModal/index.wxml' );
	;__wxRoute = "pages/show/detail/components/realNameModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/realNameModal/index.js";define("pages/show/detail/components/realNameModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{show:{type:Boolean,value:!1}},data:{realNameModalVisible:!0},methods:{closeModal:function(){this.setData({realNameModalVisible:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/realNameModal/index.js'});require("pages/show/detail/components/realNameModal/index.js");$gwx16_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_53 || [];
function gz$gwx16_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'onSubmit'])
Z([1,true])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'phoneNumber']],[3,'length']],[1,11]],[[2,'!'],[[2,'!'],[[7],[3,'focus']]]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_53=true;
var x=['./pages/show/detail/components/remind-modal-with-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_53_1()
var bYL=_v()
_(r,bYL)
if(_oz(z,0,e,s,gg)){bYL.wxVkey=1
var x1L=_mz(z,'form',['bindsubmit',1,'reportSubmit',1],[],e,s,gg)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,3,e,s,gg)){o2L.wxVkey=1
}
o2L.wxXCkey=1
_(bYL,x1L)
}
var oZL=_v()
_(r,oZL)
if(_oz(z,4,e,s,gg)){oZL.wxVkey=1
}
bYL.wxXCkey=1
oZL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.wxml'] = [$gwx16_XC_53, './pages/show/detail/components/remind-modal-with-price/index.wxml'];else __wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.wxml'] = $gwx16_XC_53( './pages/show/detail/components/remind-modal-with-price/index.wxml' );
	;__wxRoute = "pages/show/detail/components/remind-modal-with-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/remind-modal-with-price/index.js";define("pages/show/detail/components/remind-modal-with-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{show:{type:Boolean,value:!1},tags:{type:Array,value:[],observer:function(t){var e=this.data.phoneNumber,i=this.judgeDisable(t,e);this.setData({disable:i})}},phoneNumber:{type:String,value:"",observer:function(t){var e=this.data.tags,i=this.judgeDisable(e,t);this.setData({disable:i})}},isIphoneX:{type:Boolean,value:!1},isIphone:{type:Boolean,value:!1}},data:{disable:!1,focus:!1},methods:{noop:function(){},onSubmit:function(t){var e=t.detail.formId;this.triggerEvent("submit",{formId:e})},closeModal:function(){this.triggerEvent("close")},oninputChange:function(t){var e=t.detail.value;this.triggerEvent("inputchange",e)},onselect:function(t){var e=t.currentTarget.dataset,i={ticketPriceId:e.tid,ticketPriceValue:e.price};this.triggerEvent("priceselect",i)},judgeDisable:function(t,e){var i=t.filter((function(t){return!!t.selected})).length,n=e.length;return!(i>0&&11===n)},setFocus:function(){this.setData({focus:!0})},unSetFocus:function(){this.setData({focus:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/remind-modal-with-price/index.js'});require("pages/show/detail/components/remind-modal-with-price/index.js");$gwx16_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_54 || [];
function gz$gwx16_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canvasImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_54=true;
var x=['./pages/show/detail/components/reminder-public-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_54_1()
var c4L=_v()
_(r,c4L)
if(_oz(z,0,e,s,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/reminder-public-modal/index.wxml'] = [$gwx16_XC_54, './pages/show/detail/components/reminder-public-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/reminder-public-modal/index.wxml'] = $gwx16_XC_54( './pages/show/detail/components/reminder-public-modal/index.wxml' );
	;__wxRoute = "pages/show/detail/components/reminder-public-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/reminder-public-modal/index.js";define("pages/show/detail/components/reminder-public-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}var e,i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t},n=require("./tpl/image-maker/_index"),o=(e=n)&&e.__esModule?e:{default:e};Component({properties:{data:{type:Object}},data:{showStatus:!0,onSaleTimeLabel:null,pic:{title:"标题",label:"文案",pic_url:"",logo:"https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/logo@3x_2.png",qr:"",yinhao:"https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/yinhao@3x.png",yinhao_bak:"https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/yinhao-bak@3x.png"},canvasImg:null},created:function(){},attached:function(){var t=this,e=this.data.data;if(e){var n=e.bottom,a=e.color,r=e.picUrl,l=e.qr,c=e.top,s=e.number;wx.showLoading({title:"正在生成图片..."}),this.setData({pic:i({},this.data.pic,{title:c,label:n,qr:l,color:a,number:String(s),pic_url:r})},(function(){t.imageMaker=new o.default({page:t});try{t.drawImg()}catch(t){wx.hideLoading()}}))}},methods:{noop:function(){},drawImg:function(){var t=this;this.data.canvasImg||this.createImg().then((function(e){wx.hideLoading(),t.setData({canvasImg:e})})).catch((function(t){}))},cutLabel:function(t,e,i){if(t){var n=t.split(" "),o=0,a=this.data.pic.color.bottom;return n.length>1?(o=n[0].length>n[1].length?n[0].length:n[1].length,{words:[{words:n[0],textAlign:"center",color:a,size:30,left:375,top:1e3,maxWidth:1e3,fontStyle:"italic",fontFamily:"PingFangSC-Regular"},{words:n[1],textAlign:"center",color:a,size:30,left:375,top:1040,maxWidth:1e3,fontStyle:"italic",fontFamily:"PingFangSC-Regular"}],images:[{src:e,width:45,height:33,left:360+16*o+18,top:1055,blur:!0},{src:i,width:45,height:33,left:345-16*o-18,top:985,blur:!0}]}):(o=n[0].length,{words:[{words:n[0],textAlign:"center",color:a,size:30,left:375,top:1e3,maxWidth:1e3,fontFamily:"PingFangSC-Regular"}],images:[{src:e,width:45,height:33,left:360+16*o+18,top:1025,blur:!0},{src:i,width:45,height:33,left:345-16*o-18,top:985,blur:!0}]})}},createImg:function(){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function n(o,a){try{var r=e[o](a),l=r.value}catch(t){return void i(t)}if(!r.done)return Promise.resolve(l).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(l)}("next")}))}}(regeneratorRuntime.mark((function i(){var n,o,a,r,l,c,s,g,h,u,f,m;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return n=e.data.pic,o=n.title,a=n.label,r=n.pic_url,l=n.logo,c=n.qr,s=n.yinhao_bak,g=n.yinhao,h=n.color,u=n.number,f=e.cutLabel(a,g,s),m=e.imageMaker.makeImage({width:750,height:1334,bgColor:"#fff",images:[{src:r,width:750,height:1334,left:0,top:0,blur:!0},{src:l,width:147,height:42,left:50,top:1200,blur:!0},{src:c,width:130,height:130,left:580,top:1152,blur:!0,isCircle:!0}].concat(t(f.images)),words:[{words:"我是",color:h.top,size:30,left:50,top:150,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:"第",color:h.number,size:30,left:110,top:150,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:u,color:h.number,width:100,size:72,left:140,top:110,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:"位",color:h.number,size:30,left:140+40.5*u.length,top:148,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:o,color:h.top,size:30,left:50,top:200,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:"微信扫码或长按",color:"rgba(255, 255, 255, 0.7)",size:20,left:430,top:1190,fontWeight:"light",fontFamily:"PingFangSC-Medium"},{words:"立即预约抢票",color:"rgba(255, 255, 255, 0.7)",size:20,left:450,top:1222,fontWeight:"light",fontFamily:"PingFangSC-Medium"}].concat(t(f.words))}),i.abrupt("return",m);case 4:case"end":return i.stop()}}),i,e)})))()},longpresstoSaveImg:function(){this.data.canvasImg&&this.saveImg(this.data.canvasImg)},saveImg:function(t){wx.saveImageToPhotosAlbum({filePath:t,success:function(){wx.showToast({title:"保存成功，分享给朋友们欣赏下吧~",icon:"none"})},fail:function(t){"saveImageToPhotosAlbum:fail auth deny"===t.errMsg&&wx.showToast({title:"抱歉，我们没有权限",icon:"none"})}})},closeModal:function(){this.triggerEvent("closeModalEvent")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/reminder-public-modal/index.js'});require("pages/show/detail/components/reminder-public-modal/index.js");$gwx16_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_55 || [];
function gz$gwx16_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'animationData']])
Z([a,[3,'bomb-component-container '],[[7],[3,'bgClassName']]])
Z([[7],[3,'onSaleTimeLabel']])
Z([[7],[3,'appointRenderData']])
Z([3,'index'])
Z(z[3])
Z([3,'0'])
Z([[6],[[7],[3,'item']],[3,'num']])
Z(z[6])
Z(z[6])
Z([3,'jump'])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'previous']])
Z([[6],[[7],[3,'item']],[3,'shuffle']])
Z([1,false])
Z([[7],[3,'floatLabel']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_55=true;
var x=['./pages/show/detail/components/reminder-public/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_55_1()
var o6L=_mz(z,'view',['animation',0,'class',1],[],e,s,gg)
var c7L=_v()
_(o6L,c7L)
if(_oz(z,2,e,s,gg)){c7L.wxVkey=1
}
var l9L=_v()
_(o6L,l9L)
var a0L=function(eBM,tAM,bCM,gg){
var xEM=_v()
_(bCM,xEM)
if(_oz(z,5,eBM,tAM,gg)){xEM.wxVkey=1
var oFM=_mz(z,'flip-unit',['currentDigit',6,'digit',1,'digit1',2,'digit2',3,'mode',4,'previousDigit',5,'previousDigitProps',6,'shuffle',7,'time',8],[],eBM,tAM,gg)
_(xEM,oFM)
}
xEM.wxXCkey=1
xEM.wxXCkey=3
return bCM
}
l9L.wxXCkey=4
_2z(z,3,a0L,e,s,gg,l9L,'item','index','index')
var o8L=_v()
_(o6L,o8L)
if(_oz(z,15,e,s,gg)){o8L.wxVkey=1
}
c7L.wxXCkey=1
o8L.wxXCkey=1
_(r,o6L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/reminder-public/index.wxml'] = [$gwx16_XC_55, './pages/show/detail/components/reminder-public/index.wxml'];else __wxAppCode__['pages/show/detail/components/reminder-public/index.wxml'] = $gwx16_XC_55( './pages/show/detail/components/reminder-public/index.wxml' );
	;__wxRoute = "pages/show/detail/components/reminder-public/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/reminder-public/index.js";define("pages/show/detail/components/reminder-public/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../../scripts/utils");getApp();Component({properties:{show:{type:Boolean,value:!0,observer:function(t){this.data.showStatus!==t&&(t?this.showAnimation():this.hideAnimation(),this.setData({showStatus:t}))}},number:{type:Number,value:0,observer:function(t){this.data.appointSum!==t&&(this.formatAppoint(t),this.setData({appointSum:t}))}},beforeSaleStatus:{type:Object},floatLabel:{type:String}},data:{showStatus:!0,onSaleTimeLabel:null,appointSum:0,appointRenderData:null,bgClassName:"",max:9999999},created:function(){var t=wx.createAnimation({duration:800,timingFunction:"linear"});this.animation=t},attached:function(){this.getOnSaleTime(),this.getClass(),this.formatAppoint(this.data.number),this.setData({appointSum:this.data.number})},methods:{formatAppoint:function(t){var a=this;if(null!=t){var i=this.getSumString(t).split("").map((function(t,i){var e=0,n=!0;return a.data.appointRenderData&&a.data.appointRenderData[i]&&(e=a.data.appointRenderData[i].num,n=a.data.appointRenderData[i].shuffle),{num:Number(t),shuffle:e==t?n:!n,previous:e}}));this.setData({appointRenderData:i})}},getSumString:function(t){if(null!=t){t>=this.data.max&&(t=this.data.max);var a=t+"";return a.length<4&&(a=(Array(4).join(0)+t).slice(-4)+""),a}},hideAnimation:function(){this.animation.top("150%").step(),this.setData({animationData:this.animation.export()})},showAnimation:function(){this.animation.top(0).step(),this.setData({animationData:this.animation.export()})},getOnSaleTime:function(){var a=this.data.beforeSaleStatus.onSaleTime;a&&this.setData({onSaleTimeLabel:(0,t.formatDate)(new Date(a),"M月d日 hh:mm")})},getClass:function(){var t,a=this.data,i=a.onSaleTimeLabel,e=a.floatLabel;t=i||e?i&&e?"bomb-bg-alllabel":"bomb-bg-onelabel":"bomb-bg-nolabel",this.setData({bgClassName:t})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/reminder-public/index.js'});require("pages/show/detail/components/reminder-public/index.js");$gwx16_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_56 || [];
function gz$gwx16_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLabelClick'])
Z([3,'label-content'])
Z([[2,'==='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_56=true;
var x=['./pages/show/detail/components/see-label/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_56_1()
var cHM=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,2,e,s,gg)){hIM.wxVkey=1
}
hIM.wxXCkey=1
_(r,cHM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/see-label/index.wxml'] = [$gwx16_XC_56, './pages/show/detail/components/see-label/index.wxml'];else __wxAppCode__['pages/show/detail/components/see-label/index.wxml'] = $gwx16_XC_56( './pages/show/detail/components/see-label/index.wxml' );
	;__wxRoute = "pages/show/detail/components/see-label/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/see-label/index.js";define("pages/show/detail/components/see-label/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e={one:"https://p0.meituan.net/myvideodistribute/fd841a9541d9472b9f9bb6a1e82a374927898.png",two:"https://p0.meituan.net/myvideodistribute/afb1a2551153dd0e6f7f9a5e71854a0b34439.png",three:"https://p0.meituan.net/myvideodistribute/0bb67adef6bf18429152b6f656d632e735562.png",four:"https://p0.meituan.net/myvideodistribute/1bcd96d3b1b7b3f3ca962f6b74145a0d48185.png"};Component({properties:{relievedTagVO:{type:Object,value:{}}},data:{labelBg:""},observers:{relievedTagVO:function(){this.getHeight()}},ready:function(){this.getHeight()},methods:{getHeight:function(){var e=this,t=wx.createSelectorQuery().in(this);t.select("#label-content-list").boundingClientRect(),t.exec((function(t){e.setLabelBg(t[0].height)}))},setLabelBg:function(t){var i;i=t<20?"one":t<40?"two":t<60?"three":"four",this.setData({labelBg:e[i]})},onLabelClick:function(e){var t=this.data.relievedTagVO;getApp().goto("/pages/showsubs/webview/webview?url="+encodeURIComponent(t.url))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/see-label/index.js'});require("pages/show/detail/components/see-label/index.js");$gwx16_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_57 || [];
function gz$gwx16_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([[7],[3,'formatShowList']])
Z([3,'showId'])
Z([3,'onSessionItemClick'])
Z([a,[3,'session-item'],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'NORMAL']]],[[2,'==='],[[7],[3,'selected']],[[6],[[7],[3,'item']],[3,'showId']]]],[1,' session-item--active'],[1,'']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'STOCK_OUT']]],[1,' session-item--stockout'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'SOLD_OUT']]],[1,' session-item--soldout'],[1,'']]],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'unusualStatus']],[1,2]],[1,'session-item--cancel'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'TO_SALE']]],[1,'session-item--tosale'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'session-item__content'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'showType']],[1,1]])
Z([3,'session-item__name'])
Z([[6],[[7],[3,'item']],[3,'showTagObj']])
Z([[6],[[7],[3,'item']],[3,'activityUrlObj']])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_57=true;
var x=['./pages/show/detail/components/session-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_57_1()
var cKM=_n('view')
_rz(z,cKM,'catchtouchmove',0,e,s,gg)
var oLM=_n('v-mask')
_(cKM,oLM)
var lMM=_v()
_(cKM,lMM)
var aNM=function(ePM,tOM,bQM,gg){
var xSM=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],ePM,tOM,gg)
var oTM=_n('view')
_rz(z,oTM,'class',6,ePM,tOM,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,7,ePM,tOM,gg)){fUM.wxVkey=1
var cVM=_n('view')
_rz(z,cVM,'class',8,ePM,tOM,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,9,ePM,tOM,gg)){hWM.wxVkey=1
}
var oXM=_v()
_(cVM,oXM)
if(_oz(z,10,ePM,tOM,gg)){oXM.wxVkey=1
}
hWM.wxXCkey=1
oXM.wxXCkey=1
_(fUM,cVM)
}
else{fUM.wxVkey=2
var cYM=_n('view')
_rz(z,cYM,'class',11,ePM,tOM,gg)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,12,ePM,tOM,gg)){oZM.wxVkey=1
}
var l1M=_v()
_(cYM,l1M)
if(_oz(z,13,ePM,tOM,gg)){l1M.wxVkey=1
}
oZM.wxXCkey=1
l1M.wxXCkey=1
_(fUM,cYM)
}
fUM.wxXCkey=1
_(xSM,oTM)
_(bQM,xSM)
return bQM
}
lMM.wxXCkey=2
_2z(z,1,aNM,e,s,gg,lMM,'item','index','showId')
_(r,cKM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/session-list/index.wxml'] = [$gwx16_XC_57, './pages/show/detail/components/session-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/session-list/index.wxml'] = $gwx16_XC_57( './pages/show/detail/components/session-list/index.wxml' );
	;__wxRoute = "pages/show/detail/components/session-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/session-list/index.js";define("pages/show/detail/components/session-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../constant"),e=require("miniprogram-computed");getApp().MovieComponent({behaviors:[e],properties:{selected:Number,stockout:Boolean,sessions:{type:Array,value:[],observer:function(t){var e=this,s=t||[];s&&s.forEach((function(t){t.activityUrlObj=e.getActivityUrl(t),t.showTagObj=e.showTagObj(t)})),this.setData({formatShowList:s.slice()})}}},data:{SHOW_STATUS:t.SHOW_STATUS},methods:{onSessionItemClick:function(t){var e=t.currentTarget.dataset.index,s=this.data.sessions[e];1===s.unusualStatus?this.triggerEvent("openShowDelay"):2===s.unusualStatus||(3===s.showStatus?this.triggerEvent("hintToSellEvent",s.onSaleTime):this.triggerEvent("tapsession",s))},noop:function(){},onSessionCloseClick:function(t){this.triggerEvent("close")},showTagObj:function(e){return 2===e.unusualStatus?{text:"演出取消",class:"show-item__cancel"}:1===e.unusualStatus?{text:"演出延期",class:"show-item__delay"}:e.showStatus===t.SHOW_STATUS.SOLD_OUT?{text:"售罄",class:"show-item__soldout"}:e.showStatus===t.SHOW_STATUS.TO_SALE?{text:"即将开售",class:"show-item__tosale"}:e.showStatus===t.SHOW_STATUS.STOCK_OUT?{text:"缺货登记",class:"show-item__soldout_register"}:e.promotionTags&&e.promotionTags.some((function(t){return 1===t.type}))?{text:"可兑",class:"show-item__redeem"}:e.promotionTags&&e.promotionTags.some((function(t){return 2===t.type}))?{text:"低价",class:"show-item__lowest_price"}:e.promotionTags&&e.promotionTags.some((function(t){return 3===t.type}))?{text:"惠",class:"show-item__discount"}:""},getActivityUrl:function(t){var e=t.promotionTags;return e?e.some((function(t){return 6===t.type}))?{url:e.find((function(t){return 6===t.type})).tag,style:"border-radius: 6rpx"}:e.some((function(t){return 7===t.type}))?{url:"https://p0.pipi.cn/rock/prod/common/image/1594dacead6439c4fa173ffb36427c29.png?imageMogr2/thumbnail/2500x2500%3E",style:"border-radius: 0px"}:void 0:""}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/session-list/index.js'});require("pages/show/detail/components/session-list/index.js");$gwx16_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_58 || [];
function gz$gwx16_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'showFlag']],[1,0]])
Z([3,'closeShareModal'])
Z([3,'emptyFunc'])
Z([3,'share-modal'])
Z([a,[3,'top: '],[[2,'?:'],[[7],[3,'generatingImg']],[1,'-2000px'],[1,'0']]])
Z([[7],[3,'shareImgUrl']])
Z(z[5])
Z([[2,'==='],[[7],[3,'showFlag']],[1,1]])
Z(z[2])
Z([3,'bottom-logo-wrapper'])
Z([a,[3,'justify-content: '],[[2,'?:'],[[6],[[7],[3,'performance']],[3,'posterUrl']],[1,'space-between'],[1,'center']]])
Z([[6],[[7],[3,'performance']],[3,'posterUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_58=true;
var x=['./pages/show/detail/components/share-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_58_1()
var t3M=_v()
_(r,t3M)
if(_oz(z,0,e,s,gg)){t3M.wxVkey=1
var e4M=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,5,e,s,gg)){b5M.wxVkey=1
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,6,e,s,gg)){o6M.wxVkey=1
}
var x7M=_v()
_(e4M,x7M)
if(_oz(z,7,e,s,gg)){x7M.wxVkey=1
var o8M=_mz(z,'view',['catchtap',8,'class',1,'style',2],[],e,s,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,11,e,s,gg)){f9M.wxVkey=1
}
f9M.wxXCkey=1
_(x7M,o8M)
}
b5M.wxXCkey=1
o6M.wxXCkey=1
x7M.wxXCkey=1
_(t3M,e4M)
}
t3M.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/share-modal/index.wxml'] = [$gwx16_XC_58, './pages/show/detail/components/share-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/share-modal/index.wxml'] = $gwx16_XC_58( './pages/show/detail/components/share-modal/index.wxml' );
	;__wxRoute = "pages/show/detail/components/share-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/share-modal/index.js";define("pages/show/detail/components/share-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return Array.from(e)}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,s){try{var o=t[a](s),i=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(i).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(i)}("next")}))}}var n=require("../../../../../scripts/canvas-blur"),r=require("../../../../../scripts/utils"),a=getApp(),s="https://wx.maoyan.com/maoyansh/myshow/ajax";Component({properties:{qrUrl:{type:String,value:"",observer:function(e,t){}},showFlag:Number,performance:Object,shareId:Number},data:{shareImgUrl:""},methods:{closeShareModal:function(){this.triggerEvent("close"),this.setData({shareImgUrl:""})},emptyFunc:function(){},checkSetting:function(e){wx.getSetting({success:function(t){t&&"getSetting:ok"===t.errMsg&&(!1===t.authSetting["scope.writePhotosAlbum"]?wx.showModal({content:"检测到您未打开微信图片保存授权开启授权，即可保存图片",confirmText:"去开启",confirmColor:"#2FB922",success:function(e){e.confirm&&wx.openSetting({success:function(e){}})}}):e())}})},saveShareImg:function(){var e=this;this.checkSetting((function(){wx.saveImageToPhotosAlbum({filePath:e.data.shareImgUrl,success:function(){e.saveShareImgStatus(),e.closeShareModal(),wx.showToast({title:"图片已保存到相册，去分享",icon:"none"})}})}))},shareToFriend:function(){this.closeShareModal()},startDraw:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=a.getPropSafely("$systemInfo.SDKVersion",a),n&&1===(0,r.compareVersion)(n,"2.9.0")){t.next=5;break}return wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),t.abrupt("return");case 5:return e.setData({generatingImg:!0}),e.triggerEvent("drawImage"),wx.showLoading({title:"正在生成图片…",mask:!0}),t.prev=8,t.next=11,e.drawShareImg();case 11:t.next=19;break;case 13:t.prev=13,t.t0=t.catch(8),wx.hideLoading(),wx.showToast({title:"喵呜~  图片生成失败，请重试",icon:"none"}),e.setData({generatingImg:!1}),e.closeShareModal();case 19:case"end":return t.stop()}}),t,e,[[8,13]])})))()},drawShareImg:function(){var n=this;return t(regeneratorRuntime.mark((function t(){var r,o,i,c,u,h,f,g,l,m,p,d,w,v,x,I,b,S,y,P,T,k,D,R;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.properties.performance,t.next=3,a.systemInfo();case 3:return o=t.sent,i=o.pixelRatio,c=o.screenWidth,(u=o.screenHeight)>1.775*c&&(u=1.775*c),h=a.rpx2px,f=["https://p1.meituan.net/moviesh/6da5051ad3c1200fe3b3ca972e2bc4b613284.png","https://p0.meituan.net/moviesh/daedffa6c87e08ebd61f5192f2869d0c13090.png","https://p1.meituan.net/moviesh/3ee84c68ef6f108d819d758a196f1a8a11856.png","https://p0.meituan.net/moviesh/acbac8c127d64ff25600de40f87f19f612263.png"],g=r.posterUrl,l=r.posterUrl,!/@/.test(g)&&/\.meituan\.(com|net)/.test(g)&&(l=a.img(g,{w:270,h:486,l:0}),g=a.img(g,{w:540,h:696,l:0})),(m=[l,"https://p1.meituan.net/moviesh/4aeecc2a1d788e435dda0607574de5c4344112.jpg","https://p1.meituan.net/moviesh/e6c23d1faee7410721373ecfb9b339611641.png","https://p1.meituan.net/moviesh/6da5051ad3c1200fe3b3ca972e2bc4b613284.png","https://p0.meituan.net/moviesh/cdb7d4c3f3a93aa43d8ff4a0d0bcdf695898.png",g])[3]=f[Math.floor(100*Math.random())%4],t.next=17,a.request().get(s+"/wxapp/qrcode").query({width:174,page:"pages/show/detail/index",scene:"suid="+a.getPropSafely("$user.userId",a,0)+"&id="+n.properties.shareId,appId:a.appId}).end().then((function(e){return e.body.data}));case 17:if(!(p=t.sent)){t.next=22;break}m[1]=p,t.next=24;break;case 22:throw n.triggerEvent("shareReport",{message:"演出项目图片分享-获取二维码失败"}),new Error("获取小程序码失败");case 24:return d=a.$user,w="",v="",d&&d.wxUserInfo&&d.wxUserInfo.userInfo&&(v=a.$user.wxUserInfo.userInfo.nickName,(w=a.$user.wxUserInfo.userInfo.avatarUrl)&&(m[6]=w)),x=m.map((function(e){return n.downloadFile(e)})),t.next=31,Promise.all([n.initCanvas("my-canvas"),n.initCanvas("background")].concat(e(x)));case 31:return I=t.sent,b=I.slice(0,2),S=I.slice(2),n.setData({shareCanvas:b[0],backgroundCanvas:b[1]}),y=b[0],P=y.getContext("2d"),y.width=c*i,y.height=u*i,P.scale(i,i),n.setData({pixelRatio:i,screenWidth:c,screenHeight:u}),T=[],t.next=44,n.drawGaussBlurImg(S[0]);case 44:return k=t.sent,t.next=47,n.canvasDrawImage(y,P,k.tempFilePath,[0,0,c,u]);case 47:P.fillStyle="rgba(0, 0, 0, 0.2)",P.fillRect(0,0,c,u),P.beginPath(),P.moveTo(h(30),h(24)),P.lineTo(h(722),h(24)),P.lineTo(h(722),h(1172)),P.lineTo(h(662),h(1232)),P.lineTo(h(30),h(1232)),P.closePath(),P.fillStyle="white",P.fill(),P.font=h(32)+"px PingFangSC-Regular",P.fillStyle="#000000",D=n.textOverflow(P,r.name,h(544)),P.fillText(D,h(106),h(124),h(544)),P.font=h(24)+"px PingFangSC-Regular",P.fillStyle="#666666",P.fillText(r.showTimeRange,h(106),h(166)),T.push(n.canvasDrawImage(y,P,S[2],[h(48),h(166),h(66),h(64)])),T.push(n.canvasDrawImage(y,P,S[5],[h(106),h(194),h(540),h(696)]));try{n.getShareNumber()}catch(e){}w&&(T.push(n.canvasDrawImage(y,P,S[6],[h(106),h(922),h(50),h(50)])),P.font=h(28)+"px PingFangSC-Regular",P.fillStyle="#4C6072",R=n.textOverflow(P,v,h(248)),P.fillText(R,h(164),h(958),h(248))),T.push(n.canvasDrawImage(y,P,S[3],[h(106),h(1014),h(320),h(112)])),P.font=h(24)+"px PingFangSC-Regular",P.fillStyle="#F03D37",P.fillText("长按识别去购票",h(466),h(1138)),T.push(n.canvasDrawImage(y,P,S[1],[h(464),h(934),h(174),h(174)])),T.push(n.canvasDrawImage(y,P,S[4],[h(30),h(1256),h(174),h(48)])),Promise.all([].concat(T)).then((function(e){w&&(P.beginPath(),P.arc(h(131),h(947),h(30),0,2*Math.PI),P.lineWidth=5,P.strokeStyle="#ffffff",P.stroke()),wx.canvasToTempFilePath({canvas:y,destWidth:c*i,destHeight:u*i,success:function(e){n.setData({shareImgUrl:e.tempFilePath,generatingImg:!1}),wx.hideLoading()},fail:function(e){throw n.triggerEvent("shareReport",{message:"演出项目图片分享-canvasToTempFilePath失败",error:e.stack||e}),e}},n)})).catch((function(e){throw n.triggerEvent("shareReport",{message:"演出项目图片分享-drawImgPromise统一绘制失败",error:e.stack||e}),e}));case 76:case"end":return t.stop()}}),t,n)})))()},initCanvas:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t,r){wx.createSelectorQuery().in(n).select("#"+e).fields({node:!0,size:!0}).exec((function(e){t(e[0].node)}))})));case 1:case"end":return t.stop()}}),t,n)})))()},canvasDrawImage:function(t,n,r){var a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[];return new Promise((function(s){var o=t.createImage();o.onload=function(){n.drawImage.apply(n,[o].concat(e(a))),s()},o.src=r}))},downloadFile:function(e){return new Promise((function(t,n){wx.downloadFile({url:e,success:function(e){t(e.tempFilePath)},fail:n})}))},drawGaussBlurImg:function(e){var t=this;return new Promise((function(r,a){var s=t.data.backgroundCanvas,o=s.getContext("2d");s.width=67,s.height=121;var i=s.createImage();i.onload=function(){o.drawImage(i,0,0,67,121);var e=o.getImageData(0,0,67,121),c=(0,n.gaussBlur)(e);o.putImageData(c,0,0,0,0,67,121),wx.canvasToTempFilePath({canvas:s,success:function(e){r(e)},fail:function(e){t.triggerEvent("shareReport",{message:"演出项目图片分享-drawGaussBlurImg失败",error:e.stack||e}),a(e)}})},i.src=e}))},getShareNumber:function(){return a.request().post(s+"/share/addShareRecord").query({token:a.$user.token,sellChannel:7}).header("content-type","application/json").send({performanceId:this.properties.shareId}).end().then((function(e){return e.body.data}))},textOverflow:function(e,t,n){var r=e.measureText(t).width;if(r<n)return t;for(;r>n;)t=t.substring(0,t.length-1),r=e.measureText(t).width;return t+"..."},saveShareImgStatus:function(){this.triggerEvent("saveImage")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/share-modal/index.js'});require("pages/show/detail/components/share-modal/index.js");$gwx16_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_59 || [];
function gz$gwx16_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'noop'])
Z([3,'schedule-modal'])
Z(z[1])
Z([3,'schedule'])
Z([3,'date'])
Z([[7],[3,'dateList']])
Z([3,'dateStr'])
Z([3,'pickDate'])
Z([a,[3,'date-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'date']],[3,'dateStr']],[[7],[3,'selectedDate']]],[1,'selected'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'date']],[3,'hasShowList']]],[1,'noSession'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'date']],[3,'dateStr']],[[7],[3,'selectedDate']]])
Z([[6],[[7],[3,'date']],[3,'dateStr']])
Z([[6],[[7],[3,'date']],[3,'hasDiscount']])
Z([a,[3,'session-selection '],[[2,'?:'],[[2,'!'],[[2,'!'],[[7],[3,'selectedShow']]]],[1,'has-selected-session'],[1,'']]])
Z([1,true])
Z([[6],[[7],[3,'selectedDayShowList']],[3,'length']])
Z([3,'session'])
Z([[7],[3,'selectedDayShowList']])
Z([3,'showId'])
Z([3,'pickSession'])
Z([a,[3,'session-item '],[[2,'?:'],[[2,'&&'],[[7],[3,'selectedShow']],[[2,'==='],[[6],[[7],[3,'selectedShow']],[3,'showId']],[[6],[[7],[3,'session']],[3,'showId']]]],[1,'selected'],[1,'']],z[9][3],[[2,'?:'],[[6],[[7],[3,'session']],[3,'disabled']],[1,'disable'],[1,'']]])
Z([[6],[[7],[3,'session']],[3,'showId']])
Z([3,'session-info'])
Z([[6],[[7],[3,'session']],[3,'hasDiscount']])
Z([[6],[[7],[3,'session']],[3,'joinStatusDesc']])
Z([[6],[[7],[3,'session']],[3,'sellTicket']])
Z([[6],[[6],[[7],[3,'session']],[3,'sellTicket']],[3,'hasDiscount']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowListLoading']]],[[2,'!'],[[6],[[7],[3,'selectedDayShowList']],[3,'length']]]])
Z([3,'action-area'])
Z([[7],[3,'selectedShow']])
Z([[6],[[7],[3,'selectedShow']],[3,'remainingStockStr']])
Z([[2,'&&'],[[7],[3,'selectedDayShowList']],[[2,'>'],[[6],[[7],[3,'selectedDayShowList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_59=true;
var x=['./pages/show/detail/components/show-list-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_59_1()
var hAN=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1],[],e,s,gg)
var oBN=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var cCN=_v()
_(oBN,cCN)
var oDN=function(aFN,lEN,tGN,gg){
var bIN=_mz(z,'view',['bindtap',8,'class',1,'data-active',2,'data-id',3],[],aFN,lEN,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,12,aFN,lEN,gg)){oJN.wxVkey=1
}
oJN.wxXCkey=1
_(tGN,bIN)
return tGN
}
cCN.wxXCkey=2
_2z(z,6,oDN,e,s,gg,cCN,'date','index','dateStr')
var xKN=_mz(z,'scroll-view',['scrollY',-1,'class',13,'enhanced',1],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,15,e,s,gg)){oLN.wxVkey=1
var cNN=_v()
_(oLN,cNN)
var hON=function(cQN,oPN,oRN,gg){
var aTN=_mz(z,'view',['bindtap',19,'class',1,'data-id',2],[],cQN,oPN,gg)
var eVN=_n('view')
_rz(z,eVN,'class',22,cQN,oPN,gg)
var bWN=_v()
_(eVN,bWN)
if(_oz(z,23,cQN,oPN,gg)){bWN.wxVkey=1
}
var oXN=_v()
_(eVN,oXN)
if(_oz(z,24,cQN,oPN,gg)){oXN.wxVkey=1
}
bWN.wxXCkey=1
oXN.wxXCkey=1
_(aTN,eVN)
var tUN=_v()
_(aTN,tUN)
if(_oz(z,25,cQN,oPN,gg)){tUN.wxVkey=1
var xYN=_v()
_(tUN,xYN)
if(_oz(z,26,cQN,oPN,gg)){xYN.wxVkey=1
}
xYN.wxXCkey=1
}
tUN.wxXCkey=1
_(oRN,aTN)
return oRN
}
cNN.wxXCkey=2
_2z(z,17,hON,e,s,gg,cNN,'session','index','showId')
}
var fMN=_v()
_(xKN,fMN)
if(_oz(z,27,e,s,gg)){fMN.wxVkey=1
}
oLN.wxXCkey=1
fMN.wxXCkey=1
_(oBN,xKN)
var oZN=_n('view')
_rz(z,oZN,'class',28,e,s,gg)
var f1N=_v()
_(oZN,f1N)
if(_oz(z,29,e,s,gg)){f1N.wxVkey=1
var c2N=_v()
_(f1N,c2N)
if(_oz(z,30,e,s,gg)){c2N.wxVkey=1
}
c2N.wxXCkey=1
}
else if(_oz(z,31,e,s,gg)){f1N.wxVkey=2
}
else{f1N.wxVkey=3
}
f1N.wxXCkey=1
_(oBN,oZN)
_(hAN,oBN)
_(r,hAN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/show-list-modal/index.wxml'] = [$gwx16_XC_59, './pages/show/detail/components/show-list-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/show-list-modal/index.wxml'] = $gwx16_XC_59( './pages/show/detail/components/show-list-modal/index.wxml' );
	;__wxRoute = "pages/show/detail/components/show-list-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/show-list-modal/index.js";define("pages/show/detail/components/show-list-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function t(e,t){var r={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r}function r(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(a,i){try{var o=t[a](i),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},a=require("miniprogram-computed"),i=require("../../../../../scripts/show/date").formatWeekDayStr,o=require("../../../../../scripts/date2"),s=require("../../../../../scripts/store"),u=getApp();u.MovieComponent({behaviors:[a],properties:{projectId:{value:0,type:Number,observer:function(){this.getDayList()}},earlyOnSaleDay:{value:0,type:Number}},computed:{activeDateIndex:function(e){var t=e||{},r=t.dateList,n=t.selectedDate;return r.map((function(e){return e.dateStr})).indexOf(n)}},data:{dateList:[],selectedDate:"",curSchedule:null,schedule:{},selectedDayShowList:[],selectedShow:null,projectInfo:null,isShowListLoading:!0},pageLifetimes:{},ready:function(){},methods:{getDayList:function(){var e=this;return r(regeneratorRuntime.mark((function t(){var r,n,a,s,c,d,l,m,f;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.projectId){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,u.request().get("/maoyansh/myshow/ajax/v2/performance/"+e.data.projectId+"/calendar").query({date:new o(Date.now()).toString("yyyy-MM-dd"),showDay:e.data.earlyOnSaleDay+1,dateType:1}).end().then((function(e){return e.body}));case 4:if(r=t.sent,n=r.data,a=r.code,s=r.msg,200===a){t.next=11;break}return wx.showToast({title:s||"喵～出错了",icon:"none",duration:3e3}),t.abrupt("return");case 11:c=n.items,d=n.firstShowTime,(l=new Date).setHours(0),l.setMinutes(0),l.setSeconds(0),l.setMilliseconds(0),m=new Array(e.data.earlyOnSaleDay+1).fill(0).map((function(e,t){var r=new Date(l.getTime());if(r.setDate(r.getDate()+t),r.getTime()<d)return null;var n={hasDiscount:!1,hasShowList:!1};return n.weekDayStr=i(r),n.dayStr=new o(r.getTime()).toString("MM-dd"),n.dateStr=new o(r.getTime()).toString("yyyy-MM-dd"),n})).filter((function(e){return!!e})),c.forEach((function(e){var t=new o(e.currentTime).toString("yyyy-MM-dd"),r=m.find((function(e){return e.dateStr===t}));r&&(r.hasDiscount=e.hasDiscount,r.hasShowList=!0)})),d&&(f=new o(d).toString("yyyy-MM-dd"),e.pickDate(null,{dateStr:f,hasShowList:!0})),e.setData({dateList:m});case 21:case"end":return t.stop()}}),t,e)})))()},getDayShowList:function(a){var s=this;return r(regeneratorRuntime.mark((function r(){var c,d,l,m,f,y,h,p,w;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(s.data.projectId&&a){r.next=2;break}return r.abrupt("return");case 2:return s.setData({isShowListLoading:!0,selectedDayShowList:s.data.schedule[a]||[]}),r.next=5,u.request().get("/maoyansh/myshow/ajax/ju/performance/"+s.data.projectId+"/calendar/shows").query({date:a}).end().then((function(e){return e.body}));case 5:if(c=r.sent,d=c.data,l=c.code,m=c.msg,s.setData({isShowListLoading:!1}),200===l){r.next=13;break}return wx.showToast({title:m||"喵～出错了",icon:"none",duration:3e3}),r.abrupt("return");case 13:if(d){r.next=15;break}return r.abrupt("return");case 15:if(f=d.showList,y=void 0===f?[]:f,h=t(d,["showList"]),y){r.next=18;break}return r.abrupt("return");case 18:h.isShowPoolMode=1===h.saleType,(p=new Date(a)).setDate(p.getDate()+1),w=y.map((function(e){var t=e.jointCurrentNum,r=e.toJointNum,a=e.playerMinNumLimit,c=e.playerMaxNumLimit,d=e.ticketList;e.sellTicket=d[0],e.sellTicket.sellPrice=+e.sellTicket.sellPrice,e.sellTicket.ticketPrice=+e.sellTicket.ticketPrice;var l=new Date(e.startTime),m=new Date(e.endTime),f="",y="";p.getDate()===l.getDate()?f="次日":p.getDate()===m.getDate()&&(y="次日"),e.displayShowTime=""+f+new o(e.startTime).toString("HH:mm")+"-"+y+new o(e.endTime).toString("HH:mm"),e.displayFullShowTime=new o(e.startTime).toString("yyyy-MM-dd")+" "+i(l)+" "+new o(e.startTime).toString("HH:mm")+"-"+y+new o(e.endTime).toString("HH:mm"),e.offSaleTimeStr=new o(e.offSaleTime).toString("yyyy-MM-dd HH:mm"),e.maxBuyLimit=Math.min(e.maxBuyLimitPerOrder,e.maxBuyLimitPerUser),e.maxBuyLimitPerOrder=Math.min(e.maxBuyLimitPerOrder,h.maxBuyLimitPerOrder),e.disabled=t>=c,2===h.saleType&&e.sellTicket.remainingStock<e.maxBuyLimitPerOrder&&(e.remainingStockStr="仅剩 "+e.sellTicket.remainingStock+" 份");var w="";t>0&&t<a?w="已加入"+t+'人，差<span style="color: #FF4444">'+(a-t)+"</span>人可开场":a<=t&&t<c?w="已加入"+t+'人，该场次已拼成，还可加入<span style="color: #FF4444">'+r+"</span>人":t>=c&&(w="该场次已订满"),1!==h.saleType&&(w=""),Date.now()>e.offSaleTime&&(e.disabled=!0,w="该场次已停止售卖"),e.joinStatusDesc=w;var g={show_id:e.showId,city_id:u.getPropSafely("$location.city.id",u,0)};return s.stats("view","b_movie_slekkipb_mv",n({},g,{custom:n({},g)})),e})),s.setData({projectInfo:h,selectedDayShowList:w,schedule:e({},a,w)});case 23:case"end":return r.stop()}}),r,s)})))()},pickDate:function(e,t){e&&(t={dateStr:(e.currentTarget.dataset||{}).id}),t.dateStr!==this.data.selectedDate&&(this.setData({selectedDate:t.dateStr,selectedShow:null}),this.getDayShowList(t.dateStr))},pickSession:function(e,t){var n=this;return r(regeneratorRuntime.mark((function r(){var a,i,o;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e&&(a=e.currentTarget.dataset||{},i=a.id,t=n.data.selectedDayShowList.find((function(e){return e.showId===i}))),t){r.next=3;break}return r.abrupt("return");case 3:if(!t.disabled){r.next=5;break}return r.abrupt("return");case 5:if(n.data.selectedDayShowList&&n.data.selectedDayShowList.length){r.next=7;break}return r.abrupt("return");case 7:o=n.data.selectedDayShowList.find((function(e){return e.showId===t.showId})),n.setData({selectedShow:o});case 9:case"end":return r.stop()}}),r,n)})))()},getTicketStockInfo:function(e,t){var n=this;return r(regeneratorRuntime.mark((function r(){var a,i,o,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,u.request().get("/maoyansh/myshow/ajax/performance/show/"+e+"/ticket/"+t+"/salesplans").end().then((function(e){return e.body}));case 2:if(a=r.sent,i=a.data,o=a.code,s=a.msg,200===o){r.next=9;break}return wx.showToast({title:s||"喵～出错了",icon:"none",duration:3e3}),r.abrupt("return",null);case 9:return r.abrupt("return",(i||[])[0]);case 10:case"end":return r.stop()}}),r,n)})))()},goBuyPages:function(){var e=this;return r(regeneratorRuntime.mark((function r(){var a,i,o,c,d,l,m;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=e.data.selectedShow){r.next=3;break}return r.abrupt("return");case 3:return e.getDayShowList(e.data.selectedDate),r.next=6,e.getTicketStockInfo(a.showId,a.sellTicket.ticketId);case 6:if(i=r.sent){r.next=9;break}return r.abrupt("return");case 9:if(i.hasInventory){r.next=12;break}return wx.showToast({title:"该场次已订满啦，请看看其他场次吧~",icon:"none",duration:3e3}),r.abrupt("return");case 12:o=a.sellTicket,c=t(a,["sellTicket"]),o.remainingStock=i.currentAmount,d=e.data.projectInfo.projectId,l={projectInfo:{performanceId:d},showInfo:c,ticketInfo:o,buyAmount:1,ticketTotalPrice:o.sellPrice},s.set("buyInfo",l),wx.navigateTo({url:"/pages/showsubs/buy/index"}),m={show_id:a.showId,city_id:u.getPropSafely("$location.city.id",u,0)},e.setTag("movie",{c_c21utqjf:n({bid:"b_movie_m8n25nyp_mc"},m)}),e.stats("b_movie_m8n25nyp_mc",n({},m,{custom:n({},m)}));case 22:case"end":return r.stop()}}),r,e)})))()},closeModal:function(){this.triggerEvent("closeModal")},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/show-list-modal/index.js'});require("pages/show/detail/components/show-list-modal/index.js");$gwx16_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_60 || [];
function gz$gwx16_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_60=true;
var x=['./pages/show/detail/components/tip-to-comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_60_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/tip-to-comment/index.wxml'] = [$gwx16_XC_60, './pages/show/detail/components/tip-to-comment/index.wxml'];else __wxAppCode__['pages/show/detail/components/tip-to-comment/index.wxml'] = $gwx16_XC_60( './pages/show/detail/components/tip-to-comment/index.wxml' );
	;__wxRoute = "pages/show/detail/components/tip-to-comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/tip-to-comment/index.js";define("pages/show/detail/components/tip-to-comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{performanceId:{type:Number,default:null}},methods:{postComment:function(){this.triggerEvent("postComment")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/tip-to-comment/index.js'});require("pages/show/detail/components/tip-to-comment/index.js");$gwx16_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_61 || [];
function gz$gwx16_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleGuideTap'])
Z([3,'bar-journey'])
Z([[7],[3,'guide']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_61=true;
var x=['./pages/show/detail/components/venue-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_61_1()
var c5N=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var o6N=_v()
_(c5N,o6N)
if(_oz(z,2,e,s,gg)){o6N.wxVkey=1
}
o6N.wxXCkey=1
_(r,c5N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/venue-address/index.wxml'] = [$gwx16_XC_61, './pages/show/detail/components/venue-address/index.wxml'];else __wxAppCode__['pages/show/detail/components/venue-address/index.wxml'] = $gwx16_XC_61( './pages/show/detail/components/venue-address/index.wxml' );
	;__wxRoute = "pages/show/detail/components/venue-address/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/venue-address/index.js";define("pages/show/detail/components/venue-address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../../../scripts/store");Component({properties:{showTime:{type:String,value:" "},name:{type:String,value:" "},address:{type:String,value:" "},city:{type:String,value:""},guide:{type:Boolean},guideInfo:{type:Object,value:{}},latitude:{type:Number},longitude:{type:Number}},data:{show:!1},methods:{handleMapTap:function(){return this.openMap()},handleGuideTap:function(){return this.openMap()},openMap:function(){var e=this.data,t=e.latitude,n=e.longitude,i=e.name,a=e.address;t&&n&&wx.openLocation({latitude:t,longitude:n,name:i,address:a}),this.triggerEvent("statsOpenMap")},setGuideInfo:function(){var t=this.data,n=t.latitude,i=t.longitude,a=t.name,d=t.address,u=t.guide,o=t.guideInfo;e.set("_guide_info",{name:a,address:d,latitude:n,longitude:i,guide:u,guideInfo:o})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/venue-address/index.js'});require("pages/show/detail/components/venue-address/index.js");$gwx16_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_62 || [];
function gz$gwx16_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]]])
Z([a,[3,'video-list '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'game-project-video-wrapper'],[1,'']]])
Z([[2,'||'],[[7],[3,'photoNum']],[[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]]])
Z([3,'toLower'])
Z([3,'video-list-container'])
Z([3,'0'])
Z([3,'video'])
Z([[7],[3,'formatVideoList']])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]])
Z([3,'photo'])
Z([[7],[3,'formatPhotoStageList']])
Z(z[8])
Z([[2,'>'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_62=true;
var x=['./pages/show/detail/components/video-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_62_1()
var a8N=_v()
_(r,a8N)
if(_oz(z,0,e,s,gg)){a8N.wxVkey=1
var t9N=_n('view')
_rz(z,t9N,'class',1,e,s,gg)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,2,e,s,gg)){e0N.wxVkey=1
}
var bAO=_mz(z,'scroll-view',['scrollX',-1,'bindscrolltolower',3,'class',1,'lowerThreshold',2],[],e,s,gg)
var oBO=_v()
_(bAO,oBO)
var xCO=function(fEO,oDO,cFO,gg){
var oHO=_v()
_(cFO,oHO)
if(_oz(z,9,fEO,oDO,gg)){oHO.wxVkey=1
}
oHO.wxXCkey=1
return cFO
}
oBO.wxXCkey=2
_2z(z,7,xCO,e,s,gg,oBO,'video','index','{{index}}')
var cIO=_v()
_(bAO,cIO)
var oJO=function(aLO,lKO,tMO,gg){
var bOO=_v()
_(tMO,bOO)
if(_oz(z,13,aLO,lKO,gg)){bOO.wxVkey=1
}
bOO.wxXCkey=1
return tMO
}
cIO.wxXCkey=2
_2z(z,11,oJO,e,s,gg,cIO,'photo','index','{{index}}')
_(t9N,bAO)
e0N.wxXCkey=1
_(a8N,t9N)
}
a8N.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/video-list/index.wxml'] = [$gwx16_XC_62, './pages/show/detail/components/video-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/video-list/index.wxml'] = $gwx16_XC_62( './pages/show/detail/components/video-list/index.wxml' );
	;__wxRoute = "pages/show/detail/components/video-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/video-list/index.js";define("pages/show/detail/components/video-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();Component({properties:{isGameProject:Boolean,isAntiShake:Boolean,videoStageName:String,videoList:Array,photoNum:Number,photoStageList:Array,componentId:String,isCategory:Boolean},data:{isEnableSrcoll:!0,formatVideoList:[],formatPhotoStageList:[]},observers:{videoList:function(o){var e=o.map((function(o){return o.photoUrl=t.img(o.photoUrl,{w:420,h:280}),o}));this.setData({formatVideoList:e})},photoStageList:function(o){var e=o.map((function(o){return o.photoUrl=t.img(o.photoUrl,{w:420,h:280}),o}));this.setData({formatPhotoStageList:e})}},methods:{goToPhoto:function(){this.triggerEvent("goToPhoto")},goToVideo:function(t){var o=t.currentTarget.dataset.vid;this.triggerEvent("goToVideo",{vid:o})},goToPreview:function(t){var o=t.currentTarget.dataset.index,e=this.data.photoStageList.map((function(t){return t.photoUrl}));void 0!==e&&(wx.previewImage({current:e[o],urls:e}),this.triggerEvent("previewPhotoStats"))},toLower:function(){this.properties.isAntiShake&&(this.properties.isAntiShake=!1,this.goToPhoto())}},ready:function(){var t=this.data.componentId;this.triggerEvent("ready",t)},attached:function(){this.triggerEvent("statsView")}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/video-list/index.js'});require("pages/show/detail/components/video-list/index.js");$gwx16_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_63 || [];
function gz$gwx16_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ontap'])
Z([3,'buy-now'])
Z([[2,'!'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'yearText']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'isAnimated']]]])
Z([[7],[3,'showTimeBar']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_63=true;
var x=['./pages/show/detail/components/willsell-noremind-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_63_1()
var xQO=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,2,e,s,gg)){oRO.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){oRO.wxVkey=2
var fSO=_v()
_(oRO,fSO)
if(_oz(z,4,e,s,gg)){fSO.wxVkey=1
}
fSO.wxXCkey=1
}
else{oRO.wxVkey=3
}
oRO.wxXCkey=1
_(r,xQO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/willsell-noremind-btn/index.wxml'] = [$gwx16_XC_63, './pages/show/detail/components/willsell-noremind-btn/index.wxml'];else __wxAppCode__['pages/show/detail/components/willsell-noremind-btn/index.wxml'] = $gwx16_XC_63( './pages/show/detail/components/willsell-noremind-btn/index.wxml' );
	;__wxRoute = "pages/show/detail/components/willsell-noremind-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/willsell-noremind-btn/index.js";define("pages/show/detail/components/willsell-noremind-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{btnText:{type:String,value:""},onSaleTimeInfo:{type:Object},showTimeStatus:{type:Boolean,value:!1,observer:function(t){this.data.showStatus!==t&&(t?this.showAnimation():this.hideAnimation(),this.setData({showStatus:t}))}},isAnimated:{type:Boolean,value:!0}},data:{showStatus:!1,showTimeBar:!1,animationData:{}},created:function(){var t=wx.createAnimation({duration:400,timingFunction:"linear"});this.animation=t},methods:{ontap:function(){this.triggerEvent("buttonTap",{text:this.data.btnText})},showAnimation:function(){this.animation.top("16%").step(),this.setData({animationData:this.animation.export()})},hideAnimation:function(){var t=this,a=this;a.setData({showTimeBar:!1},(function(){a.animation.top("30%").step(),a.setData({animationData:t.animation.export()})}))},transitionEnd:function(){var t=this.data.showTimeStatus;this.setData({showTimeBar:t})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/willsell-noremind-btn/index.js'});require("pages/show/detail/components/willsell-noremind-btn/index.js");$gwx16_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_64 || [];
function gz$gwx16_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ontap'])
Z([3,'remind-me-button'])
Z([[2,'!'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'yearText']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'isAnimated']]]])
Z([[7],[3,'showTimeBar']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_64=true;
var x=['./pages/show/detail/components/willsell-remind-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_64_1()
var hUO=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,2,e,s,gg)){oVO.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){oVO.wxVkey=2
var cWO=_v()
_(oVO,cWO)
if(_oz(z,4,e,s,gg)){cWO.wxVkey=1
}
cWO.wxXCkey=1
}
else{oVO.wxVkey=3
}
oVO.wxXCkey=1
_(r,hUO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/willsell-remind-btn/index.wxml'] = [$gwx16_XC_64, './pages/show/detail/components/willsell-remind-btn/index.wxml'];else __wxAppCode__['pages/show/detail/components/willsell-remind-btn/index.wxml'] = $gwx16_XC_64( './pages/show/detail/components/willsell-remind-btn/index.wxml' );
	;__wxRoute = "pages/show/detail/components/willsell-remind-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/willsell-remind-btn/index.js";define("pages/show/detail/components/willsell-remind-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{btnText:{type:String,value:""},onSaleTimeInfo:{type:Object},showTimeStatus:{type:Boolean,value:!1,observer:function(t){this.data.showStatus!==t&&(t?this.showAnimation():this.hideAnimation(),this.setData({showStatus:t}))}},isAnimated:{type:Boolean,value:!0}},data:{showStatus:!1,showTimeBar:!1,animationData:{}},created:function(){var t=wx.createAnimation({duration:400,timingFunction:"linear"});this.animation=t},methods:{ontap:function(){this.triggerEvent("tap")},showAnimation:function(){this.animation.top("16%").step(),this.setData({animationData:this.animation.export()})},hideAnimation:function(){var t=this,a=this;a.setData({showTimeBar:!1},(function(){a.animation.top("30%").step(),a.setData({animationData:t.animation.export()})}))},transitionEnd:function(){var t=this.data.showTimeStatus;this.setData({showTimeBar:t})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/willsell-remind-btn/index.js'});require("pages/show/detail/components/willsell-remind-btn/index.js");$gwx16_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_65 || [];
function gz$gwx16_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show-detail-height'])
Z([[7],[3,'navigationBtns']])
Z(z[1])
Z([[7],[3,'customStyle']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationBgColor']])
Z([[7],[3,'navigationText']])
Z([[7],[3,'isShowReminderPublicModal']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'showAnchor']]],[[2,'!'],[[7],[3,'showNewPage']]]])
Z([[7],[3,'anchorStatus']])
Z([3,'onAnchorClick'])
Z([[7],[3,'selectedAnchor']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'performanceInfo']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'hideCommentInfo'])
Z([3,'new_detail_page'])
Z([3,'scroll-view'])
Z([1,true])
Z([[7],[3,'performanceInfo']])
Z([3,'closeShareModal'])
Z([3,'drawShareModal'])
Z([3,'saveShareImage'])
Z([3,'componentReport'])
Z(z[17])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[7],[3,'showFlag']])
Z([[7],[3,'showNewPage']])
Z([3,'baseInfoCon'])
Z([3,'seatImgStats'])
Z([3,'popupDiscountDetail'])
Z(z[17])
Z([[7],[3,'showCoupon']])
Z([3,'discountInformation'])
Z(z[28])
Z([[7],[3,'promotional']])
Z([3,'buttonReaction'])
Z([[7],[3,'canShowTimeClick']])
Z([[7],[3,'isLogin']])
Z([[7],[3,'performanceDuration']])
Z(z[23])
Z([[6],[[7],[3,'performanceInfo']],[3,'showTimeRange']])
Z([[6],[[7],[3,'performanceInfo']],[3,'address']])
Z([[6],[[7],[3,'performanceInfo']],[3,'cityName']])
Z([[7],[3,'journeyGuide']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lat']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lng']])
Z(z[23])
Z([[6],[[7],[3,'performanceInfo']],[3,'shopName']])
Z([[7],[3,'isShowServiceTitleBar']])
Z([3,'toggleServiceDetailWithStats'])
Z(z[23])
Z([[6],[[7],[3,'performanceInfo']],[3,'serviceTitleList']])
Z([[2,'>'],[[6],[[7],[3,'groupBuyingList']],[3,'length']],[1,0]])
Z([3,'getGroupBuy'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[7],[3,'groupBuyingList']])
Z([[7],[3,'id']])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,2]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]],[[2,'&&'],[[2,'==='],[[7],[3,'projectType']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'||'],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,1]],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,2]]]])
Z([3,'openPrivilegePreSale'])
Z(z[36])
Z([[7],[3,'validateResult']])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,1]])
Z([[6],[[7],[3,'performanceInfo']],[3,'categoryId']])
Z([[6],[[7],[3,'performanceInfo']],[3,'modelStyle']])
Z(z[62])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'saleRemindVO']],[3,'needPreSelect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'prefillCompleted']])
Z(z[23])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([3,'postComment'])
Z([3,'toMyCommentList'])
Z([[7],[3,'commentInfo']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]],[[4],[[5]]]])
Z([[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]]]])
Z(z[23])
Z([[6],[[7],[3,'commentInfo']],[3,'score']])
Z([[6],[[7],[3,'commentInfo']],[3,'tabCounts']])
Z([[6],[[7],[3,'performanceInfo']],[3,'wantToSeeCount']])
Z([3,'ensureLoginAndOnCollect'])
Z([[7],[3,'isCollect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'userAvatarList']])
Z(z[79])
Z([[2,'&&'],[[7],[3,'relievedTagVO']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]],[[2,'==='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,1]]]])
Z([[7],[3,'relievedTagVO']])
Z([[2,'&&'],[[7],[3,'projectHandleVO']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]]]])
Z([3,'detail-notice'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]])
Z([3,'detail-notice-content'])
Z([[7],[3,'projectHandleVO']])
Z([[2,'!'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]]])
Z([3,'fbfg-content'])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,7]])
Z([[6],[[7],[3,'performanceInfo']],[3,'needPreInput']])
Z([3,'goToLogin'])
Z([3,'login-button-class'])
Z([3,'b_diuse2s1'])
Z(z[36])
Z([3,'getPhoneNumber'])
Z([3,'visitPreInput'])
Z([[2,'!'],[[7],[3,'userPhoneNumber']]])
Z([3,'other'])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,8]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,10]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'projectServing']]])
Z([[7],[3,'indexTabFixedTop']])
Z([3,'index-tab'])
Z(z[15])
Z([[7],[3,'tabList']])
Z([a,[3,'fold-tip detail '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'mb8'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInDetail']]],[[2,'?:'],[[7],[3,'detailFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-detail'])
Z(z[115])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'isShowBrightPoint']]])
Z([3,'onComponentReady'])
Z([3,'lightViewStats'])
Z([[7],[3,'brightName']])
Z([[6],[[7],[3,'componentIds']],[3,'light']])
Z([[7],[3,'brightPointList']])
Z([[7],[3,'isShowWonderFul']])
Z([3,'goToPhoto'])
Z([3,'goToVideo'])
Z([3,'videoOrPhotoClickStats'])
Z(z[118])
Z([3,'videoListViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'vedio']])
Z([[7],[3,'isAntiShake']])
Z([[7],[3,'photoNum']])
Z([[7],[3,'photoStageList']])
Z([[7],[3,'videoList']])
Z([[7],[3,'videoStageName']])
Z([[7],[3,'isShowMusicListComponent']])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorAvatar']])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorName']])
Z([3,'goToMusic'])
Z(z[118])
Z([3,'musicViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'music']])
Z([[7],[3,'musicList']])
Z([[7],[3,'isShowDetailComponent']])
Z(z[118])
Z([[6],[[7],[3,'componentIds']],[3,'detail']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'detail']]])
Z([[7],[3,'richText']])
Z(z[16])
Z([3,'演出详情'])
Z([[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInDetail']]])
Z([3,'toggleLightFoldMask'])
Z([[7],[3,'detailFoldStatus']])
Z(z[23])
Z(z[16])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'queryComments']]],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]])
Z([[6],[[7],[3,'componentIds']],[3,'comment']])
Z([3,'project-comment'])
Z(z[157])
Z(z[155])
Z([3,'comments-wrapper'])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([[6],[[7],[3,'commentInfo']],[3,'hotCommentLists']])
Z([[7],[3,'statsHandler']])
Z([[7],[3,'item']])
Z([a,[3,'c-'],[[7],[3,'index']]])
Z(z[16])
Z([a,[3,'fold-tip '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInNotes']]],[[2,'!'],[[7],[3,'isShowNewNotes']]]],[[2,'?:'],[[7],[3,'notesFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-notes'])
Z(z[168])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[7],[3,'isShowNewNotes']]])
Z(z[118])
Z([3,'showBuyInstructionClickStats'])
Z([3,'showBuyInstructionViewStats'])
Z([[2,'?:'],[[7],[3,'isShowRecommand']],[1,'marginBottom10'],[1,'']])
Z([[7],[3,'newNotesList']])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z(z[118])
Z([[6],[[7],[3,'componentIds']],[3,'ticketNotes']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'ticketNotes']]])
Z(z[147])
Z([3,'购票须知'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInNotes']]],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z([3,'toggleDetailFoldMask'])
Z([[7],[3,'notesFoldStatus']])
Z(z[23])
Z([1,false])
Z([3,'project-recommend'])
Z(z[187])
Z(z[17])
Z([[9],[[8],'projectId',[[6],[[7],[3,'performanceInfo']],[3,'performanceId']]],[[8],'venueId',[[6],[[7],[3,'performanceInfo']],[3,'shopId']]]])
Z([[2,'||'],[[6],[[7],[3,'performanceInfo']],[3,'shortName']],[1,'']])
Z(z[46])
Z([[7],[3,'isShowRecommand']])
Z([3,'onRecommandClick'])
Z(z[118])
Z([3,'recommandView'])
Z([[6],[[7],[3,'componentIds']],[3,'recommand']])
Z([[7],[3,'recommandList']])
Z([[7],[3,'recommandRedir']])
Z([[2,'!'],[[7],[3,'isShowRecommand']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showNewPage']]],[[7],[3,'performanceInfo']]])
Z([3,'show-header-content'])
Z(z[27])
Z(z[17])
Z([[7],[3,'pixelRatio']])
Z([[7],[3,'projectType']])
Z([[7],[3,'isGameProject']])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z([3,'login-template'])
Z(z[81])
Z([[2,'!'],[[7],[3,'isCollect']]])
Z([3,'show-operation-btn collect'])
Z([3,'login'])
Z([[8],'isCollect',[[7],[3,'isCollect']]])
Z(z[212])
Z([3,'getPhoneNumberCollectOn'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'userPhoneNumber']],[[7],[3,'resetPhoneNumDate']]],[1,'collect'],[1,'']])
Z(z[215])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'userPhoneNumber']]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]],[1,'getPhoneNumber'],[1,'']])
Z(z[106])
Z(z[217])
Z(z[212])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'commentInfo']],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']]],[[6],[[7],[3,'commentInfo']],[3,'score']]])
Z([[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]])
Z([3,'comment-card'])
Z(z[207])
Z(z[75])
Z(z[23])
Z(z[77])
Z(z[78])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'performanceInfo']]])
Z(z[40])
Z([3,'openGuideStatus'])
Z([3,'openMapStatus'])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[46])
Z(z[39])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'serviceTitleList']]],[[2,'>'],[[6],[[7],[3,'serviceTitleList']],[3,'length']],[1,0]]])
Z([3,'serviceTitleItem'])
Z([[7],[3,'serviceTitleList']])
Z([3,'type'])
Z(z[48])
Z([3,'sale-label-item'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,3]])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,5]])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,6]])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,7]])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,8]])
Z([[2,'!'],[[7],[3,'isGameProject']]])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[212])
Z(z[81])
Z(z[214])
Z(z[215])
Z(z[216])
Z(z[217])
Z(z[212])
Z(z[219])
Z(z[220])
Z(z[215])
Z(z[222])
Z(z[106])
Z(z[217])
Z(z[212])
Z([[6],[[7],[3,'performanceInfo']],[3,'theatreDetail']])
Z(z[277])
Z([3,'剧情介绍'])
Z([[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'casts']],[[2,'>'],[[6],[[6],[[7],[3,'performanceInfo']],[3,'casts']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'performanceInfo']],[3,'casts']])
Z([[2,'&&'],[[7],[3,'isGameProject']],[[7],[3,'isShowVideoListComponent']]])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[118])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[207])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[84])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[89])
Z(z[90])
Z(z[91])
Z(z[92])
Z(z[93])
Z(z[94])
Z([[2,'&&'],[[7],[3,'buttonToast']],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,2]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]],[[2,'||'],[[2,'||'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[[2,'&&'],[[7],[3,'isNeedOnSaleRemind']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]],[[2,'&&'],[[2,'==='],[[7],[3,'projectType']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]]],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z([3,'sale-text-box-content'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'countDownEnd']]],[[2,'==='],[[7],[3,'projectType']],[1,1]]])
Z(z[99])
Z(z[100])
Z(z[36])
Z([[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z([3,'show-operation-btn'])
Z(z[216])
Z(z[313])
Z([3,'fillInfon'])
Z(z[313])
Z([3,'preInput'])
Z(z[23])
Z([3,'getPhoneNumberPreInput'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'userPhoneNumber']],[[7],[3,'resetPhoneNumDate']]],[1,'vistPreInputComponent'],[1,'']])
Z(z[318])
Z(z[222])
Z(z[106])
Z(z[313])
Z(z[321])
Z(z[313])
Z(z[323])
Z(z[23])
Z([[2,'&&'],[[7],[3,'isNeedOnSaleRemind']],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[95])
Z(z[96])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[103])
Z(z[104])
Z(z[105])
Z(z[106])
Z(z[107])
Z(z[108])
Z([[2,'&&'],[[7],[3,'showCoupon']],[[2,'!'],[[7],[3,'isGameProject']]]])
Z(z[31])
Z(z[28])
Z(z[33])
Z(z[109])
Z(z[207])
Z(z[110])
Z(z[111])
Z(z[186])
Z(z[15])
Z(z[113])
Z(z[30])
Z([3,'project-discount'])
Z(z[362])
Z(z[31])
Z(z[28])
Z(z[17])
Z(z[33])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[157])
Z(z[155])
Z(z[160])
Z(z[161])
Z(z[162])
Z(z[163])
Z(z[164])
Z([a,z[165][1],z[165][2]])
Z(z[16])
Z([a,z[114][1],z[114][2],z[114][3],[[2,'?:'],[[7],[3,'isNeedMoreInDetail']],[[2,'?:'],[[7],[3,'detailFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z(z[115])
Z(z[115])
Z([[7],[3,'isShowBrightPoint']])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[121])
Z(z[122])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'isShowVideoListComponent']]])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[118])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[135])
Z(z[136])
Z(z[137])
Z(z[138])
Z(z[118])
Z(z[140])
Z(z[141])
Z(z[142])
Z(z[143])
Z(z[118])
Z(z[145])
Z(z[146])
Z(z[147])
Z(z[16])
Z(z[149])
Z([[7],[3,'isNeedMoreInDetail']])
Z(z[151])
Z(z[152])
Z(z[23])
Z(z[16])
Z([3,'fold-tip'])
Z(z[168])
Z(z[168])
Z(z[170])
Z(z[118])
Z(z[172])
Z(z[173])
Z(z[174])
Z(z[175])
Z(z[187])
Z(z[187])
Z(z[17])
Z(z[190])
Z(z[191])
Z(z[46])
Z([[2,'?:'],[[7],[3,'isShowRecommand']],[1,'showRecommand'],[1,'']])
Z([3,'recommand'])
Z(z[193])
Z(z[194])
Z(z[118])
Z(z[196])
Z(z[197])
Z(z[198])
Z(z[199])
Z(z[200])
Z([a,z[167][1],z[114][2]])
Z(z[115])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[389])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[118])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[135])
Z(z[136])
Z(z[137])
Z(z[138])
Z(z[118])
Z(z[140])
Z(z[141])
Z(z[142])
Z(z[143])
Z(z[118])
Z(z[145])
Z(z[146])
Z(z[147])
Z(z[16])
Z(z[149])
Z(z[155])
Z(z[155])
Z(z[160])
Z(z[161])
Z(z[162])
Z(z[163])
Z(z[164])
Z([a,z[165][1],z[165][2]])
Z(z[16])
Z([[7],[3,'isShowNoteComponent']])
Z(z[118])
Z(z[178])
Z(z[179])
Z(z[147])
Z(z[181])
Z(z[17])
Z(z[190])
Z(z[191])
Z(z[46])
Z(z[436])
Z([3,'project-recommand'])
Z(z[193])
Z(z[194])
Z(z[118])
Z(z[196])
Z(z[197])
Z(z[198])
Z(z[199])
Z(z[200])
Z([[6],[[7],[3,'performanceInfo']],[3,'needRealNameView']])
Z(z[23])
Z([[7],[3,'showListModal']])
Z([3,'closePoolShowListModal'])
Z([[6],[[7],[3,'performanceInfo']],[3,'earlyOnSaleDay']])
Z(z[23])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowBuyButton']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'onsale-end-button-bottom-container'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[2,'==='],[[7],[3,'saleStatus']],[1,8]]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]],[[2,'==='],[[7],[3,'saleStatus']],[1,10]]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z([3,'bomb-bottom'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[6],[[7],[3,'firstBuyTimeInfo']],[3,'onSaleTime']]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'firstBuyTimeInfo']])
Z([[7],[3,'currentTime']])
Z([3,'bomb'])
Z([[7],[3,'mistiming']])
Z([[7],[3,'saleStatus']])
Z([[7],[3,'bombShowStatus']])
Z([[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,7]]])
Z(z[521])
Z([[6],[[7],[3,'projectReserveVO']],[3,'copywriter']])
Z([[7],[3,'reminderPublicNumber']])
Z(z[526])
Z([[2,'&&'],[[2,'==='],[[7],[3,'btnType']],[1,'xianqiang_bunengqiang_youdaojishi']],[[6],[[7],[3,'firstGetTimeInfo']],[3,'onSaleTime']]])
Z([[7],[3,'firstGetTimeInfo']])
Z(z[522])
Z(z[523])
Z(z[524])
Z([3,'firstGet'])
Z(z[525])
Z(z[526])
Z(z[519])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'beforeSaleStatus']],[3,'onSaleTime']]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'beforeSaleStatus']])
Z(z[522])
Z(z[523])
Z([[7],[3,'countDownEnd']])
Z(z[524])
Z(z[525])
Z(z[526])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[542])
Z(z[529])
Z(z[530])
Z(z[526])
Z([3,'buy-btn-wrapper'])
Z(z[25])
Z(z[80])
Z(z[81])
Z(z[518])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z([3,'getPhoneNumberAndButtonReaction'])
Z([3,'normalButtonReaction'])
Z(z[105])
Z(z[106])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,2]]],[[2,'==='],[[7],[3,'saleStatus']],[1,3]]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]],[[2,'==='],[[7],[3,'saleStatus']],[1,5]]],[[2,'==='],[[7],[3,'saleStatus']],[1,15]]],[[2,'==='],[[7],[3,'saleStatus']],[1,16]]],[[2,'==='],[[7],[3,'saleStatus']],[1,17]]])
Z([[7],[3,'isActivity']])
Z([3,'right'])
Z([[2,'==='],[[7],[3,'priorBuyStatus']],[1,1]])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z([3,'prior-button-container'])
Z(z[216])
Z([3,'getPhoneNumberAndPriorBuy'])
Z([3,'priorBuy'])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[106])
Z(z[575])
Z([3,'getPhoneUi'])
Z(z[575])
Z([3,'normalUi'])
Z([[2,'==='],[[7],[3,'isAssemble']],[1,1]])
Z([3,'assembleButtonHandler'])
Z([[6],[[7],[3,'assembleInfo']],[3,'discount']])
Z([3,'left'])
Z([[2,'==='],[[7],[3,'btnType']],[1,'lijiyuding']])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[563])
Z(z[564])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[106])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'lijigoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanq']]])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[563])
Z(z[564])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[106])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'xuanzuogoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanqseat']]])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[569])
Z(z[563])
Z(z[564])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[106])
Z([[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']])
Z([[7],[3,'isNeedRemindWithPriceModal']])
Z([3,'showOnSaleRemindModalWithPriceTags'])
Z([[7],[3,'btnText']])
Z([[2,'&&'],[[7],[3,'isNeedShowCountDownComponent']],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'onSaleTimeInfo']])
Z([[2,'!'],[[7],[3,'bombShowStatus']]])
Z(z[99])
Z(z[100])
Z(z[36])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[216])
Z(z[563])
Z(z[564])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[106])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[582])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[584])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangkaishou']])
Z([3,'presaleOnsaleTips'])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangyushou']])
Z(z[647])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z([[2,'!'],[[7],[3,'isActivity']]])
Z([3,'onsale-end-button-contain'])
Z(z[589])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[563])
Z(z[564])
Z(z[596])
Z(z[106])
Z(z[598])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[563])
Z(z[564])
Z(z[605])
Z(z[106])
Z(z[607])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[36])
Z(z[563])
Z(z[564])
Z(z[615])
Z(z[106])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']],[[2,'==='],[[7],[3,'btnType']],[1,'yuyuepiaodang']]])
Z([3,'remind-noprior-container'])
Z(z[618])
Z(z[619])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[99])
Z(z[100])
Z(z[36])
Z(z[569])
Z([3,'willsell-remind-btn'])
Z(z[216])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[563])
Z(z[564])
Z(z[634])
Z(z[106])
Z(z[699])
Z(z[582])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[699])
Z(z[584])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[646])
Z(z[647])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z(z[652])
Z(z[647])
Z(z[620])
Z(z[621])
Z(z[622])
Z(z[623])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,6]],[[2,'==='],[[7],[3,'saleStatus']],[1,14]]])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,13]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPageLoading']]],[[2,'!'],[[2,'!'],[[7],[3,'isLoadingPageError']]]]])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'expired']])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'crowded']])
Z([3,'https://obj.pipi.cn/festatic/common/image/7dc06bb45380a660620025d9bca53aa6.png'])
Z([[2,'&&'],[[7],[3,'isShowHome']],[[7],[3,'isDisplayHome']]])
Z([3,'goBackClick'])
Z([3,'homeViewStats'])
Z([[7],[3,'displayShowList']])
Z([3,'closeShowModal'])
Z([3,'hintToSellEvent'])
Z([3,'addCollection'])
Z([3,'onShowItemClick'])
Z(z[23])
Z([[7],[3,'selectedShowId']])
Z([[7],[3,'showInfo']])
Z([[7],[3,'isNeedSoldOutRegister']])
Z([3,'closeOnSaleRemindModal'])
Z([[7],[3,'isShowReminderPublic']])
Z([[7],[3,'previousSuccessRemindNumber']])
Z([[7],[3,'showSalRemindModal']])
Z([3,'closeOnSaleRemindModalWithPriceTags'])
Z([3,'onSaleRemindModalWithPriceTagsInputChange'])
Z([3,'onPriceTagsSelected'])
Z([3,'onSaleRemindModalWithPriceTagsSubmit'])
Z([[7],[3,'isIphone']])
Z([[7],[3,'isIphoneSpecial']])
Z([[7],[3,'numberToBeRemind']])
Z([[7],[3,'showSaleRemindModalWithTags']])
Z([[7],[3,'remindTicketPriceList']])
Z([[7],[3,'showDiscountDetail']])
Z([3,'changeStatus'])
Z([3,'shutDiscountDetail'])
Z(z[23])
Z(z[33])
Z([[7],[3,'showServiceDetail']])
Z([3,'goFbFgRulesPage'])
Z([3,'toggleServiceDetail'])
Z(z[23])
Z(z[246])
Z([[6],[[7],[3,'performanceInfo']],[3,'structureRefund']])
Z(z[7])
Z([3,'closeReminderPublicModal'])
Z([[7],[3,'reminderPublicModalSource']])
Z([[7],[3,'isShowCrowdedToast']])
Z([[7],[3,'crowdBgUrl']])
Z([3,'handleCrowdedModalClick'])
Z([3,'reload'])
Z([[7],[3,'crowdedContent']])
Z([[7],[3,'interval']])
Z([3,''])
Z([3,'crowded-toast'])
Z([[7],[3,'limitCount']])
Z([1,65])
Z(z[778])
Z([[7],[3,'showCrowdedButtonText']])
Z([[7],[3,'crowdedType']])
Z([3,'my-loading'])
Z([[7],[3,'showDelayModal']])
Z([3,'closeDelayModal'])
Z([3,'openDelay'])
Z(z[23])
Z(z[16])
Z([[7],[3,'toSellToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_65=true;
var x=['./pages/show/detail/index.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["login-template"]=function(e,s,r,gg){
var z=gz$gwx16_XC_65_1()
var b=x[0]+':login-template'
r.wxVkey=b
gg.f=$gdc(f_["./pages/show/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,213,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,214,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["login-template"]=function(e,s,r,gg){
var z=gz$gwx16_XC_65_1()
var b=x[0]+':login-template'
r.wxVkey=b
gg.f=$gdc(f_["./pages/show/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,264,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,265,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_65_1()
var lYO=e_[x[0]].j
var lCP=_mz(z,'customnavigation',['navBgImage',-1,'showBackImage',-1,'customNavigtaionClass',0,'customBack',1,'customBtns',1,'customStyle',2,'id',3,'navBgColor',4,'navigationText',5],[],e,s,gg)
_(r,lCP)
var aZO=_v()
_(r,aZO)
if(_oz(z,7,e,s,gg)){aZO.wxVkey=1
}
var t1O=_v()
_(r,t1O)
if(_oz(z,8,e,s,gg)){t1O.wxVkey=1
var aDP=_mz(z,'anchor',['anchors',9,'bind:scrollToViewFn',1,'selected',2],[],e,s,gg)
_(t1O,aDP)
}
var e2O=_v()
_(r,e2O)
if(_oz(z,12,e,s,gg)){e2O.wxVkey=1
var tEP=_mz(z,'view',['bindtap',13,'class',1,'id',2,'scrollY',3],[],e,s,gg)
var eFP=_v()
_(tEP,eFP)
if(_oz(z,17,e,s,gg)){eFP.wxVkey=1
var oJP=_mz(z,'share-modal',['bind:close',18,'bind:drawImage',1,'bind:saveImage',2,'bind:shareReport',3,'performance',4,'shareId',5,'showFlag',6],[],e,s,gg)
_(eFP,oJP)
}
var bGP=_v()
_(tEP,bGP)
if(_oz(z,25,e,s,gg)){bGP.wxVkey=1
var bUP=_n('view')
_rz(z,bUP,'class',26,e,s,gg)
var oXP=_mz(z,'basic-info',['bind:statsView',27,'bindpopupDiscountDetail',1,'performanceInfo',2],[],e,s,gg)
_(bUP,oXP)
var oVP=_v()
_(bUP,oVP)
if(_oz(z,30,e,s,gg)){oVP.wxVkey=1
var fYP=_mz(z,'discount',['bind:statsView',31,'bindpopupDiscountDetail',1,'promotional',2],[],e,s,gg)
_(oVP,fYP)
}
var cZP=_mz(z,'show-time',['bind:buttonClick',34,'canClick',1,'isLogin',2,'performanceDuration',3,'performanceId',4,'showTimeRange',5],[],e,s,gg)
_(bUP,cZP)
var h1P=_mz(z,'show-adress',['address',40,'cityName',1,'guideInfo',2,'lat',3,'lng',4,'performanceId',5,'shopName',6],[],e,s,gg)
_(bUP,h1P)
var xWP=_v()
_(bUP,xWP)
if(_oz(z,47,e,s,gg)){xWP.wxVkey=1
var o2P=_mz(z,'service-title',['bind:click',48,'performanceId',1,'serviceTitleList',2],[],e,s,gg)
_(xWP,o2P)
}
oVP.wxXCkey=1
oVP.wxXCkey=3
xWP.wxXCkey=1
xWP.wxXCkey=3
_(bGP,bUP)
var fKP=_v()
_(bGP,fKP)
if(_oz(z,51,e,s,gg)){fKP.wxVkey=1
var c3P=_mz(z,'group-buying',['bind:getGroupBuy',52,'bind:onCountDownFinish',1,'cityId',2,'list',3,'performanceId',4],[],e,s,gg)
_(fKP,c3P)
}
var cLP=_v()
_(bGP,cLP)
if(_oz(z,57,e,s,gg)){cLP.wxVkey=1
var o4P=_n('pre-sale')
_(cLP,o4P)
}
var hMP=_v()
_(bGP,hMP)
if(_oz(z,58,e,s,gg)){hMP.wxVkey=1
var l5P=_mz(z,'privilege',['bind:btnClick',59,'isLogin',1,'validateResult',2],[],e,s,gg)
_(hMP,l5P)
}
var oNP=_v()
_(bGP,oNP)
if(_oz(z,62,e,s,gg)){oNP.wxVkey=1
var a6P=_mz(z,'grab-ticket',['categoryId',63,'modelStyle',1,'needPreInput',2,'needPreSelect',3,'prefillCompleted',4,'projectId',5],[],e,s,gg)
_(oNP,a6P)
}
var cOP=_v()
_(bGP,cOP)
if(_oz(z,69,e,s,gg)){cOP.wxVkey=1
var t7P=_mz(z,'comment',['bind:postComment',70,'bind:toMyCommentList',1,'commentInfo',2,'commentList',3,'isSeen',4,'isShowComment',5,'projectId',6,'scoreInfo',7,'tabCounts',8],[],e,s,gg)
_(cOP,t7P)
}
var oPP=_v()
_(bGP,oPP)
if(_oz(z,79,e,s,gg)){oPP.wxVkey=1
var e8P=_mz(z,'want-to-see',['bind:onCollect',80,'isCollect',1,'userAvatarList',2,'wantToSeeCount',3],[],e,s,gg)
_(oPP,e8P)
}
var lQP=_v()
_(bGP,lQP)
if(_oz(z,84,e,s,gg)){lQP.wxVkey=1
var b9P=_n('see-label')
_rz(z,b9P,'relievedTagVO',85,e,s,gg)
_(lQP,b9P)
}
var aRP=_v()
_(bGP,aRP)
if(_oz(z,86,e,s,gg)){aRP.wxVkey=1
var o0P=_n('view')
_rz(z,o0P,'class',87,e,s,gg)
var xAQ=_v()
_(o0P,xAQ)
if(_oz(z,88,e,s,gg)){xAQ.wxVkey=1
}
var oBQ=_v()
_(o0P,oBQ)
if(_oz(z,89,e,s,gg)){oBQ.wxVkey=1
}
var fCQ=_v()
_(o0P,fCQ)
if(_oz(z,90,e,s,gg)){fCQ.wxVkey=1
}
var cDQ=_v()
_(o0P,cDQ)
if(_oz(z,91,e,s,gg)){cDQ.wxVkey=1
}
var hEQ=_v()
_(o0P,hEQ)
if(_oz(z,92,e,s,gg)){hEQ.wxVkey=1
}
var oFQ=_mz(z,'delay-notice',['class',93,'projectHandleVO',1],[],e,s,gg)
_(o0P,oFQ)
xAQ.wxXCkey=1
oBQ.wxXCkey=1
fCQ.wxXCkey=1
cDQ.wxXCkey=1
hEQ.wxXCkey=1
_(aRP,o0P)
}
var tSP=_v()
_(bGP,tSP)
if(_oz(z,95,e,s,gg)){tSP.wxVkey=1
var cGQ=_n('view')
_rz(z,cGQ,'class',96,e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,97,e,s,gg)){oHQ.wxVkey=1
var tKQ=_v()
_(oHQ,tKQ)
if(_oz(z,98,e,s,gg)){tKQ.wxVkey=1
var eLQ=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',99,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var bMQ=_mz(z,'getphone-button',['bind:getPhoneNumber',103,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(eLQ,bMQ)
_(tKQ,eLQ)
}
tKQ.wxXCkey=1
tKQ.wxXCkey=3
}
var lIQ=_v()
_(cGQ,lIQ)
if(_oz(z,107,e,s,gg)){lIQ.wxVkey=1
}
var aJQ=_v()
_(cGQ,aJQ)
if(_oz(z,108,e,s,gg)){aJQ.wxVkey=1
}
oHQ.wxXCkey=1
oHQ.wxXCkey=3
lIQ.wxXCkey=1
aJQ.wxXCkey=1
_(tSP,cGQ)
}
var eTP=_v()
_(bGP,eTP)
if(_oz(z,109,e,s,gg)){eTP.wxVkey=1
}
var oNQ=_mz(z,'index-tab',['fixedTop',110,'id',1,'scrollWrapperId',2,'tabList',3],[],e,s,gg)
var oPQ=_mz(z,'view',['class',114,'id',1,'slot',2],[],e,s,gg)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,117,e,s,gg)){fQQ.wxVkey=1
var oVQ=_mz(z,'light',['bind:ready',118,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(fQQ,oVQ)
}
var cRQ=_v()
_(oPQ,cRQ)
if(_oz(z,123,e,s,gg)){cRQ.wxVkey=1
var lWQ=_mz(z,'video-list',['bind:goToPhoto',124,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(cRQ,lWQ)
}
var hSQ=_v()
_(oPQ,hSQ)
if(_oz(z,135,e,s,gg)){hSQ.wxVkey=1
var aXQ=_mz(z,'kugou-music',['artistAvatar',136,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(hSQ,aXQ)
}
var oTQ=_v()
_(oPQ,oTQ)
if(_oz(z,143,e,s,gg)){oTQ.wxVkey=1
var tYQ=_mz(z,'show-rich-text',['bind:ready',144,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(oTQ,tYQ)
}
var cUQ=_v()
_(oPQ,cUQ)
if(_oz(z,150,e,s,gg)){cUQ.wxVkey=1
var eZQ=_mz(z,'fold-mask',['bind:toggleFoldMask',151,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(cUQ,eZQ)
}
fQQ.wxXCkey=1
fQQ.wxXCkey=3
cRQ.wxXCkey=1
cRQ.wxXCkey=3
hSQ.wxXCkey=1
hSQ.wxXCkey=3
oTQ.wxXCkey=1
oTQ.wxXCkey=3
cUQ.wxXCkey=1
cUQ.wxXCkey=3
_(oNQ,oPQ)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,155,e,s,gg)){xOQ.wxVkey=1
var b1Q=_mz(z,'view',['componentId',156,'id',1,'slot',2],[],e,s,gg)
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,159,e,s,gg)){o2Q.wxVkey=1
var x3Q=_n('view')
_rz(z,x3Q,'class',160,e,s,gg)
var o4Q=_v()
_(x3Q,o4Q)
if(_oz(z,161,e,s,gg)){o4Q.wxVkey=1
}
var f5Q=_v()
_(x3Q,f5Q)
var c6Q=function(o8Q,h7Q,c9Q,gg){
var lAR=_mz(z,'comment-item',['bind:statsHandler',163,'commentData',1,'key',2,'noTopWarn',3],[],o8Q,h7Q,gg)
_(c9Q,lAR)
return c9Q
}
f5Q.wxXCkey=4
_2z(z,162,c6Q,e,s,gg,f5Q,'item','index','')
o4Q.wxXCkey=1
_(o2Q,x3Q)
}
o2Q.wxXCkey=1
o2Q.wxXCkey=3
_(xOQ,b1Q)
}
var aBR=_mz(z,'view',['class',167,'id',1,'slot',2],[],e,s,gg)
var tCR=_v()
_(aBR,tCR)
if(_oz(z,170,e,s,gg)){tCR.wxVkey=1
var oFR=_mz(z,'buy-instruction',['bind:ready',171,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(tCR,oFR)
}
var eDR=_v()
_(aBR,eDR)
if(_oz(z,176,e,s,gg)){eDR.wxVkey=1
var xGR=_mz(z,'show-rich-text',['bind:ready',177,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(eDR,xGR)
}
var bER=_v()
_(aBR,bER)
if(_oz(z,182,e,s,gg)){bER.wxVkey=1
var oHR=_mz(z,'fold-mask',['bind:toggleFoldMask',183,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(bER,oHR)
}
tCR.wxXCkey=1
tCR.wxXCkey=3
eDR.wxXCkey=1
eDR.wxXCkey=3
bER.wxXCkey=1
bER.wxXCkey=3
_(oNQ,aBR)
var fIR=_mz(z,'view',['id',187,'slot',1],[],e,s,gg)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,189,e,s,gg)){cJR.wxVkey=1
var cMR=_mz(z,'goods-list',['payload',190,'projectName',1,'shopName',2],[],e,s,gg)
_(cJR,cMR)
}
var hKR=_v()
_(fIR,hKR)
if(_oz(z,193,e,s,gg)){hKR.wxVkey=1
var oNR=_mz(z,'recommand-for-u',['bind:goItemDetailStats',194,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(hKR,oNR)
}
var oLR=_v()
_(fIR,oLR)
if(_oz(z,200,e,s,gg)){oLR.wxVkey=1
}
cJR.wxXCkey=1
cJR.wxXCkey=3
hKR.wxXCkey=1
hKR.wxXCkey=3
oLR.wxXCkey=1
_(oNQ,fIR)
xOQ.wxXCkey=1
xOQ.wxXCkey=3
_(bGP,oNQ)
fKP.wxXCkey=1
fKP.wxXCkey=3
cLP.wxXCkey=1
cLP.wxXCkey=3
hMP.wxXCkey=1
hMP.wxXCkey=3
oNP.wxXCkey=1
oNP.wxXCkey=3
cOP.wxXCkey=1
cOP.wxXCkey=3
oPP.wxXCkey=1
oPP.wxXCkey=3
lQP.wxXCkey=1
lQP.wxXCkey=3
aRP.wxXCkey=1
aRP.wxXCkey=3
tSP.wxXCkey=1
tSP.wxXCkey=3
eTP.wxXCkey=1
}
var oHP=_v()
_(tEP,oHP)
if(_oz(z,201,e,s,gg)){oHP.wxVkey=1
var fWR=_n('view')
_rz(z,fWR,'class',202,e,s,gg)
var t5R=_mz(z,'header-info',['bind:statsView',203,'performance',1,'pixelRatio',2,'projectType',3],[],e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,207,e,s,gg)){e6R.wxVkey=1
var b7R=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',208,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var o8R=_mz(z,'view',['class',215,'slot',1],[],e,s,gg)
var x9R=_v()
_(o8R,x9R)
var o0R=_oz(z,218,e,s,gg)
var fAS=_gd(x[0],o0R,e_,d_)
if(fAS){
var cBS=_1z(z,217,e,s,gg) || {}
var cur_globalf=gg.f
x9R.wxXCkey=3
fAS(cBS,cBS,x9R,gg)
gg.f=cur_globalf
}
else _w(o0R,x[0],1,16133)
_(b7R,o8R)
var hCS=_mz(z,'button',['bindgetphonenumber',219,'bindtap',1,'class',2,'openType',3,'slot',4],[],e,s,gg)
var oDS=_v()
_(hCS,oDS)
var cES=_oz(z,225,e,s,gg)
var oFS=_gd(x[0],cES,e_,d_)
if(oFS){
var lGS=_1z(z,224,e,s,gg) || {}
var cur_globalf=gg.f
oDS.wxXCkey=3
oFS(lGS,lGS,oDS,gg)
gg.f=cur_globalf
}
else _w(cES,x[0],1,16440)
_(b7R,hCS)
_(e6R,b7R)
}
e6R.wxXCkey=1
e6R.wxXCkey=3
_(fWR,t5R)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,226,e,s,gg)){cXR.wxVkey=1
var aHS=_mz(z,'comment-score-card',['commentList',227,'id',1,'isGameProject',2,'isShowComment',3,'projectId',4,'scoreInfo',5,'tabCounts',6],[],e,s,gg)
_(cXR,aHS)
}
var hYR=_v()
_(fWR,hYR)
if(_oz(z,234,e,s,gg)){hYR.wxVkey=1
var tIS=_mz(z,'venue-address',['address',235,'bind:statsOpenGuide',1,'bind:statsOpenMap',2,'city',3,'guideInfo',4,'latitude',5,'longitude',6,'name',7,'showTime',8],[],e,s,gg)
_(hYR,tIS)
}
var oZR=_v()
_(fWR,oZR)
if(_oz(z,244,e,s,gg)){oZR.wxVkey=1
var eJS=_v()
_(oZR,eJS)
var bKS=function(xMS,oLS,oNS,gg){
var cPS=_mz(z,'view',['bindtap',248,'class',1],[],xMS,oLS,gg)
var hQS=_v()
_(cPS,hQS)
if(_oz(z,250,xMS,oLS,gg)){hQS.wxVkey=1
}
var oRS=_v()
_(cPS,oRS)
if(_oz(z,251,xMS,oLS,gg)){oRS.wxVkey=1
}
var cSS=_v()
_(cPS,cSS)
if(_oz(z,252,xMS,oLS,gg)){cSS.wxVkey=1
}
var oTS=_v()
_(cPS,oTS)
if(_oz(z,253,xMS,oLS,gg)){oTS.wxVkey=1
}
var lUS=_v()
_(cPS,lUS)
if(_oz(z,254,xMS,oLS,gg)){lUS.wxVkey=1
}
var aVS=_v()
_(cPS,aVS)
if(_oz(z,255,xMS,oLS,gg)){aVS.wxVkey=1
}
var tWS=_v()
_(cPS,tWS)
if(_oz(z,256,xMS,oLS,gg)){tWS.wxVkey=1
}
var eXS=_v()
_(cPS,eXS)
if(_oz(z,257,xMS,oLS,gg)){eXS.wxVkey=1
}
hQS.wxXCkey=1
oRS.wxXCkey=1
cSS.wxXCkey=1
oTS.wxXCkey=1
lUS.wxXCkey=1
aVS.wxXCkey=1
tWS.wxXCkey=1
eXS.wxXCkey=1
_(oNS,cPS)
return oNS
}
eJS.wxXCkey=2
_2z(z,246,bKS,e,s,gg,eJS,'serviceTitleItem','index','type')
}
var c1R=_v()
_(fWR,c1R)
if(_oz(z,258,e,s,gg)){c1R.wxVkey=1
var bYS=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',259,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var oZS=_mz(z,'view',['class',266,'slot',1],[],e,s,gg)
var x1S=_v()
_(oZS,x1S)
var o2S=_oz(z,269,e,s,gg)
var f3S=_gd(x[0],o2S,e_,d_)
if(f3S){
var c4S=_1z(z,268,e,s,gg) || {}
var cur_globalf=gg.f
x1S.wxXCkey=3
f3S(c4S,c4S,x1S,gg)
gg.f=cur_globalf
}
else _w(o2S,x[0],1,19837)
_(bYS,oZS)
var h5S=_mz(z,'button',['bindgetphonenumber',270,'bindtap',1,'class',2,'openType',3,'slot',4],[],e,s,gg)
var o6S=_v()
_(h5S,o6S)
var c7S=_oz(z,276,e,s,gg)
var o8S=_gd(x[0],c7S,e_,d_)
if(o8S){
var l9S=_1z(z,275,e,s,gg) || {}
var cur_globalf=gg.f
o6S.wxXCkey=3
o8S(l9S,l9S,o6S,gg)
gg.f=cur_globalf
}
else _w(c7S,x[0],1,20144)
_(bYS,h5S)
_(c1R,bYS)
}
var o2R=_v()
_(fWR,o2R)
if(_oz(z,277,e,s,gg)){o2R.wxVkey=1
var a0S=_mz(z,'fold-card',['contentTxt',278,'label',1],[],e,s,gg)
_(o2R,a0S)
}
var l3R=_v()
_(fWR,l3R)
if(_oz(z,280,e,s,gg)){l3R.wxVkey=1
var tAT=_n('npc-list')
_rz(z,tAT,'list',281,e,s,gg)
_(l3R,tAT)
}
var a4R=_v()
_(fWR,a4R)
if(_oz(z,282,e,s,gg)){a4R.wxVkey=1
var eBT=_mz(z,'video-list',['bind:goToPhoto',283,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'isGameProject',7,'photoNum',8,'photoStageList',9,'videoList',10,'videoStageName',11],[],e,s,gg)
_(a4R,eBT)
}
cXR.wxXCkey=1
cXR.wxXCkey=3
hYR.wxXCkey=1
hYR.wxXCkey=3
oZR.wxXCkey=1
c1R.wxXCkey=1
c1R.wxXCkey=3
o2R.wxXCkey=1
o2R.wxXCkey=3
l3R.wxXCkey=1
l3R.wxXCkey=3
a4R.wxXCkey=1
a4R.wxXCkey=3
_(oHP,fWR)
var lOR=_v()
_(oHP,lOR)
if(_oz(z,295,e,s,gg)){lOR.wxVkey=1
var bCT=_n('see-label')
_rz(z,bCT,'relievedTagVO',296,e,s,gg)
_(lOR,bCT)
}
var aPR=_v()
_(oHP,aPR)
if(_oz(z,297,e,s,gg)){aPR.wxVkey=1
var oDT=_n('view')
_rz(z,oDT,'class',298,e,s,gg)
var xET=_v()
_(oDT,xET)
if(_oz(z,299,e,s,gg)){xET.wxVkey=1
}
var oFT=_v()
_(oDT,oFT)
if(_oz(z,300,e,s,gg)){oFT.wxVkey=1
}
var fGT=_v()
_(oDT,fGT)
if(_oz(z,301,e,s,gg)){fGT.wxVkey=1
}
var cHT=_v()
_(oDT,cHT)
if(_oz(z,302,e,s,gg)){cHT.wxVkey=1
}
var hIT=_v()
_(oDT,hIT)
if(_oz(z,303,e,s,gg)){hIT.wxVkey=1
}
var oJT=_mz(z,'delay-notice',['class',304,'projectHandleVO',1],[],e,s,gg)
_(oDT,oJT)
xET.wxXCkey=1
oFT.wxXCkey=1
fGT.wxXCkey=1
cHT.wxXCkey=1
hIT.wxXCkey=1
_(aPR,oDT)
}
var tQR=_v()
_(oHP,tQR)
if(_oz(z,306,e,s,gg)){tQR.wxVkey=1
}
var eRR=_v()
_(oHP,eRR)
if(_oz(z,307,e,s,gg)){eRR.wxVkey=1
var cKT=_n('view')
_rz(z,cKT,'class',308,e,s,gg)
var oLT=_v()
_(cKT,oLT)
if(_oz(z,309,e,s,gg)){oLT.wxVkey=1
var tOT=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',310,'class',1,'isLogin',2],[],e,s,gg)
_(oLT,tOT)
}
var lMT=_v()
_(cKT,lMT)
if(_oz(z,313,e,s,gg)){lMT.wxVkey=1
var ePT=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',314,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var bQT=_mz(z,'view',['class',318,'slot',1],[],e,s,gg)
var oRT=_v()
_(bQT,oRT)
if(_oz(z,320,e,s,gg)){oRT.wxVkey=1
var xST=_mz(z,'fill-info',['bind:statsView',321,'flag',1,'id',2,'pid',3],[],e,s,gg)
_(oRT,xST)
}
oRT.wxXCkey=1
oRT.wxXCkey=3
_(ePT,bQT)
var oTT=_mz(z,'button',['bindgetphonenumber',325,'bindtap',1,'class',2,'openType',3,'slot',4],[],e,s,gg)
var fUT=_v()
_(oTT,fUT)
if(_oz(z,330,e,s,gg)){fUT.wxVkey=1
var cVT=_mz(z,'fill-info',['bind:statsView',331,'flag',1,'id',2,'pid',3],[],e,s,gg)
_(fUT,cVT)
}
fUT.wxXCkey=1
fUT.wxXCkey=3
_(ePT,oTT)
_(lMT,ePT)
}
var aNT=_v()
_(cKT,aNT)
if(_oz(z,335,e,s,gg)){aNT.wxVkey=1
}
oLT.wxXCkey=1
oLT.wxXCkey=3
lMT.wxXCkey=1
lMT.wxXCkey=3
aNT.wxXCkey=1
_(eRR,cKT)
}
var bSR=_v()
_(oHP,bSR)
if(_oz(z,336,e,s,gg)){bSR.wxVkey=1
var hWT=_n('view')
_rz(z,hWT,'class',337,e,s,gg)
var oXT=_v()
_(hWT,oXT)
if(_oz(z,338,e,s,gg)){oXT.wxVkey=1
var l1T=_v()
_(oXT,l1T)
if(_oz(z,339,e,s,gg)){l1T.wxVkey=1
var a2T=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',340,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var t3T=_mz(z,'getphone-button',['bind:getPhoneNumber',344,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(a2T,t3T)
_(l1T,a2T)
}
l1T.wxXCkey=1
l1T.wxXCkey=3
}
var cYT=_v()
_(hWT,cYT)
if(_oz(z,348,e,s,gg)){cYT.wxVkey=1
}
var oZT=_v()
_(hWT,oZT)
if(_oz(z,349,e,s,gg)){oZT.wxVkey=1
}
oXT.wxXCkey=1
oXT.wxXCkey=3
cYT.wxXCkey=1
oZT.wxXCkey=1
_(bSR,hWT)
}
var oTR=_v()
_(oHP,oTR)
if(_oz(z,350,e,s,gg)){oTR.wxVkey=1
var e4T=_mz(z,'discount-information',['bind:statsView',351,'bindpopupDiscountDetail',1,'promotional',2],[],e,s,gg)
_(oTR,e4T)
}
var xUR=_v()
_(oHP,xUR)
if(_oz(z,354,e,s,gg)){xUR.wxVkey=1
}
var oVR=_v()
_(oHP,oVR)
if(_oz(z,355,e,s,gg)){oVR.wxVkey=1
var b5T=_mz(z,'index-tab',['fixedTop',356,'id',1,'isNewDetail',2,'scrollWrapperId',3,'tabList',4],[],e,s,gg)
var o6T=_v()
_(b5T,o6T)
if(_oz(z,361,e,s,gg)){o6T.wxVkey=1
var o8T=_mz(z,'view',['id',362,'slot',1],[],e,s,gg)
var f9T=_mz(z,'discount-information',['bind:statsView',364,'bindpopupDiscountDetail',1,'performanceInfo',2,'promotional',3],[],e,s,gg)
_(o8T,f9T)
_(o6T,o8T)
}
var x7T=_v()
_(b5T,x7T)
if(_oz(z,368,e,s,gg)){x7T.wxVkey=1
var c0T=_mz(z,'view',['componentId',369,'id',1,'slot',2],[],e,s,gg)
var hAU=_v()
_(c0T,hAU)
if(_oz(z,372,e,s,gg)){hAU.wxVkey=1
var oBU=_n('view')
_rz(z,oBU,'class',373,e,s,gg)
var cCU=_v()
_(oBU,cCU)
if(_oz(z,374,e,s,gg)){cCU.wxVkey=1
}
var oDU=_v()
_(oBU,oDU)
var lEU=function(tGU,aFU,eHU,gg){
var oJU=_mz(z,'comment-item',['bind:statsHandler',376,'commentData',1,'key',2,'noTopWarn',3],[],tGU,aFU,gg)
_(eHU,oJU)
return eHU
}
oDU.wxXCkey=4
_2z(z,375,lEU,e,s,gg,oDU,'item','index','')
cCU.wxXCkey=1
_(hAU,oBU)
}
hAU.wxXCkey=1
hAU.wxXCkey=3
_(x7T,c0T)
}
var xKU=_mz(z,'view',['class',380,'id',1,'slot',2],[],e,s,gg)
var oLU=_v()
_(xKU,oLU)
if(_oz(z,383,e,s,gg)){oLU.wxVkey=1
var cQU=_mz(z,'light',['bind:ready',384,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(oLU,cQU)
}
var fMU=_v()
_(xKU,fMU)
if(_oz(z,389,e,s,gg)){fMU.wxVkey=1
var oRU=_mz(z,'video-list',['bind:goToPhoto',390,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(fMU,oRU)
}
var cNU=_v()
_(xKU,cNU)
if(_oz(z,401,e,s,gg)){cNU.wxVkey=1
var lSU=_mz(z,'kugou-music',['artistAvatar',402,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(cNU,lSU)
}
var hOU=_v()
_(xKU,hOU)
if(_oz(z,409,e,s,gg)){hOU.wxVkey=1
var aTU=_mz(z,'show-rich-text',['bind:ready',410,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(hOU,aTU)
}
var oPU=_v()
_(xKU,oPU)
if(_oz(z,416,e,s,gg)){oPU.wxVkey=1
var tUU=_mz(z,'fold-mask',['bind:toggleFoldMask',417,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(oPU,tUU)
}
oLU.wxXCkey=1
oLU.wxXCkey=3
fMU.wxXCkey=1
fMU.wxXCkey=3
cNU.wxXCkey=1
cNU.wxXCkey=3
hOU.wxXCkey=1
hOU.wxXCkey=3
oPU.wxXCkey=1
oPU.wxXCkey=3
_(b5T,xKU)
var eVU=_mz(z,'view',['class',421,'id',1,'slot',2],[],e,s,gg)
var bWU=_v()
_(eVU,bWU)
if(_oz(z,424,e,s,gg)){bWU.wxVkey=1
var oXU=_mz(z,'buy-instruction',['bind:ready',425,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(bWU,oXU)
}
bWU.wxXCkey=1
bWU.wxXCkey=3
_(b5T,eVU)
var xYU=_mz(z,'view',['id',430,'slot',1],[],e,s,gg)
var oZU=_v()
_(xYU,oZU)
if(_oz(z,432,e,s,gg)){oZU.wxVkey=1
var f1U=_mz(z,'goods-list',['payload',433,'projectName',1,'shopName',2],[],e,s,gg)
_(oZU,f1U)
}
var c2U=_mz(z,'view',['class',436,'id',1],[],e,s,gg)
var h3U=_v()
_(c2U,h3U)
if(_oz(z,438,e,s,gg)){h3U.wxVkey=1
var c5U=_mz(z,'recommand-for-u',['bind:goItemDetailStats',439,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(h3U,c5U)
}
var o4U=_v()
_(c2U,o4U)
if(_oz(z,445,e,s,gg)){o4U.wxVkey=1
}
h3U.wxXCkey=1
h3U.wxXCkey=3
o4U.wxXCkey=1
_(xYU,c2U)
oZU.wxXCkey=1
oZU.wxXCkey=3
_(b5T,xYU)
o6T.wxXCkey=1
o6T.wxXCkey=3
x7T.wxXCkey=1
x7T.wxXCkey=3
_(oVR,b5T)
}
else{oVR.wxVkey=2
var t9U=_mz(z,'view',['class',446,'id',1],[],e,s,gg)
var e0U=_v()
_(t9U,e0U)
if(_oz(z,448,e,s,gg)){e0U.wxVkey=1
var oDV=_mz(z,'light',['bind:ready',449,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(e0U,oDV)
}
var bAV=_v()
_(t9U,bAV)
if(_oz(z,454,e,s,gg)){bAV.wxVkey=1
var fEV=_mz(z,'video-list',['bind:goToPhoto',455,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(bAV,fEV)
}
var oBV=_v()
_(t9U,oBV)
if(_oz(z,466,e,s,gg)){oBV.wxVkey=1
var cFV=_mz(z,'kugou-music',['artistAvatar',467,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(oBV,cFV)
}
var xCV=_v()
_(t9U,xCV)
if(_oz(z,474,e,s,gg)){xCV.wxVkey=1
var hGV=_mz(z,'show-rich-text',['bind:ready',475,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(xCV,hGV)
}
e0U.wxXCkey=1
e0U.wxXCkey=3
bAV.wxXCkey=1
bAV.wxXCkey=3
oBV.wxXCkey=1
oBV.wxXCkey=3
xCV.wxXCkey=1
xCV.wxXCkey=3
_(oVR,t9U)
var o6U=_v()
_(oVR,o6U)
if(_oz(z,481,e,s,gg)){o6U.wxVkey=1
var oHV=_v()
_(o6U,oHV)
if(_oz(z,482,e,s,gg)){oHV.wxVkey=1
var cIV=_n('view')
_rz(z,cIV,'class',483,e,s,gg)
var oJV=_v()
_(cIV,oJV)
if(_oz(z,484,e,s,gg)){oJV.wxVkey=1
}
var lKV=_v()
_(cIV,lKV)
var aLV=function(eNV,tMV,bOV,gg){
var xQV=_mz(z,'comment-item',['bind:statsHandler',486,'commentData',1,'key',2,'noTopWarn',3],[],eNV,tMV,gg)
_(bOV,xQV)
return bOV
}
lKV.wxXCkey=4
_2z(z,485,aLV,e,s,gg,lKV,'item','index','')
oJV.wxXCkey=1
_(oHV,cIV)
}
oHV.wxXCkey=1
oHV.wxXCkey=3
}
var l7U=_v()
_(oVR,l7U)
if(_oz(z,490,e,s,gg)){l7U.wxVkey=1
var oRV=_mz(z,'show-rich-text',['bind:ready',491,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(l7U,oRV)
}
var a8U=_v()
_(oVR,a8U)
if(_oz(z,496,e,s,gg)){a8U.wxVkey=1
var fSV=_mz(z,'goods-list',['payload',497,'projectName',1,'shopName',2],[],e,s,gg)
_(a8U,fSV)
}
var cTV=_mz(z,'view',['class',500,'id',1],[],e,s,gg)
var hUV=_v()
_(cTV,hUV)
if(_oz(z,502,e,s,gg)){hUV.wxVkey=1
var cWV=_mz(z,'recommand-for-u',['bind:goItemDetailStats',503,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(hUV,cWV)
}
var oVV=_v()
_(cTV,oVV)
if(_oz(z,509,e,s,gg)){oVV.wxVkey=1
}
hUV.wxXCkey=1
hUV.wxXCkey=3
oVV.wxXCkey=1
_(oVR,cTV)
o6U.wxXCkey=1
o6U.wxXCkey=3
l7U.wxXCkey=1
l7U.wxXCkey=3
a8U.wxXCkey=1
a8U.wxXCkey=3
}
lOR.wxXCkey=1
lOR.wxXCkey=3
aPR.wxXCkey=1
aPR.wxXCkey=3
tQR.wxXCkey=1
eRR.wxXCkey=1
eRR.wxXCkey=3
bSR.wxXCkey=1
bSR.wxXCkey=3
oTR.wxXCkey=1
oTR.wxXCkey=3
xUR.wxXCkey=1
oVR.wxXCkey=1
oVR.wxXCkey=3
oVR.wxXCkey=3
}
var oXV=_mz(z,'announcement',['needRealName',510,'projectId',1],[],e,s,gg)
_(tEP,oXV)
var xIP=_v()
_(tEP,xIP)
if(_oz(z,512,e,s,gg)){xIP.wxVkey=1
var lYV=_mz(z,'show-list-modal',['bindcloseModal',513,'earlyOnSaleDay',1,'projectId',2],[],e,s,gg)
_(xIP,lYV)
}
eFP.wxXCkey=1
eFP.wxXCkey=3
bGP.wxXCkey=1
bGP.wxXCkey=3
oHP.wxXCkey=1
oHP.wxXCkey=3
xIP.wxXCkey=1
xIP.wxXCkey=3
_(e2O,tEP)
}
var b3O=_v()
_(r,b3O)
if(_oz(z,516,e,s,gg)){b3O.wxVkey=1
var aZV=_n('view')
_rz(z,aZV,'class',517,e,s,gg)
var t1V=_v()
_(aZV,t1V)
if(_oz(z,518,e,s,gg)){t1V.wxVkey=1
var e2V=_n('view')
_rz(z,e2V,'class',519,e,s,gg)
var b3V=_v()
_(e2V,b3V)
if(_oz(z,520,e,s,gg)){b3V.wxVkey=1
var o6V=_mz(z,'bomb',['beforeSaleStatus',521,'currentTime',1,'id',2,'mistiming',3,'saleStatus',4,'show',5],[],e,s,gg)
_(b3V,o6V)
}
var o4V=_v()
_(e2V,o4V)
if(_oz(z,527,e,s,gg)){o4V.wxVkey=1
var f7V=_mz(z,'reminder-public',['beforeSaleStatus',528,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(o4V,f7V)
}
var x5V=_v()
_(e2V,x5V)
if(_oz(z,532,e,s,gg)){x5V.wxVkey=1
var c8V=_mz(z,'bomb',['beforeSaleStatus',533,'currentTime',1,'id',2,'mistiming',3,'mode',4,'saleStatus',5,'show',6],[],e,s,gg)
_(x5V,c8V)
}
b3V.wxXCkey=1
b3V.wxXCkey=3
o4V.wxXCkey=1
o4V.wxXCkey=3
x5V.wxXCkey=1
x5V.wxXCkey=3
_(t1V,e2V)
}
else{t1V.wxVkey=2
var h9V=_n('view')
_rz(z,h9V,'class',540,e,s,gg)
var o0V=_v()
_(h9V,o0V)
if(_oz(z,541,e,s,gg)){o0V.wxVkey=1
var oBW=_mz(z,'bomb',['beforeSaleStatus',542,'currentTime',1,'id',2,'isCountDownEnd',3,'mistiming',4,'saleStatus',5,'show',6],[],e,s,gg)
_(o0V,oBW)
}
var cAW=_v()
_(h9V,cAW)
if(_oz(z,549,e,s,gg)){cAW.wxVkey=1
var lCW=_mz(z,'reminder-public',['beforeSaleStatus',550,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(cAW,lCW)
}
o0V.wxXCkey=1
o0V.wxXCkey=3
cAW.wxXCkey=1
cAW.wxXCkey=3
_(t1V,h9V)
}
var aDW=_n('view')
_rz(z,aDW,'class',554,e,s,gg)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,555,e,s,gg)){tEW.wxVkey=1
var oJW=_mz(z,'project-collect-button',['bind:onCollect',556,'isCollect',1],[],e,s,gg)
_(tEW,oJW)
}
var eFW=_v()
_(aDW,eFW)
if(_oz(z,558,e,s,gg)){eFW.wxVkey=1
var fKW=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',559,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var cLW=_mz(z,'getphone-button',['bind:getPhoneNumber',563,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(fKW,cLW)
_(eFW,fKW)
}
var bGW=_v()
_(aDW,bGW)
if(_oz(z,567,e,s,gg)){bGW.wxVkey=1
var hMW=_v()
_(bGW,hMW)
if(_oz(z,568,e,s,gg)){hMW.wxVkey=1
var cOW=_n('compose-button')
var oPW=_n('view')
_rz(z,oPW,'slot',569,e,s,gg)
var lQW=_v()
_(oPW,lQW)
if(_oz(z,570,e,s,gg)){lQW.wxVkey=1
var tSW=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',571,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var eTW=_mz(z,'view',['class',575,'slot',1],[],e,s,gg)
var bUW=_n('prior-button')
_(eTW,bUW)
_(tSW,eTW)
var oVW=_mz(z,'getphone-button',['bind:getPhoneNumber',577,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var xWW=_mz(z,'view',['class',581,'slot',1],[],e,s,gg)
var oXW=_n('prior-button')
_(xWW,oXW)
_(oVW,xWW)
var fYW=_mz(z,'view',['class',583,'slot',1],[],e,s,gg)
var cZW=_n('prior-button')
_(fYW,cZW)
_(oVW,fYW)
_(tSW,oVW)
_(lQW,tSW)
}
var aRW=_v()
_(oPW,aRW)
if(_oz(z,585,e,s,gg)){aRW.wxVkey=1
var h1W=_mz(z,'assemble-button',['bindtap',586,'discount',1],[],e,s,gg)
_(aRW,h1W)
}
lQW.wxXCkey=1
lQW.wxXCkey=3
aRW.wxXCkey=1
aRW.wxXCkey=3
_(cOW,oPW)
var o2W=_n('view')
_rz(z,o2W,'slot',588,e,s,gg)
var c3W=_v()
_(o2W,c3W)
if(_oz(z,589,e,s,gg)){c3W.wxVkey=1
var b9W=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',590,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var o0W=_mz(z,'getphone-button',['bind:getPhoneNumber',594,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(b9W,o0W)
_(c3W,b9W)
}
var o4W=_v()
_(o2W,o4W)
if(_oz(z,598,e,s,gg)){o4W.wxVkey=1
var xAX=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',599,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var oBX=_mz(z,'getphone-button',['bind:getPhoneNumber',603,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(xAX,oBX)
_(o4W,xAX)
}
var l5W=_v()
_(o2W,l5W)
if(_oz(z,607,e,s,gg)){l5W.wxVkey=1
var fCX=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',608,'class',1,'data-val_bid',2,'isLogin',3,'slot',4],[],e,s,gg)
var cDX=_mz(z,'getphone-button',['bind:getPhoneNumber',613,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(fCX,cDX)
_(l5W,fCX)
}
var a6W=_v()
_(o2W,a6W)
if(_oz(z,617,e,s,gg)){a6W.wxVkey=1
var hEX=_v()
_(a6W,hEX)
if(_oz(z,618,e,s,gg)){hEX.wxVkey=1
var oFX=_mz(z,'willsell-remind-btn',['bind:tap',619,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(hEX,oFX)
}
else{hEX.wxVkey=2
var cGX=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',624,'class',1,'isLogin',2],[],e,s,gg)
var oHX=_mz(z,'willsell-remind-btn',['btnText',627,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(cGX,oHX)
var lIX=_mz(z,'getphone-button',['bind:getPhoneNumber',632,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var aJX=_mz(z,'willsell-remind-btn',['btnText',636,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(lIX,aJX)
var tKX=_mz(z,'willsell-remind-btn',['btnText',641,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(lIX,tKX)
_(cGX,lIX)
_(hEX,cGX)
}
hEX.wxXCkey=1
hEX.wxXCkey=3
hEX.wxXCkey=3
}
var t7W=_v()
_(o2W,t7W)
if(_oz(z,646,e,s,gg)){t7W.wxVkey=1
var eLX=_mz(z,'willsell-noremind-btn',['bind:buttonTap',647,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(t7W,eLX)
}
var e8W=_v()
_(o2W,e8W)
if(_oz(z,652,e,s,gg)){e8W.wxVkey=1
var bMX=_mz(z,'willsell-noremind-btn',['bind:buttonTap',653,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(e8W,bMX)
}
c3W.wxXCkey=1
c3W.wxXCkey=3
o4W.wxXCkey=1
o4W.wxXCkey=3
l5W.wxXCkey=1
l5W.wxXCkey=3
a6W.wxXCkey=1
a6W.wxXCkey=3
t7W.wxXCkey=1
t7W.wxXCkey=3
e8W.wxXCkey=1
e8W.wxXCkey=3
_(cOW,o2W)
_(hMW,cOW)
}
var oNW=_v()
_(bGW,oNW)
if(_oz(z,658,e,s,gg)){oNW.wxVkey=1
var oNX=_n('view')
_rz(z,oNX,'class',659,e,s,gg)
var xOX=_v()
_(oNX,xOX)
if(_oz(z,660,e,s,gg)){xOX.wxVkey=1
var cUX=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',661,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var oVX=_mz(z,'getphone-button',['bind:getPhoneNumber',665,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(cUX,oVX)
_(xOX,cUX)
}
var oPX=_v()
_(oNX,oPX)
if(_oz(z,669,e,s,gg)){oPX.wxVkey=1
var lWX=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',670,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var aXX=_mz(z,'getphone-button',['bind:getPhoneNumber',674,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(lWX,aXX)
_(oPX,lWX)
}
var fQX=_v()
_(oNX,fQX)
if(_oz(z,678,e,s,gg)){fQX.wxVkey=1
var tYX=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',679,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var eZX=_mz(z,'getphone-button',['bind:getPhoneNumber',683,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(tYX,eZX)
_(fQX,tYX)
}
var cRX=_v()
_(oNX,cRX)
if(_oz(z,687,e,s,gg)){cRX.wxVkey=1
var b1X=_n('view')
_rz(z,b1X,'class',688,e,s,gg)
var o2X=_v()
_(b1X,o2X)
if(_oz(z,689,e,s,gg)){o2X.wxVkey=1
var x3X=_mz(z,'willsell-remind-btn',['bind:tap',690,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(o2X,x3X)
}
else{o2X.wxVkey=2
var o4X=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',695,'class',1,'isLogin',2,'slot',3],[],e,s,gg)
var f5X=_mz(z,'view',['class',699,'slot',1],[],e,s,gg)
var c6X=_mz(z,'willsell-remind-btn',['btnText',701,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(f5X,c6X)
_(o4X,f5X)
var h7X=_mz(z,'getphone-button',['bind:getPhoneNumber',705,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var o8X=_mz(z,'view',['class',709,'slot',1],[],e,s,gg)
var c9X=_mz(z,'willsell-remind-btn',['btnText',711,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(o8X,c9X)
_(h7X,o8X)
var o0X=_mz(z,'view',['class',715,'slot',1],[],e,s,gg)
var lAY=_mz(z,'willsell-remind-btn',['btnText',717,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(o0X,lAY)
_(h7X,o0X)
_(o4X,h7X)
_(o2X,o4X)
}
o2X.wxXCkey=1
o2X.wxXCkey=3
o2X.wxXCkey=3
_(cRX,b1X)
}
var hSX=_v()
_(oNX,hSX)
if(_oz(z,721,e,s,gg)){hSX.wxVkey=1
var aBY=_mz(z,'willsell-noremind-btn',['bind:buttonTap',722,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(hSX,aBY)
}
var oTX=_v()
_(oNX,oTX)
if(_oz(z,727,e,s,gg)){oTX.wxVkey=1
var tCY=_mz(z,'willsell-noremind-btn',['bind:buttonTap',728,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(oTX,tCY)
}
xOX.wxXCkey=1
xOX.wxXCkey=3
oPX.wxXCkey=1
oPX.wxXCkey=3
fQX.wxXCkey=1
fQX.wxXCkey=3
cRX.wxXCkey=1
cRX.wxXCkey=3
hSX.wxXCkey=1
hSX.wxXCkey=3
oTX.wxXCkey=1
oTX.wxXCkey=3
_(oNW,oNX)
}
hMW.wxXCkey=1
hMW.wxXCkey=3
oNW.wxXCkey=1
oNW.wxXCkey=3
}
var oHW=_v()
_(aDW,oHW)
if(_oz(z,733,e,s,gg)){oHW.wxVkey=1
}
var xIW=_v()
_(aDW,xIW)
if(_oz(z,734,e,s,gg)){xIW.wxVkey=1
}
tEW.wxXCkey=1
tEW.wxXCkey=3
eFW.wxXCkey=1
eFW.wxXCkey=3
bGW.wxXCkey=1
bGW.wxXCkey=3
oHW.wxXCkey=1
xIW.wxXCkey=1
_(aZV,aDW)
t1V.wxXCkey=1
t1V.wxXCkey=3
t1V.wxXCkey=3
_(b3O,aZV)
}
var o4O=_v()
_(r,o4O)
if(_oz(z,735,e,s,gg)){o4O.wxVkey=1
var eDY=_v()
_(o4O,eDY)
if(_oz(z,736,e,s,gg)){eDY.wxVkey=1
var oFY=_n('err-page')
_(eDY,oFY)
}
var bEY=_v()
_(o4O,bEY)
if(_oz(z,737,e,s,gg)){bEY.wxVkey=1
var xGY=_n('err-page')
_rz(z,xGY,'bgUrl',738,e,s,gg)
_(bEY,xGY)
}
eDY.wxXCkey=1
eDY.wxXCkey=3
bEY.wxXCkey=1
bEY.wxXCkey=3
}
var x5O=_v()
_(r,x5O)
if(_oz(z,739,e,s,gg)){x5O.wxVkey=1
var oHY=_mz(z,'home',['bind:statsClick',740,'bind:statsView',1],[],e,s,gg)
_(x5O,oHY)
}
var o6O=_v()
_(r,o6O)
if(_oz(z,742,e,s,gg)){o6O.wxVkey=1
var fIY=_mz(z,'session-list',['bind:close',743,'bind:hintToSellEvent',1,'bind:openShowDelay',2,'bind:tapsession',3,'performanceId',4,'selected',5,'sessions',6,'stockout',7],[],e,s,gg)
_(o6O,fIY)
}
var cJY=_mz(z,'remind-modal',['bind:closeRemind',751,'isShowReminderPublic',1,'mobile',2,'show',3],[],e,s,gg)
_(r,cJY)
var hKY=_mz(z,'remind-modal-with-price',['bind:close',755,'bind:inputchange',1,'bind:priceselect',2,'bind:submit',3,'isIphone',4,'isIphoneX',5,'phoneNumber',6,'show',7,'tags',8],[],e,s,gg)
_(r,hKY)
var f7O=_v()
_(r,f7O)
if(_oz(z,764,e,s,gg)){f7O.wxVkey=1
var oLY=_mz(z,'discount-detail',['bind:changeCouponStatus',765,'bindshutDiscountDetail',1,'performanceId',2,'promotional',3],[],e,s,gg)
_(f7O,oLY)
}
var c8O=_v()
_(r,c8O)
if(_oz(z,769,e,s,gg)){c8O.wxVkey=1
var cMY=_mz(z,'service-detail',['bind:goFbFgRulesPage',770,'bind:toggleServiceDetail',1,'performanceId',2,'serviceTitleList',3,'structureRefund',4],[],e,s,gg)
_(c8O,cMY)
}
var h9O=_v()
_(r,h9O)
if(_oz(z,775,e,s,gg)){h9O.wxVkey=1
var oNY=_mz(z,'reminder-public-modal',['bind:closeModalEvent',776,'data',1],[],e,s,gg)
_(h9O,oNY)
}
var o0O=_v()
_(r,o0O)
if(_oz(z,778,e,s,gg)){o0O.wxVkey=1
var lOY=_mz(z,'crowded-toast',['bgUrl',779,'bind:close',1,'bind:customClick',2,'content',3,'count',4,'hasCountTime',5,'id',6,'limitCount',7,'navigtaionTop',8,'show',9,'showButtonText',10,'type',11],[],e,s,gg)
_(o0O,lOY)
}
var aPY=_n('loading')
_rz(z,aPY,'id',791,e,s,gg)
_(r,aPY)
var cAP=_v()
_(r,cAP)
if(_oz(z,792,e,s,gg)){cAP.wxVkey=1
var tQY=_mz(z,'delay-modal',['bind:closeDelayModal',793,'bind:openDelay',1,'performanceId',2,'showIsCollect',3],[],e,s,gg)
_(cAP,tQY)
}
var oBP=_v()
_(r,oBP)
if(_oz(z,797,e,s,gg)){oBP.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
aZO.wxXCkey=1
t1O.wxXCkey=1
t1O.wxXCkey=3
e2O.wxXCkey=1
e2O.wxXCkey=3
b3O.wxXCkey=1
b3O.wxXCkey=3
o4O.wxXCkey=1
o4O.wxXCkey=3
x5O.wxXCkey=1
x5O.wxXCkey=3
o6O.wxXCkey=1
o6O.wxXCkey=3
f7O.wxXCkey=1
f7O.wxXCkey=3
c8O.wxXCkey=1
c8O.wxXCkey=3
h9O.wxXCkey=1
h9O.wxXCkey=3
o0O.wxXCkey=1
o0O.wxXCkey=3
cAP.wxXCkey=1
cAP.wxXCkey=3
oBP.wxXCkey=1
lYO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/index.wxml'] = [$gwx16_XC_65, './pages/show/detail/index.wxml'];else __wxAppCode__['pages/show/detail/index.wxml'] = $gwx16_XC_65( './pages/show/detail/index.wxml' );
	;__wxRoute = "pages/show/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/index.js";define("pages/show/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(o,i){try{var a=t[o](i),s=a.value}catch(e){return void n(e)}if(!a.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}function n(e){return"https://mapi.maoyan.com/app/mock/884"+e}var r=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],r=!0,o=!1,i=void 0;try{for(var a,s=e[Symbol.iterator]();!(r=(a=s.next()).done)&&(n.push(a.value),!t||n.length!==t);r=!0);}catch(e){o=!0,i=e}finally{try{!r&&s.return&&s.return()}finally{if(o)throw i}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},i=e(require("../../../scripts/show/user")),a=require("../../../config/wallet"),s=e(require("../../../models/url")),c=e(require("../../../scripts/show/storageKey")),u=e(require("./scripts/bindPhoneNumber")),d=e(require("./scripts/time")),l=require("../../../scripts/utils"),m=require("./scripts/enums"),h=(e(require("../../../scripts/config")),require("../../../scripts/show/enums")),f=require("../../../scripts/store"),p=require("../../../scripts/utils"),g=require("./scripts/error"),v=require("./uimixins/anchor"),w=require("./uimixins/fbfg"),b=require("./uimixins/ad"),S=require("./scripts/update"),y={REGISTERED:"缺货登记",UNREGISTERED:"售罄"},T=getApp(),I="https://wx.maoyan.com/maoyansh/myshow/ajax";T.MoviePage(o({val_cid:"c_c21utqjf"},u.default,{data:o({selloutEnums:y,toSellToast:!1,toSellText:"",name:"详情页改版",customStyle:"height:82rpx",performanceInfo:null,bindButtonInfo:{Reserve:!0,order:!0,priority:!0,remind:!0,seatOrder:!0},mistiming:0,saleStatus:999,priorBuyStatus:999,beforeSaleStatus:null,isNeedOnSaleRemind:999,tagStatus:999,currentTime:(new Date).getTime(),nowTime:(new Date).getTime(),richText:wx.canIUse("rich-text"),showFlag:0,isCollect:!1,showDiscountDetail:!1,isSelectSeatProject:999,isNeedSoldOutRegister:999,canButtonReact:!0,btnText:"unknown",btnType:"unknown",reaction:"unknown",showSalRemindModal:!1,numberToBeRemind:"",previousSuccessRemindNumber:"",showInfo:[],displayShowList:!1,selectedShowId:null,isNeedAnswer:999,isShowBuyButton:!1,isIphoneSpecial:T.isIphoneSpecial,options:{},isPageLoading:!0,isLoadingPageError:!1,pageErrorType:"noError",activitiesInfo:{},countDownEnd:!1,isNeedShowCountDownComponent:!1,pixelRatio:null,isIphone:T.isIphone,showSaleRemindModalWithTags:!1,isNeedRemindWithPriceModal:!1,remindTicketPriceList:[],isShowCrowdedToast:!1,isShowCrowdedButton:!1,answerCrowded:!1,projectVideoInfo:{},isShowVideo:!1,isAssemble:999,assembleInfo:null,isActivity:!1,activityType:"no",journeyGuide:{},recommandList:[],notesFoldStatus:!0,detailFoldStatus:!0,ticketModels:[1,2,3,4,5],isShowHome:!1,isDisplayHome:!1,toView:"header",scrollTop:0,bombShowStatus:!0,onSaleTimeInfo:{},serviceTitleList:[],buttonToast:null,brightName:"",brightPointList:[],videoStageName:"",videoList:[],photoNum:0,photoStageList:[],recommandRedir:!1,showdetailTip:!0,showServiceDetail:!1,isNeedMoreInNotes:!1,isNeedMoreInDetail:!1,isAntiShake:!0,showCrowdedButtonText:"",crowdBgUrl:"",crowdedContent:"",crowdedType:"",interval:0,limitCount:0,isShowReminderPublic:!1,isShowReminderPublicModal:!1,reminderPublicNumber:0},v.data,w.data,{projectReserveVO:{},reminderPublicModalSource:null,pageShow:!0,projectType:0,showDelayModal:!1,commentInfo:{},navigationBtns:[],inited:!1,navigationText:"演出",navigationBgColor:"#000000;",showListModal:!1,tabList:[{id:"project-detail",name:"介绍"},{id:"project-notes",name:"须知"},{id:"project-recommend",name:"推荐"}],indexTabFixedTop:0,isShowWonderFul:!1,canShowTimeClick:!1,isShowServiceTitleBar:!1,showNewPage:!0,isShowNewNotes:!1,newNotesList:[],performanceDuration:"",validateResult:!1,privilegeActivityStatus:null,groupBuyingList:[]}),onLoad:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var o,i,a,s,u,d,l,m,h,g,v,w,b,y,I,x,k,_,C,R,P,j,D,N,L,A,q,B,O,M,E,H,V,U,F,W,$,G,z,X,J,Y,K,Q,Z,ee,te,ne,re,oe,ie,ae,se,ce,ue,de,le,me,he,fe,pe,ge,ve,we,be,Se,ye,Te,Ie,xe,ke,_e,Ce,Re,Pe,je,De,Ne,Le,Ae,qe,Be,Oe,Me,Ee,He;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n.normalButtonReaction=p.throttle(n.normalButtonReaction.bind(n),300),n.openPrivilegePreSale=p.throttle(n.openPrivilegePreSale.bind(n),600),e.performance_id=e.id,e.myyc_source=(e.utm_source||"").includes("MYYCTF")?e.utm_source:"",n.setCopyUrlCallback(),setTimeout((function(){S()}),1e3),n.options=e,"chatRoom"!==e._from&&f.set("chatUrlParams",""),e.salesWay?T.set(c.default.salesWay,e.salesWay):T.remove(c.default.salesWay),n.setData({options:e}),n.initNavigation(),n.fromQRCode(e),o=n,n.performanceId=e.id,n.queryShowListModal=e.showListModal,n.showDetailPv(),t.prev=16,!0!==n._noLoading&&(n.setData({isPageLoading:!0}),n.data.isShowCrowdedToast||n.showLoading(3e3)),n._noLoading=!1,i=T.getPropSafely("$location.city.id",T,10),t.next=22,n.judgeProject(e);case 22:if(!t.sent){t.next=26;break}return wx.redirectTo({url:"/pages/show/detail/v2/index?id="+e.id+(e.utm_source?"&utm_source="+e.utm_source:"")}),t.abrupt("return");case 26:return n.getHotComment(e),n.getLionConfig(),t.next=30,Promise.all([n.getPerformanceInfo(e),n.getkugouMusicListById(e.id)]);case 30:return a=t.sent,s=r(a,2),u=s[0],d=s[1],l=d.kugouMusicList,m=void 0===l?[]:l,h=d.kugoubaseInfo,n.getGroupBuyById(u.performanceId),t.next=40,n.getRecommandList(e.id,i,u);case 40:if(g=t.sent,n.getJourneyGuide(u),v=n.getPerformanceSaleStatus(u),w=n.getSaleRemindInfo(u),b=n.formatOnSaleTimeInfo(w),y=n.getTags(u),I=n.getPriorBuyStatus(u),(x=n.getIsSelectSeatProject(u))&&n.options&&"true"===n.options.seat&&setTimeout((function(){n.reactionAccordingToShowInfoAndAreaInfo()}),100),k=n.getIsNeedSoldOutRegister(u),_=n.getIsNeedOnSaleRemind(w),C=n.getIsNeedAnswer(u),R=n.getIsShowBuyButton(e,u),P=n.getIsNeedShowCountDownComponent(u),j=n.getIsNeedRemindWithPriceModal(u),D=n.getActivitiesInfo(u),N=n.getRemindTicketPriceList(u),L=n.getCheckCrowdedInfo(u),A=n.getProjectVideoInfo(u),q=n.getIsShowVideo(A),B=n.getIsAssemble(u),O=n.getAssembleInfo(u),M=n.getProjectType(u),E=14===u.categoryId,u.isGameProject=E,H=!1,V=[],{},14===u.categoryId){H=!0;try{u.buyInstructionType?(F=JSON.parse(u.ticketNotes),V=F.filter((function(e){return(e.showInUserTerminal||void 0===e.showInUserTerminal)&&e.content}))):(W=JSON.parse(u.ticketNotes),1===u.saleType&&($={code:13,title:"拼场规则",content:'1.1人起拼，凑满<span style="color: #FF9900;">'+u.playerMinNumLimit+'</span>人即拼场成功（部分场次除外）。<br />2.拼场成功后其他玩家仍可继续加入，每场最多<span style="color: #FF9900;">'+u.playerMaxNumLimit+'</span>人（部分场次除外）。<br />3.对应场次开场<span style="color: #FF9900;">前'+u.earlyOffSaleMinute+"分钟</span>，未达到开场最低人数，即拼场失败，系统将自动退款。"},W.unshift($),V=W))}catch(e){H=!1,V=[]}}if(G=u.promotional||{},z=G.promotionDetails,X=G.projectGiftVO,J=G.preferenceList,Y=G.supportWenhui,K=G.businessBatchList,Q=z&&z.length||X||J&&J.length||Y||K&&K.length||!1,u.showCoupon=Q,u.buyInstructionType&&!E)try{Z=JSON.parse(u.ticketNotes),H=Array.isArray(Z),V=Z.filter((function(e){return(e.showInUserTerminal||void 0===e.showInUserTerminal)&&e.content}))}catch(e){H=!1,V=[]}U=V.find((function(e){return 1===e.code})),ee=void 0,te=void 0,ne=void 0,[0,1,2,3,4,5,6,13,14,15,16,17].includes(v)?(re=n.caculateTextAndReaction(v,x,_,w,u,k),ee=re.btnText,te=re.reaction,ne=re.btnType,E&&"lijigoupiao"===ne&&n.queryShowListModal&&(n.queryShowListModal=!1,n.setData({showListModal:!0}))):(oe=n.fbfgLoad(u,v,w),ee=oe.btnText,te=oe.reaction,ne=oe.btnType),ie=n.calculateIsActivityStatus(v,I,B),ae=ie.isActivity,se=ie.activityType,ce=n.getPreviousNumberFromStorage(),ue=n.recommandRedirOrNavi(),n.setCountDown(w,v),n.setChangePriorBuyStatusCountDown(I,u),de=u.serviceTitleList&&u.serviceTitleList.length>0,le=u.serviceTitleList,me=void 0===le?[]:le,he=u.buttonToast,fe=void 0===he?"":he,pe=u.brightName,ge=void 0===pe?"":pe,ve=u.videoStageName,we=void 0===ve?"":ve,be=u.photoNum,Se=void 0===be?0:be,ye=n.getBrightPointList(u),Te=n.getVideoAndPhotoList(u),Ie=Te.videoList,xe=void 0===Ie?[]:Ie,ke=Te.photoStageList,_e=void 0===ke?[]:ke,Ce=n.data.commentInfo,Re={city_id:i,performance_id:e.id},n.statsHandler("seenView",Re),(Ce.userComments&&Ce.userComments.commentList||Ce.queryComments&&Ce.queryComments.commentList)&&(n.recordReadyComponentAndGetRect("comment"),n.statsHandler("hotCommentView",Re),n.data.isLogin&&Ce.commented||n.statsHandler("viewCommentInHot",Re),n.statsHandler("allCommentsView"),Ce.queryComments.commentList.some((function(e){return e.images&&e.images.length}))&&n.statsHandler("hotCommentImgView")),n.anchorLoad(ye,E?xe:[],E?_e:[],m,u,g,e),n.setReminderPublic(u),u.billBoardVO&&n.statsHandler("topView",{performance_id:e.id}),Pe=["lijigoupiao","lijiyuding","xuanzuogoupiao","yanchubufenquxiaoyanq","yanchubufenquxiaoyanqseat"].includes(ne),o.setData({performanceInfo:u,saleStatus:v,beforeSaleStatus:w,onSaleTimeInfo:b,tagStatus:y,priorBuyStatus:I,id:u.performanceId,isSelectSeatProject:x,isNeedSoldOutRegister:k,isNeedOnSaleRemind:_,btnText:ee,btnType:ne,reaction:te,currentTime:(new Date).getTime(),nowTime:(new Date).getTime()-n.data.mistiming,isNeedAnswer:C,isShowBuyButton:R,isNeedShowCountDownComponent:P,activitiesInfo:D,previousSuccessRemindNumber:ce,isLoadingPageError:!1,cityId:i,pixelRatio:T.$systemInfo.pixelRatio,isNeedRemindWithPriceModal:j,remindTicketPriceList:N,answerCrowded:L,projectVideoInfo:A,isShowVideo:q,promotional:u.promotional,isAssemble:B,assembleInfo:O,isActivity:ae,activityType:se,serviceTitleList:me,buttonToast:fe,brightName:ge,brightPointList:ye,videoStageName:we,videoList:xe,photoNum:Se,photoStageList:_e,kugoubaseInfo:h,musicList:m,recommandList:g,recommandRedir:ue,projectType:M,relievedTagVO:u.relievedTagVO,projectHandleVO:u.projectHandleVO,showCoupon:Q,isGameProject:E,isShowWonderFul:xe.length>0||_e.length>0,canShowTimeClick:Pe,isShowServiceTitleBar:de,showNewPage:!E,isShowNewNotes:H,newNotesList:V,performanceDuration:U&&U.content,privilegeActivityStatus:u.privilegeActivityStatus},(function(){n.setTabList(),n.getValidateResult()})),je=e.id,De=e.fromTag,Ne=e.utm_source,Le=e._fromTag,Ae=e.salesWay,qe=De||Le||Ne,Be=getCurrentPages(),Oe=n.getIsShowHome(Ae),o.setData({isShowHome:Oe}),Me=Be[Be.length-2]?Be[Be.length-2].route:"",Ee={performanceId:je,performanceInfo:u,cityId:i,referPage:qe||"",salesWay:Ae,routePage:Me,btnText:ee,btnType:ne,priorBuyStatus:I},n.statsHandler("detailViewStats",Ee),t.next=114;break;case 106:t.prev=106,t.t0=t.catch(16),He="unknown",-1!==t.t0.message.indexOf("performance expired")&&(He="expired",o.errorHandler("loadExpiredError")),-1!==t.t0.message.indexOf("crowded error")&&(He="crowded"),n.setData({isLoadingPageError:!0,pageErrorType:He});try{t.t0.message="老项目详情页-页面初始化失败-"+t.t0.name+":"+t.t0.message}catch(e){}n.reportError(t.t0);case 114:return t.prev=114,n.hideLoading(),n,n.setData({inited:!0,isPageLoading:!1}),t.finish(114);case 119:case"end":return t.stop()}}),t,n,[[16,106,114,119]])})))()},getGroupBuyById:function(e){var t=this;f.get("mock")?T.request().get(n("/groupPurchase?projectId="+e)).end().then((function(e){t.setData({groupBuyingList:e.body.data})})):T.request().get("/groupPurchase?projectId="+e).host("myshow").end().then((function(e){t.setData({groupBuyingList:e.body.data||[]})}))},setCopyUrlCallback:function(){var e=this;wx.onCopyUrl((function(){if(!e.data.performanceInfo)return{};var t=e.data.performanceInfo.performanceId;return{query:"utm_source=userid"+T.getPropSafely("$user.userId",T,0)+"&id="+t}}))},clearCopyUrlCallback:function(){wx.offCopyUrl()},getGroupBuy:function(){this.getGroupBuyById(this.performanceId)},onCountDownFinish:function(){this.getGroupBuy()},onShow:function(){if(this.tangramActivityReport(this.options),T.store.get("detailPageShouldReload"))return T.store.set("detailPageShouldReload",""),this._noLoading=!0,void this.onLoad(this.data.options);this.getIndexTabFixedTop(),this.options.tpChannel?this.setMultipleStorage():this.clearMultipleStorage(),this.setData({canButtonReact:!0,pageShow:!0}),this.data.inited||(this.getHotComment(this.options),this.setData({inited:!0})),this.data.isLogin&&this.getCollectState(),this.data.isLogin&&this.getUserPhoneNumber(),this.data.isLogin&&this.getValidateResult(),this.resetBindPhoneNumberDate(),T.updateCode()},onHide:function(){this.setData({isAntiShake:!0,pageShow:!1,inited:!1})},getIndexTabFixedTop:function(){var e=this;wx.createSelectorQuery().select("#customNavigtaion").boundingClientRect().exec((function(t){t[0]&&e.setData({indexTabFixedTop:t[0].height})}))},onUnload:function(){this.clearCountDown(),this.clearPriorBuyCountDown(),this.anchorUnload(),this.fbfgUnload(),this.setData({countDownEnd:!0}),this.clearCopyUrlCallback()},onPageScroll:function(e){var t=e.scrollTop;this.toggleDisplayHome(t),this.setBombStatus(t),this.anchorChangeOnScroll(t);var n=this.selectComponent("#index-tab");n&&n.handelPageScroll()},reload:function(){var e=this.data.options;this.closeCrowdedToast(),this.onLoad(e)},hideCommentInfo:function(){var e=this.selectComponent("#comment-card");e&&e.hideInfo()},changeStatus:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,o,i,a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.options,t.next=3,Promise.all([e.getPerformanceInfo(n)]);case 3:o=t.sent,i=r(o,1),a=i[0],e.setData({promotional:a.promotional});case 7:case"end":return t.stop()}}),t,e)})))()},handleRefreshGrabStatus:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,o,i,a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.options,t.next=3,Promise.all([e.getPerformanceInfo(n)]);case 3:o=t.sent,i=r(o,1),a=i[0],e.setData({"performanceInfo.needPreInput":a.needPreInput,"performanceInfo.prefillCompleted":a.prefillCompleted}),T.store.set("routeFrom","");case 8:case"end":return t.stop()}}),t,e)})))()},setMultipleStorage:function(){var e={tpChannel:this.options.tpChannel,yxUid:this.options.yxUid,utm_source:this.options.utm_source};wx.setStorage({key:"youxi",data:JSON.stringify(e)})},clearMultipleStorage:function(){wx.getStorageSync("youxi")&&wx.removeStorage({key:"youxi"})},navibackToIndex:function(){wx.switchTab({url:"/pages/show/index/index"})},fromQRCode:function(e){if(e.q)try{var t=decodeURIComponent(e.q),n=this.getUrlParams(t)||{},r=n.id,o=n.fromTag,i=n.utm_source,a=n._fromTag;if(!r)return this.errorModal();if(e.id=r,o=o||a||i)return wx.redirectTo({url:"/pages/show/detail/index?id="+e.id+"&utm_source="+o})}catch(e){this.errorModal()}},initNavigation:function(){var e=this,t="right: 222rpx",n=40,r=26;if("function"==typeof wx.getMenuButtonBoundingClientRect){var o=wx.getMenuButtonBoundingClientRect();o&&o.left&&(o.top&&(r=o.top),o.height&&(n=o.height/4*5),o.left&&(t="left: "+(o.left-n-6)+"px"))}this.setData({navigationBtns:[{id:1,src:"https://p0.meituan.net/scarlett/23db76ca05fc05f448562626ea46b99e520.png",extraStyle:"position: absolute; "+t+";top: "+r+"px;box-sizing:border-box;width: "+n+"px;height: 32px;border-radius: 32rpx;display: flex;justify-content:center;align-items:center;border:1rpx solid rgba(211,211,211,0.3);",extraImageStyle:"width: 32rpx; height: 32rpx; margin: 14rpx;",itemClicked:function(){e.showShareModal()}}]})},getLionConfig:function(){try{T.request().get("/maoyansh/myshow/ajax/config/maoyan-show-m-web.frontEnd.config.limitApiConfig").host().end().then((function(e){e.body.data&&T.set("limitApiLionConfig",e.body.data)}))}catch(e){return""}},getPerformanceInfo:function(e){var t=this;return f.get("mock")&&T.request().get(n("/v2/performance")+"/"+e.id+(this.data.richText?"":";detail=2")+";poi=false?buyInstructionType=1").end().then((function(e){return e.body.data})),T.request().get("/v2/performance/"+e.id+(this.data.richText?"":";detail=2")+";poi=false?buyInstructionType=1").query({sellChannel:7,token:(0,i.default)(T.$user).token,decorateShowType:e.isPreview?1:2}).host("myshow").end().then((function(e){return t.setData({mistiming:new Date-(e.header.ServerTime||e.header.servertime)}),e})).then((function(e){if(200===e.body.code)return e;throw 1002===e.body.code?new Error("performance expired"):(t.showCrowdedToast(e.body.code,e.body.data),new Error("crowded"))})).then((function(e){var t=e.body.data;return t.formatPosterUrl=T.img(t.posterUrl,{w:208,h:276}),t})).then((function(e){return f.set("stockOutRegister",e.stockOutRegister||0),e})).catch((function(e){try{e.message="老项目详情页-项目详情接口失败-"+e.name+":"+e.message}catch(e){}if(t.reportError(e),-1!==e.message.indexOf("performance expired"))throw e;if(-1!==e.message.indexOf("crowded"))throw new Error("crowded error");throw t.showCrowdedToast(void 0,{}),new Error("unknown error")}))},judgeProject:function(e){var t=this,n=e.isNewPage,r=void 0===n?void 0:n;return void 0===r||"true"!==r&&"false"!==r?T.request().get("/maoyansh/myshow/ajax/mode/project/"+e.id).end().then((function(e){return e.body})).then((function(e){var n=e.code,r=e.data;if(200===n)return r.isNewMode;throw h.LIMIT_CODE.includes(n)?(t.showCrowdedToast(n,r),new Error("crowded")):(t.showCrowdedToast(void 0,{}),new Error("crowded"))})).catch((function(e){try{e.message="老项目详情页-判断新老项目接口失败-"+e.name+":"+e.message}catch(e){}if(t.reportError(e),-1!==e.message.indexOf("crowded"))throw new Error("crowded error");throw t.showCrowdedToast(void 0,{}),new Error("判断新老项目接口报错")})):JSON.parse(e.isNewPage)},getHotComment:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var r,i,a,s,c,u;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.id){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,T.request().get("/comment/project/hotComment").host("yanchu").header({token:T.$user&&T.$user.token}).query({projectId:e.id,needUserComment:!1,hotCommentLimit:10}).end().then((function(e){return e.body}));case 4:r=t.sent,i=r.code,a=r.data,200===i&&a&&(s=a.queryComments,c=[],u=!1,s&&s.commentList&&(c=s.commentList.length>=2?s.commentList.slice(0,2):s.commentList,u=!0),n.setData({showProjectComment:u,commentInfo:o({},a,{hotCommentLists:c,score:a.score?o({},a.score,{score:a.score.score.toFixed(1)}):null})},n.setTabList));case 8:case"end":return t.stop()}}),t,n)})))()},getIsShowHome:function(e){return 1===getCurrentPages().length&&!e},toggleDisplayHome:function(e){var t=e>750;this.setData({isDisplayHome:t})},getRecommandList:function(e,t,n){var r=this;if(n.needCloseRecommend)return[];var o=T.$uuidV2;return T.request().get("/maoyansh/myshow/ajax/performance/recommends/"+e).query({cityId:t,sellChannel:7,pageSource:1,uuid:o,source:3}).end().then((function(e){return e.body})).then((function(t){var n=t.code,o=t.data,i=t.attrMaps;return 200!==n?[]:(r.ABtestReport(i),o.filter((function(t){return t.performanceId!==+e})).slice(0,10))})).catch((function(e){return[]}))},getkugouMusicListById:function(e){return T.request().get("/maoyansh/myshow/ajax/celebritySongs/listByProjectId").query({projectId:e,sellChannel:7}).end().then((function(e){return e.body})).then((function(e){var t=e.code,n=e.data,r=[],o={};return 200===t&&n&&n.list&&Array.isArray(n.list)&&n.list&&n.list.length>=3&&(r=n.list.slice(0,3),o={authorName:n.authorName,authorAvatar:n.authorAvatar,kugouSongsTitle:n.kugouSongsTitle}),{kugouMusicList:r,kugoubaseInfo:o}})).catch((function(e){return{kugouMusicList:[],kugoubaseInfo:{}}}))},getIsNeedNewAnswer:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",T.request().get("/maoyansh/myshowquestion/ajax/question/needAnswer").query({performanceId:n.data.performanceInfo.performanceId,token:T.$user.token,sellChannel:7,answerFlag:e}).end().then((function(e){return e.body})).then((function(e){var t=e.code,r=e.data;if(h.LIMIT_CODE.includes(t))throw n.toast(h.ERROR_TEXT),new Error("crowded");if(200!==t)throw new Error("server error");return r})).catch((function(e){return"error"})));case 1:case"end":return t.stop()}}),t,n)})))()},getJourneyGuide:function(e){var t=this;return T.request().get(I+"/v2/performance/"+e.shopId+"/travelGuide").query({sellChannel:7,token:T.$user.token}).end().then((function(e){return e.body})).then((function(e){if(200!==e.code)return{};var n=e.data;if(n){n.details&&n.details.length>0&&(n.details=n.details.map((function(e){return e.details.map((function(e){var t=e.strategyItem.split(/\n/);return e.strategyItem=t,e})),e})));var r=n.remarks;n.remarks&&n.remarks.length>0&&(r.replace(/<br>/g,"").replace(/<p>/g,"").replace(/<\/p>/,"").replace(/ */g,"").match(/^(<\/p>)*$/)?n.remarks=!1:(n.remarks=n.remarks.replace(/<u>/g,"<span style='text-decoration:underline'>"),n.remarks=n.remarks.replace(/<\/u>/g,"</span>")))}return t.setData({journeyGuide:n}),n})).catch((function(e){return{}}))},getBrightPointList:function(e){return e.brightPointList||[]},getVideoAndPhotoList:function(e){return{videoList:e.videoList||[],photoStageList:e.photoStageList||[]}},getPerformanceSaleStatus:function(e){return e.saleStatus},getSaleRemindInfo:function(e){return e.saleRemindVO},getIsNeedOnSaleRemind:function(e){return e.needRemind?1:0},getTags:function(e){var t=e.exclusive,n=2;return 1===t&&(n=1),2===t&&(n=0),n},getPriorBuyStatus:function(e){return e.ticketRobbingProject?1:0},getBoostInfo:function(e){return e.boostSaleRemindVO},getIsSelectSeatProject:function(e){return e.seatType},getIsNeedSoldOutRegister:function(e){return e.stockOutRegister?1:0},getIsNeedAnswer:function(e){return e.needAnswer},getIsShowBuyButton:function(e,t){return!t.invalidProject},getIsNeedShowCountDownComponent:function(e){var t=e.saleRemindVO;return!!t&&t.needCountDown},getActivitiesInfo:function(e){var t=e.kingHonorFlag,n=e.externalActivity,r=void 0;return e.kingHonorParam&&(r=e.kingHonorParam),{isDuringActivities:t,needParmas:r,isExternalActivity:n}},getIsNeedRemindWithPriceModal:function(e){return e.needRemindPrice},getRemindTicketPriceList:function(e){var t=e.ticketPriceList||[];return t.map((function(e){return e.selected=!1,e}))},getCheckCrowdedInfo:function(e){return e.currentLimit},getProjectVideoInfo:function(e){return e.projectVideoVO},getIsShowVideo:function(e){if(!e)return!1;var t=e.validDate;return Date.parse(new Date)<t},getIsAssemble:function(e){return e.isAssemble?1:0},getAssembleInfo:function(e){return e.projectDetailAssembleVO},getProjectType:function(e){return e.activityType},formatOnSaleTimeInfo:function(e){var t=e.onSaleTime;if(!t)return{};var n=d.default.formatOnSaleTime(t);return n.onSaleTimeInfo.monthText=d.default._pad(n.onSaleTimeInfo.monthText),n.onSaleTimeInfo.dayText=d.default._pad(n.onSaleTimeInfo.dayText),n},setCountDown:function(e,t){var n=this,r=e.onSaleTime;if(r&&1===t){var o=this,i=o.data.mistiming;this.clearCountDown(),o.countdownInterval=setInterval((function(){var e=(new Date).getTime(),t=e-i;t>r&&(n.setData({countDownEnd:!0}),o.changeToOnSale(),clearInterval(o.countdownInterval)),o.setData({currentTime:e,nowTime:t})}),200)}},setChangePriorBuyStatusCountDown:function(e,n){var r=this;return t(regeneratorRuntime.mark((function o(){var i,a,s,c,u;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:i=r,a=r.data.mistiming,e&&(s=i.getBoostInfo(n),c=s.releaseEndTime,(new Date).getTime()-a,u=setInterval(t(regeneratorRuntime.mark((function e(){var t,o,s,u,d,l,m;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!((new Date).getTime()-a>c)){e.next=9;break}return e.next=4,i.queryPriorBuyStatus(n.performanceId);case 4:t=e.sent,o=i.data,s=o.saleStatus,u=o.isAssemble,d=r.calculateIsActivityStatus(s,t,u),l=d.isActivity,m=d.activityType,clearInterval(i.priorbuyInterval),i.setData({priorBuyStatus:t,isActivity:l,activityType:m});case 9:case"end":return e.stop()}}),e,r)}))),1e3),r.priorbuyInterval=u);case 3:case"end":return o.stop()}}),o,r)})))()},queryPriorBuyStatus:function(e){return T.request().get(I+"/performance/boostActivity/isBoostActivity").query({sellChannel:7,performanceId:e,token:T.$user.token}).end().then((function(e){return e.body})).then((function(e){var t=e.code,n=e.data;return 200!==t?0:n?1:0})).catch((function(e){return 0}))},clearCountDown:function(){this.countdownInterval&&(clearInterval(this.countdownInterval),this.countdownInterval=null)},clearPriorBuyCountDown:function(){this.priorbuyInterval&&clearInterval(this.priorbuyInterval)},changeToOnSale:function(){var e=this.data,t=e.beforeSaleStatus,n=e.isSelectSeatProject,r=e.isNeedOnSaleRemind,o=e.priorBuyStatus,i=e.isAssemble,a=2===t.onSaleStatus?2:3,s=this.caculateTextAndReaction(a,n,r,t,this.data.performanceInfo),c=s.btnText,u=s.reaction,d=s.btnType,l=this.calculateIsActivityStatus(a,o,i),m=l.isActivity,h=l.activityType;this.setData({btnText:c,btnType:d,reaction:u,saleStatus:a,isActivity:m,activityType:h})},modifyDestinationAccordingActivities:function(e){var n=this;return t(regeneratorRuntime.mark((function r(){var i,a,c,u;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e){r.next=2;break}return r.abrupt("return",void 0);case 2:if(!n.data.activitiesInfo.isExternalActivity){r.next=4;break}return r.abrupt("return",e);case 4:return i=e,a=n,c=n.data.id,u=function(){var e=t(regeneratorRuntime.mark((function e(t){var r,c,d,l,m,h,f,p,g,v,w,b,S;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.data.activitiesInfo.isDuringActivities){e.next=2;break}return e.abrupt("return",i);case 2:if(r=a.data.activitiesInfo.needParmas,c=s.default.getCurrentPageUrlWithArgs(),d=n.getUrlParams(c)||{},d.kingToken,d.openid,d.salt,l={performanceId:t},r)for(m=0;m<r.length;m++)h=r[m],l[h]=d[h];return e.next=10,T.request().post(I+"/token/validate").header("content-type","application/json").query({token:T.$user.token,sellChannel:7}).send(o({},l)).end();case 10:if(f=e.sent,p=f.body,g=p.code,v=p.msg,w=p.data,403!==g){e.next=22;break}return e.next=18,T.silentLogin();case 18:return e.next=20,u(t);case 20:return b=e.sent,e.abrupt("return",b);case 22:if(200!==g){e.next=24;break}return e.abrupt("return",i);case 24:if(1406!==g){e.next=30;break}if(!v){e.next=28;break}return wx.showModal({content:v,showCancel:!1,confirmText:w.btnText?w.btnText:"去验证",confirmColor:"#ff0000",success:function(){var e=a.dealMiNiProgramOrH5(""+w.url);a.leavePageTo(e)}}),e.abrupt("return",void 0);case 28:return S=a.dealMiNiProgramOrH5(""+w.url),e.abrupt("return",a.leavePageTo(S));case 30:if(!v){e.next=33;break}return n.toast(v),e.abrupt("return",void 0);case 33:case"end":return e.stop()}}),e,n)})));return function(t){return e.apply(this,arguments)}}(),r.next=10,u(c);case 10:return i=r.sent,r.abrupt("return",i);case 12:case"end":return r.stop()}}),r,n)})))()},dealMiNiProgramOrH5:function(e){return e=e+(1===e.split("?").length?"?":"&")+"token="+T.$user.token+"&id="+this.data.id,/^https?:\/\//i.test(e)?this.jumpToWebview(e):e},leavePageTo:function(e){this.closeCrowdedToast(),"string"==typeof e&&e.length>0&&(/\/pages\/showsubs\/webview\/webview/.test(e)?T.login().then((function(){T.goto(e)})).catch():T.goto(e))},navigatoAnswerPageOrYieldCallback:function(e,n){var r=this;return t(regeneratorRuntime.mark((function t(){var o,i,a,s,c,u,d,l,m;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e){t.next=2;break}return t.abrupt("return",!1);case 2:if(o=r.data,i=o.id,o.performanceInfo,a=r.data.performanceInfo||{},a.needAnswer){t.next=7;break}return n(),t.abrupt("return");case 7:return s=!1,c=T.get("_show_hasAnswerNewQuestion"),(u=c&&c[i])&&(s=u.timestamp+1e3*u.expires>new Date),d="/pages/showsubs/newQuestion/index?pId="+i,l="_show_NewPageFromKey",t.next=15,r.getIsNeedNewAnswer(Boolean(s));case 15:if("error"!==(m=t.sent)){t.next=18;break}return t.abrupt("return",!1);case 18:"xianqiang_lijiqiangzuo"===r.data.btnType&&(m=!1),m||n(),m&&(T.set(l,e),T.goto(d));case 22:case"end":return t.stop()}}),t,r)})))()},checkCrowdedStatus:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=void 0,e){t.next=5;break}r=void 0,t.next=16;break;case 5:if(n.data.answerCrowded){t.next=10;break}r=e,t.next=16;break;case 10:return t.next=12,n.getCrowdedStatusFromServer();case 12:if(!t.sent){t.next=15;break}return t.abrupt("return",void 0);case 15:r=e;case 16:return t.abrupt("return",r);case 17:case"end":return t.stop()}}),t,n)})))()},getCrowdedStatusFromServer:function(){var e=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",T.request().get(I+"/v2/performance/networkStatus").end().then((function(e){return e.body})).then((function(e){var t=e.code,n=e.data;return 200!==t||!n})).catch((function(){return!0})));case 1:case"end":return e.stop()}}),t,e)})))()},presaleOnsaleTips:function(e){var t=e.detail.text;this.toast(t+"，请耐心等待")},normalButtonReaction:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n.data.canButtonReact){t.next=3;break}return t.abrupt("return");case 3:return n.setData({canButtonReact:!1}),n.setSharerTag(),t.prev=5,t.next=8,n.buttonReaction(e&&e.detail);case 8:t.next=14;break;case 10:t.prev=10,t.t0=t.catch(5);try{t.t0.message="老项目详情页-购票按钮点击报错-"+t.t0.name+":"+t.t0.message}catch(e){}n.reportError(t.t0);case 14:return t.prev=14,setTimeout((function(){n.setData({canButtonReact:!0})}),1e3),n.buttonOntapStats(),t.finish(14);case 18:case"end":return t.stop()}}),t,n,[[5,10,14,18]])})))()},buttonOntapStats:function(e){var t=this.data,n=t.btnType;t.btnText,"tixingwo"!==n&&"yuyuepiaodang"!==n||this.onSaleRemindMeClick(e),"lijiyuding"===n&&this.bookTicketsNowStatus(),"lijigoupiao"===n&&this.buyTicketsNowStats(),"xuanzuogoupiao"===n&&this.selectSeatBuyTickets()},buttonReaction:function(e){var n=this;return t(regeneratorRuntime.mark((function e(){var t,r,o,i,a,s,c,u,d,l,m,h,f,p,g,v,w,b,S,y;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=n,r=n.data,o=r.reaction,i=r.id,a=r.projectType,"unknown"!==o&&"noop"!==o){e.next=4;break}return e.abrupt("return",!1);case 4:if(s=void 0,"preTicket"!==o){e.next=14;break}if(c=n.data.performanceInfo,u=c.modelStyle,d=c.performanceId,l=n.data,m=l.mistiming,h=l.beforeSaleStatus,f=h.onSaleTime,p=Date.now()-m,!(f&&f-p<4e3)){e.next=13;break}return wx.showToast({title:"即将开售，请关注开售时间",icon:"none",duration:2e3}),e.abrupt("return");case 13:s="/pages/showsubs/pre-ticket/index?id="+d+"&modelStyle="+u+"&&isNewPage=false";case 14:if("showRemindModal"!==o){e.next=23;break}return e.prev=15,e.next=18,n.registerRemindPhone();case 18:return e.abrupt("return");case 21:e.prev=21,e.t0=e.catch(15);case 23:if(e.prev=23,n.data.isShowCrowdedToast||n.showLoading(3e3),1!==a){e.next=34;break}return e.next=28,n.validateActivity();case 28:if(void 0!==(g=e.sent)){e.next=31;break}return e.abrupt("return");case 31:if(!g||!0===g){e.next=34;break}return n.leavePageTo(g),e.abrupt("return");case 34:if(v=n.data,w=v.performanceInfo,b=v.activitiesInfo,S=w.performanceId,!(0===a&&["jumpToSelectTicketsPage","reactionAccordingToShowInfoAndAreaInfo"].includes(o))||!b.isExternalActivity){e.next=43;break}return e.next=40,n.validateCheck(S);case 40:if(e.sent){e.next=43;break}return e.abrupt("return",void 0);case 43:if("jumpToSelectTicketsPage"===o&&(0===a&&(s=t.jumpToSelectTicketsPage(i)),s=t.jumpToSelectTicketsPage(i)),"reactionAccordingToShowInfoAndAreaInfo"!==o){e.next=48;break}return e.next=47,n.reactionAccordingToShowInfoAndAreaInfo();case 47:s=e.sent;case 48:if("reactionAccordingFirstBuyCounts"!==o){e.next=52;break}return e.next=51,n.reactionAccordingFirstBuyCounts();case 51:s=e.sent;case 52:return"projectDelay"===o&&(n.addCollection(),s=void 0),e.next=55,t.checkCrowdedStatus(s);case 55:return s=e.sent,e.next=58,t.modifyDestinationAccordingActivities(s);case 58:return s=e.sent,y=function(){t.leavePageTo(s)},e.next=62,t.navigatoAnswerPageOrYieldCallback(s,y);case 62:return e.prev=62,n.hideLoading(),e.finish(62);case 65:case"end":return e.stop()}}),e,n,[[15,21],[23,,62,65]])})))()},caculateTextAndReaction:function(e,t,n,r,o,i){if(999===e||999===t||999===n||0===e)return{btnText:"unknown",reaction:"unknown",btnType:"unknown"};var a=void 0,s=void 0;if(1===e&&1===n&&1===r.needPreSelect)return{btnText:a=r&&r.register?"已 预 约":"预约抢票 快人一步",reaction:s="preTicket",btnType:"yuyuepiaodang"};if(1===e&&0===n&&1===r.onSaleStatus)return{btnText:a="即将开售",reaction:s="noop",btnType:"jijiangkaishou"};if(1===e&&0===n&&2===r.onSaleStatus)return{btnText:a="即将开抢",reaction:s="noop",btnType:"jijiangyushou"};if(1===e&&1===n)return{btnText:a=r&&r.register?"已 预 约":"预约抢票",reaction:s="showRemindModal",btnType:"tixingwo"};if((e===m.BUTTONSTATUS.PRESALE||e===m.BUTTONSTATUS.SELLOUTPRE)&&!t)return a=o.showCoupon?"特惠预订":"立即预订",s="jumpToSelectTicketsPage",e===m.BUTTONSTATUS.SELLOUTPRE&&(a=this.saleOutShowText(i)),{btnText:a,reaction:s,btnType:"lijiyuding"};if((e===m.BUTTONSTATUS.PRESALE||e===m.BUTTONSTATUS.SELLOUTPRE)&&t)return a=o.showCoupon?"特惠选座":"选座购票",s="reactionAccordingToShowInfoAndAreaInfo",e===m.BUTTONSTATUS.SELLOUTPRE&&(a=this.saleOutShowText(i)),{btnText:a,reaction:s,btnType:"xuanzuogoupiao"};if((e===m.BUTTONSTATUS.ONSALE||e===m.BUTTONSTATUS.SELLOUT)&&!t){a=o.showCoupon?"特惠购票":"立即购票",s="jumpToSelectTicketsPage";var c=o||{},u=c.priceList,d=c.categoryId,l=c.promotional;if(14===d){var h=null;u&&u[0]&&(a=u[0]+"元起，立即购票",h=+u[0]);var f=(l||{}).discountList,p=Math.min.apply(Math,function(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return Array.from(e)}((f||[]).map((function(e){return e.sellPrice}))));null!==h&&Number.isFinite(p)&&p<h&&(a=p+"元起，特惠购票")}return e===m.BUTTONSTATUS.SELLOUT&&(a=this.saleOutShowText(i)),{btnText:a,reaction:s,btnType:"lijigoupiao"}}if((e===m.BUTTONSTATUS.ONSALE||e===m.BUTTONSTATUS.SELLOUT)&&t)return a=o.showCoupon?"特惠选座":"选座购票",s="reactionAccordingToShowInfoAndAreaInfo",e===m.BUTTONSTATUS.SELLOUT&&(a=this.saleOutShowText(i)),{btnText:a,reaction:s,btnType:"xuanzuogoupiao"};if(13===e)return{btnText:a="演出延期",reaction:s="projectDelay",btnType:"yanchuyanqi"};if(6===e||14===e)return{btnText:6===e?"已结束":"演出取消",reaction:s="noop",btnType:"end"};if([15,16,17].includes(e)){var g="";return t?(s="reactionAccordingToShowInfoAndAreaInfo",g="yanchubufenquxiaoyanqseat"):(s="jumpToSelectTicketsPage",g="yanchubufenquxiaoyanq"),{btnText:{15:"演出部分延期",16:"演出部分取消",17:"演出部分取消/延期"}[e],reaction:s,btnType:g}}},saleOutShowText:function(e){return e?y.REGISTERED:y.UNREGISTERED},addCollection:function(e){this.setData({showDelayModal:!0})},openDelay:function(){this.collectOn()},closeDelayModal:function(){this.setData({showDelayModal:!1})},calculateIsActivityStatus:function(e,t,n){var r=!1,o="no";return 1===e&&1===t&&(r=!0,o="priorBuy"),2!==e&&3!==e&&4!==e&&5!==e&&15!==e&&16!==e&&17!==e||1!==n&&1!==t||(r=!0,1===t&&(o="priorBuy"),1===n&&(o="pintuan")),{isActivity:r,activityType:o}},firstBuyFirstGetToast:function(e){this.toast("这是先付先抢的提醒语句")},jumpToSelectTicketsPage:function(e){var t=this.data.performanceInfo,n=t.modelStyle;if(t.newTemplate,!this.data.isGameProject)return"/pages/showsubs/ticket-level/index?id="+e+"&modelStyle="+n+"&isNewPage=false";this.setData({showListModal:!0})},hintToSellEvent:function(e){var t=this,n="本场次于 "+(0,l.formatDate)(new Date(e.detail),"M月d日 h时m分")+"开售";this.setData({toSellToast:!0,toSellText:n}),setTimeout((function(){t.setData({toSellToast:!1,toSellText:""})}),3e3)},reactionAccordingToShowInfoAndAreaInfo:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r,o,i,a,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,n=e.data.id,e.showLoading(3e3),t.next=5,e.getShowInfoById(n);case 5:if(r=t.sent,o=void 0,r.forEach((function(e){var t={1:"soldout",2:"stockout",3:"tosell"}[e.showStatus];t&&(e.flag=t)})),1!==r.length){t.next=18;break}if(i=r[0],a=i.showId,s=i.showStatus,c=i.onSaleTime,3!==s){t.next=13;break}return e.hintToSellEvent({detail:c}),t.abrupt("return");case 13:return t.next=15,e.reactionAccordingAreaInfo(a);case 15:o=t.sent,t.next=20;break;case 18:e.setData({showInfo:r,displayShowList:!0}),e.hideLoading();case 20:return t.abrupt("return",o);case 23:t.prev=23,t.t0=t.catch(0),"server error"===t.t0.message&&e.errorHandler("reactionServerError",h.ERROR_TEXT),"request showinfo error"!==t.t0.message&&"requeset areainfo error"!==t.t0.message||e.errorHandler("reactionNetworkError",h.ERROR_TEXT);try{t.t0.message="老项目详情页-选座项目场次列表获取报错-"+t.t0.name+":"+t.t0.message}catch(e){}e.reportError(t.t0);case 29:case"end":return t.stop()}}),t,e,[[0,23]])})))()},validateCheck:function(e){var t=this;return T.request().post(I+"/event/qualification/validate").header("content-type","application/json").send({projectId:e}).end().then((function(e){var n=e.body,r=n.code,o=n.data,i=n.msg;if(200===r&&o)return!0;if(t.toast(i),[14061,14062,14064,14065,14066].includes(r)){var a=o.navigateMiniProgram;setTimeout((function(){t.gotoThirdPage(a)}),1e3)}})).catch((function(e){try{e.message="老项目详情页-游戏校验报错-"+e.name+":"+e.message}catch(e){}if(t.reportError(e),"server error"===e.message)throw e;throw new Error("request showinfo error")}))},gotoThirdPage:function(e){var t=e||{},n=t.appId,r=void 0===n?"":n,o=t.path,i=void 0===o?"":o,a=t.extraData,s=void 0===a?"{}":a,c=t.envVersion,u=void 0===c?"":c;s=JSON.parse(s),wx.navigateToMiniProgram({appId:r,path:i,extraData:s,envVersion:u})},reactionAccordingAreaInfo:function(e,n){var r=this;return t(regeneratorRuntime.mark((function t(){var o,i,a,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o=void 0,t.next=4,r.getAreaInfoById(e);case 4:return i=t.sent,a=r.data.id,1===i.length?(s=i[0].areaId,o=r.jumpToSelectSeatById(a,e,s,n)):o=r.jumpToSelectAreaById(a,e,n),t.abrupt("return",o);case 10:throw t.prev=10,t.t0=t.catch(0),t.t0;case 13:case"end":return t.stop()}}),t,r,[[0,10]])})))()},getShowInfoById:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",T.request().get(I+"/v2/performance/"+e+"/shows/1").query({sellChannel:7,token:(0,i.default)(T.$user).token}).end().then((function(e){return e.body})).then((function(e){var t=e.code,r=e.data;if(h.LIMIT_CODE.includes(t))return setTimeout((function(){n.toast(h.ERROR_TEXT)}),0),!1;if(1005===t)return n.toast("演出信息发生变化，为您重新查询"),setTimeout((function(){n.reload()}),2e3),!1;if(200!==t||!r||!r.length)throw new Error("server error");return r})).catch((function(e){if("server error"===e.message)throw e;throw new Error("request showinfo error")})));case 1:case"end":return t.stop()}}),t,n)})))()},getAreaInfoById:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n.showLoading(3e3),t.abrupt("return",T.request().get(I+"/show/"+e+"/areas").query({sellChannel:7,token:(0,i.default)(T.$user).token}).end().then((function(e){return e.body})).then((function(e){var t=e.code,r=e.data;if(n.hideLoading(),h.LIMIT_CODE.includes(t))return n.toast(h.ERROR_TEXT);if(200!==t||!r||!r.length)throw new Error("server error");return r.forEach((function(e){e.areaId=e.areaId||e.sareaId})),r})).catch((function(e){if("server error"===e.message)throw e;throw new Error("requeset areainfo error")})));case 2:case"end":return t.stop()}}),t,n)})))()},jumpToVideo:function(){this.onVideoClick();var e=this.data.projectVideoInfo;if(e&&e.mtCubeUrl){var t=this.jumpToWebview(e.mtCubeUrl)+"&imgUrl="+encodeURIComponent(e.picUrl)+"&adTitle="+this.data.performanceInfo.name;T.goto(t)}},jumpToSelectSeatById:function(e,t,n,r){var o=void 0;return o=r?"https://h5.dianping.com/app/movieshoworder/select-seats.html?pId="+e+"&sId="+t+"&aId="+n+"&buyTicketId="+r.buyTicketId+"&buyTicketNum="+r.buyTicketNum+"&buyOrderId="+r.buyOrderId+"&wxAppId="+a.appid+"&wxOpenId="+T.$user.openId:"https://h5.dianping.com/app/movieshoworder/select-seats.html?pId="+e+"&sId="+t+"&aId="+n+"&wxAppId="+a.appid+"&wxOpenId="+T.$user.openId,this.jumpToWebview(o)},jumpToSelectAreaById:function(e,t,n){var r=void 0;return r=n?"https://h5.dianping.com/app/movieshoworder/seat-area.html?pId="+e+"&sId="+t+"&buyTicketId="+n.buyTicketId+"&buyTicketNum="+n.buyTicketNum+"&buyOrderId="+n.buyOrderId+"&wxAppId="+a.appid+"&wxOpenId="+T.$user.openId:"https://h5.dianping.com/app/movieshoworder/seat-area.html?pId="+e+"&sId="+t+"&wxAppId="+a.appid+"&wxOpenId="+T.$user.openId,this.jumpToWebview(r)},openPrivilege:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.validateActivity();case 2:if(void 0!==(r=t.sent)){t.next=5;break}return t.abrupt("return");case 5:e&&e.currentTarget&&e.currentTarget.dataset.beforesale&&(r+="&beforeSale=true"),n.leavePageTo(r);case 7:case"end":return t.stop()}}),t,n)})))()},openPrivilegePreSale:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.validateActivity();case 2:n=t.sent,e.leavePageTo(n+"&beforeSale=true");case 4:case"end":return t.stop()}}),t,e)})))()},getValidateResult:function(){var e=this,t=this.data.projectType,n=(this.data.performanceInfo||{}).performanceId;1===t&&n&&T.request().get("/maoyansh/myshow/ajax/privilege/activity/validateMessage?projectId="+n).end().then((function(e){return e.body})).then((function(t){var n=t.code,r=(t.data||{}).valid;e.setData({validateResult:200===n&&!!r||1005===n})}))},validateActivity:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r,o,a,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.performanceInfo,r=n.performanceId,o=n.seatType,a=1===o,s=void 0,t.next=5,T.request().get("/maoyansh/myshow/ajax/privilege/activity/validateMessage?projectId="+r).query({sellChannel:7,token:(0,i.default)(T.$user).token}).end().then((function(e){return e.body})).then((function(t){var n=t.code,o=t.data,i=t.msg;if(403===n&&T.silentLogin(),h.LIMIT_CODE.includes(n))e.toast(h.ERROR_TEXT);else if(200===n){var c=o.activityId;if(o.valid){if(a)return void(s=!0);s="/pages/showsubs/newTicket/ticket?id="+r+"&activityId="+c+"&modelStyle=6&isNewPage=false"}else{var u="";a&&(u="&beforeSale="+a),s="/pages/showsubs/privilege/index?id="+r+"&activityId="+c+u+"&isNewPage=false"}}else e.toast(i||h.ERROR_TEXT)})).catch((function(e){}));case 5:return t.abrupt("return",s);case 6:case"end":return t.stop()}}),t,e)})))()},jumpToWebview:function(e){return"/pages/showsubs/webview/webview?url="+encodeURIComponent(e)},closeShowModal:function(){this.setData({displayShowList:!1})},onShowItemClick:function(e){var n=this,r=e.detail,o=r.showId,i=r.showStatus,a=r.onSaleTime,s=this;3!==i?this.setData({selectedShowId:o},t(regeneratorRuntime.mark((function e(){var t,r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s.showItemClickStats(),e.prev=1,e.next=4,s.reactionAccordingAreaInfo(o);case 4:return t=e.sent,e.next=7,s.checkCrowdedStatus(t);case 7:return t=e.sent,e.next=10,s.modifyDestinationAccordingActivities(t);case 10:t=e.sent,r=function(){s.leavePageTo(t)},s.navigatoAnswerPageOrYieldCallback(t,r),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),"server error"===e.t0.message&&s.errorHandler("reactionNetworkError",h.ERROR_TEXT),"requeset areainfo error"===e.t0.message&&s.errorHandler("reactionNetworkError",h.ERROR_TEXT);case 19:return e.prev=19,e.finish(19);case 21:case"end":return e.stop()}}),e,n,[[1,15,19,21]])})))):s.hintToSellEvent({detail:a})},showCrowdedToast:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";if(t=t||{},this.closeCrowdedToastTimer){clearTimeout(this.closeCrowdedToastTimer),this.closeCrowdedToastTimer=null;var r=this.selectComponent("#crowded-toast");r&&r.hideMask()}this.setData({limitCount:this.data.limitCount+1,isShowCrowdedToast:!0,crowdBgUrl:t.url2||"",interval:e===h.HAS_COUNTTIME_LIMIT_CODE?t.interval||h.LIMITCONFIG.interval:0,showCrowdedButtonText:t.buttonText||h.LIMITCONFIG.buttonText,crowdedContent:h.LIMIT_CODE.includes(e)?t.text||h.LIMITCONFIG.limitContent:h.LIMITCONFIG.errorContent,crowdedType:n})},handleCrowdedModalClick:function(){"button"===this.data.crowdedType?this.normalButtonReaction():this.setData({isShowCrowdedToast:!1})},closeCrowdedToast:function(e){var t=this;if(!h.LIMIT_CODE.includes(e)){var n=this.selectComponent("#crowded-toast");this.closeCrowdedToastTimer=null,n?(n.showMask(),this.closeCrowdedToastTimer=setTimeout((function(){t.setData({isShowCrowdedToast:!1})}),300)):this.setData({isShowCrowdedToast:!1})}},priorBuy:function(){T.goto("/pages/showsubs/assistbuy/detail?id="+this.data.id),this.priorBuyClickStats()},getPhoneNumberAndPriorBuy:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var r,o,i,a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n,o=n.data.bindButtonInfo,i=function(){r.priorBuy()},a=o.priority,t.next=6,n.getPhoneNumber(e.detail,i,a);case 6:n.priorBuyClickStats();case 7:case"end":return t.stop()}}),t,n)})))()},goToAssemble:function(){var e=this.data.assembleInfo,t=e.activityID,n=e.projectId;T.goto("/pages/showsubs/activity/group/detail/index?projectId="+n+"&activityId="+t+"&from=yanchu")},assembleButtonHandler:function(){try{this.asssembleButtonClickStats()}catch(e){}this.goToAssemble()},showOnSaleRemindModal:function(){var e=this.getAuthorizationNumberToBeRemind()||this.getDefaultNumberToBeRemind();this.setData({showSalRemindModal:!0,numberToBeRemind:e})},getAuthorizationNumberToBeRemind:function(){return getApp().$user.mobile||this.data.userPhoneNumber},getDefaultNumberToBeRemind:function(){var e=T.$user.mobile,t=this.getPreviousNumberFromStorage();return"number"!=typeof t&&"string"!=typeof t||11!==t.toString().length?e||"":t},closeOnSaleRemindModal:function(){this.setData({showSalRemindModal:!1,numberToBeRemind:""}),this.data.isShowReminderPublic&&this.setData({isShowReminderPublicModal:!0}),this.statsHandler("saleRemindKnowClickStats")},registerRemindPhone:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r,a,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(n=e.data.beforeSaleStatus)||!n.register){t.next=4;break}return wx.showToast({title:"已预约，请耐心等候",icon:"none",duration:5e3}),t.abrupt("return");case 4:return t.next=6,e.requestSubscribeMessage({tplKey:"show_sale_remind",biz:"show",isShowGuide:!1}).catch((function(e){return e}));case 6:if((r=t.sent)&&r.success&&r.allAccept){t.next=10;break}return wx.showToast({title:"预约失败，请在右上角-设置-订阅消息中选择接收",icon:"none",duration:5e3}),t.abrupt("return");case 10:return a=e.data.id,e.showLoading(3e3),t.next=14,T.request().post(I+"/messagepush/save").query({token:(0,i.default)(T.$user).token,sellChannel:7}).header("content-type","application/json").send(JSON.stringify({performanceId:a,openId:T.$user.openId,avatarUrl:T.getPropSafely("wxUserInfo.avatarUrl",T.$user,"")})).end().then((function(e){return e.body})).then((function(t){e.hideLoading();var r=(t.data,t.code),i=t.msg;t.attrMaps,200===r?(e.statsHandler("saleRemindMeViewStats"),wx.showToast({title:"预约成功，将在开抢前5分钟提醒您，请留意服务通知",icon:"none",duration:3e3}),e.setData({btnText:"已 预 约",beforeSaleStatus:o({},n,{register:!0})})):wx.showToast({title:i,icon:"none",duration:3e3})})).catch((function(t){e.hideLoading()}));case 14:return s=t.sent,t.abrupt("return",s);case 16:case"end":return t.stop()}}),t,e)})))()},showOnSaleRemindModalWithPriceTags:function(){var e=this.getDefaultNumberToBeRemind();this.setData({showSaleRemindModalWithTags:!0,numberToBeRemind:e})},closeOnSaleRemindModalWithPriceTags:function(){var e=this.data.remindTicketPriceList;e=e.map((function(e){return e.selected=!1,e})),this.setData({showSaleRemindModalWithTags:!1,numberToBeRemind:"",remindTicketPriceList:e})},onSaleRemindModalWithPriceTagsInputChange:function(e){var t=e.detail;this.setData({numberToBeRemind:t})},onPriceTagsSelected:function(e){var t=e.detail,n=this.data.remindTicketPriceList,r=n.findIndex((function(e){return e.ticketPriceId===t.ticketPriceId})),o=n[r];o.selected=!o.selected,this.setData({remindTicketPriceList:n})},onSaleRemindModalWithPriceTagsSubmit:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var r,i,a,s,c,u,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=n.data,i=r.remindTicketPriceList,r.isNeedRemindWithPriceModal,a=r.isShowReminderPublic,s=e.detail.formId,0!==(c=i.filter((function(e){return!!e.selected}))).length){t.next=6;break}return n.toast("请选择票档再提交"),t.abrupt("return");case 6:return c=c.map((function(e){var t=o({},e);return delete t.selected,t})),u={detail:s},t.next=10,n.registerRemindPhone(u,c);case 10:if("success"!==(d=t.sent)){t.next=17;break}if(n.setPreviousNumberToStorage(),n.toast("预约成功"),!a){t.next=17;break}return n.openReminderPublicModal(),t.abrupt("return");case 17:"fail"===d&&n.errorHandler("reactionServerError","预约抢票设置失败"),"network"===d&&n.errorHandler("reactionNetworkError",h.ERROR_TEXT);case 19:case"end":return t.stop()}}),t,n)})))()},setPreviousNumberToStorage:function(){var e=this.data.previousSuccessRemindNumber;T.set("previousSuccessRemindNumber_detail",e)},getPreviousNumberFromStorage:function(){return T.get("previousSuccessRemindNumber_detail")},recommandRedirOrNavi:function(){return getCurrentPages().length>3},closeShareModal:function(){this.setData({showFlag:0})},drawShareModal:function(){this.drawShareModalStats(),this.setData({showFlag:2})},onShareAppMessage:function(){this.shareToFriendStats(),this.shareCallBack();var e=this.data,t=e.performanceInfo.name,n=e.options.salesWay,r=e.id;try{this.getShareNumber()}catch(e){}return{title:t,desc:"推荐你一个超精彩演出，一起去看吧~",path:"/pages/show/detail/index?utm_source=userid"+T.getPropSafely("$user.userId",T,0)+"&id="+r+(n?"&salesWay=true":"")+"&isNewPage=false"}},shareCallBack:function(){try{T.request().post("/forward/project").header({"content-type":"application/json",token:T.$user.token}).host("yanchu").query({sellChannel:7}).send({opType:1,projectId:this.performanceId,opObjectId:this.performanceId}).end().then((function(e){return e.body})).catch((function(){throw new Error("server error")}))}catch(e){}},showShareModal:function(){this.setData({showFlag:1,shareImgUrl:""})},goToPhoto:function(){var e="/pages/showsubs/photo/index?id="+this.performanceId;this.photoMoreClickStats(),T.goto(e)},goToVideo:function(e){var t=e.detail.vid,n="/pages/showsubs/video/index?id="+this.performanceId+"&vid="+t;this.videoOrPhotoClickStats(),T.goto(n)},goToMusic:function(e){var t=e.detail.url,n=this.jumpToWebview(t);this.musicClickStats(),T.goto(n)},loginRefresh:function(e){this.getUserPhoneNumber(),this.getCollectState(),"silentLogin"!==e&&this.refreshFirstGetStatus()},noLoginModal:!0,getCollectState:function(){var e=this;T.request().get("/maoyansh/myshow/ajax/newFavor/loadFavor").query({token:T.$user.token,sellChannel:7,favorType:1,favorId:this.performanceId}).end().then((function(e){return e.body})).then((function(t){200===t.code&&null!==t.data&&e.setData({isCollect:!0})})).catch()},collect:function(){this.collectOn()},ensureLoginAndOnCollect:function(){T.$user.token?this.collectOn():T.goto("/pages/login/index")},collectOn:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.collectStats(),n=e.data.isCollect&&!e.data.showDelayModal?"cancelFavor":"addFavor",r=e.data.isCollect?"已取消想看~":"已标记想看~储存到“我的”",t.prev=3,t.next=6,T.request().post("/maoyansh/myshow/ajax/newFavor/"+n).header("content-type","application/json").query({token:T.$user.token,sellChannel:7,wxOpenId:T.$user.openId,wxAppId:a.appid}).send({favorType:1,favorId:e.data.performanceInfo.performanceId,avatarUrl:T.getPropSafely("wxUserInfo.avatarUrl",T.$user,"")}).end().then((function(e){return e.body})).then((function(t){if(200===t.code&&t.data){if(e.data.performanceInfo.wantToSeeCount){var n=e.data.isCollect?--e.data.performanceInfo.wantToSeeCount:++e.data.performanceInfo.wantToSeeCount;e.setData({performanceInfo:o({},e.data.performanceInfo,{wantToSeeCount:n})})}e.setData({isCollect:!e.data.isCollect}),e.closeDelayModal(),e.data.showDelayModal?wx.showToast({title:"已标记想看~储存到“我的”",icon:"none"}):e.toast(r,1500)}else{if(h.LIMIT_CODE.includes(t.code)||1103===t.code)return e.closeDelayModal(),e.setData({isCollect:!0}),wx.showToast({title:"您已经标记想看了～",icon:"none"}),!1;403===t.code?T.goto("/pages/login/index"):wx.showToast({title:(e.data.isCollect?"取消":"标记")+"想看失败，请稍后再试~",icon:"none"})}})).catch((function(){throw new Error("server error")}));case 6:t.next=11;break;case 8:t.prev=8,t.t0=t.catch(3),wx.showToast({title:(e.data.isCollect?"取消":"标记")+"想看失败，请稍后再试~",icon:"none"});case 11:case"end":return t.stop()}}),t,e,[[3,8]])})))()},getPhoneNumberCollectOn:function(e){this.setMetric("getPhoneNumber",1,{type:"show-detail"}),this.getPhoneNumber(e,this.collectOn)},getPhoneNumberAndButtonReaction:function(e){var n=this;return t(regeneratorRuntime.mark((function r(){var o,i,a,s,c,u,d,l,m,h,f,p;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(o=e.detail&&e.detail.detail||{},i=o.formId,void 0===i?"":i,a=n,s=n.buttonReaction,c=s.bind(n),u=n.data,d=u.bindButtonInfo,u.btnText,l=u.btnType,m=!1,"lijiyuding"===l&&(m=d.Reserve),"lijigoupiao"!==l&&"yanchubufenquxiaoyanq"!==l||(m=d.order),"xuanzuogoupiao"!==l&&"yanchubufenquxiaoyanqseat"!==l||(m=d.seatOrder),"tixingwo"===l&&(m=d.remind),"yuyuexianfu"===l&&(m=!0),"xianfujinxing"===l&&(m=!0),"xianfujieshushijiandaiding"===l&&(m=!0),"xianqiang_nologin_nopermission"===l&&(m=!0),"xianqiangjieshu"===l&&(m=!0),h=void 0,"yuyuexianfu"!==l&&"xianfujinxing_lijigoupiao"!==l&&"xianfujinxing_lijiyuding"!==l&&"xianfujieshu_shijiandaiding_nologin"!==l&&"xianfujieshu_daiqiangzuo_login_hasPermission"!==l&&"xianfujieshu_daiqiangzuo_login_noPermission"!==l&&"xianqiangjieshu"!==l&&"xianqiang_lijiqiangzuo"!==l&&"xianqiang_yiwanchengqiangzuo"!==l&&"xianqiang_bunengqiang_youdaojishi"!==l&&"xianqiang_bunengqiang_meidaojishi"!==l&&"xianqiang_meiyoudenglu"!==l&&"xianqiangkaishiqian_login_nopermission"!==l&&"xianqiangjinxingzhong_login_nopermission"!==l||(m=!0,h="xianfuxianqiangdalei"),f=void 0,p=function(){},"tixingwo"===l&&(p=function(){var e=t(regeneratorRuntime.mark((function e(t,r,o){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r&&a.setData({numberToBeRemind:o}),a.registerRemindPhone();case 2:case"end":return e.stop()}}),e,n)})));return function(t,n,r){return e.apply(this,arguments)}}()),"lijiyuding"!==l&&"lijigoupiao"!==l&&"xuanzuogoupiao"!==l&&"xianfuxianqiangdalei"!==h&&"yanchubufenquxiaoyanq"!==l&&"yanchubufenquxiaoyanqseat"!==l||(p=function(e,t,n){f=n,c()}),n.data.canButtonReact){r.next=24;break}return r.abrupt("return");case 24:return n.setData({canButtonReact:!1}),r.prev=25,r.next=28,n.getPhoneNumber(e.detail,p,m);case 28:r.next=32;break;case 30:r.prev=30,r.t0=r.catch(25);case 32:return r.prev=32,setTimeout((function(){n.setData({canButtonReact:!0})}),2e3),n.buttonOntapStats(f),r.finish(32);case 36:case"end":return r.stop()}}),r,n,[[25,30,32,36]])})))()},toggleServiceDetail:function(){this.setData({showAnchor:this.data.showServiceDetail,showServiceDetail:!this.data.showServiceDetail})},toggleServiceDetailWithStats:function(){this.setData({showAnchor:this.data.showServiceDetail,showServiceDetail:!this.data.showServiceDetail}),this.serverTapStats()},popupDiscountDetail:function(){this.setData({showDiscountDetail:!0}),this.discountClickStats()},shutDiscountDetail:function(){this.setData({showDiscountDetail:!1})},vistPreInputComponent:function(){this.preInputClickStats(),this.selectComponent("#preInput").openFillInfo()},visitPreInput:function(){wx.navigateTo({url:"/pages/showsubs/general-info/index?id="+this.data.id})},getPhoneNumberPreInput:function(e){this.setMetric("getPhoneNumber",1,{type:"show-detail"}),this.getPhoneNumber(e,this.vistPreInputComponent)},getPhoneNumberAndGoprivilege:function(e){this.setMetric("getPhoneNumber",1,{type:"show-detail"}),this.getPhoneNumber(e,this.openPrivilege)},toast:function(e){wx.showToast({title:e,icon:"none",duration:1500})},noop:function(){},getUrlParams:function(e){for(var t={},n=new RegExp("([\\?|&])(.+?)=([^&?]*)","ig"),r=n.exec(e);r;)t[r[2]]=r[3],r=n.exec(e);return t},setBombStatus:function(e){var t=this.data.bombShowStatus;e>300?t&&this.setData({bombShowStatus:!1}):e<300&&!t&&this.setData({bombShowStatus:!0})},previewPoster:function(e){var t=this.data.performanceInfo.posterUrl;t&&wx.previewImage({current:t,urls:[t]})},getReminderPublicNumber:function(e){var t=this;T.request().get("/maoyansh/myshow/ajax/project/reserveNum/"+e).end().then((function(e){return e.body})).then((function(n){var r=n.code,o=n.data;if(200===r){if(-1==o)return void t.setData({isShowReminderPublic:!1});t.setData({reminderPublicNumber:Number(o)}),!t.data.countDownEnd&&o<=9999999&&t.data.pageShow&&setTimeout((function(){t.getReminderPublicNumber(e)}),5e3)}})).catch((function(){t.data.countDownEnd||setTimeout((function(){t.getReminderPublicNumber(e)}),5e3)}))},setReminderPublic:function(e){if(e.projectReserveVO){var t=e.projectReserveVO,n=t.isDisplay,r=t.num;this.setData({isShowReminderPublic:n,reminderPublicNumber:r,projectReserveVO:t}),n&&this.getReminderPublicNumber(e.performanceId)}},closeReminderPublicModal:function(){this.setData({isShowReminderPublicModal:!1})},openReminderPublicModal:function(){this.setData({isShowReminderPublicModal:!0})}},g,v.methods,w.methods,b.methods,{statsHandler:function(e,t){var n=this,r={detailViewStats:function(e){n.stats("b_c7t7ayby",e)},discountInformationViewStats:function(e){n.stats("b_tm9bjlny",e)},fillInfonViewStats:function(){n.stats("b_9c4oowi9")},homeViewStats:function(){n.stats("b_movie_5ybc13im_mv")},getWXPhoneNumberSuccessStats:function(){n.stats("b_93m12gk2")},getWXPhoneNumberCancelStats:function(){n.stats("b_kl9lmt17")},collectStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_ye0v08k2",performance_id:n.data.id}}),n.stats("b_ye0v08k2",{performance_id:n.data.id})},shareToFriendStats:function(){n.stats("b_imlgaynr")},drawShareModalStats:function(){n.stats("b_6nhlx8v8")},saveShareImageStats:function(){n.stats("b_tyww87ep")},couponAbtest:function(e){n.stats("view","b_movie_72anbob0_mv",e)},discountClickStats:function(e){n.setTag("movie",{c_c21utqjf:o({bid:"b_ihmrott8"},e)}),n.stats("b_ihmrott8",e)},priorBuyClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_7vy58ujb"}}),n.stats("b_7vy58ujb")},showItemClickStats:function(e){n.setTag("movie",{c_c21utqjf:o({bid:"b_tkfpmsym"},e)}),n.stats("b_tkfpmsym",e)},selectSeatBuyTickets:function(e){n.setTag("movie",{c_c21utqjf:o({bid:"b_fzzpqaym"},e)}),n.stats("b_fzzpqaym",e)},buyTicketsNowStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_b9fd4le0"}}),n.stats("b_b9fd4le0")},bookTicketsNowStatus:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_q4joxr1s"}}),n.stats("b_q4joxr1s")},remindMeSubmitStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_id5bevfv"}}),n.stats("b_id5bevfv")},onSaleRemindMeClick:function(e){n.setTag("movie",{c_c21utqjf:o({bid:"b_5gl7ntou"},e)}),n.stats("b_5gl7ntou",e)},openMapStatus:function(){n.stats("b_q9p6kdod")},openGuideStatus:function(){n.stats("b_ca515mju")},preInputClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_bnguyfls"}}),n.stats("b_bnguyfls")},seatImgViewStats:function(){n.stats("b_rl777uwl")},onVideoClick:function(){n.stats("b_h61kxudg")},videoViewStats:function(){n.stats("b_vmz6kuya")},onRecommandClick:function(e){n.setTag("movie",{c_c21utqjf:o({bid:"b_movie_ie7q7zy7_mc"},e)}),n.stats("b_movie_ie7q7zy7_mc",e)},saleRemindMeViewStats:function(){n.stats("view","b_movie_zw6v5vib_mv")},saleRemindKnowClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_6ih8jxzk_mc"}}),n.stats("b_movie_6ih8jxzk_mc")},recommandViewStats:function(){n.stats("view","b_movie_u55m2vfm_mv")},asssembleButtonClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_jqb8rera_mc"}}),n.stats("b_movie_jqb8rera_mc")},goBackClick:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_gm5fvcm4_mc"}}),n.stats("b_movie_gm5fvcm4_mc")},serverTapStats:function(e){n.stats("b_movie_0dbmwuju_mc",e)},lightViewStats:function(){n.stats("view","b_movie_t3h47x1a_mv")},musicViewStats:function(){n.stats("view","b_movie_vcwk1na8_mv")},videoListViewStats:function(){n.showNewPage?n.stats("b_movie_6id8y3ve_mv",{performance_id:n.data.id}):n.stats("view","b_movie_ro4rfzn1_mv")},videoOrPhotoClickStats:function(){n.showNewPage?n.stats("b_movie_6id8y3ve_mc",{performance_id:n.data.id}):n.stats("b_movie_maves5z5_mc")},photoMoreClickStats:function(){n.showNewPage?n.stats("b_movie_6id8y3ve_mc",{performance_id:n.data.id}):n.stats("b_movie_v4htoz7m_mc")},musicClickStats:function(){n.stats("b_movie_vcwk1na8_mc")},hotCommentView:function(e){n.stats("view","b_movie_j80bqxtc_mv",e)},commentClick:function(e){var t=e.city_id,r=e.performance_id;n.setTag("movie",{c_c21utqjf:{bid:"b_movie_j80bqxtc_mc",city_id:t,performance_id:r}}),n.stats("b_movie_j80bqxtc_mc",{city_id:t,performance_id:r})},hotCommentImgView:function(){n.stats("view","b_movie_bt2tuju0_mv")},commentImgClick:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_bt2tuju0_mc"}}),n.stats("b_movie_bt2tuju0_mc")},allCommentsView:function(){n.stats("view","b_movie_arwaxvlc_mv",{performance_id:n.data.id})},allCommentsClick:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_arwaxvlc_mc",performance_id:n.data.id}}),n.stats("b_movie_arwaxvlc_mc",{performance_id:n.data.id})},seenView:function(){n.stats("view","b_movie_n8f6lkee_mv",t)},seenClick:function(){n.stats("b_movie_n8f6lkee_mc",t)},seenEdit:function(){n.stats("b_movie_n8f6lkee_me",t)},viewCommentInHot:function(){n.stats("view","b_movie_hw3g1cae_mv",t)},postCommentInHot:function(){n.setTag("movie",{c_c21utqjf:o({bid:"b_movie_hw3g1cae_mc"},t)}),n.stats("b_movie_hw3g1cae_mc",t)},topView:function(){n.stats("view","b_movie_7973vwvx_mv",t)},showBuyInstructionViewStats:function(e){n.stats("b_movie_43e7p8c3_mv",e)},showBuyInstructionClickStats:function(e){n.setTag("movie",{c_c21utqjf:o({bid:"b_movie_43e7p8c3_mc"},e)}),n.stats("b_movie_43e7p8c3_mc",e)}}[e];if(r)try{r(t)}catch(e){}},showBuyInstructionViewStats:function(){var e=this.data.id;this.statsHandler("showBuyInstructionViewStats",{performance_id:e})},showBuyInstructionClickStats:function(){var e=this.data.id;this.statsHandler("showBuyInstructionClickStats",{performance_id:e})},discountInformation:function(){var e={performance_id:this.data.id};this.statsHandler("discountInformationViewStats",e)},fillInfon:function(){this.statsHandler("fillInfonViewStats")},getWXPhoneNumberSuccess:function(){this.statsHandler("getWXPhoneNumberSuccessStats")},getWXPhoneNumberCancel:function(){this.statsHandler("getWXPhoneNumberCancelStats")},collectStats:function(){this.statsHandler("collectStats")},shareToFriendStats:function(){this.statsHandler("shareToFriendStats")},drawShareModalStats:function(){this.statsHandler("drawShareModalStats")},saveShareImage:function(){this.statsHandler("saveShareImageStats")},discountClickStats:function(){var e={performance_id:this.data.id};this.statsHandler("discountClickStats",e)},priorBuyClickStats:function(){this.statsHandler("priorBuyClickStats")},showItemClickStats:function(){var e=this.data.selectedShowId;this.statsHandler("showItemClickStats",{selectedShowId:e})},selectSeatBuyTickets:function(){this.statsHandler("selectSeatBuyTickets")},buyTicketsNowStats:function(){this.statsHandler("buyTicketsNowStats")},bookTicketsNowStatus:function(){this.statsHandler("bookTicketsNowStatus")},remindMeSubmitStats:function(){this.statsHandler("remindMeSubmitStats")},onSaleRemindMeClick:function(e){var t=this.data,n=t.id,r=t.mistiming,o={phonenumber:e,performance_id:n,custom:{performance_id:n},time:(new Date).getTime()-r};this.statsHandler("onSaleRemindMeClick",o)},openMapStatus:function(){this.statsHandler("openMapStatus")},openGuideStatus:function(){this.statsHandler("openGuideStatus")},preInputClickStats:function(){this.statsHandler("preInputClickStats")},seatImgStats:function(){this.statsHandler("seatImgViewStats")},onVideoClick:function(){this.statsHandler("onVideoClick")},videoViewStats:function(){this.statsHandler("videoViewStats")},onRecommandClick:function(e){var t=e.detail,n=this.data.cityId;this.statsHandler("onRecommandClick",o({},t,{cityId:n}))},recommandView:function(){this.statsHandler("recommandViewStats")},asssembleButtonClickStats:function(){this.statsHandler("asssembleButtonClickStats")},toggleLightFoldMask:function(){var e=this,t=this;this.setData({detailFoldStatus:!this.data.detailFoldStatus},(function(){e.data.detailFoldStatus&&wx.pageScrollTo({selector:"#project-detail",duration:0}),setTimeout((function(){t.getComponentRect(!1)}),500)}))},toggleDetailFoldMask:function(){var e=this,t=this;this.setData({notesFoldStatus:!this.data.notesFoldStatus},(function(){e.data.notesFoldStatus&&wx.pageScrollTo({selector:"#project-notes",duration:0}),setTimeout((function(){t.getComponentRect(!1)}),500)}))},goBackClick:function(){this.statsHandler("goBackClick")},homeViewStats:function(){this.statsHandler("homeViewStats")},serverTapStats:function(){var e={performance_id:this.data.id};this.statsHandler("serverTapStats",e)},lightViewStats:function(){this.statsHandler("lightViewStats")},musicViewStats:function(){this.statsHandler("musicViewStats")},videoListViewStats:function(){this.statsHandler("videoListViewStats")},videoOrPhotoClickStats:function(){this.statsHandler("videoOrPhotoClickStats")},photoMoreClickStats:function(){this.statsHandler("photoMoreClickStats")},musicClickStats:function(){this.statsHandler("musicClickStats")},toCommentList:function(){this.statsHandler("allCommentsClick"),wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.data.performanceInfo.performanceId+"&type=list"})},toMyCommentList:function(){wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.data.performanceInfo.performanceId+"&type=myList"})},postComment:function(){var e=this;if(!this.data.isLogin)return T.login().then((function(){return e.postComment()}));if(!this.data.commentInfo.commented){var t=this.data.performanceInfo,n=t.performanceId,r=t.name,o=t.cityId;wx.navigateTo({url:"/pages/showsubs/comments/edit?projectId="+n+"&orderId=0&projectName="+r+"&cityId="+o})}},hotPostComment:function(){if(!this.data.commentInfo.commentStatus)return this.toast("本次演出暂不支持发布评论");var e=this.data,t={city_id:e.cityId,performance_id:e.performanceInfo.performanceId};this.statsHandler("postCommentInHot",t),this.postComment()},toNextComment:function(){if(!this.data.commentInfo.commentStatus)return this.toast("本次演出暂不支持发布评论");var e=this.data,t=e.id,n={city_id:e.cityId,performance_id:t};if(this.data.isLogin&&this.data.commentInfo.commented)return this.statsHandler("seenEdit",n),this.toMyCommentList();this.statsHandler("seenClick",n),this.postComment()},closePoolShowListModal:function(){this.setData({showListModal:!1})},setTabList:function(){var e=[{id:"project-detail",name:"介绍"},{id:"project-notes",name:"须知"},{id:"project-recommend",name:"推荐"}];if(this.data.showProjectComment){if(this.data.showNewPage)return void this.setData({tabList:[{id:"project-detail",name:"介绍"},{id:"project-comment",name:"评价"},{id:"project-notes",name:"须知"},{id:"project-recommend",name:"推荐"}]});e.unshift({id:"project-comment",name:"评价"})}this.data.showCoupon&&!this.data.showNewPage&&e.unshift({id:"project-discount",name:"优惠"}),this.setData({tabList:e})},ABtestReport:function(e){if(e){var t=e.personalizedRec,n=2===e.recStrategy?1:0,r=2===t?1:0;this.stats("view","b_movie_usyyk9ev_mv",{type:r,abtest:n})}},showLoading:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;wx.nextTick((function(){var n=e.selectComponent("#my-loading");n&&n.showLoading(t)}))},hideLoading:function(){var e=this;wx.nextTick((function(){var t=e.selectComponent("#my-loading");t&&t.hideLoading()}))},showDetailPv:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r,o,i,a,s,c,u,d,m,h,f,p,g;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.options,r=n.utm_source,o=void 0===r?"":r,i=n.id,(o=o||"").startsWith("MYYCTF")){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,T.uuidV2();case 6:a=(0,l.formatDate)(new Date,"yyyy-MM-dd hh:mm:ss"),s=T.$uuidV2,c=T.$location.city||{id:10,nm:"上海"},u=c.id,7,d=T.$user||{},m=d.userId,h=d.mobile,f=e.val_cid,p=T.appName,g={visitTime:a,unionId:s,cityId:u,utmSource:o,sellChannel:7,appName:p,projectId:+i,userId:m,mobile:h,cid:f,bid:"",orderId:0},T.request().post("/maoyansh/myshow/ajax/ad/stat/save").header({"content-type":"application/json"}).send(g).end();case 15:case"end":return t.stop()}}),t,e)})))()},setSharerTag:function(){var e=this.options,t=e.utm_source,n=void 0===t?"":t,r=e.suid;n=n||"",!r&&n&&n.startsWith("userid")&&(r=n.replace("userid","")||"0"),r&&this.setTag("movie",{show_sharer_userid:r})},tangramActivityReport:function(e){var t=e||{},n=t.tangramActivityId,r=t.participateId;r&&n&&setTimeout((function(){T.request().post("/maoyansh/myshow/ajax/share/shareCardRecord").header({"content-type":"application/json"}).send({activityId:n,participateId:r}).end().then((function(e){}))}),0)},componentReport:function(e){var t=e.detail,n=void 0===t?{}:t;this.reportError(o({projectId:this.performanceId},n))}}))}();
},{isPage:true,isComponent:true,currentFile:'pages/show/detail/index.js'});require("pages/show/detail/index.js");$gwx16_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_66 || [];
function gz$gwx16_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_66=true;
var x=['./pages/show/detail/license-info-page/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_66_1()
var bSY=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
bSY.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/license-info-page/index.wxml'] = [$gwx16_XC_66, './pages/show/detail/license-info-page/index.wxml'];else __wxAppCode__['pages/show/detail/license-info-page/index.wxml'] = $gwx16_XC_66( './pages/show/detail/license-info-page/index.wxml' );
	;__wxRoute = "pages/show/detail/license-info-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/license-info-page/index.js";define("pages/show/detail/license-info-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},e=getApp();e.MoviePage({data:{cutomer:{}},onLoad:function(t){var e=t.id;this.getInfo(e)},getInfo:function(n){var r=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(o,a){try{var u=e[o](a),c=u.value}catch(t){return void n(t)}if(!u.done)return Promise.resolve(c).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(c)}("next")}))}}(regeneratorRuntime.mark((function o(){return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:try{e.request().get("/my/odea/publicity/detail?projectId="+n).host("myodea").query({token:e.$user.token,sellChannel:7}).header("content-type","application/json").allowErrObj().end().then((function(t){return t.body})).then((function(e){var n=e.success,o=e.data;n&&r.setData({cutomer:t({},o)})}))}catch(t){}case 1:case"end":return o.stop()}}),o,r)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/show/detail/license-info-page/index.js'});require("pages/show/detail/license-info-page/index.js");$gwx16_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_67 || [];
function gz$gwx16_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ticket-strategy-page'])
Z([[7],[3,'steps']])
Z([3,'content'])
Z([3,'item'])
Z([[7],[3,'stepsArray']])
Z([3,'index'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'remind']],[[6],[[7],[3,'steps']],[3,'remind']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'address']],[[6],[[7],[3,'steps']],[3,'address']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'completed']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'projectBuyerVO']],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'related']],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'completed']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'realname']],[[6],[[7],[3,'steps']],[3,'realname']]])
Z([[7],[3,'maxBuyLimitPerUser']])
Z([[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'related']])
Z(z[5])
Z([[2,'&&'],[[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'related']],[[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'completed']]])
Z([3,'handleSubscribe'])
Z([[7],[3,'phone']])
Z([[7],[3,'projectId']])
Z([[7],[3,'showSubscribe']])
Z([[7],[3,'realnameVisible']])
Z([3,'selectRealname'])
Z([3,'popupVisible'])
Z([1,1])
Z(z[12])
Z(z[18])
Z([[7],[3,'addressVisible']])
Z([3,'selectAddress'])
Z(z[22])
Z([1,2])
Z(z[18])
Z([[7],[3,'buyerInfoVisible']])
Z([3,'selectBuyerInfo'])
Z(z[22])
Z([1,3])
Z(z[18])
Z([[2,'&&'],[[7],[3,'steps']],[[7],[3,'openCommunityGuide']]])
Z([[7],[3,'showBackButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_67=true;
var x=['./pages/show/detail/ticket-strategy/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_67_1()
var xUY=e_[x[0]].j
var oVY=_n('view')
_rz(z,oVY,'class',0,e,s,gg)
var fWY=_v()
_(oVY,fWY)
if(_oz(z,1,e,s,gg)){fWY.wxVkey=1
var oZY=_n('view')
_rz(z,oZY,'class',2,e,s,gg)
var a4Y=_v()
_(oZY,a4Y)
var t5Y=function(b7Y,e6Y,o8Y,gg){
var o0Y=_v()
_(o8Y,o0Y)
if(_oz(z,6,b7Y,e6Y,gg)){o0Y.wxVkey=1
}
var fAZ=_v()
_(o8Y,fAZ)
if(_oz(z,7,b7Y,e6Y,gg)){fAZ.wxVkey=1
var oDZ=_v()
_(fAZ,oDZ)
if(_oz(z,8,b7Y,e6Y,gg)){oDZ.wxVkey=1
}
oDZ.wxXCkey=1
}
var cBZ=_v()
_(o8Y,cBZ)
if(_oz(z,9,b7Y,e6Y,gg)){cBZ.wxVkey=1
var cEZ=_v()
_(cBZ,cEZ)
if(_oz(z,10,b7Y,e6Y,gg)){cEZ.wxVkey=1
}
cEZ.wxXCkey=1
}
var hCZ=_v()
_(o8Y,hCZ)
if(_oz(z,11,b7Y,e6Y,gg)){hCZ.wxVkey=1
var oFZ=_v()
_(hCZ,oFZ)
if(_oz(z,12,b7Y,e6Y,gg)){oFZ.wxVkey=1
var lGZ=_v()
_(oFZ,lGZ)
var aHZ=function(eJZ,tIZ,bKZ,gg){
var xMZ=_v()
_(bKZ,xMZ)
if(_oz(z,15,eJZ,tIZ,gg)){xMZ.wxVkey=1
}
xMZ.wxXCkey=1
return bKZ
}
lGZ.wxXCkey=2
_2z(z,13,aHZ,b7Y,e6Y,gg,lGZ,'item','index','index')
}
oFZ.wxXCkey=1
}
o0Y.wxXCkey=1
fAZ.wxXCkey=1
cBZ.wxXCkey=1
hCZ.wxXCkey=1
return o8Y
}
a4Y.wxXCkey=2
_2z(z,4,t5Y,e,s,gg,a4Y,'item','index','index')
var oNZ=_mz(z,'remind-modal',['bind:closeRemind',16,'mobile',1,'performanceId',2,'show',3],[],e,s,gg)
_(oZY,oNZ)
var c1Y=_v()
_(oZY,c1Y)
if(_oz(z,20,e,s,gg)){c1Y.wxVkey=1
var fOZ=_mz(z,'popup-realname',['bind:on-selectRealname',21,'bind:on-visible',1,'data-index',2,'maxCheckNumber',3,'projectId',4],[],e,s,gg)
_(c1Y,fOZ)
}
var o2Y=_v()
_(oZY,o2Y)
if(_oz(z,26,e,s,gg)){o2Y.wxVkey=1
var cPZ=_mz(z,'popup-address',['bind:on-selectAddr',27,'bind:on-visible',1,'data-index',2,'projectId',3],[],e,s,gg)
_(o2Y,cPZ)
}
var l3Y=_v()
_(oZY,l3Y)
if(_oz(z,31,e,s,gg)){l3Y.wxVkey=1
var hQZ=_mz(z,'popup-buyer-info',['bind:on-selectBuyerInfo',32,'bind:on-visible',1,'data-index',2,'projectId',3],[],e,s,gg)
_(l3Y,hQZ)
}
c1Y.wxXCkey=1
c1Y.wxXCkey=3
o2Y.wxXCkey=1
o2Y.wxXCkey=3
l3Y.wxXCkey=1
l3Y.wxXCkey=3
_(fWY,oZY)
}
var cXY=_v()
_(oVY,cXY)
if(_oz(z,36,e,s,gg)){cXY.wxVkey=1
}
var hYY=_v()
_(oVY,hYY)
if(_oz(z,37,e,s,gg)){hYY.wxVkey=1
}
fWY.wxXCkey=1
fWY.wxXCkey=3
cXY.wxXCkey=1
hYY.wxXCkey=1
_(r,oVY)
_ic(x[1],e_,x[0],e,s,r,gg);
xUY.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/ticket-strategy/index.wxml'] = [$gwx16_XC_67, './pages/show/detail/ticket-strategy/index.wxml'];else __wxAppCode__['pages/show/detail/ticket-strategy/index.wxml'] = $gwx16_XC_67( './pages/show/detail/ticket-strategy/index.wxml' );
	;__wxRoute = "pages/show/detail/ticket-strategy/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/ticket-strategy/index.js";define("pages/show/detail/ticket-strategy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,i){try{var o=t[a](i),s=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}var t=getApp(),n=0,r=1,a=2,i=3;t.MoviePage({val_cid:"c_movie_1pq5rthm",data:{projectId:"",steps:null,stepsArray:[],phone:"",showSubscribe:!1,addressVisible:!1,realnameVisible:!1,buyerInfoVisible:!1,idTypeMap:{1:"身份证",2:"护照",3:"港澳居民来往内地通行证",4:"台湾居民来往大陆通行证",6:"外国人永久居留身份证",7:"港澳台居民居住证"},needPreTicket:0,modelStyle:0,maxBuyLimitPerUser:0,showBackButton:!1,projectIdList:null,isNew:!1,openCommunityGuide:!0,isGreatShow:!1},onLoad:function(e){this.options=e,this.setData({projectId:e.projectId,needPreTicket:Number(e.needPreTicket),modelStyle:Number(e.modelStyle),isNew:JSON.parse(e.isNew||this.data.isNew),isGreatShow:["1","2","10","12","17"].includes(e.categoryId)}),t.store.set("routeFrom","ticket-strategy"),t.store.set("detailPageShouldReload",!0)},onShow:function(){this.getPrefillInfo(this.options.projectId)},getLionConfig:function(){var n=this;return e(regeneratorRuntime.mark((function e(){var r,a,i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!n.data.projectIdList){e.next=2;break}return e.abrupt("return");case 2:return e.prev=2,e.next=5,t.request().get("/maoyansh/myshow/ajax/config/maoyan-show-m-web.frontEnd.config.alreadyOpenSaleRemindProjectList").host().end().then((function(e){return e.body}));case 5:r=e.sent,a=r.data,(i=JSON.parse(a||""))&&n.setData({projectIdList:i.projectIdList||[],openCommunityGuide:i.openCommunityGuide}),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(2);case 13:case"end":return e.stop()}}),e,n,[[2,11]])})))()},getPrefillInfo:function(n){var r=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getLionConfig();case 2:t.request().get("/maoyansh/myshow/ajax/prefill/performance/"+n).header("content-type","application/json").end().then((function(e){return e.body})).then((function(e){var t=e.code,a=e.data,i=e.msg;if(200===t){a.remind||setTimeout((function(){r.reportError({message:"抢票攻略页面-预填信息查询",error:{response:e,options:r.options}})}),1e3);var o=0;if(a.realname){var s=a.realname,c=s.certificates,d=s.related;d&&d.forEach((function(e){e.idName=r.data.idTypeMap[e.idType]})),c&&(a.realname.idTypeNames=c.map((function(e){return r.data.idTypeMap[e]})).join("、")),o=r.data.projectIdList&&r.data.projectIdList.includes(+(n||0))?Math.min(10,a.realname.maxBuyLimitPerUser):Math.min(10,a.realname.maxBuyLimitPerOrder)}var u=["remind","address","projectBuyerVO","realname"].filter((function(e){return a[e]})),m=u.every((function(e){return a[e].completed}));r.setData({steps:a,stepsArray:u,maxBuyLimitPerUser:o,showBackButton:m}),r.statsHandler(a,n)}else r.toast(i)}));case 3:case"end":return e.stop()}}),e,r)})))()},statsHandler:function(e,t){e.realname&&this.stats("b_movie_sbtypb7k_mv",{performance_id:t}),e.address&&this.stats("b_movie_b4g6migp_mv",{performance_id:t}),e.projectBuyerVO&&this.stats("view","b_movie_hnkugbhy_mv",{custom:{performance_id:t}}),["remind","realname","address","projectBuyerVO"].every((function(t){return e[t]&&!1!==e[t].completed}))&&this.stats("b_movie_zjv2v1nk_mv",{performance_id:t})},popupVisible:function(e){var o=e.currentTarget.dataset,s=o.index,c=o.completed,d=this.data,u=d.realnameVisible,m=d.addressVisible,p=d.buyerInfoVisible,l=d.projectId,f=d.modelStyle,h=d.isNew;if(s===n){if(this.data.needPreTicket){var v=h?"/pages/showsubs/pre-ticket/v2/index?id="+l+"&modelStyle="+f:"/pages/showsubs/pre-ticket/index?id="+l+"&modelStyle="+f+"&isNewPage=false";return void t.goto(v)}!1===c?this.remind():this.toast("已预约，请耐心等候")}else s===r?(this.setData({realnameVisible:!u}),c&&(this.setTag("movie",{c_c21utqjf:{bid:"b_movie_sbtypb7k_mc",performance_id:l}}),this.stats("b_movie_sbtypb7k_mc",{performance_id:l}))):s===a?(this.setData({addressVisible:!m}),c&&(this.setTag("movie",{c_c21utqjf:{bid:"b_movie_b4g6migp_mc",performance_id:l}}),this.stats("b_movie_b4g6migp_mc",{performance_id:l}))):s===i&&(this.setData({buyerInfoVisible:!p}),c&&(this.setTag("movie",{c_c21utqjf:{bid:"b_movie_hnkugbhy_mc",performance_id:l}}),this.stats("b_movie_hnkugbhy_mc",{custom:{performance_id:l}})))},remind:function(){var n=this;return e(regeneratorRuntime.mark((function e(){var r,a,i,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=n.data.projectId,e.next=3,n.requestSubscribeMessage({tplKey:"show_sale_remind",biz:"show",isShowGuide:!1}).catch((function(e){return e}));case 3:if((a=e.sent)&&a.success&&a.allAccept){e.next=7;break}return wx.showToast({title:"预约失败，请在右上角-设置-订阅消息中选择接收",icon:"none",duration:5e3}),e.abrupt("return");case 7:i=n.data.isNew?"/my/odea/project/detail/reserveReminder":"/maoyansh/myshow/ajax/messagepush/save",o=n.data.isNew?JSON.stringify({projectId:r,avatarUrl:t.getPropSafely("wxUserInfo.avatarUrl",t.$user,""),channelExtendInfo:{weiXinChannle:{openId:t.$user.openId}}}):JSON.stringify({performanceId:r,openId:t.$user.openId,avatarUrl:t.getPropSafely("wxUserInfo.avatarUrl",t.$user,"")}),t.request().post(i).host("myodea").allowErrObj().header("content-type","application/json").send(o).end().then((function(e){return e.body})).then((function(e){var a=e.code,i=e.msg,o=e.data,s=e.error,c=e.success;n.data.isNew?c?(wx.showToast({title:"预约成功，将在开抢前5分钟提醒您，请留意服务通知",icon:"none",duration:3e3}),n.getPrefillInfo(r)):s&&1007===s.code?(setTimeout((function(){wx.showToast({icon:"none",title:"项目已开售",duration:2e3})}),500),setTimeout((function(){t.store.set("detailPageShouldReload",!0),wx.navigateBack({})}),2e3)):wx.showToast({title:s&&s.message||"",icon:"none",duration:3e3}):200===a||!0===o?(wx.showToast({title:"预约成功，将在开抢前5分钟提醒您，请留意服务通知",icon:"none",duration:3e3}),n.getPrefillInfo(r)):wx.showToast({title:i,icon:"none",duration:3e3})}));case 10:case"end":return e.stop()}}),e,n)})))()},onBack:function(){wx.navigateBack({})},handleSubscribe:function(){var e=this.data,t=e.showSubscribe,n=e.projectId;this.setData({showSubscribe:!t}),this.getPrefillInfo(n)},selectRealname:function(e){var n=this,r=e.detail,a=this.data.projectId;t.request().post("/maoyansh/myshow/ajax/prefill/realName/saveRelation").header("content-type","application/json").send({projectId:a,relatedIdList:r.map((function(e){return e.id}))}).end().then((function(e){return e.body})).then((function(e){var t=e.code,r=e.msg;200===t?(n.toast("关联成功"),n.getPrefillInfo(a)):n.toast(r)}))},selectAddress:function(e){var n=this,r=e.detail,a=this.data.projectId,i=r?r.recipientAddressId:"";t.request().post("/maoyansh/myshow/ajax/prefill/address/saveRelation").header("content-type","application/json").send({projectId:a,relatedId:i}).end().then((function(e){return e.body})).then((function(e){var t=e.code,r=e.msg;200===t?(n.toast("关联成功"),n.getPrefillInfo(a)):n.toast(r)}))},selectBuyerInfo:function(e){var n=this,r=e.detail,a=this.data.projectId,i=r.map((function(e){return e.id}));t.request().post("/maoyansh/myshow/ajax/prefill/ticketBuyer/saveRelation").header("content-type","application/json").send({projectId:a,relatedId:i.length?i[0]:""}).end().then((function(e){return e.body})).then((function(e){var t=e.code,r=e.msg;200===t?n.getPrefillInfo(a):n.toast(r)}))},jumpToUrlPage:function(){var e=this.data,n=e.isGreatShow,r=e.projectId,a=n?"b_movie_nga0mb3c_mc":"b_movie_lrdw13vl_mc",i=n?"/pages/visual/index?tangramId=visual_1715329878531_1720602520569":"/pages/visual/index?tangramId=visual_1715329878531_1720602067388";this.stats(a,{custom:{performance_id:r}}),t.goto(i)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/show/detail/ticket-strategy/index.js'});require("pages/show/detail/ticket-strategy/index.js");$gwx16_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_68 || [];
function gz$gwx16_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show-detail-height'])
Z([[7],[3,'navigationBtns']])
Z(z[1])
Z([[7],[3,'customStyle']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationBgColor']])
Z([[7],[3,'navigationText']])
Z([[7],[3,'isShowReminderPublicModal']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'performanceInfo']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'handleClickCategoryNewPage'])
Z([a,[3,'new_detail_page '],[[2,'?:'],[[7],[3,'isShowNewPageByCategory']],[1,'is-category'],[1,'']]])
Z([3,'scroll-view'])
Z([1,true])
Z([3,'closeShareModal'])
Z([3,'drawShareModal'])
Z([3,'saveShareImage'])
Z([3,'componentReport'])
Z([[7],[3,'performanceInfo']])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[7],[3,'showFlag']])
Z([[7],[3,'isShowNewPageByCategory']])
Z([[7],[3,'showNameToolTips']])
Z([a,[3,'base-info-category__inner '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'showCoupon']],[1,'has-discount'],[1,'']]])
Z([3,'handleHideToolTip'])
Z([3,'handleShowToolTip'])
Z([3,'seatImgStats'])
Z([3,'popupDiscountDetail'])
Z([3,'category-basic-info'])
Z([[7],[3,'performanceDuration']])
Z(z[17])
Z(z[21])
Z([[7],[3,'showCoupon']])
Z([3,'discountInformation'])
Z(z[26])
Z([[6],[[7],[3,'performanceInfo']],[3,'promotionFloorTitles']])
Z([[7],[3,'promotional']])
Z([[6],[[7],[3,'performanceInfo']],[3,'address']])
Z([[6],[[7],[3,'performanceInfo']],[3,'cityName']])
Z([[7],[3,'journeyGuide']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lat']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lng']])
Z(z[18])
Z([[6],[[7],[3,'performanceInfo']],[3,'shopName']])
Z([[7],[3,'isShowServiceTitleBar']])
Z(z[43])
Z([3,'toggleServiceDetailWithStats'])
Z(z[18])
Z([[6],[[7],[3,'performanceInfo']],[3,'serviceTitleList']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]],[[2,'&&'],[[7],[3,'isPrivilege']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'||'],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,1]],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,2]]]])
Z([3,'openPrivilegePreSale'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'validateResult']])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,1]])
Z(z[12])
Z([[6],[[7],[3,'performanceInfo']],[3,'modelStyle']])
Z(z[52])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'saleRemindVO']],[3,'needPreSelect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'prefillCompleted']])
Z(z[18])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,2]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([3,'postComment'])
Z([3,'toMyCommentList'])
Z([[7],[3,'commentInfo']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]],[[4],[[5]]]])
Z([[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]]]])
Z(z[18])
Z([[6],[[7],[3,'commentInfo']],[3,'score']])
Z([[6],[[7],[3,'commentInfo']],[3,'tabCounts']])
Z([[6],[[7],[3,'performanceInfo']],[3,'wantToSeeCount']])
Z([3,'ensureLoginAndOnCollect'])
Z([[7],[3,'isCollect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'userAvatarList']])
Z(z[70])
Z([[2,'>'],[[6],[[7],[3,'dateCardList']],[3,'length']],[1,0]])
Z([[7],[3,'dateCardList']])
Z([[7],[3,'hasMore']])
Z([[7],[3,'isDegradeCalPrice']])
Z(z[54])
Z(z[18])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[[6],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[3,'groupBuyVOList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[3,'groupBuyVOList']],[3,'length']],[1,0]]])
Z([3,'getGroupBuy'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[3,'groupBuyVOList']])
Z(z[18])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'projectServing']]])
Z([[2,'&&'],[[7],[3,'projectHandleVO']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]]]])
Z([3,'detail-notice'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]])
Z([3,'detail-notice-content'])
Z([[7],[3,'projectHandleVO']])
Z([3,'handleChangeActive'])
Z([[7],[3,'indexTabFixedTop']])
Z([3,'index-tab'])
Z(z[11])
Z([[7],[3,'tabList']])
Z([a,[3,'fold-tip detail '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'mb8'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isNeedMoreInDetail']],[[2,'?:'],[[7],[3,'detailFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-detail'])
Z(z[103])
Z([[7],[3,'isShowBrightPoint']])
Z([3,'onComponentReady'])
Z([3,'lightViewStats'])
Z([[7],[3,'brightName']])
Z([[6],[[7],[3,'componentIds']],[3,'light']])
Z([[7],[3,'brightPointList']])
Z([[7],[3,'isShowWonderFul']])
Z([3,'goToPhoto'])
Z([3,'goToVideo'])
Z([3,'videoOrPhotoClickStats'])
Z(z[106])
Z([3,'videoListViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'vedio']])
Z([[7],[3,'isAntiShake']])
Z([[7],[3,'photoNum']])
Z([[7],[3,'photoStageList']])
Z([[7],[3,'videoList']])
Z([[7],[3,'videoStageName']])
Z([[7],[3,'isShowMusicListComponent']])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorAvatar']])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorName']])
Z([3,'goToMusic'])
Z(z[106])
Z([3,'musicViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'music']])
Z([[7],[3,'musicList']])
Z([[7],[3,'isShowDetailComponent']])
Z(z[106])
Z([[6],[[7],[3,'componentIds']],[3,'detail']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'detail']]])
Z([[7],[3,'richText']])
Z(z[12])
Z([3,'演出详情'])
Z([[7],[3,'isNeedMoreInDetail']])
Z([3,'toggleLightFoldMask'])
Z([[7],[3,'detailFoldStatus']])
Z(z[18])
Z(z[12])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'queryComments']]],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]])
Z([[6],[[7],[3,'componentIds']],[3,'comment']])
Z([3,'project-comment'])
Z(z[145])
Z(z[143])
Z([3,'comments-wrapper category'])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([[6],[[7],[3,'commentInfo']],[3,'hotCommentLists']])
Z([3,'index'])
Z([[7],[3,'statsHandler']])
Z([[7],[3,'item']])
Z(z[12])
Z([a,[3,'fold-tip '],[[2,'?:'],[[2,'&&'],[[7],[3,'isNeedMoreInNotes']],[[2,'!'],[[7],[3,'isShowNewNotes']]]],[[2,'?:'],[[7],[3,'notesFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-notes'])
Z(z[156])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[7],[3,'isShowNewNotes']]])
Z(z[106])
Z([3,'showBuyInstructionClickStats'])
Z([3,'showBuyInstructionViewStats'])
Z([[2,'?:'],[[7],[3,'isShowRecommand']],[1,'marginBottom10'],[1,'']])
Z([[7],[3,'newNotesList']])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z(z[106])
Z([[6],[[7],[3,'componentIds']],[3,'ticketNotes']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'ticketNotes']]])
Z(z[135])
Z([3,'购票须知'])
Z([[2,'&&'],[[7],[3,'isNeedMoreInNotes']],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z([3,'toggleDetailFoldMask'])
Z([[7],[3,'notesFoldStatus']])
Z(z[18])
Z([1,false])
Z([3,'project-recommend'])
Z(z[175])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[2,'!'],[[7],[3,'isDegradeDerivation']]]])
Z([[9],[[8],'projectId',[[6],[[7],[3,'performanceInfo']],[3,'performanceId']]],[[8],'venueId',[[6],[[7],[3,'performanceInfo']],[3,'shopId']]]])
Z([[2,'||'],[[6],[[7],[3,'performanceInfo']],[3,'shortName']],[1,'']])
Z(z[42])
Z([[7],[3,'isShowRecommand']])
Z([3,'onRecommandClick'])
Z(z[106])
Z([3,'recommandView'])
Z([[6],[[7],[3,'componentIds']],[3,'recommand']])
Z([[7],[3,'recommandList']])
Z([[7],[3,'recommandRedir']])
Z([[2,'!'],[[7],[3,'isShowRecommand']]])
Z([[2,'!'],[[7],[3,'isShowNewPageByCategory']]])
Z([3,'baseInfoCon'])
Z(z[25])
Z(z[26])
Z(z[17])
Z(z[31])
Z(z[32])
Z(z[26])
Z(z[35])
Z([3,'buttonReaction'])
Z([[7],[3,'canShowTimeClick']])
Z(z[50])
Z(z[28])
Z(z[18])
Z([[6],[[7],[3,'performanceInfo']],[3,'showTimeRange']])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[18])
Z(z[42])
Z(z[43])
Z(z[45])
Z(z[18])
Z(z[47])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[85])
Z(z[18])
Z(z[59])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[51])
Z(z[52])
Z([[6],[[7],[3,'performanceInfo']],[3,'categoryId']])
Z(z[12])
Z(z[54])
Z(z[52])
Z(z[56])
Z(z[57])
Z(z[18])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[18])
Z(z[68])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[72])
Z(z[73])
Z(z[70])
Z(z[88])
Z(z[89])
Z(z[90])
Z(z[91])
Z(z[92])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[96])
Z([[2,'!'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]]])
Z([3,'fbfg-content'])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,7]])
Z([[6],[[7],[3,'performanceInfo']],[3,'needPreInput']])
Z([3,'goToLogin'])
Z([3,'login-button-class'])
Z([3,'b_diuse2s1'])
Z(z[50])
Z([3,'getPhoneNumber'])
Z([3,'visitPreInput'])
Z([[2,'!'],[[7],[3,'userPhoneNumber']]])
Z([3,'other'])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,8]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,10]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z(z[87])
Z(z[98])
Z(z[99])
Z(z[11])
Z(z[101])
Z([a,z[102][1],z[102][2],z[102][3],z[102][4]])
Z(z[103])
Z(z[103])
Z(z[105])
Z(z[106])
Z(z[107])
Z(z[108])
Z(z[109])
Z(z[110])
Z(z[111])
Z(z[112])
Z(z[113])
Z(z[114])
Z(z[106])
Z(z[116])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[106])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[131])
Z(z[106])
Z(z[133])
Z(z[134])
Z(z[135])
Z(z[12])
Z(z[137])
Z(z[138])
Z(z[139])
Z(z[140])
Z(z[18])
Z(z[12])
Z(z[143])
Z(z[144])
Z(z[145])
Z(z[145])
Z(z[143])
Z([3,'comments-wrapper'])
Z(z[149])
Z(z[150])
Z(z[152])
Z(z[153])
Z([a,[3,'c-'],[[7],[3,'index']]])
Z(z[12])
Z([a,z[155][1],z[155][2]])
Z(z[156])
Z(z[156])
Z(z[158])
Z(z[106])
Z(z[160])
Z(z[161])
Z(z[162])
Z(z[163])
Z(z[164])
Z(z[106])
Z(z[166])
Z(z[167])
Z(z[135])
Z(z[169])
Z(z[170])
Z(z[171])
Z(z[172])
Z(z[18])
Z(z[174])
Z(z[175])
Z(z[175])
Z(z[177])
Z(z[178])
Z(z[179])
Z(z[42])
Z(z[181])
Z(z[182])
Z(z[106])
Z(z[184])
Z(z[185])
Z(z[186])
Z(z[187])
Z(z[188])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[2,'||'],[[2,'!'],[[7],[3,'isDegradePopup']]],[[6],[[7],[3,'performanceInfo']],[3,'needRealNameView']]]])
Z([[7],[3,'isDegradePopup']])
Z([[6],[[7],[3,'performanceInfo']],[3,'needRealNameView']])
Z(z[18])
Z([[7],[3,'showListModal']])
Z([3,'closePoolShowListModal'])
Z([[6],[[7],[3,'performanceInfo']],[3,'earlyOnSaleDay']])
Z(z[18])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowBuyButton']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'onsale-end-button-bottom-container'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[2,'==='],[[7],[3,'saleStatus']],[1,8]]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]],[[2,'==='],[[7],[3,'saleStatus']],[1,10]]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z([3,'bomb-bottom'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[6],[[7],[3,'firstBuyTimeInfo']],[3,'onSaleTime']]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'firstBuyTimeInfo']])
Z([[7],[3,'currentTime']])
Z([3,'bomb'])
Z([[7],[3,'mistiming']])
Z([[7],[3,'saleStatus']])
Z([[7],[3,'bombShowStatus']])
Z([[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,7]]])
Z(z[377])
Z([[6],[[7],[3,'projectReserveVO']],[3,'copywriter']])
Z([[7],[3,'reminderPublicNumber']])
Z(z[382])
Z([[2,'&&'],[[2,'==='],[[7],[3,'btnType']],[1,'xianqiang_bunengqiang_youdaojishi']],[[6],[[7],[3,'firstGetTimeInfo']],[3,'onSaleTime']]])
Z([[7],[3,'firstGetTimeInfo']])
Z(z[378])
Z(z[379])
Z(z[380])
Z([3,'firstGet'])
Z(z[381])
Z(z[382])
Z(z[375])
Z([[2,'&&'],[[7],[3,'isFans']],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z([3,'changePrivilegeStatus'])
Z([[7],[3,'countDownEnd']])
Z([[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'privilegeActivityVo']],[3,'startTime']])
Z([[7],[3,'hasChangeStatus']])
Z([[7],[3,'isNeedOnSaleRemind']])
Z([[7],[3,'isNeedShowCountDownComponent']])
Z(z[380])
Z(z[378])
Z([[6],[[7],[3,'beforeSaleStatus']],[3,'projectOnSaleTime']])
Z(z[18])
Z([[6],[[7],[3,'performanceInfo']],[3,'privilegeActivityVo']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'beforeSaleStatus']],[3,'onSaleTime']]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'beforeSaleStatus']])
Z([3,'handleShowCountDown'])
Z(z[378])
Z(z[379])
Z(z[399])
Z(z[380])
Z(z[381])
Z(z[382])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[411])
Z(z[385])
Z(z[386])
Z(z[382])
Z([3,'buy-btn-wrapper'])
Z(z[71])
Z(z[72])
Z(z[374])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z([3,'getPhoneNumberAndButtonReaction'])
Z([3,'normalButtonReaction'])
Z(z[268])
Z(z[269])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,2]]],[[2,'==='],[[7],[3,'saleStatus']],[1,3]]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]],[[2,'==='],[[7],[3,'saleStatus']],[1,5]]],[[2,'==='],[[7],[3,'saleStatus']],[1,15]]],[[2,'==='],[[7],[3,'saleStatus']],[1,16]]],[[2,'==='],[[7],[3,'saleStatus']],[1,17]]])
Z([[7],[3,'isActivity']])
Z([3,'right'])
Z([[2,'==='],[[7],[3,'priorBuyStatus']],[1,1]])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z([3,'prior-button-container'])
Z([3,'login'])
Z([3,'getPhoneNumberAndPriorBuy'])
Z([3,'priorBuy'])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[269])
Z(z[444])
Z([3,'getPhoneUi'])
Z(z[444])
Z([3,'normalUi'])
Z([[2,'==='],[[7],[3,'isAssemble']],[1,1]])
Z([3,'assembleButtonHandler'])
Z([[6],[[7],[3,'assembleInfo']],[3,'discount']])
Z([3,'left'])
Z([[2,'==='],[[7],[3,'btnType']],[1,'lijiyuding']])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z(z[432])
Z(z[433])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[269])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'lijigoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanq']]])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z(z[432])
Z(z[433])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[269])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'xuanzuogoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanqseat']]])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z(z[438])
Z(z[432])
Z(z[433])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[269])
Z([[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']])
Z([[7],[3,'isNeedRemindWithPriceModal']])
Z([3,'showOnSaleRemindModalWithPriceTags'])
Z([[7],[3,'btnText']])
Z([[2,'&&'],[[7],[3,'isNeedShowCountDownComponent']],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'onSaleTimeInfo']])
Z([[2,'!'],[[7],[3,'bombShowStatus']]])
Z(z[262])
Z(z[263])
Z(z[50])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[445])
Z(z[432])
Z(z[433])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[269])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[451])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[453])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangkaishou']])
Z([3,'presaleOnsaleTips'])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangyushou']])
Z(z[516])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z([[2,'!'],[[7],[3,'isActivity']]])
Z([3,'onsale-end-button-contain'])
Z(z[458])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z(z[432])
Z(z[433])
Z(z[465])
Z(z[269])
Z(z[467])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z(z[432])
Z(z[433])
Z(z[474])
Z(z[269])
Z(z[476])
Z(z[262])
Z(z[263])
Z(z[264])
Z(z[50])
Z(z[432])
Z(z[433])
Z(z[484])
Z(z[269])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']],[[2,'==='],[[7],[3,'btnType']],[1,'yuyuepiaodang']]])
Z([3,'remind-noprior-container'])
Z(z[487])
Z(z[488])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[262])
Z(z[263])
Z(z[50])
Z(z[438])
Z([3,'willsell-remind-btn'])
Z(z[445])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[432])
Z(z[433])
Z(z[503])
Z(z[269])
Z(z[568])
Z(z[451])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[568])
Z(z[453])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[515])
Z(z[516])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z(z[521])
Z(z[516])
Z(z[489])
Z(z[490])
Z(z[491])
Z(z[492])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,6]],[[2,'==='],[[7],[3,'saleStatus']],[1,14]]])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,13]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPageLoading']]],[[2,'!'],[[2,'!'],[[7],[3,'isLoadingPageError']]]]])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'expired']])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'crowded']])
Z([3,'https://obj.pipi.cn/festatic/common/image/7dc06bb45380a660620025d9bca53aa6.png'])
Z([[2,'&&'],[[7],[3,'isShowHome']],[[7],[3,'isDisplayHome']]])
Z([3,'goBackClick'])
Z([3,'homeViewStats'])
Z([3,'closeOnSaleRemindModal'])
Z([[7],[3,'isShowReminderPublic']])
Z([[7],[3,'previousSuccessRemindNumber']])
Z([[7],[3,'showSalRemindModal']])
Z([3,'closeOnSaleRemindModalWithPriceTags'])
Z([3,'onSaleRemindModalWithPriceTagsInputChange'])
Z([3,'onPriceTagsSelected'])
Z([3,'onSaleRemindModalWithPriceTagsSubmit'])
Z([[7],[3,'isIphone']])
Z([[7],[3,'isIphoneSpecial']])
Z([[7],[3,'numberToBeRemind']])
Z([[7],[3,'showSaleRemindModalWithTags']])
Z([[7],[3,'remindTicketPriceList']])
Z([[7],[3,'showDiscountDetail']])
Z([3,'changeStatus'])
Z([3,'shutDiscountDetail'])
Z(z[18])
Z(z[35])
Z([[7],[3,'showServiceDetail']])
Z([3,'goFbFgRulesPage'])
Z([3,'toggleServiceDetail'])
Z(z[12])
Z(z[18])
Z([[7],[3,'serviceTitleList']])
Z([[6],[[7],[3,'performanceInfo']],[3,'structureRefund']])
Z(z[7])
Z([3,'closeReminderPublicModal'])
Z([[7],[3,'reminderPublicModalSource']])
Z([[7],[3,'isShowCrowdedToast']])
Z([[7],[3,'crowdBgUrl']])
Z([3,'handleCrowdedModalClick'])
Z([3,'reload'])
Z([[7],[3,'crowdedContent']])
Z([[7],[3,'interval']])
Z([3,''])
Z([3,'crowded-toast'])
Z([[7],[3,'limitCount']])
Z([1,65])
Z(z[639])
Z([[7],[3,'showCrowdedButtonText']])
Z([[7],[3,'crowdedType']])
Z([3,'my-loading'])
Z([[7],[3,'showDelayModal']])
Z([3,'closeDelayModal'])
Z([3,'openDelay'])
Z(z[18])
Z(z[12])
Z([[7],[3,'toSellToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_68=true;
var x=['./pages/show/detail/v2/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_68_1()
var cSZ=e_[x[0]].j
var h5Z=_mz(z,'customnavigation',['navBgImage',-1,'showBackImage',-1,'customNavigtaionClass',0,'customBack',1,'customBtns',1,'customStyle',2,'id',3,'navBgColor',4,'navigationText',5],[],e,s,gg)
_(r,h5Z)
var oTZ=_v()
_(r,oTZ)
if(_oz(z,7,e,s,gg)){oTZ.wxVkey=1
}
var lUZ=_v()
_(r,lUZ)
if(_oz(z,8,e,s,gg)){lUZ.wxVkey=1
var o6Z=_mz(z,'view',['bindtap',9,'class',1,'id',2,'scrollY',3],[],e,s,gg)
var tA1=_mz(z,'share-modal',['bind:close',13,'bind:drawImage',1,'bind:saveImage',2,'bind:shareReport',3,'performance',4,'shareId',5,'showFlag',6],[],e,s,gg)
_(o6Z,tA1)
var c7Z=_v()
_(o6Z,c7Z)
if(_oz(z,20,e,s,gg)){c7Z.wxVkey=1
var eB1=_v()
_(c7Z,eB1)
if(_oz(z,21,e,s,gg)){eB1.wxVkey=1
}
var aN1=_n('view')
_rz(z,aN1,'class',22,e,s,gg)
var eP1=_mz(z,'category-basic-info',['bind:hideTooltip',23,'bind:showTooltip',1,'bind:statsView',2,'bindpopupDiscountDetail',3,'id',4,'performanceDuration',5,'performanceInfo',6,'showNameToolTips',7],[],e,s,gg)
_(aN1,eP1)
var tO1=_v()
_(aN1,tO1)
if(_oz(z,31,e,s,gg)){tO1.wxVkey=1
var bQ1=_mz(z,'category-discount',['bind:statsView',32,'bindpopupDiscountDetail',1,'promotionFloorTitles',2,'promotional',3],[],e,s,gg)
_(tO1,bQ1)
}
tO1.wxXCkey=1
tO1.wxXCkey=3
_(c7Z,aN1)
var oR1=_mz(z,'category-show-adress',['address',36,'cityName',1,'guideInfo',2,'lat',3,'lng',4,'performanceId',5,'shopName',6],[],e,s,gg)
_(c7Z,oR1)
var bC1=_v()
_(c7Z,bC1)
if(_oz(z,43,e,s,gg)){bC1.wxVkey=1
}
var oD1=_v()
_(c7Z,oD1)
if(_oz(z,44,e,s,gg)){oD1.wxVkey=1
var xS1=_mz(z,'category-service-title',['bind:click',45,'performanceId',1,'serviceTitleList',2],[],e,s,gg)
_(oD1,xS1)
}
var xE1=_v()
_(c7Z,xE1)
if(_oz(z,48,e,s,gg)){xE1.wxVkey=1
var oT1=_mz(z,'privilege',['bind:btnClick',49,'isLogin',1,'validateResult',2],[],e,s,gg)
_(xE1,oT1)
}
var oF1=_v()
_(c7Z,oF1)
if(_oz(z,52,e,s,gg)){oF1.wxVkey=1
var fU1=_mz(z,'grab-ticket',['isNew',53,'modelStyle',1,'needPreInput',2,'needPreSelect',3,'prefillCompleted',4,'projectId',5],[],e,s,gg)
_(oF1,fU1)
}
var fG1=_v()
_(c7Z,fG1)
if(_oz(z,59,e,s,gg)){fG1.wxVkey=1
var cV1=_n('pre-sale')
_(fG1,cV1)
}
var cH1=_v()
_(c7Z,cH1)
if(_oz(z,60,e,s,gg)){cH1.wxVkey=1
var hW1=_mz(z,'category-comment',['bind:postComment',61,'bind:toMyCommentList',1,'commentInfo',2,'commentList',3,'isSeen',4,'isShowComment',5,'projectId',6,'scoreInfo',7,'tabCounts',8],[],e,s,gg)
_(cH1,hW1)
}
var hI1=_v()
_(c7Z,hI1)
if(_oz(z,70,e,s,gg)){hI1.wxVkey=1
var oX1=_mz(z,'want-to-see',['bind:onCollect',71,'isCollect',1,'userAvatarList',2,'wantToSeeCount',3],[],e,s,gg)
_(hI1,oX1)
}
var oJ1=_v()
_(c7Z,oJ1)
if(_oz(z,75,e,s,gg)){oJ1.wxVkey=1
var cY1=_mz(z,'date-card',['dateCardList',76,'hasMore',1,'isDegradeCalPrice',2,'modelStyle',3,'performanceId',4],[],e,s,gg)
_(oJ1,cY1)
}
var cK1=_v()
_(c7Z,cK1)
if(_oz(z,81,e,s,gg)){cK1.wxVkey=1
var oZ1=_mz(z,'category-group-buying',['bind:getGroupBuy',82,'bind:onCountDownFinish',1,'cityId',2,'list',3,'performanceId',4],[],e,s,gg)
_(cK1,oZ1)
}
var oL1=_v()
_(c7Z,oL1)
if(_oz(z,87,e,s,gg)){oL1.wxVkey=1
}
var lM1=_v()
_(c7Z,lM1)
if(_oz(z,88,e,s,gg)){lM1.wxVkey=1
var l11=_n('view')
_rz(z,l11,'class',89,e,s,gg)
var a21=_v()
_(l11,a21)
if(_oz(z,90,e,s,gg)){a21.wxVkey=1
}
var t31=_v()
_(l11,t31)
if(_oz(z,91,e,s,gg)){t31.wxVkey=1
}
var e41=_v()
_(l11,e41)
if(_oz(z,92,e,s,gg)){e41.wxVkey=1
}
var b51=_v()
_(l11,b51)
if(_oz(z,93,e,s,gg)){b51.wxVkey=1
}
var o61=_v()
_(l11,o61)
if(_oz(z,94,e,s,gg)){o61.wxVkey=1
}
var x71=_mz(z,'delay-notice',['class',95,'projectHandleVO',1],[],e,s,gg)
_(l11,x71)
a21.wxXCkey=1
t31.wxXCkey=1
e41.wxXCkey=1
b51.wxXCkey=1
o61.wxXCkey=1
_(lM1,l11)
}
var o81=_mz(z,'index-tab',['hideHeader',-1,'bind:tabChange',97,'fixedTop',1,'id',2,'scrollWrapperId',3,'tabList',4],[],e,s,gg)
var c01=_mz(z,'view',['class',102,'id',1,'slot',2],[],e,s,gg)
var hA2=_v()
_(c01,hA2)
if(_oz(z,105,e,s,gg)){hA2.wxVkey=1
var aF2=_mz(z,'light',['isCategory',-1,'bind:ready',106,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(hA2,aF2)
}
var oB2=_v()
_(c01,oB2)
if(_oz(z,111,e,s,gg)){oB2.wxVkey=1
var tG2=_mz(z,'video-list',['isCategory',-1,'bind:goToPhoto',112,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(oB2,tG2)
}
var cC2=_v()
_(c01,cC2)
if(_oz(z,123,e,s,gg)){cC2.wxVkey=1
var eH2=_mz(z,'kugou-music',['artistAvatar',124,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(cC2,eH2)
}
var oD2=_v()
_(c01,oD2)
if(_oz(z,131,e,s,gg)){oD2.wxVkey=1
var bI2=_mz(z,'show-rich-text',['isCategory',-1,'bind:ready',132,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(oD2,bI2)
}
var lE2=_v()
_(c01,lE2)
if(_oz(z,138,e,s,gg)){lE2.wxVkey=1
var oJ2=_mz(z,'fold-mask',['bind:toggleFoldMask',139,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(lE2,oJ2)
}
hA2.wxXCkey=1
hA2.wxXCkey=3
oB2.wxXCkey=1
oB2.wxXCkey=3
cC2.wxXCkey=1
cC2.wxXCkey=3
oD2.wxXCkey=1
oD2.wxXCkey=3
lE2.wxXCkey=1
lE2.wxXCkey=3
_(o81,c01)
var f91=_v()
_(o81,f91)
if(_oz(z,143,e,s,gg)){f91.wxVkey=1
var xK2=_mz(z,'view',['componentId',144,'id',1,'slot',2],[],e,s,gg)
var oL2=_v()
_(xK2,oL2)
if(_oz(z,147,e,s,gg)){oL2.wxVkey=1
var fM2=_n('view')
_rz(z,fM2,'class',148,e,s,gg)
var cN2=_v()
_(fM2,cN2)
if(_oz(z,149,e,s,gg)){cN2.wxVkey=1
}
var hO2=_v()
_(fM2,hO2)
var oP2=function(oR2,cQ2,lS2,gg){
var tU2=_mz(z,'comment-item',['bind:statsHandler',152,'commentData',1,'noTopWarn',2],[],oR2,cQ2,gg)
_(lS2,tU2)
return lS2
}
hO2.wxXCkey=4
_2z(z,150,oP2,e,s,gg,hO2,'item','index','index')
cN2.wxXCkey=1
_(oL2,fM2)
}
oL2.wxXCkey=1
oL2.wxXCkey=3
_(f91,xK2)
}
var eV2=_mz(z,'view',['class',155,'id',1,'slot',2],[],e,s,gg)
var bW2=_v()
_(eV2,bW2)
if(_oz(z,158,e,s,gg)){bW2.wxVkey=1
var oZ2=_mz(z,'buy-instruction',['isCategory',-1,'bind:ready',159,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(bW2,oZ2)
}
var oX2=_v()
_(eV2,oX2)
if(_oz(z,164,e,s,gg)){oX2.wxVkey=1
var f12=_mz(z,'show-rich-text',['isCategory',-1,'bind:ready',165,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(oX2,f12)
}
var xY2=_v()
_(eV2,xY2)
if(_oz(z,170,e,s,gg)){xY2.wxVkey=1
var c22=_mz(z,'fold-mask',['bind:toggleFoldMask',171,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(xY2,c22)
}
bW2.wxXCkey=1
bW2.wxXCkey=3
oX2.wxXCkey=1
oX2.wxXCkey=3
xY2.wxXCkey=1
xY2.wxXCkey=3
_(o81,eV2)
var h32=_mz(z,'view',['id',175,'slot',1],[],e,s,gg)
var o42=_v()
_(h32,o42)
if(_oz(z,177,e,s,gg)){o42.wxVkey=1
var l72=_mz(z,'goods-list',['isCategory',-1,'payload',178,'projectName',1,'shopName',2],[],e,s,gg)
_(o42,l72)
}
var c52=_v()
_(h32,c52)
if(_oz(z,181,e,s,gg)){c52.wxVkey=1
var a82=_mz(z,'recommand-for-u',['isCategory',-1,'bind:goItemDetailStats',182,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(c52,a82)
}
var o62=_v()
_(h32,o62)
if(_oz(z,188,e,s,gg)){o62.wxVkey=1
}
o42.wxXCkey=1
o42.wxXCkey=3
c52.wxXCkey=1
c52.wxXCkey=3
o62.wxXCkey=1
_(o81,h32)
f91.wxXCkey=1
f91.wxXCkey=3
_(c7Z,o81)
eB1.wxXCkey=1
bC1.wxXCkey=1
oD1.wxXCkey=1
oD1.wxXCkey=3
xE1.wxXCkey=1
xE1.wxXCkey=3
oF1.wxXCkey=1
oF1.wxXCkey=3
fG1.wxXCkey=1
fG1.wxXCkey=3
cH1.wxXCkey=1
cH1.wxXCkey=3
hI1.wxXCkey=1
hI1.wxXCkey=3
oJ1.wxXCkey=1
oJ1.wxXCkey=3
cK1.wxXCkey=1
cK1.wxXCkey=3
oL1.wxXCkey=1
lM1.wxXCkey=1
lM1.wxXCkey=3
}
var o8Z=_v()
_(o6Z,o8Z)
if(_oz(z,189,e,s,gg)){o8Z.wxVkey=1
var oH3=_n('view')
_rz(z,oH3,'class',190,e,s,gg)
var lK3=_mz(z,'basic-info',['bind:statsView',191,'bindpopupDiscountDetail',1,'performanceInfo',2],[],e,s,gg)
_(oH3,lK3)
var cI3=_v()
_(oH3,cI3)
if(_oz(z,194,e,s,gg)){cI3.wxVkey=1
var aL3=_mz(z,'discount',['bind:statsView',195,'bindpopupDiscountDetail',1,'promotional',2],[],e,s,gg)
_(cI3,aL3)
}
var tM3=_mz(z,'show-time',['bind:buttonClick',198,'canClick',1,'isLogin',2,'performanceDuration',3,'performanceId',4,'showTimeRange',5],[],e,s,gg)
_(oH3,tM3)
var eN3=_mz(z,'show-adress',['address',204,'cityName',1,'guideInfo',2,'lat',3,'lng',4,'performanceId',5,'shopName',6],[],e,s,gg)
_(oH3,eN3)
var oJ3=_v()
_(oH3,oJ3)
if(_oz(z,211,e,s,gg)){oJ3.wxVkey=1
var bO3=_mz(z,'service-title',['bind:click',212,'performanceId',1,'serviceTitleList',2],[],e,s,gg)
_(oJ3,bO3)
}
cI3.wxXCkey=1
cI3.wxXCkey=3
oJ3.wxXCkey=1
oJ3.wxXCkey=3
_(o8Z,oH3)
var t92=_v()
_(o8Z,t92)
if(_oz(z,215,e,s,gg)){t92.wxVkey=1
var oP3=_mz(z,'group-buying',['bind:getGroupBuy',216,'bind:onCountDownFinish',1,'cityId',2,'list',3,'performanceId',4],[],e,s,gg)
_(t92,oP3)
}
var e02=_v()
_(o8Z,e02)
if(_oz(z,221,e,s,gg)){e02.wxVkey=1
var xQ3=_n('pre-sale')
_(e02,xQ3)
}
var bA3=_v()
_(o8Z,bA3)
if(_oz(z,222,e,s,gg)){bA3.wxVkey=1
var oR3=_mz(z,'privilege',['bind:btnClick',223,'isLogin',1,'validateResult',2],[],e,s,gg)
_(bA3,oR3)
}
var oB3=_v()
_(o8Z,oB3)
if(_oz(z,226,e,s,gg)){oB3.wxVkey=1
var fS3=_mz(z,'grab-ticket',['categoryId',227,'isNew',1,'modelStyle',2,'needPreInput',3,'needPreSelect',4,'prefillCompleted',5,'projectId',6],[],e,s,gg)
_(oB3,fS3)
}
var xC3=_v()
_(o8Z,xC3)
if(_oz(z,234,e,s,gg)){xC3.wxVkey=1
var cT3=_mz(z,'comment',['bind:postComment',235,'bind:toMyCommentList',1,'commentInfo',2,'commentList',3,'isSeen',4,'isShowComment',5,'projectId',6,'scoreInfo',7,'tabCounts',8],[],e,s,gg)
_(xC3,cT3)
}
var oD3=_v()
_(o8Z,oD3)
if(_oz(z,244,e,s,gg)){oD3.wxVkey=1
var hU3=_mz(z,'want-to-see',['bind:onCollect',245,'isCollect',1,'userAvatarList',2,'wantToSeeCount',3],[],e,s,gg)
_(oD3,hU3)
}
var fE3=_v()
_(o8Z,fE3)
if(_oz(z,249,e,s,gg)){fE3.wxVkey=1
var oV3=_n('view')
_rz(z,oV3,'class',250,e,s,gg)
var cW3=_v()
_(oV3,cW3)
if(_oz(z,251,e,s,gg)){cW3.wxVkey=1
}
var oX3=_v()
_(oV3,oX3)
if(_oz(z,252,e,s,gg)){oX3.wxVkey=1
}
var lY3=_v()
_(oV3,lY3)
if(_oz(z,253,e,s,gg)){lY3.wxVkey=1
}
var aZ3=_v()
_(oV3,aZ3)
if(_oz(z,254,e,s,gg)){aZ3.wxVkey=1
}
var t13=_v()
_(oV3,t13)
if(_oz(z,255,e,s,gg)){t13.wxVkey=1
}
var e23=_mz(z,'delay-notice',['class',256,'projectHandleVO',1],[],e,s,gg)
_(oV3,e23)
cW3.wxXCkey=1
oX3.wxXCkey=1
lY3.wxXCkey=1
aZ3.wxXCkey=1
t13.wxXCkey=1
_(fE3,oV3)
}
var cF3=_v()
_(o8Z,cF3)
if(_oz(z,258,e,s,gg)){cF3.wxVkey=1
var b33=_n('view')
_rz(z,b33,'class',259,e,s,gg)
var o43=_v()
_(b33,o43)
if(_oz(z,260,e,s,gg)){o43.wxVkey=1
var f73=_v()
_(o43,f73)
if(_oz(z,261,e,s,gg)){f73.wxVkey=1
var c83=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',262,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var h93=_mz(z,'getphone-button',['bind:getPhoneNumber',266,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(c83,h93)
_(f73,c83)
}
f73.wxXCkey=1
f73.wxXCkey=3
}
var x53=_v()
_(b33,x53)
if(_oz(z,270,e,s,gg)){x53.wxVkey=1
}
var o63=_v()
_(b33,o63)
if(_oz(z,271,e,s,gg)){o63.wxVkey=1
}
o43.wxXCkey=1
o43.wxXCkey=3
x53.wxXCkey=1
o63.wxXCkey=1
_(cF3,b33)
}
var hG3=_v()
_(o8Z,hG3)
if(_oz(z,272,e,s,gg)){hG3.wxVkey=1
}
var o03=_mz(z,'index-tab',['fixedTop',273,'id',1,'scrollWrapperId',2,'tabList',3],[],e,s,gg)
var oB4=_mz(z,'view',['class',277,'id',1,'slot',2],[],e,s,gg)
var lC4=_v()
_(oB4,lC4)
if(_oz(z,280,e,s,gg)){lC4.wxVkey=1
var oH4=_mz(z,'light',['bind:ready',281,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(lC4,oH4)
}
var aD4=_v()
_(oB4,aD4)
if(_oz(z,286,e,s,gg)){aD4.wxVkey=1
var xI4=_mz(z,'video-list',['bind:goToPhoto',287,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(aD4,xI4)
}
var tE4=_v()
_(oB4,tE4)
if(_oz(z,298,e,s,gg)){tE4.wxVkey=1
var oJ4=_mz(z,'kugou-music',['artistAvatar',299,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(tE4,oJ4)
}
var eF4=_v()
_(oB4,eF4)
if(_oz(z,306,e,s,gg)){eF4.wxVkey=1
var fK4=_mz(z,'show-rich-text',['bind:ready',307,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(eF4,fK4)
}
var bG4=_v()
_(oB4,bG4)
if(_oz(z,313,e,s,gg)){bG4.wxVkey=1
var cL4=_mz(z,'fold-mask',['bind:toggleFoldMask',314,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(bG4,cL4)
}
lC4.wxXCkey=1
lC4.wxXCkey=3
aD4.wxXCkey=1
aD4.wxXCkey=3
tE4.wxXCkey=1
tE4.wxXCkey=3
eF4.wxXCkey=1
eF4.wxXCkey=3
bG4.wxXCkey=1
bG4.wxXCkey=3
_(o03,oB4)
var cA4=_v()
_(o03,cA4)
if(_oz(z,318,e,s,gg)){cA4.wxVkey=1
var hM4=_mz(z,'view',['componentId',319,'id',1,'slot',2],[],e,s,gg)
var oN4=_v()
_(hM4,oN4)
if(_oz(z,322,e,s,gg)){oN4.wxVkey=1
var cO4=_n('view')
_rz(z,cO4,'class',323,e,s,gg)
var oP4=_v()
_(cO4,oP4)
if(_oz(z,324,e,s,gg)){oP4.wxVkey=1
}
var lQ4=_v()
_(cO4,lQ4)
var aR4=function(eT4,tS4,bU4,gg){
var xW4=_mz(z,'comment-item',['bind:statsHandler',326,'commentData',1,'key',2,'noTopWarn',3],[],eT4,tS4,gg)
_(bU4,xW4)
return bU4
}
lQ4.wxXCkey=4
_2z(z,325,aR4,e,s,gg,lQ4,'item','index','')
oP4.wxXCkey=1
_(oN4,cO4)
}
oN4.wxXCkey=1
oN4.wxXCkey=3
_(cA4,hM4)
}
var oX4=_mz(z,'view',['class',330,'id',1,'slot',2],[],e,s,gg)
var fY4=_v()
_(oX4,fY4)
if(_oz(z,333,e,s,gg)){fY4.wxVkey=1
var o24=_mz(z,'buy-instruction',['bind:ready',334,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(fY4,o24)
}
var cZ4=_v()
_(oX4,cZ4)
if(_oz(z,339,e,s,gg)){cZ4.wxVkey=1
var c34=_mz(z,'show-rich-text',['bind:ready',340,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(cZ4,c34)
}
var h14=_v()
_(oX4,h14)
if(_oz(z,345,e,s,gg)){h14.wxVkey=1
var o44=_mz(z,'fold-mask',['bind:toggleFoldMask',346,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(h14,o44)
}
fY4.wxXCkey=1
fY4.wxXCkey=3
cZ4.wxXCkey=1
cZ4.wxXCkey=3
h14.wxXCkey=1
h14.wxXCkey=3
_(o03,oX4)
var l54=_mz(z,'view',['id',350,'slot',1],[],e,s,gg)
var a64=_v()
_(l54,a64)
if(_oz(z,352,e,s,gg)){a64.wxVkey=1
var b94=_mz(z,'goods-list',['payload',353,'projectName',1,'shopName',2],[],e,s,gg)
_(a64,b94)
}
var t74=_v()
_(l54,t74)
if(_oz(z,356,e,s,gg)){t74.wxVkey=1
var o04=_mz(z,'recommand-for-u',['bind:goItemDetailStats',357,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(t74,o04)
}
var e84=_v()
_(l54,e84)
if(_oz(z,363,e,s,gg)){e84.wxVkey=1
}
a64.wxXCkey=1
a64.wxXCkey=3
t74.wxXCkey=1
t74.wxXCkey=3
e84.wxXCkey=1
_(o03,l54)
cA4.wxXCkey=1
cA4.wxXCkey=3
_(o8Z,o03)
t92.wxXCkey=1
t92.wxXCkey=3
e02.wxXCkey=1
e02.wxXCkey=3
bA3.wxXCkey=1
bA3.wxXCkey=3
oB3.wxXCkey=1
oB3.wxXCkey=3
xC3.wxXCkey=1
xC3.wxXCkey=3
oD3.wxXCkey=1
oD3.wxXCkey=3
fE3.wxXCkey=1
fE3.wxXCkey=3
cF3.wxXCkey=1
cF3.wxXCkey=3
hG3.wxXCkey=1
}
var l9Z=_v()
_(o6Z,l9Z)
if(_oz(z,364,e,s,gg)){l9Z.wxVkey=1
var xA5=_mz(z,'announcement',['isDegradePopup',365,'needRealName',1,'projectId',2],[],e,s,gg)
_(l9Z,xA5)
}
var a0Z=_v()
_(o6Z,a0Z)
if(_oz(z,368,e,s,gg)){a0Z.wxVkey=1
var oB5=_mz(z,'show-list-modal',['bindcloseModal',369,'earlyOnSaleDay',1,'projectId',2],[],e,s,gg)
_(a0Z,oB5)
}
c7Z.wxXCkey=1
c7Z.wxXCkey=3
o8Z.wxXCkey=1
o8Z.wxXCkey=3
l9Z.wxXCkey=1
l9Z.wxXCkey=3
a0Z.wxXCkey=1
a0Z.wxXCkey=3
_(lUZ,o6Z)
}
var aVZ=_v()
_(r,aVZ)
if(_oz(z,372,e,s,gg)){aVZ.wxVkey=1
var fC5=_n('view')
_rz(z,fC5,'class',373,e,s,gg)
var cD5=_v()
_(fC5,cD5)
if(_oz(z,374,e,s,gg)){cD5.wxVkey=1
var hE5=_n('view')
_rz(z,hE5,'class',375,e,s,gg)
var oF5=_v()
_(hE5,oF5)
if(_oz(z,376,e,s,gg)){oF5.wxVkey=1
var lI5=_mz(z,'bomb',['beforeSaleStatus',377,'currentTime',1,'id',2,'mistiming',3,'saleStatus',4,'show',5],[],e,s,gg)
_(oF5,lI5)
}
var cG5=_v()
_(hE5,cG5)
if(_oz(z,383,e,s,gg)){cG5.wxVkey=1
var aJ5=_mz(z,'reminder-public',['beforeSaleStatus',384,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(cG5,aJ5)
}
var oH5=_v()
_(hE5,oH5)
if(_oz(z,388,e,s,gg)){oH5.wxVkey=1
var tK5=_mz(z,'bomb',['beforeSaleStatus',389,'currentTime',1,'id',2,'mistiming',3,'mode',4,'saleStatus',5,'show',6],[],e,s,gg)
_(oH5,tK5)
}
oF5.wxXCkey=1
oF5.wxXCkey=3
cG5.wxXCkey=1
cG5.wxXCkey=3
oH5.wxXCkey=1
oH5.wxXCkey=3
_(cD5,hE5)
}
else{cD5.wxVkey=2
var eL5=_n('view')
_rz(z,eL5,'class',396,e,s,gg)
var bM5=_v()
_(eL5,bM5)
if(_oz(z,397,e,s,gg)){bM5.wxVkey=1
var xO5=_mz(z,'fans-bomb',['bind:changePrivilegeStatus',398,'countDownEnd',1,'countdownTime',2,'earlySaleTime',3,'hasChangeStatus',4,'isNeedOnSaleRemind',5,'isNeedShowCountDownComponent',6,'mistiming',7,'now',8,'onSaleTime',9,'performanceId',10,'privilegeActivityVo',11],[],e,s,gg)
_(bM5,xO5)
}
else if(_oz(z,410,e,s,gg)){bM5.wxVkey=2
var oP5=_mz(z,'bomb',['beforeSaleStatus',411,'bind:show',1,'currentTime',2,'id',3,'isCountDownEnd',4,'mistiming',5,'saleStatus',6,'show',7],[],e,s,gg)
_(bM5,oP5)
}
var oN5=_v()
_(eL5,oN5)
if(_oz(z,419,e,s,gg)){oN5.wxVkey=1
var fQ5=_mz(z,'reminder-public',['beforeSaleStatus',420,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(oN5,fQ5)
}
bM5.wxXCkey=1
bM5.wxXCkey=3
bM5.wxXCkey=3
oN5.wxXCkey=1
oN5.wxXCkey=3
_(cD5,eL5)
}
var cR5=_n('view')
_rz(z,cR5,'class',424,e,s,gg)
var lW5=_mz(z,'project-collect-button',['bind:onCollect',425,'isCollect',1],[],e,s,gg)
_(cR5,lW5)
var hS5=_v()
_(cR5,hS5)
if(_oz(z,427,e,s,gg)){hS5.wxVkey=1
var aX5=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',428,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var tY5=_mz(z,'getphone-button',['bind:getPhoneNumber',432,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(aX5,tY5)
_(hS5,aX5)
}
var oT5=_v()
_(cR5,oT5)
if(_oz(z,436,e,s,gg)){oT5.wxVkey=1
var eZ5=_v()
_(oT5,eZ5)
if(_oz(z,437,e,s,gg)){eZ5.wxVkey=1
var o25=_n('compose-button')
var x35=_n('view')
_rz(z,x35,'slot',438,e,s,gg)
var o45=_v()
_(x35,o45)
if(_oz(z,439,e,s,gg)){o45.wxVkey=1
var c65=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',440,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var h75=_mz(z,'view',['class',444,'slot',1],[],e,s,gg)
var o85=_n('prior-button')
_(h75,o85)
_(c65,h75)
var c95=_mz(z,'getphone-button',['bind:getPhoneNumber',446,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var o05=_mz(z,'view',['class',450,'slot',1],[],e,s,gg)
var lA6=_n('prior-button')
_(o05,lA6)
_(c95,o05)
var aB6=_mz(z,'view',['class',452,'slot',1],[],e,s,gg)
var tC6=_n('prior-button')
_(aB6,tC6)
_(c95,aB6)
_(c65,c95)
_(o45,c65)
}
var f55=_v()
_(x35,f55)
if(_oz(z,454,e,s,gg)){f55.wxVkey=1
var eD6=_mz(z,'assemble-button',['bindtap',455,'discount',1],[],e,s,gg)
_(f55,eD6)
}
o45.wxXCkey=1
o45.wxXCkey=3
f55.wxXCkey=1
f55.wxXCkey=3
_(o25,x35)
var bE6=_n('view')
_rz(z,bE6,'slot',457,e,s,gg)
var oF6=_v()
_(bE6,oF6)
if(_oz(z,458,e,s,gg)){oF6.wxVkey=1
var oL6=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',459,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var cM6=_mz(z,'getphone-button',['bind:getPhoneNumber',463,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(oL6,cM6)
_(oF6,oL6)
}
var xG6=_v()
_(bE6,xG6)
if(_oz(z,467,e,s,gg)){xG6.wxVkey=1
var oN6=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',468,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var lO6=_mz(z,'getphone-button',['bind:getPhoneNumber',472,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(oN6,lO6)
_(xG6,oN6)
}
var oH6=_v()
_(bE6,oH6)
if(_oz(z,476,e,s,gg)){oH6.wxVkey=1
var aP6=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',477,'class',1,'data-val_bid',2,'isLogin',3,'slot',4],[],e,s,gg)
var tQ6=_mz(z,'getphone-button',['bind:getPhoneNumber',482,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(aP6,tQ6)
_(oH6,aP6)
}
var fI6=_v()
_(bE6,fI6)
if(_oz(z,486,e,s,gg)){fI6.wxVkey=1
var eR6=_v()
_(fI6,eR6)
if(_oz(z,487,e,s,gg)){eR6.wxVkey=1
var bS6=_mz(z,'willsell-remind-btn',['bind:tap',488,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(eR6,bS6)
}
else{eR6.wxVkey=2
var oT6=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',493,'class',1,'isLogin',2],[],e,s,gg)
var xU6=_mz(z,'willsell-remind-btn',['btnText',496,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(oT6,xU6)
var oV6=_mz(z,'getphone-button',['bind:getPhoneNumber',501,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var fW6=_mz(z,'willsell-remind-btn',['btnText',505,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(oV6,fW6)
var cX6=_mz(z,'willsell-remind-btn',['btnText',510,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(oV6,cX6)
_(oT6,oV6)
_(eR6,oT6)
}
eR6.wxXCkey=1
eR6.wxXCkey=3
eR6.wxXCkey=3
}
var cJ6=_v()
_(bE6,cJ6)
if(_oz(z,515,e,s,gg)){cJ6.wxVkey=1
var hY6=_mz(z,'willsell-noremind-btn',['bind:buttonTap',516,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(cJ6,hY6)
}
var hK6=_v()
_(bE6,hK6)
if(_oz(z,521,e,s,gg)){hK6.wxVkey=1
var oZ6=_mz(z,'willsell-noremind-btn',['bind:buttonTap',522,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(hK6,oZ6)
}
oF6.wxXCkey=1
oF6.wxXCkey=3
xG6.wxXCkey=1
xG6.wxXCkey=3
oH6.wxXCkey=1
oH6.wxXCkey=3
fI6.wxXCkey=1
fI6.wxXCkey=3
cJ6.wxXCkey=1
cJ6.wxXCkey=3
hK6.wxXCkey=1
hK6.wxXCkey=3
_(o25,bE6)
_(eZ5,o25)
}
var b15=_v()
_(oT5,b15)
if(_oz(z,527,e,s,gg)){b15.wxVkey=1
var c16=_n('view')
_rz(z,c16,'class',528,e,s,gg)
var o26=_v()
_(c16,o26)
if(_oz(z,529,e,s,gg)){o26.wxVkey=1
var o86=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',530,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var x96=_mz(z,'getphone-button',['bind:getPhoneNumber',534,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(o86,x96)
_(o26,o86)
}
var l36=_v()
_(c16,l36)
if(_oz(z,538,e,s,gg)){l36.wxVkey=1
var o06=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',539,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var fA7=_mz(z,'getphone-button',['bind:getPhoneNumber',543,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(o06,fA7)
_(l36,o06)
}
var a46=_v()
_(c16,a46)
if(_oz(z,547,e,s,gg)){a46.wxVkey=1
var cB7=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',548,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var hC7=_mz(z,'getphone-button',['bind:getPhoneNumber',552,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
_(cB7,hC7)
_(a46,cB7)
}
var t56=_v()
_(c16,t56)
if(_oz(z,556,e,s,gg)){t56.wxVkey=1
var oD7=_n('view')
_rz(z,oD7,'class',557,e,s,gg)
var cE7=_v()
_(oD7,cE7)
if(_oz(z,558,e,s,gg)){cE7.wxVkey=1
var oF7=_mz(z,'willsell-remind-btn',['bind:tap',559,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(cE7,oF7)
}
else{cE7.wxVkey=2
var lG7=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',564,'class',1,'isLogin',2,'slot',3],[],e,s,gg)
var aH7=_mz(z,'view',['class',568,'slot',1],[],e,s,gg)
var tI7=_mz(z,'willsell-remind-btn',['btnText',570,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(aH7,tI7)
_(lG7,aH7)
var eJ7=_mz(z,'getphone-button',['bind:getPhoneNumber',574,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var bK7=_mz(z,'view',['class',578,'slot',1],[],e,s,gg)
var oL7=_mz(z,'willsell-remind-btn',['btnText',580,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(bK7,oL7)
_(eJ7,bK7)
var xM7=_mz(z,'view',['class',584,'slot',1],[],e,s,gg)
var oN7=_mz(z,'willsell-remind-btn',['btnText',586,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(xM7,oN7)
_(eJ7,xM7)
_(lG7,eJ7)
_(cE7,lG7)
}
cE7.wxXCkey=1
cE7.wxXCkey=3
cE7.wxXCkey=3
_(t56,oD7)
}
var e66=_v()
_(c16,e66)
if(_oz(z,590,e,s,gg)){e66.wxVkey=1
var fO7=_mz(z,'willsell-noremind-btn',['bind:buttonTap',591,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(e66,fO7)
}
var b76=_v()
_(c16,b76)
if(_oz(z,596,e,s,gg)){b76.wxVkey=1
var cP7=_mz(z,'willsell-noremind-btn',['bind:buttonTap',597,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(b76,cP7)
}
o26.wxXCkey=1
o26.wxXCkey=3
l36.wxXCkey=1
l36.wxXCkey=3
a46.wxXCkey=1
a46.wxXCkey=3
t56.wxXCkey=1
t56.wxXCkey=3
e66.wxXCkey=1
e66.wxXCkey=3
b76.wxXCkey=1
b76.wxXCkey=3
_(b15,c16)
}
eZ5.wxXCkey=1
eZ5.wxXCkey=3
b15.wxXCkey=1
b15.wxXCkey=3
}
var cU5=_v()
_(cR5,cU5)
if(_oz(z,602,e,s,gg)){cU5.wxVkey=1
}
var oV5=_v()
_(cR5,oV5)
if(_oz(z,603,e,s,gg)){oV5.wxVkey=1
}
hS5.wxXCkey=1
hS5.wxXCkey=3
oT5.wxXCkey=1
oT5.wxXCkey=3
cU5.wxXCkey=1
oV5.wxXCkey=1
_(fC5,cR5)
cD5.wxXCkey=1
cD5.wxXCkey=3
cD5.wxXCkey=3
_(aVZ,fC5)
}
var tWZ=_v()
_(r,tWZ)
if(_oz(z,604,e,s,gg)){tWZ.wxVkey=1
var hQ7=_v()
_(tWZ,hQ7)
if(_oz(z,605,e,s,gg)){hQ7.wxVkey=1
var cS7=_n('err-page')
_(hQ7,cS7)
}
var oR7=_v()
_(tWZ,oR7)
if(_oz(z,606,e,s,gg)){oR7.wxVkey=1
var oT7=_n('err-page')
_rz(z,oT7,'bgUrl',607,e,s,gg)
_(oR7,oT7)
}
hQ7.wxXCkey=1
hQ7.wxXCkey=3
oR7.wxXCkey=1
oR7.wxXCkey=3
}
var eXZ=_v()
_(r,eXZ)
if(_oz(z,608,e,s,gg)){eXZ.wxVkey=1
var lU7=_mz(z,'home',['bind:statsClick',609,'bind:statsView',1],[],e,s,gg)
_(eXZ,lU7)
}
var aV7=_mz(z,'remind-modal',['bind:closeRemind',611,'isShowReminderPublic',1,'mobile',2,'show',3],[],e,s,gg)
_(r,aV7)
var tW7=_mz(z,'remind-modal-with-price',['bind:close',615,'bind:inputchange',1,'bind:priceselect',2,'bind:submit',3,'isIphone',4,'isIphoneX',5,'phoneNumber',6,'show',7,'tags',8],[],e,s,gg)
_(r,tW7)
var bYZ=_v()
_(r,bYZ)
if(_oz(z,624,e,s,gg)){bYZ.wxVkey=1
var eX7=_mz(z,'discount-detail',['bind:changeCouponStatus',625,'bindshutDiscountDetail',1,'performanceId',2,'promotional',3],[],e,s,gg)
_(bYZ,eX7)
}
var oZZ=_v()
_(r,oZZ)
if(_oz(z,629,e,s,gg)){oZZ.wxVkey=1
var bY7=_mz(z,'service-detail',['bind:goFbFgRulesPage',630,'bind:toggleServiceDetail',1,'isNewPage',2,'performanceId',3,'serviceTitleList',4,'structureRefund',5],[],e,s,gg)
_(oZZ,bY7)
}
var x1Z=_v()
_(r,x1Z)
if(_oz(z,636,e,s,gg)){x1Z.wxVkey=1
var oZ7=_mz(z,'reminder-public-modal',['bind:closeModalEvent',637,'data',1],[],e,s,gg)
_(x1Z,oZ7)
}
var o2Z=_v()
_(r,o2Z)
if(_oz(z,639,e,s,gg)){o2Z.wxVkey=1
var x17=_mz(z,'crowded-toast',['bgUrl',640,'bind:close',1,'bind:customClick',2,'content',3,'count',4,'hasCountTime',5,'id',6,'limitCount',7,'navigtaionTop',8,'show',9,'showButtonText',10,'type',11],[],e,s,gg)
_(o2Z,x17)
}
var o27=_n('loading')
_rz(z,o27,'id',652,e,s,gg)
_(r,o27)
var f3Z=_v()
_(r,f3Z)
if(_oz(z,653,e,s,gg)){f3Z.wxVkey=1
var f37=_mz(z,'delay-modal',['bind:closeDelayModal',654,'bind:openDelay',1,'performanceId',2,'showIsCollect',3],[],e,s,gg)
_(f3Z,f37)
}
var c4Z=_v()
_(r,c4Z)
if(_oz(z,658,e,s,gg)){c4Z.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oTZ.wxXCkey=1
lUZ.wxXCkey=1
lUZ.wxXCkey=3
aVZ.wxXCkey=1
aVZ.wxXCkey=3
tWZ.wxXCkey=1
tWZ.wxXCkey=3
eXZ.wxXCkey=1
eXZ.wxXCkey=3
bYZ.wxXCkey=1
bYZ.wxXCkey=3
oZZ.wxXCkey=1
oZZ.wxXCkey=3
x1Z.wxXCkey=1
x1Z.wxXCkey=3
o2Z.wxXCkey=1
o2Z.wxXCkey=3
f3Z.wxXCkey=1
f3Z.wxXCkey=3
c4Z.wxXCkey=1
cSZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/v2/index.wxml'] = [$gwx16_XC_68, './pages/show/detail/v2/index.wxml'];else __wxAppCode__['pages/show/detail/v2/index.wxml'] = $gwx16_XC_68( './pages/show/detail/v2/index.wxml' );
	;__wxRoute = "pages/show/detail/v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/v2/index.js";define("pages/show/detail/v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return Array.from(e)}function n(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function o(a,r){try{var i=t[a](r),s=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}var o=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],o=!0,a=!1,r=void 0;try{for(var i,s=e[Symbol.iterator]();!(o=(i=s.next()).done)&&(n.push(i.value),!t||n.length!==t);o=!0);}catch(e){a=!0,r=e}finally{try{!o&&s.return&&s.return()}finally{if(a)throw r}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},r=e(require("../../../../scripts/show/user")),i=require("../../../../config/wallet"),s=e(require("../../../../models/url")),c=e(require("../../../../scripts/show/storageKey")),u=e(require("../scripts/bindPhoneNumber")),d=e(require("../scripts/time")),l=require("../../../../scripts/utils"),m=e(require("../../../../scripts/show/base-data-format")),h=require("../scripts/enums"),f=require("../../../../config/show/showConfig"),p=require("../../../../scripts/show/utils"),g=require("../../components/util"),v=require("../utils"),w=require("../../../../scripts/show/enums"),b=(require("../../../../scripts/utils").debounce,require("../../../../scripts/store")),y=require("../../../../scripts/utils"),S=require("../scripts/error"),T=require("../uimixins/anchor"),I=require("../uimixins/fbfg"),x=require("../uimixins/ad"),C=require("../scripts/update"),k={REGISTERED:"缺货登记",UNREGISTERED:"售罄"},_=getApp(),R="https://wx.maoyan.com/maoyansh/myshow/ajax";_.MoviePage(a({val_cid:"c_c21utqjf"},u.default,{data:a({isFans:!1,hasChangeStatus:!1,selloutEnums:k,toSellToast:!1,toSellText:"",name:"详情页改版",customStyle:"height:82rpx",performanceInfo:null,bindButtonInfo:{Reserve:!0,order:!0,priority:!0,remind:!0,seatOrder:!0},mistiming:0,saleStatus:999,priorBuyStatus:999,beforeSaleStatus:null,isNeedOnSaleRemind:999,tagStatus:999,currentTime:(new Date).getTime(),nowTime:(new Date).getTime(),richText:wx.canIUse("rich-text"),showFlag:0,isCollect:!1,showDiscountDetail:!1,isSelectSeatProject:999,isNeedSoldOutRegister:999,canButtonReact:!0,btnText:"unknown",btnType:"unknown",reaction:"unknown",showSalRemindModal:!1,numberToBeRemind:"",previousSuccessRemindNumber:"",selectedShowId:null,isNeedAnswer:999,isShowBuyButton:!1,isIphoneSpecial:_.isIphoneSpecial,options:{},isPageLoading:!0,isLoadingPageError:!1,pageErrorType:"noError",activitiesInfo:{},countDownEnd:!1,isNeedShowCountDownComponent:!1,pixelRatio:null,isIphone:_.isIphone,showSaleRemindModalWithTags:!1,isNeedRemindWithPriceModal:!1,remindTicketPriceList:[],isShowCrowdedToast:!1,isShowCrowdedButton:!1,answerCrowded:!1,projectVideoInfo:{},isShowVideo:!1,isAssemble:999,assembleInfo:null,isActivity:!1,activityType:"no",journeyGuide:{},recommandList:[],notesFoldStatus:!0,detailFoldStatus:!0,ticketModels:[1,2,3,4,5],isShowHome:!1,isDisplayHome:!1,toView:"header",scrollTop:0,bombShowStatus:!0,onSaleTimeInfo:{},serviceTitleList:[],buttonToast:null,brightName:"",brightPointList:[],videoStageName:"",videoList:[],photoNum:0,photoStageList:[],recommandRedir:!1,showdetailTip:!0,showServiceDetail:!1,isNeedMoreInNotes:!1,isNeedMoreInDetail:!1,isAntiShake:!0,showCrowdedButtonText:"",crowdBgUrl:"",crowdedContent:"",crowdedType:"",interval:0,limitCount:0,isShowReminderPublic:!1,isShowReminderPublicModal:!1,reminderPublicNumber:0},T.data,I.data,{projectReserveVO:{},reminderPublicModalSource:null,pageShow:!0,projectType:0,showDelayModal:!1,commentInfo:{},navigationBtns:[],inited:!1,navigationText:"演出",navigationBgColor:"#000000;",showListModal:!1,tabList:[{id:"project-detail",name:"介绍"},{id:"project-notes",name:"须知"},{id:"project-recommend",name:"推荐"}],indexTabFixedTop:0,isShowWonderFul:!1,canShowTimeClick:!1,isShowServiceTitleBar:!1,isShowNewNotes:!1,newNotesList:[],performanceDuration:"",validateResult:!1,isShowedCountDown:!1,privilegeActivityStatus:null,dateCardList:[],buttonContext:{},showTabHeader:!1,activeId:"",tabOpacity:0,categoryBasicInfoClass:"",toolTipTargetPosition:{},showNameToolTips:!1,tooltipTop:0,tooltipLeft:0,tabDisplay:"none",isShowNewPageByCategory:!1,isPrivilege:!1,isDegradeDerivation:!0,isDegradeRecomend:!0,isDegradeComment:!0,isDegradeFavor:!0,isDegradePopup:!0,isDegradeStrategy:!0,isDegradeCalPrice:!0}),onLoad:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){var o,a,r,i,s,u,d,l,m,f,p,g,w,S,T,I,x,k,R,P,D,j,A,N,L,O,q,B,E,M,V,H,U,F,W,$,G,z,Y,X,J,Q,K,Z,ee,te,ne,oe,ae,re,ie,se,ce,ue,de,le,me,he,fe,pe,ge,ve,we,be,ye,Se,Te,Ie,xe,Ce,ke,_e,Re,Pe,De,je,Ae,Ne,Le,Oe,qe,Be,Ee,Me,Ve,He,Ue,Fe,We;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.normalButtonReaction=y.throttle(t.normalButtonReaction.bind(t),300),t.openPrivilegePreSale=y.throttle(t.openPrivilegePreSale.bind(t),600),t.onPageScroll=(0,v.detailScrollthrottle)(t.calcTabByScroll.bind(t),100),e.performance_id=e.id,e.myyc_source=(e.utm_source||"").includes("MYYCTF")?e.utm_source:"",t.setCopyUrlCallback(),setTimeout((function(){C()}),1e3),t.options=e,"chatRoom"!==e._from&&b.set("chatUrlParams",""),e.salesWay?_.set(c.default.salesWay,e.salesWay):_.remove(c.default.salesWay),t.setData({options:e}),t.initNavigation(),t.fromQRCode(e),o=t,t.performanceId=e.id,t.queryShowListModal=e.showListModal,t.showDetailPv(),n.prev=17,!0!==t._noLoading&&(t.setData({isPageLoading:!0}),t.data.isShowCrowdedToast||t.showLoading(3e3)),t._noLoading=!0,a=_.getPropSafely("$location.city.id",_,10),t.getLionConfig(),n.next=24,t.getPerformanceInfo(e);case 24:return r=n.sent,i=r.kugouMusicList,s=void 0===i?[]:i,u=r.kugoubaseInfo,d=r.downgradeModuleList,l=!0,m=!0,f=!0,p=!0,g=!0,w=!0,S=!0,(void 0===d?[]:d).forEach((function(e){e.downgradeModuleType===h.DEGRADETYPE.RECOMMEND&&(m=e.downgradeFlag),e.downgradeModuleType===h.DEGRADETYPE.DERIVATION&&(l=e.downgradeFlag),e.downgradeModuleType===h.DEGRADETYPE.COMMENT&&(f=e.downgradeFlag),e.downgradeModuleType===h.DEGRADETYPE.FAVOR&&(p=e.downgradeFlag),e.downgradeModuleType===h.DEGRADETYPE.POPUP&&(g=e.downgradeFlag),e.downgradeModuleType===h.DEGRADETYPE.CALPRICE&&(S=e.downgradeFlag),e.downgradeModuleType===h.DEGRADETYPE.STRATEGY&&(w=e.downgradeFlag)})),T=t.judgeIsFans(r),t.setData({isFans:T,isDegradeDerivation:l,isDegradeRecomend:m,isDegradeComment:f,isDegradeFavor:p,isDegradePopup:g,isDegradeStrategy:w,isDegradeCalPrice:S}),t.getHotComment(e),n.next=34,t.getRecommandList(e.id,a,r);case 34:if(I=n.sent,w||t.getJourneyGuide(r),x=t.getPerformanceSaleStatus(r),k=t.getButtonContext(r),R=t.getSaleRemindInfo(r),P=t.formatOnSaleTimeInfo(R),D=t.getTags(r),j=t.getPriorBuyStatus(r),A=t.getIsSelectSeatProject(r),N=t.getIsNeedSoldOutRegister(r),L=t.getIsNeedOnSaleRemind(R),O=t.getIsNeedAnswer(r),q=t.getIsShowBuyButton(e,r),B=t.getIsNeedShowCountDownComponent(r),E=t.getIsNeedRemindWithPriceModal(r),M=t.getActivitiesInfo(r),V=t.getRemindTicketPriceList(r),H=t.getCheckCrowdedInfo(r),U=t.getProjectVideoInfo(r),F=t.getIsShowVideo(U),W=t.getIsAssemble(r),$=t.getAssembleInfo(r),G=t.getProjectType(r),z=1===G,r.privilegeActivityVo&&3===r.privilegeActivityVo.activityType&&(z=!1),r.isGameProject=14===r.categoryId,Y=!1,X=[],J={},r&&r.showDateCardCategory&&t.changeBackgroundByImg(r),r&&r.showDateCardCategory&&[7,8,10,11,12,13,14,15,18,19,20].includes(k.code)&&t.getDateCard(r.performanceId),Q=r.promotional||{},K=Q.promotionDetails,Z=Q.projectGiftVO,ee=Q.preferenceList,te=Q.supportWenhui,ne=Q.businessBatchList,oe=K&&K.length||Z||ee&&ee.length||te||ne&&ne.length||!1,r.showCoupon=oe,r.buyInstructionType)try{ae=JSON.parse(r.ticketNotes),Y=Array.isArray(ae),X=ae.filter((function(e){return(e.showInUserTerminal||void 0===e.showInUserTerminal)&&e.content})),J=X.find((function(e){return 1===e.code}))}catch(e){Y=!1,X=[]}r.promotionFloorTitles=r.promotional.promotionFloorTitles,re=void 0,ie=void 0,se=void 0,[0,1,2,3,4,5,6,13,14,15,16,17].includes(x)&&(ce=t.caculateTextAndReaction(x,A,L,R,r,N),re=ce.btnText,ie=ce.reaction,se=ce.btnType),ue=t.calculateIsActivityStatus(x,j,W),de=ue.isActivity,le=ue.activityType,me=t.getPreviousNumberFromStorage(),he=t.recommandRedirOrNavi(),t.setCountDown(R,x),t.setChangePriorBuyStatusCountDown(j,r),fe=r.serviceTitleList&&r.serviceTitleList.length>0,pe=r.serviceTitleList,ge=void 0===pe?[]:pe,ve=r.buttonToast,we=void 0===ve?"":ve,be=r.brightName,ye=void 0===be?"":be,Se=r.videoStageName,Te=void 0===Se?"":Se,Ie=r.photoNum,xe=void 0===Ie?0:Ie,Ce=t.getBrightPointList(r),ke=t.getVideoAndPhotoList(r),_e=ke.videoList,Re=void 0===_e?[]:_e,Pe=ke.photoStageList,De=void 0===Pe?[]:Pe,je=t.data.commentInfo,Ae={city_id:a,performance_id:e.id},t.statsHandler("seenView",Ae),(je.userComments&&je.userComments.commentList||je.queryComments&&je.queryComments.commentList)&&(t.recordReadyComponentAndGetRect("comment"),t.statsHandler("hotCommentView",Ae),t.data.isLogin&&je.commented||t.statsHandler("viewCommentInHot",Ae),t.statsHandler("allCommentsView"),je.queryComments.commentList.some((function(e){return e.images&&e.images.length}))&&t.statsHandler("hotCommentImgView")),t.anchorLoad(Ce,[],[],s,r,I,e),r.billBoardVO&&t.statsHandler("topView",{performance_id:e.id}),p||t.data.isLogin&&t.getCollectState(),Ne=["lijigoupiao","lijiyuding","xuanzuogoupiao","yanchubufenquxiaoyanq","yanchubufenquxiaoyanqseat"].includes(se),o.setData({performanceInfo:r,isShowNewPageByCategory:r.showDateCardCategory,saleStatus:x,buttonContext:k,beforeSaleStatus:R,onSaleTimeInfo:P,tagStatus:D,priorBuyStatus:j,id:r.performanceId,isSelectSeatProject:A,isNeedSoldOutRegister:N,isNeedOnSaleRemind:L,btnText:re,btnType:se,reaction:ie,currentTime:(new Date).getTime(),nowTime:(new Date).getTime()-t.data.mistiming,isNeedAnswer:O,isShowBuyButton:q,isNeedShowCountDownComponent:B,activitiesInfo:M,previousSuccessRemindNumber:me,isLoadingPageError:!1,cityId:a,pixelRatio:_.$systemInfo.pixelRatio,isNeedRemindWithPriceModal:E,remindTicketPriceList:V,answerCrowded:H,projectVideoInfo:U,isShowVideo:F,promotional:r.promotional,isAssemble:W,assembleInfo:$,isActivity:de,activityType:le,serviceTitleList:ge,buttonToast:we,brightName:ye,brightPointList:Ce,videoStageName:Te,videoList:Re,photoNum:xe,photoStageList:De,kugoubaseInfo:u,musicList:s,recommandList:I,recommandRedir:he,projectType:G,isPrivilege:z,relievedTagVO:r.relievedTagVO,projectHandleVO:r.projectHandleVO,showCoupon:oe,isShowWonderFul:Re.length>0||De.length>0,canShowTimeClick:Ne,isShowServiceTitleBar:fe,isShowNewNotes:Y,newNotesList:X,performanceDuration:J&&J.content,privilegeActivityStatus:r&&r.privilegeActivityVo?r.privilegeActivityVo.privilegeActivityStatus:null},(function(){t.setTabList(),t.getValidateResult()})),Le=e.id,Oe=e.fromTag,qe=e.utm_source,Be=e._fromTag,Ee=e.salesWay,Me=Oe||Be||qe,Ve=getCurrentPages(),He=t.getIsShowHome(Ee),o.setData({isShowHome:He}),Ue=Ve[Ve.length-2]?Ve[Ve.length-2].route:"",Fe={performanceId:Le,performanceInfo:r,cityId:a,referPage:Me||"",salesWay:Ee,routePage:Ue,btnText:re,btnType:se,priorBuyStatus:j},t.statsHandler("detailViewStats",Fe),n.next=111;break;case 102:n.prev=102,n.t0=n.catch(17),We="unknown",-1!==n.t0.message.indexOf("performance expired")&&(We="expired",o.errorHandler("loadExpiredError")),-1!==n.t0.message.indexOf("crowded error")&&(We="crowded"),t.setData({isLoadingPageError:!0,pageErrorType:We}),"unknown"===We&&-1===n.t0.message.indexOf("unknown")&&t.showCrowdedToast(void 0,{});try{n.t0.message="新项目详情页-页面初始化报错-"+n.t0.name+":"+n.t0.message}catch(e){}t.reportError(n.t0);case 111:return n.prev=111,t.hideLoading(),t.setData({inited:!0,isPageLoading:!1}),n.finish(111);case 115:case"end":return n.stop()}}),n,t,[[17,102,111,115]])})))()},handleChangeActive:function(e){this.setData({activeId:e.detail})},handleShowCountDown:function(){this.setData({isShowedCountDown:!0})},getDateCard:function(e){var t=this,n=_.getPropSafely("$location.city.id",_,10);_.request().post("/my/odea/project/shows/dateCard").query({sellChannel:7,cityId:n,token:(0,r.default)(_.$user).token}).header({"content-type":"application/json"}).host("myodea").allowErrObj().send({projectId:e}).end().then((function(e){return e.body})).then((function(e){e.data&&e.data.cardInfo&&t.setData({dateCardList:e.data.cardInfo,hasMore:e.data.hasMore})})).catch((function(e){return t.reportError(e),!0}))},setCopyUrlCallback:function(){var e=this;wx.onCopyUrl((function(){if(!e.data.performanceInfo)return{};var t=e.data.performanceInfo.performanceId;return{query:"utm_source=userid"+_.getPropSafely("$user.userId",_,0)+"&id="+t}}))},clearCopyUrlCallback:function(){wx.offCopyUrl()},onCountDownFinish:function(){this.onLoad(this.data.options)},onShow:function(){if(this.tangramActivityReport(this.options),_.store.get("detailPageShouldReload"))return _.store.set("detailPageShouldReload",""),void this.onLoad(this.data.options,!1);this.getIndexTabFixedTop(),this.options.tpChannel?this.setMultipleStorage():this.clearMultipleStorage(),this.setData({canButtonReact:!0,pageShow:!0}),this.data.inited||(this.getHotComment(this.options),this.setData({inited:!0})),this.data.isLogin&&this.getUserPhoneNumber(),this.data.isLogin&&this.getValidateResult(),this.resetBindPhoneNumberDate(),_.updateCode()},onHide:function(){this.setData({isAntiShake:!0,pageShow:!1,inited:!1})},getIndexTabFixedTop:function(){var e=this;wx.createSelectorQuery().select("#customNavigtaion").boundingClientRect().exec((function(t){t[0]&&e.setData({indexTabFixedTop:t[0].height})}))},changeBackgroundByImg:function(e){var a=this;return n(regeneratorRuntime.mark((function n(){var r,i,s,c,u;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.prev=0,"img-match-bg",n.next=4,(0,g.getColor)("img-match-bg",e.formatPosterUrl);case 4:if(!(r=n.sent)){n.next=17;break}if((i=r.rgbComponents)[0]!==i[1]||i[0]!==i[2]||i[1]!==i[2]){n.next=10;break}return a.setData({categoryBasicInfoClass:"black-backckgound"}),n.abrupt("return");case 10:s=g.RGBToHSB.apply(void 0,t(i)),c=o(s,3),u=c[0],c[1],c[2],(u>=0&&u<51||u>=341&&u<=360)&&a.setData({categoryBasicInfoClass:"brown-backckgound"}),u>=261&&u<341&&a.setData({categoryBasicInfoClass:"purple-backckgound"}),u>=161&&u<261&&a.setData({categoryBasicInfoClass:"blue-backckgound"}),u>=51&&u<161&&a.setData({categoryBasicInfoClass:"green-backckgound"}),n.next=18;break;case 17:a.setData({categoryBasicInfoClass:"black-backckgound"});case 18:n.next=24;break;case 20:n.prev=20,n.t0=n.catch(0),a.reportError({message:"根据图片获取背景颜色失败,imgUrl:"+e.formatPosterUrl,error:{message:n.t0.message,stack:n.t0.stack}}),a.setData({categoryBasicInfoClass:"black-backckgound"});case 24:case"end":return n.stop()}}),n,a,[[0,20]])})))()},onUnload:function(){this.clearCountDown(),this.clearPriorBuyCountDown(),this.anchorUnload(),this.fbfgUnload(),this.setData({countDownEnd:!0}),this.clearCopyUrlCallback()},calcTabByScroll:function(e){var t=this,n=e.scrollTop;this.toggleDisplayHome(n),this.setBombStatus(n),this.anchorChangeOnScroll(n);var o=this.selectComponent("#index-tab");o&&o.handelPageScroll(),wx.createSelectorQuery().select("#category-basic-info").boundingClientRect().exec((function(e){if(e&&e[0]){var n=e[0].bottom+32-t.data.indexTabFixedTop,o=0;n>0&&(o="0",t.setData({tabDisplay:"none"})),n<0&&(o="12%",t.setData({tabDisplay:"flex"})),n<-5&&(o="24%"),n<-10&&(o="36%"),n<-15&&(o="48%"),n<-25&&(o="60%"),n<-30&&(o="72%"),n<-35&&(o="84%"),n<-40&&(o="96%"),n<-45&&(o="100%"),t.setData({tabOpacity:o})}}))},reload:function(){var e=this.data.options;this.closeCrowdedToast(),this.onLoad(e)},handleClickCategoryNewPage:function(e){var t=this,n=this.selectComponent("#comment-card");n&&n.hideInfo(),this.data.showNameToolTips&&wx.createSelectorQuery().in(this).select(".nameAll").boundingClientRect((function(n){if(n){var o=e.changedTouches[0].pageX,a=e.changedTouches[0].pageY;o>=n.left&&o<=n.right&&a>=n.top&&a<=n.bottom||t.setData({showNameToolTips:!1,tooltipTop:0,tooltipLeft:0})}})).exec()},changeStatus:function(){var e=this;return n(regeneratorRuntime.mark((function t(){var n,a,r,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.options,t.next=3,Promise.all([e.getPerformanceInfo(n)]);case 3:a=t.sent,r=o(a,1),i=r[0],e.setData({promotional:i.promotional});case 7:case"end":return t.stop()}}),t,e)})))()},handleRefreshGrabStatus:function(){var e=this;return n(regeneratorRuntime.mark((function t(){var n,a,r,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.options,t.next=3,Promise.all([e.getPerformanceInfo(n)]);case 3:a=t.sent,r=o(a,1),i=r[0],e.setData({"performanceInfo.needPreInput":i.needPrefill,"performanceInfo.prefillCompleted":i.prefillCompleted}),_.store.set("routeFrom","");case 8:case"end":return t.stop()}}),t,e)})))()},handleTabClick:function(e){var t=(e.currentTarget.dataset||{}).id;if(t){var n=_.rpx2px(100);wx.createSelectorQuery().select("#scroll-view").boundingClientRect().exec((function(e){if(e[0]){var o=e[0].top;wx.createSelectorQuery().select("#"+t).boundingClientRect().exec((function(e){if(e[0]){var a=e[0].top;wx.pageScrollTo({scrollTop:a-o-n})}else wx.pageScrollTo({selector:"#"+t})}))}else wx.pageScrollTo({selector:"#"+t})}))}},setMultipleStorage:function(){var e={tpChannel:this.options.tpChannel,yxUid:this.options.yxUid,utm_source:this.options.utm_source};wx.setStorage({key:"youxi",data:JSON.stringify(e)})},clearMultipleStorage:function(){wx.getStorageSync("youxi")&&wx.removeStorage({key:"youxi"})},navibackToIndex:function(){wx.switchTab({url:"/pages/show/index/index"})},fromQRCode:function(e){if(e.q)try{var t=decodeURIComponent(e.q),n=this.getUrlParams(t)||{},o=n.id,a=n.fromTag,r=n.utm_source,i=n._fromTag;if(!o)return this.errorModal();if(e.id=o,a=a||i||r)return wx.redirectTo({url:"/pages/show/detail/index?id="+e.id+"&utm_source="+a})}catch(e){this.errorModal()}},initNavigation:function(){var e=this,t="right: 222rpx",n=40,o=26;if("function"==typeof wx.getMenuButtonBoundingClientRect){var a=wx.getMenuButtonBoundingClientRect();a&&a.left&&(a.top&&(o=a.top),a.height&&(n=a.height/4*5),a.left&&(t="left: "+(a.left-n-6)+"px"))}this.setData({navigationBtns:[{id:1,src:"https://p0.meituan.net/scarlett/23db76ca05fc05f448562626ea46b99e520.png",extraStyle:"position: absolute; "+t+";top: "+o+"px;box-sizing:border-box;width: "+n+"px;height: 32px;border-radius: 32rpx;display: flex;justify-content:center;align-items:center;border:1rpx solid rgba(211,211,211,0.3);",extraImageStyle:"width: 32rpx; height: 32rpx; margin: 14rpx;",itemClicked:function(){e.showShareModal()}}]})},getLionConfig:function(){try{_.request().get("/maoyansh/myshow/ajax/config/maoyan-show-m-web.frontEnd.config.limitApiConfig").host().end().then((function(e){e.body.data&&_.set("limitApiLionConfig",e.body.data)}))}catch(e){return""}},getPerformanceInfo:function(e){var t=this,n=_.getPropSafely("$location.city.id",_,10);return b.get("mock")&&_.request().get(function(e){return"https://mapi.maoyan.com/app/mock/884"+e}("/v2/performance")+"/"+e.id+(this.data.richText?"":";detail=2")+";poi=false?buyInstructionType=1").end().then((function(e){return e.body.data})),_.request().get("/my/odea/project/detail?"+(this.data.richText?"detailType=1":"")+"&poi=false&buyInstructionType=1").query({sellChannel:7,cityId:n,projectId:e.id,token:(0,r.default)(_.$user).token,decorateShowType:e.isPreview?1:2}).header({"content-type":"application/json"}).host("myodea").allowErrObj().end().then((function(e){return t.setData({mistiming:new Date-(e.header.ServerTime||e.header.servertime)}),e})).then((function(e){var n=e.body,o=n.data,a=n.error;if(406===e.body.code)throw t.showCrowdedToast(e.body.code,o),new Error("crowded");if(a)throw 1002===a.code?new Error("performance expired"):(w.LIMIT_CODE.includes(a.code),t.showCrowdedToast(a.code,o),new Error("crowded"));return e.body.data})).then((function(e){return b.set("stockOutRegister",e.stockOutRegister||0),(0,m.default)(e)})).catch((function(e){try{e.message="新项目详情页-项目详情接口失败-"+e.name+":"+e.message}catch(e){}if(t.reportError(e),-1!==e.message.indexOf("performance expired"))throw e;if(-1!==e.message.indexOf("crowded"))throw new Error("crowded error");throw t.showCrowdedToast(void 0,{}),new Error("unknown error")}))},getHotComment:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){var o,r,i,s,c,u;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(e.id){n.next=2;break}return n.abrupt("return");case 2:if(!t.data.isDegradeComment){n.next=4;break}return n.abrupt("return");case 4:return n.next=6,_.request().get("/comment/project/hotComment").host("yanchu").header({token:_.$user&&_.$user.token}).query({projectId:e.id,needUserComment:!1,hotCommentLimit:10}).end().then((function(e){return e.body}));case 6:o=n.sent,r=o.code,i=o.data,200===r&&i&&(s=i.queryComments,c=[],u=!1,s&&s.commentList&&(c=s.commentList.length>=2?s.commentList.slice(0,2):s.commentList,u=!0),t.setData({showProjectComment:u,commentInfo:a({},i,{hotCommentLists:c,score:i.score?a({},i.score,{score:i.score.score.toFixed(1)}):null})},t.setTabList));case 10:case"end":return n.stop()}}),n,t)})))()},getIsShowHome:function(e){return 1===getCurrentPages().length&&!e},toggleDisplayHome:function(e){var t=e>750;this.setData({isDisplayHome:t})},getRecommandList:function(e,t,n){var o=this;if(n.needCloseRecommend||this.data.isDegradeRecomend)return[];var a=_.$uuidV2;return _.request().get("/maoyansh/myshow/ajax/performance/recommends/"+e).query({cityId:t,sellChannel:7,pageSource:1,uuid:a,source:3}).end().then((function(e){return e.body})).then((function(t){var n=t.code,a=t.data,r=t.attrMaps;return 200!==n?[]:(o.ABtestReport(r),a.filter((function(t){return t.performanceId!==+e})).slice(0,10))})).catch((function(e){return[]}))},getIsNeedNewAnswer:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",_.request().get("/maoyansh/myshowquestion/ajax/question/needAnswer").query({performanceId:t.data.performanceInfo.performanceId,token:_.$user.token,sellChannel:7,answerFlag:e}).end().then((function(e){return e.body})).then((function(e){var n=e.code,o=e.data;if(w.LIMIT_CODE.includes(n))throw t.toast(w.ERROR_TEXT),new Error("crowded");if(200!==n)throw new Error("server error");return o})).catch((function(e){return"error"})));case 1:case"end":return n.stop()}}),n,t)})))()},getJourneyGuide:function(e){var t=this;return _.request().get(R+"/v2/performance/"+e.shopId+"/travelGuide").query({sellChannel:7,token:_.$user.token}).end().then((function(e){return e.body})).then((function(e){if(200!==e.code)return{};var n=e.data;if(n){n.details&&n.details.length>0&&(n.details=n.details.map((function(e){return e.details.map((function(e){var t=e.strategyItem.split(/\n/);return e.strategyItem=t,e})),e})));var o=n.remarks;n.remarks&&n.remarks.length>0&&(o.replace(/<br>/g,"").replace(/<p>/g,"").replace(/<\/p>/,"").replace(/ */g,"").match(/^(<\/p>)*$/)?n.remarks=!1:(n.remarks=n.remarks.replace(/<u>/g,"<span style='text-decoration:underline'>"),n.remarks=n.remarks.replace(/<\/u>/g,"</span>")))}return t.setData({journeyGuide:n}),n})).catch((function(e){return{}}))},getBrightPointList:function(e){return e.brightPointList||[]},getVideoAndPhotoList:function(e){return{videoList:e.videoList||[],photoStageList:e.photoStageList||[]}},judgeIsFans:function(e){var t=e&&e.saleRemindVO&&e.saleRemindVO.onSaleTime,n=e&&e.privilegeActivityVo;if(!n)return!1;var o=n.privilegeActivityStatus,a=n.activityType,r=n.configWay;return t&&3===a&&[4,5].includes(r)&&(1===o||4===o||5===o)},getPerformanceSaleStatus:function(e){return e.saleStatus},getButtonContext:function(e){return e.buttonContext},getSaleRemindInfo:function(e){return e.saleRemindVO},getIsNeedOnSaleRemind:function(e){return e.needRemind?1:0},getTags:function(e){var t=e.exclusive,n=2;return 1===t&&(n=1),2===t&&(n=0),n},getPriorBuyStatus:function(e){return e.ticketRobbingProject?1:0},getBoostInfo:function(e){return e.boostSaleRemindVO},getIsSelectSeatProject:function(e){return e.seatType},getIsNeedSoldOutRegister:function(e){return e.stockOutRegister?1:0},getIsNeedAnswer:function(e){return e.needAnswer},getIsShowBuyButton:function(e,t){return!t.invalidProject},getIsNeedShowCountDownComponent:function(e){var t=e.saleRemindVO;return!!t&&t.needCountDown},getActivitiesInfo:function(e){var t=e.kingHonorFlag,n=e.externalActivity,o=void 0;return e.kingHonorParam&&(o=e.kingHonorParam),{isDuringActivities:t,needParmas:o,isExternalActivity:n}},getIsNeedRemindWithPriceModal:function(e){return e.needRemindPrice},getRemindTicketPriceList:function(e){var t=e.ticketPriceList||[];return t.map((function(e){return e.selected=!1,e}))},getCheckCrowdedInfo:function(e){return e.currentLimit},getProjectVideoInfo:function(e){return e.projectVideoVO},getIsShowVideo:function(e){if(!e)return!1;var t=e.validDate;return Date.parse(new Date)<t},getIsAssemble:function(e){return e.isAssemble?1:0},getAssembleInfo:function(e){return e.projectDetailAssembleVO},getProjectType:function(e){return e.activityType},formatOnSaleTimeInfo:function(e){var t=e.onSaleTime,n=void 0===t?null:t;if(!n)return{};var o=d.default.formatOnSaleTime(n);return o.onSaleTimeInfo.monthText=d.default._pad(o.onSaleTimeInfo.monthText),o.onSaleTimeInfo.dayText=d.default._pad(o.onSaleTimeInfo.dayText),o},setCountDown:function(e,t){var n=this,o=e.onSaleTime,a=e.projectOnSaleTime;if(o&&1===t||this.data.isFans){var r=this,i=r.data.mistiming;this.clearCountDown(),r.countdownInterval=setInterval((function(){var e=(new Date).getTime(),s=e-i;s>o&&(n.data.hasChangeStatus||1!==t||(r.changeToOnSale(),n.setData({hasChangeStatus:!0})),n.data.isFans?s>a&&(clearInterval(r.countdownInterval),n.setData({countDownEnd:!0})):(clearInterval(r.countdownInterval),n.setData({countDownEnd:!0}))),r.setData({currentTime:e,nowTime:s})}),200)}},setChangePriorBuyStatusCountDown:function(e,t){var o=this;return n(regeneratorRuntime.mark((function a(){var r,i,s,c,u;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=o,i=o.data.mistiming,e&&(s=r.getBoostInfo(t),c=s.releaseEndTime,(new Date).getTime()-i,u=setInterval(n(regeneratorRuntime.mark((function e(){var n,a,s,u,d,l,m;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!((new Date).getTime()-i>c)){e.next=9;break}return e.next=4,r.queryPriorBuyStatus(t.performanceId);case 4:n=e.sent,a=r.data,s=a.saleStatus,u=a.isAssemble,d=o.calculateIsActivityStatus(s,n,u),l=d.isActivity,m=d.activityType,clearInterval(r.priorbuyInterval),r.setData({priorBuyStatus:n,isActivity:l,activityType:m});case 9:case"end":return e.stop()}}),e,o)}))),1e3),o.priorbuyInterval=u);case 3:case"end":return a.stop()}}),a,o)})))()},queryPriorBuyStatus:function(e){return _.request().get(R+"/performance/boostActivity/isBoostActivity").query({sellChannel:7,performanceId:e,token:_.$user.token}).end().then((function(e){return e.body})).then((function(e){var t=e.code,n=e.data;return 200!==t?0:n?1:0})).catch((function(e){return 0}))},clearCountDown:function(){this.countdownInterval&&(clearInterval(this.countdownInterval),this.countdownInterval=null)},clearPriorBuyCountDown:function(){this.priorbuyInterval&&clearInterval(this.priorbuyInterval)},changeToOnSale:function(){var e=this.data,t=e.beforeSaleStatus,n=e.isSelectSeatProject,o=e.isNeedOnSaleRemind,a=e.priorBuyStatus,r=e.isAssemble,i=2===t.onSaleStatus?2:3,s=this.caculateTextAndReaction(i,n,o,t,this.data.performanceInfo),c=s.btnText,u=s.reaction,d=s.btnType,l=this.calculateIsActivityStatus(i,a,r),m=l.isActivity,h=l.activityType;this.setData({btnText:c,btnType:d,reaction:u,saleStatus:i,isActivity:m,activityType:h})},modifyDestinationAccordingActivities:function(e){var t=this;return n(regeneratorRuntime.mark((function o(){var r,i,c,u;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(e){o.next=2;break}return o.abrupt("return",void 0);case 2:if(!t.data.activitiesInfo.isExternalActivity){o.next=4;break}return o.abrupt("return",e);case 4:return r=e,i=t,c=t.data.id,u=function(){var e=n(regeneratorRuntime.mark((function e(n){var o,c,d,l,m,h,f,g,v,w,b,y,S,T,I;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i.data.activitiesInfo.isDuringActivities){e.next=2;break}return e.abrupt("return",r);case 2:if(o=i.data.activitiesInfo.needParmas,c=s.default.getCurrentPageUrlWithArgs(),d=t.getUrlParams(c)||{},d.kingToken,d.openid,d.salt,l={performanceId:n},o)for(m=0;m<o.length;m++)h=o[m],l[h]=d[h];return f={},l.performanceId&&(f.projectId=l.performanceId),l.salt&&(f.salt=l.salt),l.openId&&(f.thirdUserId=l.openId),l.validationMessage&&(f.signature=l.validationMessage),l.isStressTest&&(f.isStressTest=l.isStressTest),l.eventType&&(f.eventCode=l.eventType),l.eventId&&(f.eventId=l.eventId),e.next=18,_.request().post("/event/qualification/validate").header("content-type","application/json").query({token:_.$user.token,sellChannel:7}).host("myOdea").send(a({},f)).allowErrObj().end();case 18:if(g=e.sent,v=g.body,w=(0,p.formatNewWebRes)(v),b=w.code,y=w.msg,S=w.data,403!==b){e.next=28;break}return e.next=24,_.silentLogin();case 24:return e.next=26,u(n);case 26:return T=e.sent,e.abrupt("return",T);case 28:if(200!==b){e.next=30;break}return e.abrupt("return",r);case 30:if(1406!==b){e.next=36;break}if(!y){e.next=34;break}return wx.showModal({content:y,showCancel:!1,confirmText:S.btnText?S.btnText:"去验证",confirmColor:"#ff0000",success:function(){var e=i.dealMiNiProgramOrH5(""+S.url);i.leavePageTo(e)}}),e.abrupt("return",void 0);case 34:return I=i.dealMiNiProgramOrH5(""+S.url),e.abrupt("return",i.leavePageTo(I));case 36:if(!y){e.next=39;break}return t.toast(y),e.abrupt("return",void 0);case 39:case"end":return e.stop()}}),e,t)})));return function(t){return e.apply(this,arguments)}}(),o.next=10,u(c);case 10:return r=o.sent,o.abrupt("return",r);case 12:case"end":return o.stop()}}),o,t)})))()},dealMiNiProgramOrH5:function(e){return e=e+(1===e.split("?").length?"?":"&")+"token="+_.$user.token+"&id="+this.data.id,/^https?:\/\//i.test(e)?this.jumpToWebview(e):e},leavePageTo:function(e){this.closeCrowdedToast(),"string"==typeof e&&e.length>0&&(/\/pages\/showsubs\/webview\/webview/.test(e)?_.login().then((function(){_.goto(e)})).catch():_.goto(e))},navigatoAnswerPageOrYieldCallback:function(e,t){var o=this;return n(regeneratorRuntime.mark((function n(){var a,r,i,s,c,u,d,l,m;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(e){n.next=2;break}return n.abrupt("return",!1);case 2:if(a=o.data,r=a.id,a.performanceInfo,i=o.data.performanceInfo||{},i.needAnswer){n.next=7;break}return t(),n.abrupt("return");case 7:return s=!1,c=_.get("_show_hasAnswerNewQuestion"),(u=c&&c[r])&&(s=u.timestamp+1e3*u.expires>new Date),d="/pages/showsubs/newQuestion/index?pId="+r,l="_show_NewPageFromKey",n.next=15,o.getIsNeedNewAnswer(Boolean(s));case 15:if("error"!==(m=n.sent)){n.next=18;break}return n.abrupt("return",!1);case 18:"xianqiang_lijiqiangzuo"===o.data.btnType&&(m=!1),m||t(),m&&(_.set(l,e),_.goto(d));case 22:case"end":return n.stop()}}),n,o)})))()},checkCrowdedStatus:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){var o;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=void 0,e){n.next=5;break}o=void 0,n.next=16;break;case 5:if(t.data.answerCrowded){n.next=10;break}o=e,n.next=16;break;case 10:return n.next=12,t.getCrowdedStatusFromServer();case 12:if(!n.sent){n.next=15;break}return n.abrupt("return",void 0);case 15:o=e;case 16:return n.abrupt("return",o);case 17:case"end":return n.stop()}}),n,t)})))()},getCrowdedStatusFromServer:function(){var e=this;return n(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",_.request().get(R+"/v2/performance/networkStatus").end().then((function(e){return e.body})).then((function(e){var t=e.code,n=e.data;return 200!==t||!n})).catch((function(){return!0})));case 1:case"end":return e.stop()}}),t,e)})))()},presaleOnsaleTips:function(e){var t=e.detail.text;this.toast(t+"，请耐心等待")},normalButtonReaction:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(t.data.canButtonReact){n.next=3;break}return n.abrupt("return");case 3:return t.setData({canButtonReact:!1}),t.setSharerTag(),n.prev=5,n.next=8,t.buttonReaction(e&&e.detail);case 8:n.next=14;break;case 10:n.prev=10,n.t0=n.catch(5);try{n.t0.message="新项目详情页-点击购票按钮报错-"+n.t0.name+":"+n.t0.message}catch(e){}t.reportError(n.t0);case 14:return n.prev=14,setTimeout((function(){t.setData({canButtonReact:!0})}),1e3),t.buttonOntapStats(),n.finish(14);case 18:case"end":return n.stop()}}),n,t,[[5,10,14,18]])})))()},buttonOntapStats:function(e){var t=this.data,n=t.btnType;t.btnText,"tixingwo"!==n&&"yuyuepiaodang"!==n||this.onSaleRemindMeClick(e),"lijiyuding"===n&&this.bookTicketsNowStatus(),"lijigoupiao"===n&&this.buyTicketsNowStats(),"xuanzuogoupiao"===n&&this.selectSeatBuyTickets()},buttonReaction:function(e){var t=this;return n(regeneratorRuntime.mark((function e(){var n,o,a,r,i,s,c,u,d,l,m,h,f,p,g,v,w,b,y,S,T;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t,o=t.data,a=o.reaction,r=o.id,i=o.isPrivilege,"unknown"!==a&&"noop"!==a){e.next=4;break}return e.abrupt("return",!1);case 4:if(s=void 0,"preTicket"!==a){e.next=14;break}if(c=t.data.performanceInfo,u=c.modelStyle,d=c.performanceId,l=t.data,m=l.mistiming,h=l.beforeSaleStatus,f=h.onSaleTime,p=Date.now()-m,!(f&&f-p<4e3)){e.next=13;break}return wx.showToast({title:"即将开售，请关注开售时间",icon:"none",duration:2e3}),e.abrupt("return");case 13:s="/pages/showsubs/pre-ticket/v2/index?id="+d+"&modelStyle="+u+"&isNewPage=true";case 14:if("showRemindModal"!==a){e.next=23;break}return e.prev=15,e.next=18,t.registerRemindPhone();case 18:return e.abrupt("return");case 21:e.prev=21,e.t0=e.catch(15);case 23:if(e.prev=23,t.data.isShowCrowdedToast||t.showLoading(3e3),!i){e.next=34;break}return e.next=28,t.validateActivity();case 28:if(void 0!==(g=e.sent)){e.next=31;break}return e.abrupt("return");case 31:if(!g||!0===g){e.next=34;break}return t.leavePageTo(g),e.abrupt("return");case 34:if(v=t.data,w=v.performanceInfo,b=v.activitiesInfo,y=w.performanceId,S=w.activityType,!(0===S&&["jumpToSelectTicketsPage","reactionAccordingToShowInfoAndAreaInfo"].includes(a))||!b.isExternalActivity){e.next=43;break}return e.next=40,t.validateCheck(y);case 40:if(e.sent){e.next=43;break}return e.abrupt("return",void 0);case 43:if("jumpToSelectTicketsPage"===a&&(0===S&&(s=n.jumpToSelectTicketsPage(r)),s=n.jumpToSelectTicketsPage(r)),"reactionAccordingToShowInfoAndAreaInfo"!==a){e.next=48;break}return e.next=47,t.reactionAccordingToShowInfoAndAreaInfo();case 47:s=e.sent;case 48:if("reactionAccordingFirstBuyCounts"!==a){e.next=52;break}return e.next=51,t.reactionAccordingFirstBuyCounts();case 51:s=e.sent;case 52:return"projectDelay"===a&&(t.addCollection(),s=void 0),e.next=55,n.checkCrowdedStatus(s);case 55:return s=e.sent,e.next=58,n.modifyDestinationAccordingActivities(s);case 58:return s=e.sent,T=function(){n.leavePageTo(s)},e.next=62,n.navigatoAnswerPageOrYieldCallback(s,T);case 62:return e.prev=62,t.hideLoading(),e.finish(62);case 65:case"end":return e.stop()}}),e,t,[[15,21],[23,,62,65]])})))()},caculateTextAndReaction:function(e,n,o,a,r,i){if(999===e||999===n||999===o||0===e)return{btnText:"unknown",reaction:"unknown",btnType:"unknown"};var s=void 0,c=void 0;if(1===e&&1===o&&1===a.needPreSelect)return{btnText:s=a&&a.register?"已 预 约":"预约抢票 快人一步",reaction:c="preTicket",btnType:"yuyuepiaodang"};if(1===e&&0===o&&1===a.onSaleStatus)return{btnText:s="即将开售",reaction:c="noop",btnType:"jijiangkaishou"};if(1===e&&0===o&&2===a.onSaleStatus)return{btnText:s="即将开抢",reaction:c="noop",btnType:"jijiangyushou"};if(1===e&&1===o)return{btnText:s=a&&a.register?"已 预 约":"预约抢票",reaction:c="showRemindModal",btnType:"tixingwo"};if((e===h.BUTTONSTATUS.PRESALE||e===h.BUTTONSTATUS.SELLOUTPRE)&&!n)return s=r.showCoupon?"特惠预订":"立即预订",c="jumpToSelectTicketsPage",e===h.BUTTONSTATUS.SELLOUTPRE&&(s=this.saleOutShowText(i)),{btnText:s,reaction:c,btnType:"lijiyuding"};if((e===h.BUTTONSTATUS.PRESALE||e===h.BUTTONSTATUS.SELLOUTPRE)&&n)return s=r.showCoupon?"特惠选座":"选座购票",c="reactionAccordingToShowInfoAndAreaInfo",e===h.BUTTONSTATUS.SELLOUTPRE&&(s=this.saleOutShowText(i)),{btnText:s,reaction:c,btnType:"xuanzuogoupiao"};if((e===h.BUTTONSTATUS.ONSALE||e===h.BUTTONSTATUS.SELLOUT)&&!n){s=r.showCoupon?"特惠购票":"立即购票",c="jumpToSelectTicketsPage";var u=r||{},d=u.sellPriceList,l=u.categoryId,m=u.promotional;if(14===l){var f=null;d&&d[0]&&(s=d[0]+"元起，立即购票",f=+d[0]);var p=(m||{}).discountList,g=Math.min.apply(Math,t((p||[]).map((function(e){return e.sellPrice}))));null!==f&&Number.isFinite(g)&&g<f&&(s=g+"元起，特惠购票")}return e===h.BUTTONSTATUS.SELLOUT&&(s=this.saleOutShowText(i)),{btnText:s,reaction:c,btnType:"lijigoupiao"}}if((e===h.BUTTONSTATUS.ONSALE||e===h.BUTTONSTATUS.SELLOUT)&&n)return s=r.showCoupon?"特惠选座":"选座购票",c="reactionAccordingToShowInfoAndAreaInfo",e===h.BUTTONSTATUS.SELLOUT&&(s=this.saleOutShowText(i)),{btnText:s,reaction:c,btnType:"xuanzuogoupiao"};if(13===e)return{btnText:s="演出延期",reaction:c="projectDelay",btnType:"yanchuyanqi"};if(6===e||14===e)return{btnText:6===e?"已结束":"演出取消",reaction:c="noop",btnType:"end"};if([15,16,17].includes(e)){var v="";return n?(c="reactionAccordingToShowInfoAndAreaInfo",v="yanchubufenquxiaoyanqseat"):(c="jumpToSelectTicketsPage",v="yanchubufenquxiaoyanq"),{btnText:{15:"演出部分延期",16:"演出部分取消",17:"演出部分取消/延期"}[e],reaction:c,btnType:v}}},saleOutShowText:function(e){return e?k.REGISTERED:k.UNREGISTERED},addCollection:function(e){this.setData({showDelayModal:!0})},openDelay:function(){this.collectOn()},closeDelayModal:function(){this.setData({showDelayModal:!1})},calculateIsActivityStatus:function(e,t,n){var o=!1,a="no";return 1===e&&1===t&&(o=!0,a="priorBuy"),2!==e&&3!==e&&4!==e&&5!==e&&15!==e&&16!==e&&17!==e||1!==n&&1!==t||(o=!0,1===t&&(a="priorBuy"),1===n&&(a="pintuan")),{isActivity:o,activityType:a}},firstBuyFirstGetToast:function(e){this.toast("这是先付先抢的提醒语句")},jumpToSelectTicketsPage:function(e){return"/pages/showsubs/ticket-level/v2/index?id="+e+"&modelStyle="+this.data.performanceInfo.modelStyle+"&isNewPage=true&isHotProject="+Number(this.data.isDegradeCalPrice)},hintToSellEvent:function(e){var t=this,n="本场次于 "+(0,l.formatDate)(new Date(e.detail),"M月d日 h时m分")+"开售";this.setData({toSellToast:!0,toSellText:n}),setTimeout((function(){t.setData({toSellToast:!1,toSellText:""})}),3e3)},reactionAccordingToShowInfoAndAreaInfo:function(){var e=this;return n(regeneratorRuntime.mark((function t(){var n,o,a,r,i,s,c,u,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data.performanceInfo,o=n.modelStyle,a=n.directlyJumpSeat,r=n.performanceId,t.prev=1,i=!1,!e.data.isShowedCountDown){t.next=10;break}return t.next=6,e.getJumpInfo({projectId:r});case 6:1===t.sent&&(i=!0),t.next=11;break;case 10:a&&(i=!0);case 11:if(!i){t.next=23;break}return s=function(e,t){var n=e;return Object.keys(t).forEach((function(e){null!=t[e]&&(n+=n.includes("?")?"&"+e+"="+t[e]:"?"+e+"="+t[e])})),n},c=e.data.id,e.showLoading(3e3),t.next=17,e.getShowInfoById(c);case 17:return u=t.sent,d=(0,f.getH5Domain)(),wx.getStorageSync("webview-swimlane")&&(d="https://"+wx.getStorageSync("webview-swimlane")+"-sl-h5.51ping.com"),t.abrupt("return",e.jumpToWebview2(s(d+"/myshowfe/trade/seat",{id:r,modelStyle:o,sId:u[0].showId,sName:encodeURIComponent(u[0].showName),isSingleShow:!0,prevPage:"detail"})));case 23:return e.hideLoading(),t.abrupt("return",e.jumpToSelectTicketsPage(r));case 25:t.next=33;break;case 27:t.prev=27,t.t0=t.catch(1),"server error"===t.t0.message&&e.errorHandler("reactionServerError",w.ERROR_TEXT),"request showinfo error"!==t.t0.message&&"requeset areainfo error"!==t.t0.message||e.errorHandler("reactionNetworkError",w.ERROR_TEXT);try{t.t0.message="新项目详情页-选座项目跳转报错-"+t.t0.name+":"+t.t0.message}catch(e){}e.reportError(t.t0);case 33:case"end":return t.stop()}}),t,e,[[1,27]])})))()},getJumpInfo:function(e){var t=this,o=e.projectId;return n(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",_.request().get("/project/jumpInfo?projectId="+o+"&detailType=1").header({token:_.$user.token,"content-type":"application/json"}).host("myOdea").end().then((function(e){return e.body})).then((function(e){var t=e.error,n=e.data;if(null!=t)throw new Error("server error");return n.jumpAddress})).catch((function(e){if("server error"===e.message)throw e;throw new Error("request showinfo error")})));case 1:case"end":return e.stop()}}),e,t)})))()},validateCheck:function(e){var t=this;return _.request().post("/event/qualification/validate").header("content-type","application/json").host("myOdea").send({projectId:e}).allowErrObj().end().then((function(e){var n=(0,p.formatNewWebRes)(e.body),o=n.code,a=n.data,r=n.msg;if(200===o&&a)return!0;if(t.toast(r),[14061,14062,14064,14065,14066].includes(o)){var i=a.navigateMiniProgram;setTimeout((function(){t.gotoThirdPage(i)}),1e3)}})).catch((function(e){if("server error"===e.message)throw e;throw new Error("request showinfo error")}))},gotoThirdPage:function(e){var t=e||{},n=t.appId,o=void 0===n?"":n,a=t.path,r=void 0===a?"":a,i=t.extraData,s=void 0===i?"{}":i,c=t.envVersion,u=void 0===c?"":c;s=JSON.parse(s),wx.navigateToMiniProgram({appId:o,path:r,extraData:s,envVersion:u})},getShowInfoById:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",_.request().post("/project/shows?sellChannel=7").header({token:_.$user.token,"content-type":"application/json"}).send({projectId:e}).allowErrObj().host("myOdea").end().then((function(e){return e.body})).then((function(e){var n=e.error,o=e.data,a=n||{},r=a.code,i=void 0===r?"":r,s=a.message;if(w.LIMIT_CODE.includes(i))return setTimeout((function(){t.toast(s)}),0),!1;if(1005===i)return t.toast("演出信息发生变化，为您重新查询"),setTimeout((function(){t.reload()}),2e3),!1;if(null!=n)throw new Error("server error");return o.showListVO})).catch((function(e){if("server error"===e.message)throw e;throw new Error("request showinfo error")})));case 1:case"end":return n.stop()}}),n,t)})))()},jumpToVideo:function(){this.onVideoClick();var e=this.data.projectVideoInfo;if(e&&e.mtCubeUrl){var t=this.jumpToWebview(e.mtCubeUrl)+"&imgUrl="+encodeURIComponent(e.picUrl)+"&adTitle="+this.data.performanceInfo.name;_.goto(t)}},jumpToSelectSeatById:function(e,t,n,o){var a=void 0;return a=o?"https://h5.dianping.com/app/movieshoworder/select-seats.html?pId="+e+"&sId="+t+"&aId="+n+"&buyTicketId="+o.buyTicketId+"&buyTicketNum="+o.buyTicketNum+"&buyOrderId="+o.buyOrderId+"&wxAppId="+i.appid+"&wxOpenId="+_.$user.openId:"https://h5.dianping.com/app/movieshoworder/select-seats.html?pId="+e+"&sId="+t+"&aId="+n+"&wxAppId="+i.appid+"&wxOpenId="+_.$user.openId,this.jumpToWebview(a)},jumpToSelectAreaById:function(e,t,n){var o=void 0;return o=n?"https://h5.dianping.com/app/movieshoworder/seat-area.html?pId="+e+"&sId="+t+"&buyTicketId="+n.buyTicketId+"&buyTicketNum="+n.buyTicketNum+"&buyOrderId="+n.buyOrderId+"&wxAppId="+i.appid+"&wxOpenId="+_.$user.openId:"https://h5.dianping.com/app/movieshoworder/seat-area.html?pId="+e+"&sId="+t+"&wxAppId="+i.appid+"&wxOpenId="+_.$user.openId,this.jumpToWebview(o)},openPrivilege:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){var o;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,t.validateActivity();case 2:if(void 0!==(o=n.sent)){n.next=5;break}return n.abrupt("return");case 5:e&&e.currentTarget&&e.currentTarget.dataset.beforesale&&(o+="&beforeSale=true"),t.leavePageTo(o);case 7:case"end":return n.stop()}}),n,t)})))()},openPrivilegePreSale:function(){var e=this;return n(regeneratorRuntime.mark((function t(){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.validateActivity();case 2:n=t.sent,e.leavePageTo(n+"&beforeSale=true");case 4:case"end":return t.stop()}}),t,e)})))()},getValidateResult:function(){var e=this,t=this.data.isPrivilege,n=(this.data.performanceInfo||{}).performanceId;t&&n&&_.request().get("/my/odea/privilege/activity/validateMessage?projectId="+n).header({"content-type":"application/json",token:_.$user&&_.$user.token}).query({sellChannel:7,token:(0,r.default)(_.$user).token}).host("myodea").allowErrObj().end().then((function(e){return e.body})).then((function(t){var n=(0,p.formatNewWebRes)(t),o=n.code,a=(n.data||{}).valid;e.setData({validateResult:200===o&&!!a||1005===o})}))},validateActivity:function(){var e=this;return n(regeneratorRuntime.mark((function t(){var n,o,a,i,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.performanceInfo,o=n.performanceId,a=n.seatType,i=1===a,s=void 0,t.next=5,_.request().get("/my/odea/privilege/activity/validateMessage?projectId="+o).query({sellChannel:7,token:(0,r.default)(_.$user).token}).header({"content-type":"application/json",token:_.$user&&_.$user.token}).host("myodea").allowErrObj().end().then((function(e){return e.body})).then((function(t){var n=(0,p.formatNewWebRes)(t),a=n.code,r=n.msg,c=n.data;if(403===a&&_.silentLogin(),w.LIMIT_CODE.includes(a))e.toast(w.ERROR_TEXT);else if(200===a){var u=c.activityId;if(c.valid){if(i)return void(s=!0);s="/pages/showsubs/ticket-level/v2/index?id="+o+"&activityId="+u+"&modelStyle=6&isNewPage=true&isHotProject="+Number(e.data.isDegradeCalPrice)}else{var d="";i&&(d="&beforeSale="+i),s="/pages/showsubs/privilege/index?id="+o+"&activityId="+u+d+"&isNewPage=true"}}else e.toast(r||w.ERROR_TEXT)})).catch((function(e){}));case 5:return t.abrupt("return",s);case 6:case"end":return t.stop()}}),t,e)})))()},jumpToWebview:function(e){return"/pages/showsubs/webview/webview?url="+encodeURIComponent(e)},onShowItemClick:function(e){var t=this,o=e.detail,a=o.showId,r=o.showStatus,i=o.onSaleTime,s=this;3!==r?this.setData({selectedShowId:a},n(regeneratorRuntime.mark((function e(){var n,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s.showItemClickStats(),e.prev=1,e.next=4,s.reactionAccordingAreaInfo(a);case 4:return n=e.sent,e.next=7,s.checkCrowdedStatus(n);case 7:return n=e.sent,e.next=10,s.modifyDestinationAccordingActivities(n);case 10:n=e.sent,o=function(){s.leavePageTo(n)},s.navigatoAnswerPageOrYieldCallback(n,o),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),"server error"===e.t0.message&&s.errorHandler("reactionNetworkError",w.ERROR_TEXT),"requeset areainfo error"===e.t0.message&&s.errorHandler("reactionNetworkError",w.ERROR_TEXT);case 19:return e.prev=19,e.finish(19);case 21:case"end":return e.stop()}}),e,t,[[1,15,19,21]])})))):s.hintToSellEvent({detail:i})},showCrowdedToast:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";if(t=t||{},this.closeCrowdedToastTimer){clearTimeout(this.closeCrowdedToastTimer),this.closeCrowdedToastTimer=null;var o=this.selectComponent("#crowded-toast");o&&o.hideMask()}this.setData({limitCount:this.data.limitCount+1,isShowCrowdedToast:!0,crowdBgUrl:t.url2||"",interval:e===w.HAS_COUNTTIME_LIMIT_CODE?t.interval||w.LIMITCONFIG.interval:0,showCrowdedButtonText:t.buttonText||w.LIMITCONFIG.buttonText,crowdedContent:w.LIMIT_CODE.includes(e)?t.text||w.LIMITCONFIG.limitContent:w.LIMITCONFIG.errorContent,crowdedType:n})},handleCrowdedModalClick:function(){"button"===this.data.crowdedType?this.normalButtonReaction():this.setData({isShowCrowdedToast:!1})},closeCrowdedToast:function(e){var t=this;if(!w.LIMIT_CODE.includes(e)){var n=this.selectComponent("#crowded-toast");this.closeCrowdedToastTimer=null,n?(n.showMask(),this.closeCrowdedToastTimer=setTimeout((function(){t.setData({isShowCrowdedToast:!1})}),300)):this.setData({isShowCrowdedToast:!1})}},priorBuy:function(){_.goto("/pages/showsubs/assistbuy/detail?id="+this.data.id),this.priorBuyClickStats()},getPhoneNumberAndPriorBuy:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){var o,a,r,i;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=t,a=t.data.bindButtonInfo,r=function(){o.priorBuy()},i=a.priority,n.next=6,t.getPhoneNumber(e.detail,r,i);case 6:t.priorBuyClickStats();case 7:case"end":return n.stop()}}),n,t)})))()},goToAssemble:function(){var e=this.data.assembleInfo,t=e.activityID,n=e.projectId;_.goto("/pages/showsubs/activity/group/detail/index?projectId="+n+"&activityId="+t+"&from=yanchu")},assembleButtonHandler:function(){try{this.asssembleButtonClickStats()}catch(e){}this.goToAssemble()},showOnSaleRemindModal:function(){var e=this.getAuthorizationNumberToBeRemind()||this.getDefaultNumberToBeRemind();this.setData({showSalRemindModal:!0,numberToBeRemind:e})},getAuthorizationNumberToBeRemind:function(){return getApp().$user.mobile||this.data.userPhoneNumber},getDefaultNumberToBeRemind:function(){var e=_.$user.mobile,t=this.getPreviousNumberFromStorage();return"number"!=typeof t&&"string"!=typeof t||11!==t.toString().length?e||"":t},closeOnSaleRemindModal:function(){this.setData({showSalRemindModal:!1,numberToBeRemind:""}),this.data.isShowReminderPublic&&this.setData({isShowReminderPublicModal:!0}),this.statsHandler("saleRemindKnowClickStats")},registerRemindPhone:function(){var e=this;return n(regeneratorRuntime.mark((function t(){var n,o,i,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(n=e.data.beforeSaleStatus)||!n.register){t.next=4;break}return wx.showToast({title:"已预约，请耐心等候",icon:"none",duration:5e3}),t.abrupt("return");case 4:return t.next=6,e.requestSubscribeMessage({tplKey:"show_sale_remind",biz:"show",isShowGuide:!1}).catch((function(e){return e}));case 6:if((o=t.sent)&&o.success&&o.allAccept){t.next=10;break}return wx.showToast({title:"预约失败，请在右上角-设置-订阅消息中选择接收",icon:"none",duration:5e3}),t.abrupt("return");case 10:return i=e.data.id,e.showLoading(3e3),t.next=14,_.request().post("/my/odea/project/detail/reserveReminder").query({channelId:7,token:(0,r.default)(_.$user).token,sellChannel:7}).header("content-type","application/json").host("myodea").allowErrObj().send(JSON.stringify({projectId:i,avatarUrl:_.getPropSafely("wxUserInfo.avatarUrl",_.$user,""),channelExtendInfo:{weiXinChannle:{openId:_.$user.openId}}})).end().then((function(e){return e.body})).then((function(t){e.hideLoading();var o=(t.data,t.success),r=t.error;o?(e.statsHandler("saleRemindMeViewStats"),wx.showToast({title:"预约成功，将在开抢前5分钟提醒您，请留意服务通知",icon:"none",duration:3e3}),e.setData({btnText:"已 预 约",beforeSaleStatus:a({},n,{register:!0})})):r&&1007===r.code?(wx.showToast({icon:"none",title:"项目已开售",duration:2e3}),e.reload()):wx.showToast({title:r.message,icon:"none",duration:3e3})})).catch((function(t){wx.showToast({title:t.message,icon:"none",duration:3e3}),e.hideLoading()}));case 14:return s=t.sent,t.abrupt("return",s);case 16:case"end":return t.stop()}}),t,e)})))()},changePrivilegeStatus:function(e){var t=Number(e.detail),n=this.data.performanceInfo;t?n.privilegeActivityVo.reminderProject=!0:n.privilegeActivityVo.reminderActivity=!0,this.setData({performanceInfo:n})},showOnSaleRemindModalWithPriceTags:function(){var e=this.getDefaultNumberToBeRemind();this.setData({showSaleRemindModalWithTags:!0,numberToBeRemind:e})},closeOnSaleRemindModalWithPriceTags:function(){var e=this.data.remindTicketPriceList;e=e.map((function(e){return e.selected=!1,e})),this.setData({showSaleRemindModalWithTags:!1,numberToBeRemind:"",remindTicketPriceList:e})},onSaleRemindModalWithPriceTagsInputChange:function(e){var t=e.detail;this.setData({numberToBeRemind:t})},onPriceTagsSelected:function(e){var t=e.detail,n=this.data.remindTicketPriceList,o=n.findIndex((function(e){return e.ticketPriceId===t.ticketPriceId})),a=n[o];a.selected=!a.selected,this.setData({remindTicketPriceList:n})},onSaleRemindModalWithPriceTagsSubmit:function(e){var t=this;return n(regeneratorRuntime.mark((function n(){var o,r,i,s,c,u,d;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=t.data,r=o.remindTicketPriceList,o.isNeedRemindWithPriceModal,i=o.isShowReminderPublic,s=e.detail.formId,0!==(c=r.filter((function(e){return!!e.selected}))).length){n.next=6;break}return t.toast("请选择票档再提交"),n.abrupt("return");case 6:return c=c.map((function(e){var t=a({},e);return delete t.selected,t})),u={detail:s},n.next=10,t.registerRemindPhone(u,c);case 10:if("success"!==(d=n.sent)){n.next=17;break}if(t.setPreviousNumberToStorage(),t.toast("预约成功"),!i){n.next=17;break}return t.openReminderPublicModal(),n.abrupt("return");case 17:"fail"===d&&t.errorHandler("reactionServerError","预约抢票设置失败"),"network"===d&&t.errorHandler("reactionNetworkError","网络异常,请稍后尝试");case 19:case"end":return n.stop()}}),n,t)})))()},setPreviousNumberToStorage:function(){var e=this.data.previousSuccessRemindNumber;_.set("previousSuccessRemindNumber_detail",e)},getPreviousNumberFromStorage:function(){return _.get("previousSuccessRemindNumber_detail")},recommandRedirOrNavi:function(){return getCurrentPages().length>3},closeShareModal:function(){this.setData({showFlag:0})},drawShareModal:function(){this.drawShareModalStats(),this.setData({showFlag:2})},onShareAppMessage:function(){this.shareToFriendStats(),this.shareCallBack();var e=this.data,t=e.performanceInfo.name,n=e.options.salesWay,o=e.id;try{this.getShareNumber()}catch(e){}return{title:t,desc:"推荐你一个超精彩演出，一起去看吧~",path:"/pages/show/detail/v2/index?utm_source=userid"+_.getPropSafely("$user.userId",_,0)+"&id="+o+(n?"&salesWay=true":"")+"&isNewPage=true"}},shareCallBack:function(){try{_.request().post("/forward/project").header({"content-type":"application/json",token:_.$user.token}).host("yanchu").query({sellChannel:7}).send({opType:1,projectId:this.performanceId,opObjectId:this.performanceId}).end().then((function(e){return e.body})).catch((function(){throw new Error("server error")}))}catch(e){}},showShareModal:function(){this.setData({showFlag:1,shareImgUrl:""})},goToPhoto:function(){var e="/pages/showsubs/photo/index?id="+this.performanceId;this.photoMoreClickStats(),_.goto(e)},goToVideo:function(e){var t=e.detail.vid,n="/pages/showsubs/video/index?id="+this.performanceId+"&vid="+t;this.videoOrPhotoClickStats(),_.goto(n)},goToMusic:function(e){var t=e.detail.url,n=this.jumpToWebview(t);this.musicClickStats(),_.goto(n)},loginRefresh:function(e){this.getUserPhoneNumber(),this.getCollectState(),"silentLogin"!==e&&this.refreshFirstGetStatus()},noLoginModal:!0,getCollectState:function(){var e=this;_.request().get("/maoyansh/myshow/ajax/newFavor/loadFavor").query({token:_.$user.token,sellChannel:7,favorType:1,favorId:this.performanceId}).end().then((function(e){return e.body})).then((function(t){200===t.code&&null!==t.data&&e.setData({isCollect:!0})})).catch()},collect:function(){this.collectOn()},ensureLoginAndOnCollect:function(){_.$user.token?this.collectOn():_.goto("/pages/login/index")},collectOn:function(){var e=this;return n(regeneratorRuntime.mark((function t(){var n,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.collectStats(),n=e.data.isCollect&&!e.data.showDelayModal?"cancelFavor":"addFavor",o=e.data.isCollect?"已取消想看~":"已标记想看~储存到“我的”",t.prev=3,t.next=6,_.request().post("/maoyansh/myshow/ajax/newFavor/"+n).header("content-type","application/json").query({token:_.$user.token,sellChannel:7,wxOpenId:_.$user.openId,wxAppId:i.appid}).send({favorType:1,favorId:e.data.performanceInfo.performanceId,avatarUrl:_.getPropSafely("wxUserInfo.avatarUrl",_.$user,"")}).end().then((function(e){return e.body})).then((function(t){if(200===t.code&&t.data){if(e.data.performanceInfo.wantToSeeCount){var n=e.data.isCollect?--e.data.performanceInfo.wantToSeeCount:++e.data.performanceInfo.wantToSeeCount;e.setData({performanceInfo:a({},e.data.performanceInfo,{wantToSeeCount:n})})}e.setData({isCollect:!e.data.isCollect}),e.closeDelayModal(),e.data.showDelayModal?wx.showToast({title:"已标记想看~储存到“我的”",icon:"none"}):e.toast(o,1500)}else{if(w.LIMIT_CODE.includes(t.code)||1103===t.code)return e.closeDelayModal(),e.setData({isCollect:!0}),wx.showToast({title:"您已经标记想看了～",icon:"none"}),!1;403===t.code?_.goto("/pages/login/index"):wx.showToast({title:(e.data.isCollect?"取消":"标记")+"想看失败，请稍后再试~",icon:"none"})}})).catch((function(){throw new Error("server error")}));case 6:t.next=11;break;case 8:t.prev=8,t.t0=t.catch(3),wx.showToast({title:(e.data.isCollect?"取消":"标记")+"想看失败，请稍后再试~",icon:"none"});case 11:case"end":return t.stop()}}),t,e,[[3,8]])})))()},getPhoneNumberCollectOn:function(e){this.setMetric("getPhoneNumber",1,{type:"show-detail"}),this.getPhoneNumber(e,this.collectOn)},getPhoneNumberAndButtonReaction:function(e){var t=this;return n(regeneratorRuntime.mark((function o(){var a,r,i,s,c,u,d,l,m,h,f,p;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(a=e.detail&&e.detail.detail||{},r=a.formId,void 0===r?"":r,i=t,s=t.buttonReaction,c=s.bind(t),u=t.data,d=u.bindButtonInfo,u.btnText,l=u.btnType,m=!1,"lijiyuding"===l&&(m=d.Reserve),"lijigoupiao"!==l&&"yanchubufenquxiaoyanq"!==l||(m=d.order),"xuanzuogoupiao"!==l&&"yanchubufenquxiaoyanqseat"!==l||(m=d.seatOrder),"tixingwo"===l&&(m=d.remind),"yuyuexianfu"===l&&(m=!0),"xianfujinxing"===l&&(m=!0),"xianfujieshushijiandaiding"===l&&(m=!0),"xianqiang_nologin_nopermission"===l&&(m=!0),"xianqiangjieshu"===l&&(m=!0),h=void 0,"yuyuexianfu"!==l&&"xianfujinxing_lijigoupiao"!==l&&"xianfujinxing_lijiyuding"!==l&&"xianfujieshu_shijiandaiding_nologin"!==l&&"xianfujieshu_daiqiangzuo_login_hasPermission"!==l&&"xianfujieshu_daiqiangzuo_login_noPermission"!==l&&"xianqiangjieshu"!==l&&"xianqiang_lijiqiangzuo"!==l&&"xianqiang_yiwanchengqiangzuo"!==l&&"xianqiang_bunengqiang_youdaojishi"!==l&&"xianqiang_bunengqiang_meidaojishi"!==l&&"xianqiang_meiyoudenglu"!==l&&"xianqiangkaishiqian_login_nopermission"!==l&&"xianqiangjinxingzhong_login_nopermission"!==l||(m=!0,h="xianfuxianqiangdalei"),f=void 0,p=function(){},"tixingwo"===l&&(p=function(){var e=n(regeneratorRuntime.mark((function e(n,o,a){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:o&&i.setData({numberToBeRemind:a}),i.registerRemindPhone();case 2:case"end":return e.stop()}}),e,t)})));return function(t,n,o){return e.apply(this,arguments)}}()),"lijiyuding"!==l&&"lijigoupiao"!==l&&"xuanzuogoupiao"!==l&&"xianfuxianqiangdalei"!==h&&"yanchubufenquxiaoyanq"!==l&&"yanchubufenquxiaoyanqseat"!==l||(p=function(e,t,n){f=n,c()}),t.data.canButtonReact){o.next=24;break}return o.abrupt("return");case 24:return t.setData({canButtonReact:!1}),o.prev=25,o.next=28,t.getPhoneNumber(e.detail,p,m);case 28:o.next=32;break;case 30:o.prev=30,o.t0=o.catch(25);case 32:return o.prev=32,setTimeout((function(){t.setData({canButtonReact:!0})}),2e3),t.buttonOntapStats(f),o.finish(32);case 36:case"end":return o.stop()}}),o,t,[[25,30,32,36]])})))()},toggleServiceDetail:function(){this.setData({showAnchor:this.data.showServiceDetail,showServiceDetail:!this.data.showServiceDetail})},toggleServiceDetailWithStats:function(){this.setData({showAnchor:this.data.showServiceDetail,showServiceDetail:!this.data.showServiceDetail}),this.serverTapStats()},popupDiscountDetail:function(){this.setData({showDiscountDetail:!0}),this.discountClickStats()},shutDiscountDetail:function(){this.setData({showDiscountDetail:!1})},vistPreInputComponent:function(){this.preInputClickStats(),this.selectComponent("#preInput").openFillInfo()},visitPreInput:function(){wx.navigateTo({url:"/pages/showsubs/general-info/index?id="+this.data.id})},getPhoneNumberPreInput:function(e){this.setMetric("getPhoneNumber",1,{type:"show-detail"}),this.getPhoneNumber(e,this.vistPreInputComponent)},getPhoneNumberAndGoprivilege:function(e){this.setMetric("getPhoneNumber",1,{type:"show-detail"}),this.getPhoneNumber(e,this.openPrivilege)},toast:function(e){wx.showToast({title:e,icon:"none",duration:1500})},noop:function(){},getUrlParams:function(e){for(var t={},n=new RegExp("([\\?|&])(.+?)=([^&?]*)","ig"),o=n.exec(e);o;)t[o[2]]=o[3],o=n.exec(e);return t},setBombStatus:function(e){var t=this.data.bombShowStatus;e>300?t&&this.setData({bombShowStatus:!1}):e<300&&!t&&this.setData({bombShowStatus:!0})},previewPoster:function(e){var t=this.data.performanceInfo.posterUrl;t&&wx.previewImage({current:t,urls:[t]})},closeReminderPublicModal:function(){this.setData({isShowReminderPublicModal:!1})},openReminderPublicModal:function(){this.setData({isShowReminderPublicModal:!0})}},S,T.methods,I.methods,x.methods,{statsHandler:function(e,t){var n=this,o={detailViewStats:function(e){n.stats("b_c7t7ayby",e)},discountInformationViewStats:function(e){n.stats("b_tm9bjlny",e)},fillInfonViewStats:function(){n.stats("b_9c4oowi9")},homeViewStats:function(){n.stats("b_movie_5ybc13im_mv")},getWXPhoneNumberSuccessStats:function(){n.stats("b_93m12gk2")},getWXPhoneNumberCancelStats:function(){n.stats("b_kl9lmt17")},collectStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_ye0v08k2",performance_id:n.data.id}}),n.stats("b_ye0v08k2",{performance_id:n.data.id})},shareToFriendStats:function(){n.stats("b_imlgaynr")},drawShareModalStats:function(){n.stats("b_6nhlx8v8")},saveShareImageStats:function(){n.stats("b_tyww87ep")},couponAbtest:function(e){n.stats("view","b_movie_72anbob0_mv",e)},discountClickStats:function(e){n.setTag("movie",{c_c21utqjf:a({bid:"b_ihmrott8"},e)}),n.stats("b_ihmrott8",e)},priorBuyClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_7vy58ujb"}}),n.stats("b_7vy58ujb")},showItemClickStats:function(e){n.setTag("movie",{c_c21utqjf:a({bid:"b_tkfpmsym"},e)}),n.stats("b_tkfpmsym",e)},selectSeatBuyTickets:function(e){n.setTag("movie",{c_c21utqjf:a({bid:"b_fzzpqaym"},e)}),n.stats("b_fzzpqaym",e)},buyTicketsNowStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_b9fd4le0"}}),n.stats("b_b9fd4le0")},bookTicketsNowStatus:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_q4joxr1s"}}),n.stats("b_q4joxr1s")},remindMeSubmitStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_id5bevfv"}}),n.stats("b_id5bevfv")},onSaleRemindMeClick:function(e){n.setTag("movie",{c_c21utqjf:a({bid:"b_5gl7ntou"},e)}),n.stats("b_5gl7ntou",e)},openMapStatus:function(){n.stats("b_q9p6kdod")},openGuideStatus:function(){n.stats("b_ca515mju")},preInputClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_bnguyfls"}}),n.stats("b_bnguyfls")},seatImgViewStats:function(){n.stats("b_rl777uwl")},onVideoClick:function(){n.stats("b_h61kxudg")},videoViewStats:function(){n.stats("b_vmz6kuya")},onRecommandClick:function(e){n.setTag("movie",{c_c21utqjf:a({bid:"b_movie_ie7q7zy7_mc"},e)}),n.stats("b_movie_ie7q7zy7_mc",e)},saleRemindMeViewStats:function(){n.stats("view","b_movie_zw6v5vib_mv")},saleRemindKnowClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_6ih8jxzk_mc"}}),n.stats("b_movie_6ih8jxzk_mc")},recommandViewStats:function(){n.stats("view","b_movie_u55m2vfm_mv")},asssembleButtonClickStats:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_jqb8rera_mc"}}),n.stats("b_movie_jqb8rera_mc")},goBackClick:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_gm5fvcm4_mc"}}),n.stats("b_movie_gm5fvcm4_mc")},serverTapStats:function(e){n.stats("b_movie_0dbmwuju_mc",e)},lightViewStats:function(){n.stats("view","b_movie_t3h47x1a_mv")},musicViewStats:function(){n.stats("view","b_movie_vcwk1na8_mv")},videoListViewStats:function(){n.stats("b_movie_6id8y3ve_mv",{performance_id:n.data.id})},videoOrPhotoClickStats:function(){n.stats("b_movie_6id8y3ve_mc",{performance_id:n.data.id})},photoMoreClickStats:function(){n.stats("b_movie_6id8y3ve_mc",{performance_id:n.data.id})},musicClickStats:function(){n.stats("b_movie_vcwk1na8_mc")},hotCommentView:function(e){n.stats("view","b_movie_j80bqxtc_mv",e)},commentClick:function(e){var t=e.city_id,o=e.performance_id;n.setTag("movie",{c_c21utqjf:{bid:"b_movie_j80bqxtc_mc",city_id:t,performance_id:o}}),n.stats("b_movie_j80bqxtc_mc",{city_id:t,performance_id:o})},hotCommentImgView:function(){n.stats("view","b_movie_bt2tuju0_mv")},commentImgClick:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_bt2tuju0_mc"}}),n.stats("b_movie_bt2tuju0_mc")},allCommentsView:function(){n.stats("view","b_movie_arwaxvlc_mv",{performance_id:n.data.id})},allCommentsClick:function(){n.setTag("movie",{c_c21utqjf:{bid:"b_movie_arwaxvlc_mc",performance_id:n.data.id}}),n.stats("b_movie_arwaxvlc_mc",{performance_id:n.data.id})},seenView:function(){n.stats("view","b_movie_n8f6lkee_mv",t)},seenClick:function(){n.stats("b_movie_n8f6lkee_mc",t)},seenEdit:function(){n.stats("b_movie_n8f6lkee_me",t)},viewCommentInHot:function(){n.stats("view","b_movie_hw3g1cae_mv",t)},postCommentInHot:function(){n.setTag("movie",{c_c21utqjf:a({bid:"b_movie_hw3g1cae_mc"},t)}),n.stats("b_movie_hw3g1cae_mc",t)},topView:function(){n.stats("view","b_movie_7973vwvx_mv",t)},showBuyInstructionViewStats:function(e){n.stats("b_movie_43e7p8c3_mv",e)},showBuyInstructionClickStats:function(e){n.setTag("movie",{c_c21utqjf:a({bid:"b_movie_43e7p8c3_mc"},e)}),n.stats("b_movie_43e7p8c3_mc",e)}}[e];if(o)try{o(t)}catch(e){}},showBuyInstructionViewStats:function(){var e=this.data.id;this.statsHandler("showBuyInstructionViewStats",{performance_id:e})},showBuyInstructionClickStats:function(){var e=this.data.id;this.statsHandler("showBuyInstructionClickStats",{performance_id:e})},discountInformation:function(){var e={performance_id:this.data.id};this.statsHandler("discountInformationViewStats",e)},fillInfon:function(){this.statsHandler("fillInfonViewStats")},getWXPhoneNumberSuccess:function(){this.statsHandler("getWXPhoneNumberSuccessStats")},getWXPhoneNumberCancel:function(){this.statsHandler("getWXPhoneNumberCancelStats")},collectStats:function(){this.statsHandler("collectStats")},shareToFriendStats:function(){this.statsHandler("shareToFriendStats")},drawShareModalStats:function(){this.statsHandler("drawShareModalStats")},saveShareImage:function(){this.statsHandler("saveShareImageStats")},discountClickStats:function(){var e={performance_id:this.data.id};this.statsHandler("discountClickStats",e)},priorBuyClickStats:function(){this.statsHandler("priorBuyClickStats")},showItemClickStats:function(){var e=this.data.selectedShowId;this.statsHandler("showItemClickStats",{selectedShowId:e})},selectSeatBuyTickets:function(){this.statsHandler("selectSeatBuyTickets")},buyTicketsNowStats:function(){this.statsHandler("buyTicketsNowStats")},bookTicketsNowStatus:function(){this.statsHandler("bookTicketsNowStatus")},remindMeSubmitStats:function(){this.statsHandler("remindMeSubmitStats")},onSaleRemindMeClick:function(e){var t=this.data,n=t.id,o=t.mistiming,a={phonenumber:e,performance_id:n,custom:{performance_id:n},time:(new Date).getTime()-o};this.statsHandler("onSaleRemindMeClick",a)},openMapStatus:function(){this.statsHandler("openMapStatus")},openGuideStatus:function(){this.statsHandler("openGuideStatus")},preInputClickStats:function(){this.statsHandler("preInputClickStats")},seatImgStats:function(){this.statsHandler("seatImgViewStats")},onVideoClick:function(){this.statsHandler("onVideoClick")},videoViewStats:function(){this.statsHandler("videoViewStats")},onRecommandClick:function(e){var t=e.detail,n=this.data.cityId;this.statsHandler("onRecommandClick",a({},t,{cityId:n}))},recommandView:function(){this.statsHandler("recommandViewStats")},asssembleButtonClickStats:function(){this.statsHandler("asssembleButtonClickStats")},toggleLightFoldMask:function(){var e=this,t=this;this.setData({detailFoldStatus:!this.data.detailFoldStatus},(function(){e.data.detailFoldStatus&&wx.pageScrollTo({selector:"#project-detail",duration:0}),setTimeout((function(){t.getComponentRect(!1)}),500)}))},toggleDetailFoldMask:function(){var e=this,t=this;this.setData({notesFoldStatus:!this.data.notesFoldStatus},(function(){e.data.notesFoldStatus&&wx.pageScrollTo({selector:"#project-notes",duration:0}),setTimeout((function(){t.getComponentRect(!1)}),500)}))},goBackClick:function(){this.statsHandler("goBackClick")},homeViewStats:function(){this.statsHandler("homeViewStats")},serverTapStats:function(){var e={performance_id:this.data.id};this.statsHandler("serverTapStats",e)},lightViewStats:function(){this.statsHandler("lightViewStats")},musicViewStats:function(){this.statsHandler("musicViewStats")},videoListViewStats:function(){this.statsHandler("videoListViewStats")},videoOrPhotoClickStats:function(){this.statsHandler("videoOrPhotoClickStats")},photoMoreClickStats:function(){this.statsHandler("photoMoreClickStats")},musicClickStats:function(){this.statsHandler("musicClickStats")},toCommentList:function(){this.statsHandler("allCommentsClick"),wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.data.performanceInfo.performanceId+"&type=list"})},toMyCommentList:function(){wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.data.performanceInfo.performanceId+"&type=myList"})},postComment:function(){var e=this;if(!this.data.isLogin)return _.login().then((function(){return e.postComment()}));if(!this.data.commentInfo.commented){var t=this.data.performanceInfo,n=t.performanceId,o=t.name,a=t.cityId;wx.navigateTo({url:"/pages/showsubs/comments/edit?projectId="+n+"&orderId=0&projectName="+o+"&cityId="+a})}},hotPostComment:function(){if(!this.data.commentInfo.commentStatus)return this.toast("本次演出暂不支持发布评论");var e=this.data,t={city_id:e.cityId,performance_id:e.performanceInfo.performanceId};this.statsHandler("postCommentInHot",t),this.postComment()},toNextComment:function(){if(!this.data.commentInfo.commentStatus)return this.toast("本次演出暂不支持发布评论");var e=this.data,t=e.id,n={city_id:e.cityId,performance_id:t};if(this.data.isLogin&&this.data.commentInfo.commented)return this.statsHandler("seenEdit",n),this.toMyCommentList();this.statsHandler("seenClick",n),this.postComment()},closePoolShowListModal:function(){this.setData({showListModal:!1})},setTabList:function(){this.data.showProjectComment?this.setData({tabList:[{id:"project-detail",name:"介绍"},{id:"project-comment",name:"评价"},{id:"project-notes",name:"须知"},{id:"project-recommend",name:"推荐"}]}):this.setData({tabList:[{id:"project-detail",name:"介绍"},{id:"project-notes",name:"须知"},{id:"project-recommend",name:"推荐"}]})},ABtestReport:function(e){if(e){var t=e.personalizedRec,n=2===e.recStrategy?1:0,o=2===t?1:0;this.stats("view","b_movie_usyyk9ev_mv",{type:o,abtest:n})}},showLoading:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;wx.nextTick((function(){var n=e.selectComponent("#my-loading");n&&n.showLoading(t)}))},hideLoading:function(){var e=this;wx.nextTick((function(){var t=e.selectComponent("#my-loading");t&&t.hideLoading()}))},showDetailPv:function(){var e=this.options,t=e.utm_source,n=void 0===t?"":t,o=e.id;if((n=n||"").startsWith("MYYCTF")){var a=(0,l.formatDate)(new Date,"yyyy-MM-dd hh:mm:ss"),r=_.$uuidV2,i=(_.$location.city||{id:10,nm:"上海"}).id,s=_.$user||{},c=s.userId,u=s.mobile,d=this.val_cid,m={visitTime:a,unionId:r,cityId:i,utmSource:n,sellChannel:7,appName:_.appName,projectId:+o,userId:c,mobile:u,cid:d,bid:"",orderId:0};_.request().post("/maoyansh/myshow/ajax/ad/stat/save").header({"content-type":"application/json"}).send(m).end()}},jumpToWebview2:function(e){_.login().then((function(){_.goto("/pages/showsubs/webview/webview?url="+encodeURIComponent(e))}))},handleShowToolTip:function(e){var t=e.detail,n=t.left,o=t.top;this.setData({showNameToolTips:!0,tooltipTop:o,tooltipLeft:n})},handleHideToolTip:function(){this.setData({showNameToolTips:!1,tooltipTop:0,tooltipLeft:0})},setSharerTag:function(){var e=this.options,t=e.utm_source,n=void 0===t?"":t,o=e.suid;n=n||"",!o&&n&&n.startsWith("userid")&&(o=n.replace("userid","")||"0"),o&&this.setTag("movie",{show_sharer_userid:o})},tangramActivityReport:function(e){var t=e||{},n=t.tangramActivityId,o=t.participateId;o&&n&&setTimeout((function(){_.request().post("/maoyansh/myshow/ajax/share/shareCardRecord").header({"content-type":"application/json"}).send({activityId:n,participateId:o}).end().then((function(e){}))}),0)},componentReport:function(e){var t=e.detail,n=void 0===t?{}:t;this.reportError(a({projectId:this.performanceId},n))}}))}();
},{isPage:true,isComponent:true,currentFile:'pages/show/detail/v2/index.js'});require("pages/show/detail/v2/index.js");