var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['modules/aiquting/components/custom-modal/custom-modal.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/empty/empty.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/highlight/highlight.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.json'] = {"component":true,"usingComponents":{"tms-tab":"../../copy-tms-ui/tabs/tab/index","tms-tabs":"../../copy-tms-ui/tabs/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/listeneveryday-options/listeneveryday-options.json'] = {"component":true,"usingComponents":{"tms-collapse-view":"../../copy-tms-ui/collapse-view/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.json'] = {"component":true,"usingComponents":{"listen-howtofind":"../listeneveryday-how-to-find/listeneveryday-how-to-find","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/network/network.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.json'] = {"component":true,"usingComponents":{"tms-icon":"../../copy-tms-ui/icon/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/orderedbtn/orderedbtn.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/orderedsonglist/songlist.json'] = {"component":true,"usingComponents":{"highlight":"../highlight/highlight","tms-swipe-action":"../../copy-tms-ui/swipe-action/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/orderlimitdialog/orderlimitdialog.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/picksearch/picksearch.json'] = {"component":true,"usingComponents":{"network":"../network/network","empty":"../empty/empty","searchhistory":"../searchhistory/searchhistory","highlight":"../highlight/highlight","songlist":"../picksonglist/picksonglist","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/picksongdetail/picksongdetail.json'] = {"component":true,"usingComponents":{"network":"../network/network","songlist":"../picksonglist/picksonglist","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/picksonglist/picksonglist.json'] = {"component":true,"usingComponents":{"highlight":"../highlight/highlight","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/pickupload/pickupload.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/searchbtn/searchbtn.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/searchhistory/searchhistory.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/songlist/songlist.json'] = {"component":true,"usingComponents":{"highlight":"../highlight/highlight","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/components/userinfoset/userinfoset.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/badge/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/index.json'] = {"component":true,"usingComponents":{"tms-popup":"../popup/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/icon/index.json'] = {"component":true,"usingComponents":{"tms-badge":"../badge/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/popup/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/sticky/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/swipe-action/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.json'] = {"component":true,"usingComponents":{"tms-sticky":"../sticky/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/copy-tms-ui/tabs/tab/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/aggrement/aggrement.json'] = {"navigationBarBackgroundColor":"#eef3fd","navigationBarTextStyle":"black","navigationBarTitleText":"会员服务协议","backgroundColor":"#eef3fd","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/benefits/benefits.json'] = {"navigationBarBackgroundColor":"#10133d","navigationStyle":"custom","navigationBarTextStyle":"white","navigationBarTitleText":"会员专属特权","backgroundColor":"#10133d","backgroundColorTop":"#10133d","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/error/error.json'] = {"navigationBarBackgroundColor":"#eef3fd","navigationBarTextStyle":"black","navigationBarTitleText":"无效扫码","backgroundColor":"#eef3fd","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/listeneveryday/listeneveryday.json'] = {"navigationStyle":"custom","backgroundColor":"#fff","backgroundColorTop":"#7360EF","backgroundColorBottom":"#fff","navigationBarTextStyle":"white","navigationBarTitleText":"每天听听","usingComponents":{"searchbtn":"../../components/searchbtn/searchbtn","searchhistory":"../../components/searchhistory/searchhistory","orderedbtn":"../../components/orderedbtn/orderedbtn","orderedbtn-tip":"../../components/orderedbtn-tooltip/orderedbtn-tooltip","userinfoset":"../../components/userinfoset/userinfoset","orderlimitdialog":"../../components/orderlimitdialog/orderlimitdialog","songlist":"../../components/songlist/songlist","network":"../../components/network/network","listen-banner":"../../components/listeneveryday-banner/listeneveryday-banner","listen-options-part":"../../components/listeneveryday-options/listeneveryday-options","listen-selected-part":"../../components/listeneveryday-selected-part/listeneveryday-selected-part","tms-icon":"../../copy-tms-ui/icon/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/member/member.json'] = {"navigationBarBackgroundColor":"#10133d","navigationBarTextStyle":"white","navigationBarTitleText":"","backgroundColor":"#10133d","backgroundColorTop":"#10133d","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/orderedsong/orderedsong.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","backgroundColorTop":"#ffffff","usingComponents":{"songlist":"../../components/orderedsonglist/songlist","empty":"../../components/empty/empty","network":"../../components/network/network","orderlimitdialog":"../../components/orderlimitdialog/orderlimitdialog","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.json'] = {"navigationBarTitleText":"热门歌手","navigationStyle":"custom","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","backgroundColorTop":"#ffffff","usingComponents":{"orderedbtn":"../../components/orderedbtn/orderedbtn","orderedbtn-tip":"../../components/orderedbtn-tooltip/orderedbtn-tooltip","orderlimitdialog":"../../components/orderlimitdialog/orderlimitdialog","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/ordersongdetail/ordersongdetail.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","backgroundColorTop":"#ffffff","usingComponents":{"network":"../../components/network/network","songlist":"../../components/songlist/songlist","orderedbtn":"../../components/orderedbtn/orderedbtn","orderedbtn-tip":"../../components/orderedbtn-tooltip/orderedbtn-tooltip","orderlimitdialog":"../../components/orderlimitdialog/orderlimitdialog","tms-sticky":"../../copy-tms-ui/sticky/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/ordersonghome/ordersonghome.json'] = {"navigationStyle":"custom","backgroundColor":"#fff","backgroundColorTop":"#7360EF","backgroundColorBottom":"#fff","navigationBarTextStyle":"white","navigationBarTitleText":"趣点歌","usingComponents":{"searchbtn":"../../components/searchbtn/searchbtn","searchhistory":"../../components/searchhistory/searchhistory","orderedbtn":"../../components/orderedbtn/orderedbtn","orderedbtn-tip":"../../components/orderedbtn-tooltip/orderedbtn-tooltip","userinfoset":"../../components/userinfoset/userinfoset","orderlimitdialog":"../../components/orderlimitdialog/orderlimitdialog","songlist":"../../components/songlist/songlist","network":"../../components/network/network","tms-sticky":"../../copy-tms-ui/sticky/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/ordersongscan/ordersongscan.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"white","disableScroll":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/ordersongsearch/ordersongsearch.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","backgroundColorTop":"#ffffff","usingComponents":{"network":"../../components/network/network","empty":"../../components/empty/empty","searchhistory":"../../components/searchhistory/searchhistory","highlight":"../../components/highlight/highlight","songlist":"../../components/songlist/songlist","orderedbtn":"../../components/orderedbtn/orderedbtn","orderedbtn-tip":"../../components/orderedbtn-tooltip/orderedbtn-tooltip","orderlimitdialog":"../../components/orderlimitdialog/orderlimitdialog","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/pick/pick.json'] = {"navigationStyle":"custom","backgroundColor":"#f6f8fa","backgroundColorTop":"#f1f2f4","backgroundColorBottom":"#f6f8fa","navigationBarTextStyle":"white","navigationBarTitleText":"趣点歌","usingComponents":{"searchbtn":"../../components/searchbtn/searchbtn","empty":"../../components/empty/empty","songlist":"../../components/picksonglist/picksonglist","custom-modal":"../../components/custom-modal/custom-modal","pickupload":"../../components/pickupload/pickupload","picksearch":"../../components/picksearch/picksearch","picksongdetail":"../../components/picksongdetail/picksongdetail","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/picksearch/picksearch.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","backgroundColorTop":"#ffffff","usingComponents":{"network":"../../components/network/network","empty":"../../components/empty/empty","searchhistory":"../../components/searchhistory/searchhistory","highlight":"../../components/highlight/highlight","songlist":"../../components/picksonglist/picksonglist","pickupload":"../../components/pickupload/pickupload","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/rechargelist/rechargelist.json'] = {"navigationBarBackgroundColor":"#eef3fd","navigationStyle":"custom","navigationBarTextStyle":"black","navigationBarTitleText":"充值记录","backgroundColor":"#eef3fd","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/aiquting/pages/rechargesviplist/rechargelist.json'] = {"navigationBarTitleText":"充值记录","navigationBarBackgroundColor":"#F3F4F7","navigationBarTextStyle":"black","backgroundColor":"#F3F4F7","backgroundColorTop":"#F3F4F7","backgroundColorBottom":"#F3F4F7","usingComponents":{"network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'collapse-root-container'])
Z([[6],[[7],[3,'eventWxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'eventWxs']],[3,'onLockScrollChange']])
Z([3,'collapse-scroll-container container-class'])
Z([[7],[3,'lockScroll']])
Z([[7],[3,'animateDuration']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchEnd']])
Z(z[6])
Z([[6],[[7],[3,'wxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchDown']])
Z([[6],[[7],[3,'wxs']],[3,'animateDurationChange']])
Z([[6],[[7],[3,'wxs']],[3,'collapseChange']])
Z([[6],[[7],[3,'wxs']],[3,'collapseHeightChange']])
Z([[6],[[7],[3,'wxs']],[3,'disableChange']])
Z([[6],[[7],[3,'wxs']],[3,'enableNumberChange']])
Z([[6],[[7],[3,'wxs']],[3,'init']])
Z([[6],[[7],[3,'wxs']],[3,'maxHeightChange']])
Z([[6],[[7],[3,'wxs']],[3,'thresholdChange']])
Z([[6],[[7],[3,'wxs']],[3,'resize']])
Z([3,'collapse-full-height-content'])
Z([[7],[3,'collapse']])
Z([[7],[3,'collapseHeight']])
Z([[7],[3,'disable']])
Z([[7],[3,'enableNumber']])
Z([[7],[3,'init']])
Z([[7],[3,'maxHeight']])
Z([[7],[3,'threshold']])
Z([[7],[3,'wxsResize']])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={"m_./modules/aiquting/components/orderedsonglist/songlist.wxml:tools":np_0,"m_./modules/aiquting/components/songlist/songlist.wxml:tools":np_1,"m_./modules/aiquting/copy-tms-ui/popup/index.wxml:wxs":np_3,"m_./modules/aiquting/pages/benefits/benefits.wxml:tools":np_10,"m_./modules/aiquting/pages/rechargelist/rechargelist.wxml:tools":np_11,"m_./modules/aiquting/pages/rechargesviplist/rechargelist.wxml:tools":np_12,"p_./modules/aiquting/copy-tms-ui/collapse-view/wxsUtil.wxs":np_2,"p_./modules/aiquting/copy-tms-ui/sticky/computedStyle.wxs":np_4,"p_./modules/aiquting/copy-tms-ui/swipe-action/index.wxs":np_5,"p_./modules/aiquting/copy-tms-ui/wxs/classnames.wxs":np_6,"p_./modules/aiquting/copy-tms-ui/wxs/event.wxs":np_7,"p_./modules/aiquting/copy-tms-ui/wxs/object.wxs":np_8,"p_./modules/aiquting/copy-tms-ui/wxs/style.wxs":np_9,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/aiquting/components/orderedsonglist/songlist.wxml']={};
f_['./modules/aiquting/components/orderedsonglist/songlist.wxml']['tools'] =nv_require("m_./modules/aiquting/components/orderedsonglist/songlist.wxml:tools");
function np_0(){var nv_module={nv_exports:{}};function nv_getAllSingerName(nv_singerName,nv_otherSingerList){var nv_name = nv_singerName;if (nv_otherSingerList && nv_otherSingerList.nv_length > 0){nv_otherSingerList.nv_forEach((function (nv_item,nv_index){nv_name += ' / ' + nv_item.nv_singerName}))};return(nv_name)};nv_module.nv_exports = ({nv_getAllSingerName:nv_getAllSingerName,});return nv_module.nv_exports;}

f_['./modules/aiquting/components/songlist/songlist.wxml']={};
f_['./modules/aiquting/components/songlist/songlist.wxml']['tools'] =nv_require("m_./modules/aiquting/components/songlist/songlist.wxml:tools");
function np_1(){var nv_module={nv_exports:{}};function nv_getAllSingerName(nv_singerName,nv_otherSingerList){var nv_name = nv_singerName;if (nv_otherSingerList && nv_otherSingerList.nv_length > 0){nv_otherSingerList.nv_forEach((function (nv_item,nv_index){nv_name += ' / ' + nv_item.nv_singerName}))};return(nv_name)};function nv_checkIsAdded(nv_item,nv_orderedSongIdList){return(nv_orderedSongIdList.nv_indexOf(nv_item.nv_songId) != -1)};nv_module.nv_exports = ({nv_getAllSingerName:nv_getAllSingerName,nv_checkIsAdded:nv_checkIsAdded,});return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/collapse-view/index.wxml']={};
f_['./modules/aiquting/copy-tms-ui/collapse-view/index.wxml']['wxs'] =f_['./modules/aiquting/copy-tms-ui/collapse-view/wxsUtil.wxs'] || nv_require("p_./modules/aiquting/copy-tms-ui/collapse-view/wxsUtil.wxs");
f_['./modules/aiquting/copy-tms-ui/collapse-view/index.wxml']['wxs']();
f_['./modules/aiquting/copy-tms-ui/collapse-view/index.wxml']['eventWxs'] =f_['./modules/aiquting/copy-tms-ui/wxs/event.wxs'] || nv_require("p_./modules/aiquting/copy-tms-ui/wxs/event.wxs");
f_['./modules/aiquting/copy-tms-ui/collapse-view/index.wxml']['eventWxs']();

f_['./modules/aiquting/copy-tms-ui/collapse-view/wxsUtil.wxs'] = nv_require("p_./modules/aiquting/copy-tms-ui/collapse-view/wxsUtil.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_getCollapseMaxHeight = (function (nv_state){if (nv_state.nv_scrollable){return(nv_state.nv_collapseHeight)};return('calc(' + nv_state.nv_collapseHeight + ' + ' + nv_state.nv_threshold + 'px);')});var nv_updateContentContainerStyle = (function (nv_state,nv_ownerInstance){var nv_style = ({nv_transform:'translateY(' + nv_state.nv_translateY + 'px)','nv_transition-duration':nv_state.nv_duration + 'ms',nv_bottom:nv_state.nv_bottomHeight + 'px',});if (nv_state.nv_contentWindowHeight < nv_state.nv_contentHeight){nv_style[("nv_"+'max-height')] = nv_state.nv_contentWindowHeight + 'px'} else {nv_style[("nv_"+'max-height')] = 'unset'};nv_state.nv_vContainer.nv_setStyle(nv_style)});var nv_updateContainerStyle = (function (nv_state,nv_ownerInstance){nv_state.nv_vRootContent.nv_setStyle(({'nv_max-height':nv_state.nv_disable ? 'unset':nv_getCollapseMaxHeight(nv_state),}))});var nv_onTouchDown = (function (nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();if (nv_state.nv_disable)return;;var nv_animating = nv_state.nv_animating;var nv_scrollable = nv_state.nv_scrollable;if (nv_animating || !nv_scrollable)return;;var nv_y = nv_event.nv_touches[(0)].nv_pageY;nv_state.nv_startY = nv_y;nv_state.nv_duration = 0;nv_updateContentContainerStyle(nv_state,nv_ownerInstance)});var nv_onTouchMove = (function (nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();var nv_animating = nv_state.nv_animating;var nv_scrollable = nv_state.nv_scrollable;if (nv_animating || !nv_scrollable)return;;var nv_startY = nv_state.nv_startY;var nv_collapsed = nv_state.nv_collapsed;var nv_originTranslateY = nv_state.nv_originTranslateY;var nv_currentY = nv_event.nv_touches[(0)].nv_pageY;if (nv_state.nv_translateY === 0){var nv_scrollViewTop = nv_state.nv_vContainer.nv_getBoundingClientRect().nv_top;var nv_contentTop = nv_state.nv_vContent.nv_getBoundingClientRect().nv_top;if (nv_scrollViewTop > nv_contentTop){nv_state.nv_startY = nv_currentY;return}};var nv_deltaY = nv_currentY - nv_startY;var nv_newY;if (nv_collapsed){nv_newY = nv_originTranslateY + nv_deltaY} else {nv_newY = nv_deltaY};if ((nv_newY <= 0 && nv_state.nv_translateY === 0)){return};if (nv_newY >= nv_originTranslateY && nv_state.nv_translateY === nv_originTranslateY){return(false)};nv_state.nv_translateY = nv_newY;if (nv_newY <= 0.2){nv_state.nv_translateY = 0;nv_state.nv_collapsed = false;nv_state.nv_startY = nv_currentY} else if ((nv_originTranslateY - nv_newY) < 0.2){nv_state.nv_collapsed = true;nv_state.nv_translateY = nv_originTranslateY;nv_state.nv_startY = nv_currentY};nv_updateContentContainerStyle(nv_state,nv_ownerInstance);return(false)});var nv_onTouchEnd = (function (nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();var nv_animating = nv_state.nv_animating;var nv_scrollable = nv_state.nv_scrollable;if (nv_animating || !nv_scrollable)return;;var nv_originTranslateY = nv_state.nv_originTranslateY;if (nv_state.nv_translateY === 0){nv_state.nv_collapsed = false;nv_ownerInstance.nv_callMethod('onExtend',nv_state);return} else if (nv_state.nv_translateY === nv_originTranslateY){nv_state.nv_collapsed = true;nv_ownerInstance.nv_callMethod('onCollapse',nv_state);return};nv_state.nv_animating = true;var nv_startY = nv_state.nv_startY;var nv_animateDuration = nv_state.nv_animateDuration;var nv_collapsed = nv_state.nv_collapsed;var nv_pageY = nv_event.nv_changedTouches[(0)].nv_pageY;if (nv_event.nv_touches.nv_length > 0){nv_pageY = nv_event.nv_touches[(0)].nv_pageY};var nv_deltaY = nv_pageY - nv_startY;if (nv_collapsed){if (nv_deltaY < 0 - nv_state.nv_enableNumber){nv_state.nv_translateY = 0;nv_state.nv_collapsed = false;nv_ownerInstance.nv_callMethod('onExtend',nv_state)} else {nv_state.nv_translateY = nv_originTranslateY}} else {if (nv_deltaY > nv_state.nv_enableNumber){nv_state.nv_translateY = nv_originTranslateY;nv_state.nv_collapsed = true;nv_ownerInstance.nv_callMethod('onCollapse',nv_state)} else {nv_state.nv_translateY = 0}};nv_state.nv_duration = nv_animateDuration;nv_updateContentContainerStyle(nv_state,nv_ownerInstance);nv_state.nv_animateTimer = nv_ownerInstance.nv_setTimeout((function (){nv_state.nv_duration = 0;nv_state.nv_animating = false;nv_state.nv_startY = 0;nv_updateContentContainerStyle(nv_state,nv_ownerInstance)}),nv_animateDuration)});function nv_resize(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();var nv_contentRect = nv_state.nv_vContent.nv_getBoundingClientRect();var nv_bottomRect = nv_ownerInstance.nv_selectComponent('.collapse-bottom-body').nv_getBoundingClientRect();var nv_virtualView = nv_ownerInstance.nv_selectComponent('.virtual-view').nv_getBoundingClientRect();var nv_maxHeightVirtualView = nv_ownerInstance.nv_selectComponent('.virtual-max-height-view').nv_getBoundingClientRect();var nv_threshold = nv_state.nv_threshold;var nv_collapsed = nv_state.nv_collapsed;var nv_maxCollapseHeight = nv_virtualView.nv_height;nv_state.nv_maxExtendHeight = nv_maxHeightVirtualView.nv_height || Infinity;nv_state.nv_bottomHeight = nv_bottomRect.nv_height;nv_state.nv_contentHeight = nv_contentRect.nv_height;if (nv_state.nv_maxExtendHeight - nv_state.nv_bottomHeight < nv_contentRect.nv_height){nv_state.nv_contentWindowHeight = nv_state.nv_maxExtendHeight - nv_state.nv_bottomHeight} else {nv_state.nv_contentWindowHeight = nv_state.nv_contentHeight};var nv_overPx = Math.nv_round(nv_state.nv_contentWindowHeight + nv_bottomRect.nv_height) - Math.nv_round(nv_maxCollapseHeight);if (nv_overPx > 0){nv_state.nv_scrollable = true;nv_overPx = nv_overPx + nv_threshold;nv_state.nv_originTranslateY = nv_overPx;nv_state.nv_translateY = 0;if (nv_collapsed){nv_state.nv_translateY = nv_overPx};nv_updateContentContainerStyle(nv_state,nv_ownerInstance);nv_updateContainerStyle(nv_state,nv_ownerInstance);nv_ownerInstance.nv_selectComponent('.placeholder').nv_setStyle(({nv_display:'block',nv_height:nv_state.nv_collapseHeight,nv_width:'100%',}));nv_state.nv_vRootContent.nv_addClass('collapse-scrollable')} else {if (nv_state.nv_scrollable){nv_state.nv_scrollable = false;nv_ownerInstance.nv_selectComponent('.placeholder').nv_setStyle(({nv_display:'none',}));nv_state.nv_vRootContent.nv_removeClass('collapse-scrollable');nv_state.nv_originTranslateY = 0;nv_state.nv_translateY = 0;nv_updateContentContainerStyle(nv_state,nv_ownerInstance)}};nv_ownerInstance.nv_callMethod('resolveResize',({nv_collapsed:nv_state.nv_collapsed,nv_scrollable:nv_state.nv_scrollable,nv_disable:nv_state.nv_disable,}))};function nv_init(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_collapsed = true;nv_state.nv_originTranslateY = 0;nv_state.nv_inited = true;nv_state.nv_enableNumber = 40;nv_state.nv_animateDuration = 300;nv_state.nv_vContainer = nv_ownerInstance.nv_selectComponent('.collapse-scroll-container');nv_state.nv_vContent = nv_ownerInstance.nv_selectComponent('.collapse-full-height-content');nv_state.nv_vRootContent = nv_ownerInstance.nv_selectComponent('.collapse-root-container')};function nv_thresholdChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();if (nv_state.nv_threshold === undefined){nv_state.nv_threshold = nv_newValue;return};nv_state.nv_threshold = nv_newValue;nv_updateContainerStyle(nv_state,nv_ownerInstance)};function nv_collapseHeightChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();if (nv_state.nv_collapseHeight === undefined){nv_state.nv_collapseHeight = nv_newValue;return};nv_state.nv_collapseHeight = nv_newValue;nv_updateContainerStyle(nv_state,nv_ownerInstance);nv_resize(nv_state,nv_state,nv_ownerInstance,nv_instance)};function nv_maxHeightChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();if (nv_state.nv_maxHeight === undefined){nv_state.nv_maxHeight = nv_newValue;return};nv_state.nv_maxHeight = nv_newValue;nv_updateContainerStyle(nv_state,nv_ownerInstance);nv_resize(nv_state,nv_state,nv_ownerInstance,nv_instance)};function nv_disableChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();if (nv_state.nv_disable === undefined){nv_state.nv_disable = nv_newValue;return};nv_state.nv_disable = nv_newValue;if (nv_newValue){nv_state.nv_scrollable = false;nv_state.nv_animating = false;nv_ownerInstance.nv_selectComponent('.placeholder').nv_setStyle(({nv_display:'none',}))} else {nv_resize(nv_state,nv_state,nv_ownerInstance,nv_instance)};nv_updateContainerStyle(nv_state,nv_ownerInstance)};function nv_animateDurationChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();if (nv_state.nv_animateDuration === undefined){nv_state.nv_animateDuration = nv_newValue;return};nv_state.nv_animateDuration = nv_newValue};function nv_enableNumberChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();if (nv_state.nv_enableNumber === undefined){nv_state.nv_enableNumber = nv_newValue;return};nv_state.nv_enableNumber = nv_newValue};function nv_collapseChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();if (nv_state.nv_forceCollapse === undefined){nv_state.nv_forceCollapse = nv_newValue;return};nv_state.nv_forceCollapse = nv_newValue;if (!nv_state.nv_scrollable)return;;if (nv_state.nv_animating && nv_state.nv_collapsed === nv_state.nv_forceCollapse){return};nv_ownerInstance.nv_clearTimeout(nv_state.nv_animateTimer);nv_ownerInstance.nv_clearTimeout(nv_state.nv_forceTimer);if (nv_state.nv_forceCollapse){nv_state.nv_translateY = nv_state.nv_originTranslateY;nv_state.nv_collapsed = true} else {nv_state.nv_translateY = 0;nv_state.nv_collapsed = false};nv_state.nv_animating = true;nv_state.nv_duration = nv_state.nv_animateDuration;nv_updateContentContainerStyle(nv_state,nv_ownerInstance);nv_state.nv_forceTimer = nv_ownerInstance.nv_setTimeout((function (){nv_state.nv_duration = 0;nv_state.nv_animating = false;nv_state.nv_startY = 0;nv_updateContentContainerStyle(nv_state,nv_ownerInstance)}),nv_state.nv_animateDuration)};nv_module.nv_exports = ({nv_resize:nv_resize,nv_onTouchEnd:nv_onTouchEnd,nv_onTouchMove:nv_onTouchMove,nv_onTouchDown:nv_onTouchDown,nv_init:nv_init,nv_disableChange:nv_disableChange,nv_thresholdChange:nv_thresholdChange,nv_collapseHeightChange:nv_collapseHeightChange,nv_maxHeightChange:nv_maxHeightChange,nv_enableNumberChange:nv_enableNumberChange,nv_collapseChange:nv_collapseChange,nv_animateDurationChange:nv_animateDurationChange,});return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/popup/index.wxml']={};
f_['./modules/aiquting/copy-tms-ui/popup/index.wxml']['helperWxs'] =f_['./modules/aiquting/copy-tms-ui/wxs/event.wxs'] || nv_require("p_./modules/aiquting/copy-tms-ui/wxs/event.wxs");
f_['./modules/aiquting/copy-tms-ui/popup/index.wxml']['helperWxs']();
f_['./modules/aiquting/copy-tms-ui/popup/index.wxml']['wxs'] =nv_require("m_./modules/aiquting/copy-tms-ui/popup/index.wxml:wxs");
function np_3(){var nv_module={nv_exports:{}};function nv_buildContainerClass(nv_windowShow,nv_showOrHideAnimate,nv_round,nv_bottomSafeArea,nv_topSafeArea,nv_hideModeOpacity){var nv_classes = 'pop-window-body container-class';if (nv_windowShow){if (nv_showOrHideAnimate){nv_classes = nv_classes + ' show-animate'} else {nv_classes = nv_classes + ' hide-animate'}};if (nv_round){nv_classes = nv_classes + ' round'};if (nv_bottomSafeArea){nv_classes = nv_classes + ' safe-area'};if (nv_topSafeArea){nv_classes = nv_classes + ' top-safe-area'};if (nv_hideModeOpacity){nv_classes = nv_classes + ' hide-mode-opacity'};return(nv_classes)};function nv_buildMaskClasses(nv_hideCover,nv_windowShow,nv_showOrHideAnimate){var nv_classes = ' tms-popup-cover ';if (nv_hideCover || !nv_windowShow){nv_classes = nv_classes + 'tms-popup-hide-cover '};if (nv_showOrHideAnimate){nv_classes = nv_classes + 'show-bg-animate '} else {nv_classes = nv_classes + 'hide-bg-animate '};return(nv_classes)};function nv_buildAnimationStyle(nv_duration,nv_zIndex){var nv_style = 'transition-duration:' + nv_duration + 'ms;';if (nv_zIndex){nv_style = nv_style + 'z-index:' + nv_zIndex + ';'};return(nv_style)};nv_module.nv_exports = ({nv_buildContainerClass:nv_buildContainerClass,nv_buildMaskClasses:nv_buildMaskClasses,nv_buildAnimationStyle:nv_buildAnimationStyle,});return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/sticky/computedStyle.wxs'] = nv_require("p_./modules/aiquting/copy-tms-ui/sticky/computedStyle.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_wrapStyle(nv_data){var nv_style = '';if (nv_data.nv_fixed){nv_style += 'top:' + nv_data.nv_offsetTop + 'px;';nv_style += 'left:' + nv_data.nv_left + 'px;';if (nv_data.nv_contentWidth){nv_style += 'width:' + nv_data.nv_contentWidth + 'px;'}};if (nv_data.nv_zIndex){nv_style += 'z-index:' + nv_data.nv_zIndex + ';'};return(nv_style)};function nv_containerStyle(nv_data){var nv_style = '';if (nv_data.nv_fixed){nv_style += 'height:' + nv_data.nv_height + 'px;'};if (nv_data.nv_zIndex){nv_style += 'z-index:' + nv_data.nv_zIndex + ';'};return(nv_style)};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/sticky/index.wxml']={};
f_['./modules/aiquting/copy-tms-ui/sticky/index.wxml']['computed'] =f_['./modules/aiquting/copy-tms-ui/sticky/computedStyle.wxs'] || nv_require("p_./modules/aiquting/copy-tms-ui/sticky/computedStyle.wxs");
f_['./modules/aiquting/copy-tms-ui/sticky/index.wxml']['computed']();

f_['./modules/aiquting/copy-tms-ui/swipe-action/index.wxml']={};
f_['./modules/aiquting/copy-tms-ui/swipe-action/index.wxml']['wxs'] =f_['./modules/aiquting/copy-tms-ui/swipe-action/index.wxs'] || nv_require("p_./modules/aiquting/copy-tms-ui/swipe-action/index.wxs");
f_['./modules/aiquting/copy-tms-ui/swipe-action/index.wxml']['wxs']();

f_['./modules/aiquting/copy-tms-ui/swipe-action/index.wxs'] = nv_require("p_./modules/aiquting/copy-tms-ui/swipe-action/index.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_touchstart = (function (nv_event,nv_ownerInstance){var nv_ins = nv_event.nv_instance;var nv_state = nv_ins.nv_getState();if (nv_state.nv_disable)return;;if (!nv_state.nv_initData)return;;nv_state.nv_isMoving = true;nv_state.nv_startX = nv_event.nv_touches[(0)].nv_pageX;nv_state.nv_startY = nv_event.nv_touches[(0)].nv_pageY;nv_state.nv_angle = 0;nv_ownerInstance.nv_callMethod('onTouchStart')});var nv_touchmove = (function (nv_event,nv_ownerInstance){var nv_ins = nv_event.nv_instance;var nv_state = nv_ins.nv_getState();if (!nv_state.nv_initData || !nv_state.nv_isMoving)return;;var nv_touchX = nv_event.nv_touches[(0)].nv_pageX - nv_state.nv_startX;var nv_touchY = nv_event.nv_touches[(0)].nv_pageY - nv_state.nv_startY;if (nv_state.nv_angle === 0){nv_state.nv_angle = Math.nv_abs(nv_touchX) - Math.nv_abs(nv_touchY)};if (nv_state.nv_angle < 0)return;;var nv_movex = nv_touchX > 0 ? Math.nv_min(nv_state.nv_btnsWidth,nv_touchX):Math.nv_max(-nv_state.nv_btnsWidth,nv_touchX);if (nv_state.nv_out){if (nv_movex < 0)return;;nv_ins.nv_setStyle(({nv_transform:'translate3d(' + (nv_state.nv_transformx + nv_movex) + 'px, 0, 0)',nv_transition:'',}));var nv_len = nv_state.nv_btnsInstance.nv_length;for(var nv_i = nv_len - 1;nv_i >= 0;nv_i--){var nv_perBtnTransform = nv_state.nv_initData.nv_buttons[((nt_4=(nv_i),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_width / nv_state.nv_btnsWidth * nv_movex;var nv_transformx = nv_state.nv_initData.nv_buttons[((nt_5=(nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))].nv_originDistance - Math.nv_min(nv_state.nv_initData.nv_buttons[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))].nv_originDistance,nv_perBtnTransform * (nv_len - nv_i));nv_state.nv_btnsInstance[((nt_7=(nv_i),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))].nv_setStyle(({nv_transform:'translate3d(' + (-nv_transformx) + 'px, 0, 0)',nv_transition:'',}))};return};if (nv_movex > 0)nv_movex = 0;;nv_ins.nv_setStyle(({nv_transform:'translate3d(' + nv_movex + 'px, 0, 0)',nv_transition:'',}));var nv_len = nv_state.nv_btnsInstance.nv_length;for(var nv_i = nv_len - 1;nv_i >= 0;nv_i--){var nv_perBtnTransform = nv_state.nv_initData.nv_buttons[((nt_8=(nv_i),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))].nv_width / nv_state.nv_btnsWidth * nv_movex;var nv_transformx = Math.nv_max(-nv_state.nv_initData.nv_buttons[((nt_9=(nv_i),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))].nv_originDistance,nv_perBtnTransform * (nv_len - nv_i));nv_state.nv_btnsInstance[((nt_10=(nv_i),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))].nv_setStyle(({nv_transform:'translate3d(' + nv_transformx + 'px, 0, 0)',nv_transition:'',}))};return(false)});var nv_touchend = (function (nv_event,nv_ownerInstance){var nv_ins = nv_event.nv_instance;var nv_state = nv_ins.nv_getState();nv_state.nv_moveValid = false;if (!nv_state.nv_initData || !nv_state.nv_isMoving)return;;if (nv_state.nv_angle < 0)return;;var nv_duration = nv_state.nv_duration;nv_state.nv_isMoving = false;if (Math.nv_abs(nv_event.nv_changedTouches[(0)].nv_pageX - nv_state.nv_startX) < nv_state.nv_throttle || nv_event.nv_changedTouches[(0)].nv_pageX - nv_state.nv_startX > 0){nv_state.nv_out = false;nv_ins.nv_setStyle(({nv_transform:'translate3d(0, 0, 0)',nv_transition:'transform ' + nv_duration + 'ms',}));for(var nv_i = nv_state.nv_btnsInstance.nv_length - 1;nv_i >= 0;nv_i--){nv_state.nv_btnsInstance[((nt_13=(nv_i),null==nt_13?undefined:'number'=== typeof nt_13?nt_13:"nv_"+nt_13))].nv_setStyle(({nv_transform:'translate3d(0, 0, 0)',nv_transition:'transform ' + nv_duration + 'ms',}))};nv_ownerInstance.nv_callMethod('onBtnsHide',({nv_triggerTarget:'touch',}));return};nv_showButtons(nv_ins,nv_ownerInstance,nv_duration);nv_ownerInstance.nv_callMethod('onBtnsShow',({nv_triggerTarget:'touch',}))});var nv_onInit = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_state = nv_ins.nv_getState();if (nv_newVal && nv_newVal.nv_slideView && nv_newVal.nv_buttons){nv_state.nv_initData = nv_newVal;nv_state.nv_transformx = 0;var nv_btnsWidth = 0;for(var nv_i = nv_newVal.nv_buttons.nv_length - 1;nv_i >= 0;nv_i--){nv_btnsWidth += nv_newVal.nv_buttons[((nt_14=(nv_i),null==nt_14?undefined:'number'=== typeof nt_14?nt_14:"nv_"+nt_14))].nv_width;nv_newVal.nv_buttons[((nt_15=(nv_i),null==nt_15?undefined:'number'=== typeof nt_15?nt_15:"nv_"+nt_15))].nv_originDistance = nv_btnsWidth};nv_state.nv_throttle = nv_state.nv_initData.nv_throttle || 40;nv_state.nv_btnsWidth = nv_btnsWidth;nv_ownerInstance.nv_selectComponent('.comp-slideout-right').nv_setStyle(({'nv_line-height':nv_newVal.nv_slideView.nv_height + 'px',nv_left:nv_newVal.nv_slideView.nv_width + 'px',nv_width:nv_btnsWidth + 'px',}));nv_state.nv_btnsInstance = nv_ownerInstance.nv_selectAllComponents('.comp-slideout-btn-wrp');if (!nv_state.nv_initData.nv_disable && nv_state.nv_initData.nv_show){nv_showButtons(nv_ins,nv_ownerInstance);nv_ownerInstance.nv_callMethod('onBtnsShow',({nv_triggerTarget:'switch',}))}}});var nv_onDisableChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_state = nv_ins.nv_getState();nv_state.nv_disable = nv_newVal});var nv_onDurationChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_state = nv_ins.nv_getState();nv_state.nv_duration = nv_newVal || 400});var nv_onShowChange = (function (nv_newVal,nv_oldVal,nv_ownerInstance,nv_ins){var nv_state = nv_ins.nv_getState();nv_state.nv_show = nv_newVal;if (nv_state.nv_disable)return;;if (nv_state.nv_show)return(nv_showButtons(nv_ins,nv_ownerInstance));;if (nv_state.nv_out){nv_ownerInstance.nv_callMethod('onBtnsHide',({nv_triggerTarget:'switch',}));nv_hideButton(nv_ownerInstance)}});var nv_showButtons = (function (nv_ins,nv_ownerInstance){var nv_state = nv_ins.nv_getState();if (!nv_state.nv_initData)return;;var nv_btnsWidth = nv_state.nv_btnsWidth;nv_state.nv_out = true;nv_ins.nv_setStyle(({nv_transform:'translate3d(' + (-nv_btnsWidth) + 'px, 0, 0)',nv_transition:'transform ' + nv_state.nv_duration + 'ms',}));nv_state.nv_transformx = -nv_btnsWidth;var nv_len = nv_state.nv_btnsInstance.nv_length;for(var nv_i = nv_len - 1;nv_i >= 0;nv_i--){var nv_transformx = (-(nv_btnsWidth * (1 - nv_i / nv_len)));nv_state.nv_btnsInstance[((nt_16=(nv_i),null==nt_16?undefined:'number'=== typeof nt_16?nt_16:"nv_"+nt_16))].nv_setStyle(({nv_transform:'translate3d(' + nv_transformx + 'px, 0, 0)',nv_transition:'transform ' + nv_state.nv_duration + 'ms',}))}});var nv_hideButton = (function (nv_ownerInstance){var nv_ins = nv_ownerInstance.nv_selectComponent('.comp-slideout-left');var nv_state = nv_ins.nv_getState();if (!nv_state.nv_initData)return;;var nv_duration = nv_state.nv_duration;nv_ins.nv_setStyle(({nv_transform:'translate3d(0, 0, 0)',nv_transition:'transform ' + (nv_duration) + 'ms',}));nv_state.nv_transformx = 0;nv_state.nv_out = false;for(var nv_i = nv_state.nv_btnsInstance.nv_length - 1;nv_i >= 0;nv_i--){nv_state.nv_btnsInstance[((nt_17=(nv_i),null==nt_17?undefined:'number'=== typeof nt_17?nt_17:"nv_"+nt_17))].nv_setStyle(({nv_transform:'translate3d(0, 0, 0)',nv_transition:'transform ' + (nv_duration) + 'ms',}))}});var nv_clickButton = (function (nv_event,nv_ownerInstance){nv_hideButton(nv_ownerInstance);var nv_index = nv_event.nv_currentTarget.nv_dataset.nv_index;var nv_data = nv_event.nv_currentTarget.nv_dataset.nv_data;nv_ownerInstance.nv_callMethod('onBtnsHide',({nv_triggerTarget:'button',nv_btn:({nv_index:nv_index,nv_data:nv_data,}),}));nv_ownerInstance.nv_callMethod('clickButton',({nv_btn:({nv_index:nv_index,nv_data:nv_data,}),}));return(false)});nv_module.nv_exports = ({nv_touchstart:nv_touchstart,nv_touchmove:nv_touchmove,nv_touchend:nv_touchend,nv_clickButton:nv_clickButton,nv_onInit:nv_onInit,nv_onDisableChange:nv_onDisableChange,nv_onDurationChange:nv_onDurationChange,nv_onShowChange:nv_onShowChange,});return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/wxs/classnames.wxs'] = nv_require("p_./modules/aiquting/copy-tms-ui/wxs/classnames.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_Object = nv_require("p_./modules/aiquting/copy-tms-ui/wxs/object.wxs")();function nv_getClassNames(nv_extraMap,nv_rootClass){var nv_arr = [];if (nv_rootClass){nv_arr.nv_push(nv_rootClass)};nv_Object.nv_keys(nv_extraMap).nv_forEach((function (nv_name){if (nv_extraMap[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){var nv_className = nv_getKebabCase(nv_name);nv_arr.nv_push(nv_className)}}));return(nv_arr.nv_join(" "))};function nv_getKebabCase(nv_str){var nv_arr = nv_str.nv_split("");nv_str = nv_arr.nv_map((function (nv_item,nv_index){if (nv_item.nv_toUpperCase() === nv_item){if (nv_index === 0){return(nv_item)};return("-" + nv_item.nv_toLowerCase())} else {return(nv_item)}}));return(nv_str.nv_join(""))};nv_module.nv_exports = nv_getClassNames;return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/wxs/event.wxs'] = nv_require("p_./modules/aiquting/copy-tms-ui/wxs/event.wxs");
function np_7(){var nv_module={nv_exports:{}};function nv_onTouchMove(nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();if (nv_state.nv_lockScroll){return(false)}};function nv_onLockScrollChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_lockScroll = nv_newValue};nv_module.nv_exports = ({nv_onTouchMove:nv_onTouchMove,nv_onLockScrollChange:nv_onLockScrollChange,});return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/wxs/object.wxs'] = nv_require("p_./modules/aiquting/copy-tms-ui/wxs/object.wxs");
function np_8(){var nv_module={nv_exports:{}};var nv_regExp = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){if (!nv_obj){return([])};var nv_str = nv_JSON.nv_stringify(nv_obj).nv_replace(nv_regExp,'');var nv_items = nv_str.nv_split(',');return(nv_items.nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports = ({nv_keys:nv_keys,nv_isArray:nv_isArray,});return nv_module.nv_exports;}

f_['./modules/aiquting/copy-tms-ui/wxs/style.wxs'] = nv_require("p_./modules/aiquting/copy-tms-ui/wxs/style.wxs");
function np_9(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp("^[0-9]+$");function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test("" + nv_value) ? nv_value + "px":nv_value)};function nv_setSingleStyle(nv_stylekey,nv_styleVal){if (!nv_styleVal){return("")};return(nv_stylekey + ":" + nv_styleVal + ";")};function nv_setSingleUnit(nv_stylekey,nv_styleVal){if (nv_styleVal === undefined || nv_styleVal === null || nv_styleVal === ""){return("")};return(nv_stylekey + ":" + nv_addUnit(nv_styleVal) + ";")};function nv_setMultiUnit(){arguments.nv_length=arguments.length;var nv_style = "";for(var nv_i = 0;nv_i < arguments.nv_length;nv_i++){var nv_styleItem = arguments[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];nv_style += nv_setSingleUnit(nv_styleItem[(0)],nv_styleItem[(1)])};return(nv_style)};nv_module.nv_exports = ({nv_addUnit:nv_addUnit,nv_setSingleStyle:nv_setSingleStyle,nv_setMultiUnit:nv_setMultiUnit,nv_setSingleUnit:nv_setSingleUnit,});return nv_module.nv_exports;}

f_['./modules/aiquting/pages/benefits/benefits.wxml']={};
f_['./modules/aiquting/pages/benefits/benefits.wxml']['tools'] =nv_require("m_./modules/aiquting/pages/benefits/benefits.wxml:tools");
function np_10(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(109, 87, 253, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/aiquting/pages/rechargelist/rechargelist.wxml']={};
f_['./modules/aiquting/pages/rechargelist/rechargelist.wxml']['tools'] =nv_require("m_./modules/aiquting/pages/rechargelist/rechargelist.wxml:tools");
function np_11(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(109, 87, 253, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/aiquting/pages/rechargesviplist/rechargelist.wxml']={};
f_['./modules/aiquting/pages/rechargesviplist/rechargelist.wxml']['tools'] =nv_require("m_./modules/aiquting/pages/rechargesviplist/rechargelist.wxml:tools");
function np_12(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(109, 87, 253, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

var x=['./modules/aiquting/copy-tms-ui/collapse-view/content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_mz(z,'scroll-view',['scrollY',-1,'bind:touchmove',1,'change:lockScroll',1,'class',2,'lockScroll',3],[],e,s,gg)
var oD=_mz(z,'view',['animateDuration',5,'bind:touchcancel',1,'bind:touchend',2,'bind:touchmove',3,'bind:touchstart',4,'change:animateDuration',5,'change:collapse',6,'change:collapseHeight',7,'change:disable',8,'change:enableNumber',9,'change:init',10,'change:maxHeight',11,'change:threshold',12,'change:wxsResize',13,'class',14,'collapse',15,'collapseHeight',16,'disable',17,'enableNumber',18,'init',19,'maxHeight',20,'threshold',21,'wxsResize',22],[],e,s,gg)
var fE=_n('slot')
_(oD,fE)
_(xC,oD)
_(oB,xC)
var cF=_n('slot')
_rz(z,cF,'name',28,e,s,gg)
_(oB,cF)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/content.wxml'] = [$gwx1, './modules/aiquting/copy-tms-ui/collapse-view/content.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/content.wxml'] = $gwx1( './modules/aiquting/copy-tms-ui/collapse-view/content.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/copy-tms-ui/sticky/utils/is.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isFalsy=function(t){return 0!==t&&!t},exports.isFunction=function(t){return"[object Function]"===e.call(t)},exports.isNull=n,exports.isObject=function(e){var n=t(e);return null!==e&&("object"===n||"function"===n)},exports.isString=function(t){return"[object String]"===e.call(t)},exports.isUndef=function(t){return r(t)||n(t)},exports.isUndefined=r;var t=require("../../../../../@babel/runtime/helpers/typeof"),e=Object.prototype.toString;function n(t){return"[object Null]"===e.call(t)}function r(t){return"[object Undefined]"===e.call(t)}
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/copy-tms-ui/sticky/utils/is.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/copy-tms-ui/sticky/utils/scroll.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("./is");function e(){var r=getCurrentPages();return r[r.length-1]||{}}function o(o){var l=e().pageScroll;(void 0===l?[]:l).forEach((function(e){(0,r.isFunction)(e)&&e(o)}))}exports.default=function(l){return Behavior({attached:function(){this._bindSrcoller=l.bind(this);var n=e();Array.isArray(n.pageScroll)?n.pageScroll.push(this._bindSrcoller):n.pageScroll=(0,r.isFunction)(n.onPageScroll)?[n.onPageScroll.bind(n),this._bindSrcoller]:[this._bindSrcoller],n.onPageScroll=o},detached:function(){var r=this,o=e();o.pageScroll=(o.pageScroll||[]).filter((function(e){return e!==r._bindSrcoller}))}})};
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/copy-tms-ui/sticky/utils/scroll.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/copy-tms-ui/utils/classnames.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t,u){var e=[];return u&&e.push(u),t&&Object.keys(t).forEach((function(u){t[u]&&e.push(u)})),e.join(" ")};
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/copy-tms-ui/utils/classnames.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/copy-tms-ui/utils/inputBehavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={properties:{customStyle:String,confirmType:String,confirmHold:Boolean,placeholder:String,placeholderStyle:String,disabled:Boolean,readonly:Boolean,autoFocus:Boolean,focus:Boolean,maxlength:{type:Number,value:-1},customValue:{type:String,value:""},cursorSpacing:{type:Number,value:50},textAlign:{type:String,value:"left"},type:{type:String,value:"text"},clearable:{type:Boolean,value:!0},invalid:{type:Boolean,value:!1},cursor:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean,selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1}},data:{content:"",placeholderClass:"placeholder-class",focused:!1},attached:function(){this.updateValue()},methods:{updateValue:function(){this.setData({content:this.data.customValue||""})},clearInput:function(){var e=this.data,t=e.disabled,a=e.readonly;t||a||(this.setData({content:""}),this.triggerEvent("clear-input"))},onInputChange:function(e){var t=this.data,a=t.type,n=t.content,o=e.detail.value;return/number|idcard/.test(a)&&!/^\d*$/.test(o)?n:"digit"!==a||/^[0-9]*(\.?[0-9]*)?$/.test(o)?(this.setData({content:o}),void this.triggerEvent("content-change",e.detail)):n},onClick:function(e){this.triggerEvent("click",e.detail)},onBlur:function(e){this.setData({focused:!1}),this.triggerEvent("blur",e.detail)},onFocus:function(e){this.setData({focused:!0}),this.triggerEvent("focus",e.detail)},onConfirm:function(e){this.triggerEvent("confirm",e.detail)},onKeyboardHeightChange:function(e){this.triggerEvent("keyboardheightchange",e.detail)}},observers:{customValue:function(){this.updateValue()}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/copy-tms-ui/utils/inputBehavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/copy-tms-ui/utils/rect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRect=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).select(t).boundingClientRect(n).exec()}))},exports.getRectAll=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).selectAll(t).boundingClientRect(n).exec()}))},exports.getSystemInfoSync=function(){e||(e=wx.getSystemInfoSync());return e};var e=null;
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/copy-tms-ui/utils/rect.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/copy-tms-ui/utils/style.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getNumberUnit=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"px",i=Number(e.replace(/[^0-9]/gi,"")||t),n=e.replace(/[0-9]/gi,"")||r;return[i,n]};
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/copy-tms-ui/utils/style.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=s(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass"),u=s(require("./Model"));function s(e){return e&&e.__esModule?e:{default:e}}var c=exports.default=function(){function s(){n(this,s)}var c,o,i,f,l,p,d,g,v,h,y,k,O,L,S,m,x,b,w,G,T,I;return a(s,null,[{key:"getUserId",value:function(){return u.default.queryUserId()}},{key:"getUserInfo",value:(I=r(e.default.mark((function r(){var n,a,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.next=4,s.getUserId();case 4:return a=e.sent,e.t0=t,e.t1=t({userId:a},n),e.next=9,u.default.queryUserInfo(a);case 9:e.t2=e.sent,n=(0,e.t0)(e.t1,e.t2),e.next=18;break;case 13:e.prev=13,e.t3=e.catch(1),c={name:"getUserInfo",param:{},err:e.t3},s.RTLOG.info(JSON.stringify(c)),s.LOG.log(c);case 18:return e.abrupt("return",n);case 19:case"end":return e.stop()}}),r,null,[[1,13]])}))),function(){return I.apply(this,arguments)})},{key:"getCarInfo",value:(T=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.queryCarInfo(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getCarInfo",param:{wecarId:r},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return T.apply(this,arguments)})},{key:"setUserInfo",value:(G=r(e.default.mark((function t(r,n){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.doSetUserInfo(r,n));case 1:case"end":return e.stop()}}),t)}))),function(e,t){return G.apply(this,arguments)})},{key:"getSearchSuggest",value:(w=r(e.default.mark((function t(r){var n,a,c,o,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getSearchSuggest(r);case 4:a=e.sent,c=a.item,o=void 0===c?[]:c,console.log("getSearchSuggest",o),n=o,e.next=16;break;case 11:e.prev=11,e.t0=e.catch(1),i={name:"getSearchSuggest",param:{},err:e.t0},s.LOG.log(i),s.RTLOG.info(JSON.stringify(i));case 16:return e.abrupt("return",n);case 17:case"end":return e.stop()}}),t,null,[[1,11]])}))),function(e){return w.apply(this,arguments)})},{key:"getSearchList",value:(b=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getSearchList(r);case 4:n=e.sent,console.log("getSearchList",n),e.next=14;break;case 8:e.prev=8,e.t0=e.catch(1),console.log("getSearchList err",e.t0),a={name:"getSearchList",param:{},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 14:return e.abrupt("return",n);case 15:case"end":return e.stop()}}),t,null,[[1,8]])}))),function(e){return b.apply(this,arguments)})},{key:"getSongListDetail",value:(x=r(e.default.mark((function t(r){var n,a,c,o,i,f,l,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getSongListDetail(r);case 4:a=e.sent,c=a.songs,o=void 0===c?[]:c,i=a.songListInfo,f=void 0===i?{}:i,l=a.total,n={songs:o,songListInfo:f,total:void 0===l?0:l},e.next=19;break;case 14:e.prev=14,e.t0=e.catch(1),p={name:"getSongListDetail",param:{},err:e.t0},s.LOG.log(p),s.RTLOG.info(JSON.stringify(p));case 19:return e.abrupt("return",n);case 20:case"end":return e.stop()}}),t,null,[[1,14]])}))),function(e){return x.apply(this,arguments)})},{key:"getSingerInfo",value:(m=r(e.default.mark((function t(r){var n,a,c,o,i,f,l,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getSingerInfo(r);case 4:a=e.sent,c=a.songs,o=void 0===c?[]:c,i=a.singerInfo,f=void 0===i?{}:i,l=a.total,n={songs:o,singerInfo:f,total:void 0===l?0:l},e.next=21;break;case 14:e.prev=14,e.t0=e.catch(1),console.log("getSingerInfo err",e.t0),wx.showToast({icon:"none",title:e.t0.errMsg,duration:1500}),p={name:"getSingerInfo",param:{},err:e.t0},s.LOG.log(p),s.RTLOG.info(JSON.stringify(p));case 21:return e.abrupt("return",n);case 22:case"end":return e.stop()}}),t,null,[[1,14]])}))),function(e){return m.apply(this,arguments)})},{key:"getOrderedSongListVersion",value:(S=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.getOrderedSongListVersion(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return S.apply(this,arguments)})},{key:"getOrderedSongList",value:(L=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getOrderedSongList(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getOrderedSongList",param:{},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return L.apply(this,arguments)})},{key:"addSongOfOrderedList",value:(O=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.addSongOfOrderedList(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return O.apply(this,arguments)})},{key:"deleteSongOfOrderedSonglist",value:(k=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.deleteSongOfOrderedSonglist(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return k.apply(this,arguments)})},{key:"syncOrderedSongListToCar",value:(y=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.syncOrderedSongListToCar(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return y.apply(this,arguments)})},{key:"getHotsearch",value:(h=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getHotsearch(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getHotsearch",param:r,err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return h.apply(this,arguments)})},{key:"getOrderSongPage",value:(v=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={singers:[],topListGroups:[],defaultTopListInfo:{}},e.prev=1,e.next=4,u.default.getOrderSongPage(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getOrderSongPage",param:r,err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return v.apply(this,arguments)})},{key:"getTopList",value:(g=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getTopList(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getTopList",param:r,err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return g.apply(this,arguments)})},{key:"getTopListDetail",value:(d=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getTopListDetail(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getTopListDetail",param:r,err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return d.apply(this,arguments)})},{key:"getSingerType",value:(p=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getSingerType(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getSingerType",param:r,err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return p.apply(this,arguments)})},{key:"getSingerList",value:(l=r(e.default.mark((function t(r){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.getSingerList(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getSingerList",param:r,err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return l.apply(this,arguments)})},{key:"getrectopsongs",value:(f=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.getrectopsongs(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return f.apply(this,arguments)})},{key:"getusercollectsongs",value:(i=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.getusercollectsongs(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return i.apply(this,arguments)})},{key:"uploaduserpicksongs",value:(o=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.uploaduserpicksongs(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return o.apply(this,arguments)})},{key:"generateselfsonglist",value:(c=r(e.default.mark((function t(r){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.generateselfsonglist(r));case 1:case"end":return e.stop()}}),t)}))),function(e){return c.apply(this,arguments)})}]),s}();c.report=u.default.report,c.LOG=u.default.LOG,c.RTLOG=u.default.RTLOG;
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../@babel/runtime/helpers/createClass"),r=getApp({allowDefault:!0}),s=(r.tms.getEnvInfo().wxAppId,exports.default=function(){function s(){t(this,s)}return o(s,null,[{key:"doRequest",value:function(t,o,s){var n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],u=o;if(n){var g=wx.getStorageSync("ordersong.baseParam")||{};u=e(e({},o),g)}return r.tms.createRequest()[s](t,u).then((function(e){var t=e.errCode,o=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(o)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserId",value:function(){return r.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryUserInfo",value:function(e){return s.doRequest("user/getinfo",{searchUserId:e},"post")}},{key:"queryCarInfo",value:function(e){return s.doRequest("car/getbasicinfo",{wecarId:e},"post")}},{key:"doSetUserInfo",value:function(e,t){return s.doRequest("user/info",{nickName:e,avatarUrl:t},"post")}},{key:"getSearchSuggest",value:function(t){return s.doRequest("flowsongrequest/searchsuggest",e({},t),"post",!0)}},{key:"getSearchList",value:function(t){return s.doRequest("flowsongrequest/search",e({},t),"post",!0)}},{key:"getSongListDetail",value:function(t){return s.doRequest("flowsongrequest/getsonglistdetail",e({},t),"post",!0)}},{key:"getSingerInfo",value:function(t){return s.doRequest("flowsongrequest/getsingerinfo",e({},t),"post",!0)}},{key:"getOrderedSongListVersion",value:function(t){return s.doRequest("flowsongrequest/pollorderedsonglistversion",e({},t),"post",!0)}},{key:"getOrderedSongList",value:function(t){return s.doRequest("flowsongrequest/getorderedsonglist",e({},t),"post",!0)}},{key:"addSongOfOrderedList",value:function(t){return s.doRequest("flowsongrequest/addsongoforderedsonglist",e({},t),"post",!0)}},{key:"deleteSongOfOrderedSonglist",value:function(t){return s.doRequest("flowsongrequest/deletesongoforderedsonglist",e({},t),"post",!0)}},{key:"syncOrderedSongListToCar",value:function(t){return s.doRequest("flowsongrequest/syncorderedsonglisttocar",e({},t),"post",!0)}},{key:"getHotsearch",value:function(t){return s.doRequest("flowsongrequest/hotsearch",e({},t),"post",!0)}},{key:"getOrderSongPage",value:function(t){return s.doRequest("flowsongrequest/getordersongpage",e({},t),"post",!0)}},{key:"getTopList",value:function(t){return s.doRequest("flowsongrequest/gettoplist",e({},t),"post",!0)}},{key:"getTopListDetail",value:function(t){return s.doRequest("flowsongrequest/gettoplistdetail",e({},t),"post",!0)}},{key:"getSingerType",value:function(t){return s.doRequest("flowsongrequest/getsingertype",e({},t),"post",!0)}},{key:"getSingerList",value:function(t){return s.doRequest("flowsongrequest/getsingerlist",e({},t),"post",!0)}},{key:"getrectopsongs",value:function(t){return s.doRequest("flowsongrequest/getrectopsongs",e({},t),"post",!0)}},{key:"getusercollectsongs",value:function(t){return s.doRequest("flowsongrequest/getusercollectsongs",e({},t),"post",!0)}},{key:"uploaduserpicksongs",value:function(t){return s.doRequest("flowsongrequest/uploaduserpicksongs",e({},t),"post",!0)}},{key:"generateselfsonglist",value:function(t){return s.doRequest("flowsongrequest/generateselfsonglist",e({},t),"post",!0)}}]),s}());s.LOG=r.tms.getLogManager(),s.RTLOG=r.tms.getRealtimeLogManager(),s.report=r.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/pages/listeneveryday/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../@babel/runtime/helpers/createClass");var s=getApp({allowDefault:!0}),c=s.tms.createRequest();s.tms.getLogManager(),s.tms.getRealtimeLogManager(),exports.default=function(){function e(){n(this,e)}var i,o,p,l,f,d,g,v;return u(e,null,[{key:"doRequest",value:function(e,r,t){return c[r](e,a({},t)).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"getCarId",value:(v=t(r.default.mark((function e(){var t;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.tms.getCarManager().getCarList();case 2:if(!((t=e.sent).length>0)){e.next=7;break}return e.abrupt("return",t[0].wecarId);case 7:return e.abrupt("return","");case 8:case"end":return e.stop()}}),e)}))),function(){return v.apply(this,arguments)})},{key:"getCars",value:(g=t(r.default.mark((function e(){var t;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.tms.getCarManager().getCarList();case 2:if(!((t=e.sent).length>0)){e.next=7;break}return e.abrupt("return",t);case 7:return e.abrupt("return",[]);case 8:case"end":return e.stop()}}),e)}))),function(){return g.apply(this,arguments)})},{key:"queryWecarFlowAppVer",value:(d=t(r.default.mark((function t(a){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n={};try{n=e.doRequest("wecarstat/appverinfo/get","post",{wecarId:a})}catch(e){}return r.abrupt("return",n);case 3:case"end":return r.stop()}}),t)}))),function(e){return d.apply(this,arguments)})},{key:"getAllDailytTags",value:(f=t(r.default.mark((function e(t,a,n){var u;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,getApp().tms.createRequest().doRequest("aiquting/getalldailytags",{userId:t,wecarId:a,appVersionName:n},"post");case 2:return u=e.sent,e.abrupt("return",u);case 4:case"end":return e.stop()}}),e)}))),function(e,r,t){return f.apply(this,arguments)})},{key:"getMucicUserInfo",value:(l=t(r.default.mark((function t(n,u,s){var c,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return c={wecarId:n,channel:u},i={},r.prev=2,r.next=5,e.doRequest("aiquting/userinfo","post",a(a({},c),{},{earlyVersion:s}));case 5:i=r.sent,r.next=10;break;case 8:r.prev=8,r.t0=r.catch(2);case 10:return r.abrupt("return",i);case 11:case"end":return r.stop()}}),t,null,[[2,8]])}))),function(e,r,t){return l.apply(this,arguments)})},{key:"getCarParam",value:function(){var e=s.tms.getCarManager().getCarInfo()||{},r=e.wecarId,t=void 0===r?"":r,a=e.channel;return{wecarId:t,channel:void 0===a?"":a}}},{key:"isEarlyVersion",value:(p=t(r.default.mark((function t(a){var n,u,s,c;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.queryWecarFlowAppVer(a);case 2:return n=r.sent,u=n.appVerInfoList,s=function(e){var r=e.split(".").filter((function(e,r){return!isNaN(Number(e))&&r<2})).join(".");return console.log("getVersion2",r),Number(r)},c=(void 0===u?[]:u).some((function(e){var r=e.packageName,t=e.appVer;return"com.tencent.wecarflow"===r&&s(t)<2.6})),r.abrupt("return",c);case 8:case"end":return r.stop()}}),t)}))),function(e){return p.apply(this,arguments)})},{key:"getUserDailyTags",value:(o=t(r.default.mark((function e(t,a,n){var u;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,getApp().tms.createRequest().doRequest("aiquting/getuserdailytags",{userId:t,wecarId:a,appVersionName:n},"post");case 2:return u=e.sent,e.abrupt("return",u);case 4:case"end":return e.stop()}}),e)}))),function(e,r,t){return o.apply(this,arguments)})},{key:"updateUserTags",value:(i=t(r.default.mark((function e(t,a,n,u,s,c){var i;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,getApp().tms.createRequest().doRequest("aiquting/updateuserdailytags",{userId:t,wecarId:a,appVersionName:n,musicTagIds:u,podcastTagIds:s,newsTagIds:c},"post");case 2:return i=e.sent,e.abrupt("return",i);case 4:case"end":return e.stop()}}),e)}))),function(e,r,t,a,n,u){return i.apply(this,arguments)})}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/pages/listeneveryday/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/pages/rechargelist/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/objectSpread2"),u=require("../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../@babel/runtime/helpers/createClass");var c=getApp({allowDefault:!0}),s=c.tms.createRequest({withAuth:!0});exports.default=function(){function e(){u(this,e)}var i;return o(e,null,[{key:"doRequest",value:function(e,r,t){return s[r](e,n({},t)).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"getCarParam",value:function(){var e=c.tms.getCarManager().getCarInfo()||{},r=e.wecarId,t=void 0===r?"":r,a=e.channel;return{wecarId:t,channel:void 0===a?"":a}}},{key:"getChargeRecord",value:(i=a(r.default.mark((function a(){var u,o,c,s;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return u=e.getCarParam(),o=[],r.prev=2,r.next=5,e.doRequest("aiquting/getrecord","post",n({},u));case 5:c=r.sent,s=c.records,o=t(void 0===s?[]:s),r.next=13;break;case 11:r.prev=11,r.t0=r.catch(2);case 13:return r.abrupt("return",o);case 14:case"end":return r.stop()}}),a,null,[[2,11]])}))),function(){return i.apply(this,arguments)})},{key:"terminateContract",value:function(r){var t=e.getCarParam();return e.doRequest("aiquting/terminatecontract","post",n(n({},t),{},{contractId:r}))}}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/pages/rechargelist/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/pages/rechargesviplist/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/objectSpread2"),u=require("../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../@babel/runtime/helpers/createClass");var c=getApp({allowDefault:!0}),s=c.tms.createRequest({withAuth:!0});exports.default=function(){function e(){u(this,e)}var i;return o(e,null,[{key:"doRequest",value:function(e,r,t){return s[r](e,n({},t)).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"getCarParam",value:function(){var e=c.tms.getCarManager().getCarInfo()||{},r=e.wecarId,t=void 0===r?"":r,a=e.channel;return{wecarId:t,channel:void 0===a?"":a}}},{key:"getChargeRecord",value:(i=a(r.default.mark((function a(){var u,o,c,s;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return u=e.getCarParam(),o=[],r.prev=2,r.next=5,e.doRequest("aiquting/getrecord","post",n({},u));case 5:c=r.sent,s=c.records,o=t(void 0===s?[]:s),r.next=13;break;case 11:r.prev=11,r.t0=r.catch(2);case 13:return r.abrupt("return",o);case 14:case"end":return r.stop()}}),a,null,[[2,11]])}))),function(){return i.apply(this,arguments)})},{key:"terminateContract",value:function(r){var t=e.getCarParam();return e.doRequest("aiquting/terminatecontract","post",n(n({},t),{},{contractId:r}))}}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/pages/rechargesviplist/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/utils/eventBus.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=new Map,t=-1,n=new Map;module.exports={subscribeOverlayStatus:function(t,n){e.set(t,n)},unsubscribeOverlayStatus:function(t){e.delete(t)},startCountDown:function(){var n=new Date,o=n.getFullYear(),r=n.getMonth()+1,u=wx.getStorageSync("ordersong.lastSyncYear"),c=wx.getStorageSync("ordersong.lastSyncMonth");o==u&&r==c||(clearTimeout(t),t=setTimeout((function(){e.forEach((function(e,t){e(!0)})),wx.setStorageSync("ordersong.lastSyncYear",o),wx.setStorageSync("ordersong.lastSyncMonth",r)}),5e3))},hideOverlay:function(){e.forEach((function(e,t){e(!1)}))},orderedCountSubscribe:function(e,t){n.set(e,t)},updateOrderedCount:function(e){n.forEach((function(t,n){t(e)}))},unsubscribeOrderedCount:function(e){n.delete(e)}};
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/utils/eventBus.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/utils/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.LOG=void 0,exports.myLog=function(){var n;(n=console).log.apply(n,arguments),a.log.apply(a,arguments)};var n=require("../../../@babel/runtime/helpers/toConsumableArray"),r=function(n){return n.map((function(n){return"string"==typeof n?n:JSON.stringify(n)}))},o=null,e={debug:function(){},info:function(){},log:function(){},warn:function(){},error:function(){},addFilterMsg:function(){},setFilterMsg:function(){}};function t(){return null===o&&(o=wx.getLogManager?wx.getLogManager():e),o}var a=exports.LOG={debug:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).debug.apply(o,n(r(a)))},info:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).info.apply(o,n(r(a)))},log:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).log.apply(o,n(r(a)))},warn:function(){for(var o,e=arguments.length,a=new Array(e),u=0;u<e;u++)a[u]=arguments[u];(o=t()).warn.apply(o,n(r(a)))},error:function(){a.warn.apply(a,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/utils/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/aiquting/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={throttle:function(t,l){null!=l&&null!=l||(l=500);var n=null;return function(){var u=+new Date;(u-n>l||!n)&&(n=u,t.apply(this,arguments))}}};
},{isPage:false,isComponent:false,currentFile:'modules/aiquting/utils/util.js'});$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'move'])
Z([a,[3,'custom-modal '],[[7],[3,'modalType']]])
Z([[2,'!'],[[7],[3,'showModal']]])
Z([3,'modal-content'])
Z([[2,'==='],[[7],[3,'modalType']],[1,'picked']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./modules/aiquting/components/custom-modal/custom-modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oH=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
var lK=_n('slot')
_(cI,lK)
oJ.wxXCkey=1
_(oH,cI)
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/custom-modal/custom-modal.wxml'] = [$gwx1_XC_0, './modules/aiquting/components/custom-modal/custom-modal.wxml'];else __wxAppCode__['modules/aiquting/components/custom-modal/custom-modal.wxml'] = $gwx1_XC_0( './modules/aiquting/components/custom-modal/custom-modal.wxml' );
	;__wxRoute = "modules/aiquting/components/custom-modal/custom-modal";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/custom-modal/custom-modal.js";define("modules/aiquting/components/custom-modal/custom-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{showModal:{type:Boolean,value:!1},modalType:{type:String,value:""},maskClose:{type:Boolean,value:!1}},methods:{closeModal:function(){this.setData({showModal:!1}),this.triggerEvent("close")},onMaskModal:function(){this.properties.maskClose&&this.closeModal()},move:function(){}},tmsAutoReport:!0,tmsReportEvents:[{name:"onMaskModal",type:"bind:tap"},{name:"closeModal",type:"bind:tap"}],tmsComponentName:"custom-modal"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/custom-modal/custom-modal.js'});require("modules/aiquting/components/custom-modal/custom-modal.js");$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./modules/aiquting/components/empty/empty.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/empty/empty.wxml'] = [$gwx1_XC_1, './modules/aiquting/components/empty/empty.wxml'];else __wxAppCode__['modules/aiquting/components/empty/empty.wxml'] = $gwx1_XC_1( './modules/aiquting/components/empty/empty.wxml' );
	;__wxRoute = "modules/aiquting/components/empty/empty";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/empty/empty.js";define("modules/aiquting/components/empty/empty.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{tips:{type:String,value:"没有找到相关内容"}},data:{},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"empty"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/empty/empty.js'});require("modules/aiquting/components/empty/empty.js");$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./modules/aiquting/components/highlight/highlight.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/highlight/highlight.wxml'] = [$gwx1_XC_2, './modules/aiquting/components/highlight/highlight.wxml'];else __wxAppCode__['modules/aiquting/components/highlight/highlight.wxml'] = $gwx1_XC_2( './modules/aiquting/components/highlight/highlight.wxml' );
	;__wxRoute = "modules/aiquting/components/highlight/highlight";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/highlight/highlight.js";define("modules/aiquting/components/highlight/highlight.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{text:{type:String,value:"",observer:"_changeText"},key:{type:String,value:"",observer:"_changeKey"}},data:{highlightList:[]},lifetimes:{created:function(){},attached:function(){this._filterHighlight(this.properties.text,this.properties.key)},moved:function(){},detached:function(){}},methods:{_changeText:function(t){this._filterHighlight(this.properties.text,this.properties.key)},_changeKey:function(t){t.length>0&&this.properties.text.indexOf(t)>-1&&this._filterHighlight(this.properties.text,t)},_filterHighlight:function(t,e){for(var i=this.properties.text.split(""),h=e.split(""),r=[],s=0;s<i.length;s++){var n={deep:!1,val:i[s]};r.push(n)}for(var o=function(t){r.forEach((function(e){e.val===h[t]&&(e.deep=!0)}))},p=0;p<h.length;p++)o(p);this.setData({highlightList:r})}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"highlight"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/highlight/highlight.js'});require("modules/aiquting/components/highlight/highlight.js");$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'userinfo-wrap'])
Z([3,'user-head-image'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'nickname-text'])
Z(z[2])
Z([3,'userNickName'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var bO=_n('view')
_rz(z,bO,'class',0,e,s,gg)
var oP=_mz(z,'tms-user-profile',['class',1,'readOnly',1,'type',2],[],e,s,gg)
_(bO,oP)
var xQ=_mz(z,'tms-user-profile',['class',4,'readOnly',1,'type',2],[],e,s,gg)
_(bO,xQ)
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.wxml'] = [$gwx1_XC_3, './modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.wxml'];else __wxAppCode__['modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.wxml'] = $gwx1_XC_3( './modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.wxml' );
	;__wxRoute = "modules/aiquting/components/listeneveryday-banner/listeneveryday-banner";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.js";define("modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"listeneveryday-banner"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.js'});require("modules/aiquting/components/listeneveryday-banner/listeneveryday-banner.js");$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseHowToFind'])
Z([[7],[3,'howToFindPopupIsShow']])
Z([1,false])
Z([3,'tabChange'])
Z([[7],[3,'aiqutingVersionList']])
Z([3,'index'])
Z([1,3])
Z([[6],[[7],[3,'item']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var fS=_mz(z,'tms-popup',['bind:on-click-overlay',0,'show',1,'showCloseIcon',1],[],e,s,gg)
var cT=_n('tms-tabs')
_rz(z,cT,'bind:on-tab-change',3,e,s,gg)
var hU=_v()
_(cT,hU)
var oV=function(oX,cW,lY,gg){
var t1=_mz(z,'tms-tab',['scrollThreshold',6,'title',1],[],oX,cW,gg)
_(lY,t1)
return lY
}
hU.wxXCkey=4
_2z(z,4,oV,e,s,gg,hU,'item','index','index')
_(fS,cT)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'] = [$gwx1_XC_4, './modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'];else __wxAppCode__['modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'] = $gwx1_XC_4( './modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml' );
	;__wxRoute = "modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js";define("modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp({allowDefault:!0}).tms.getReporter();Component({properties:{howToFindPopupIsShow:Boolean},data:{aiqutingVersionList:[{title:"爱趣听3.2",value:"v3.2.png"},{title:"爱趣听3.0",value:"v3.0.png"},{title:"爱趣听2.x",value:"v2.x.png"}]},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{onCloseHowToFind:function(t){this.setData({isShow:!1}),this.triggerEvent("HowToFindPopupStatus",this.data.isShow)},tabChange:function(e){var i=this.data.aiqutingVersionList[e.detail.index].title.replace("爱趣听","");t.report2("dailymix_howtofind_tab_click",{tab_name:i})}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"listeneveryday-how-to-find"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js'});require("modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js");$gwx1_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_5 || [];
function gz$gwx1_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'select-options'])
Z([[7],[3,'previewIsShow']])
Z([[7],[3,'collapseContentIsShow']])
Z([[7],[3,'selectOptionValues']])
Z([3,'index'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'selectedCount']],[1,0]])
Z(z[5])
Z([3,'valueItem'])
Z([[6],[[7],[3,'item']],[3,'list']])
Z(z[4])
Z([[6],[[7],[3,'valueItem']],[3,'selected']])
Z([3,'onClickOverlay'])
Z([1,true])
Z(z[2])
Z([1,9998])
Z([3,'detainment-dialog'])
Z(z[12])
Z([[7],[3,'detainmentDialogIsShow']])
Z([3,'exitModifyStatus'])
Z([3,'756rpx'])
Z([3,'true'])
Z([[7],[3,'saveSuccess']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_5=true;
var x=['./modules/aiquting/components/listeneveryday-options/listeneveryday-options.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_5_1()
var b3=_n('view')
_rz(z,b3,'class',0,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,1,e,s,gg)){o4.wxVkey=1
var x5=_v()
_(o4,x5)
if(_oz(z,2,e,s,gg)){x5.wxVkey=1
var o6=_v()
_(x5,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_n('view')
var lCB=_v()
_(oBB,lCB)
if(_oz(z,5,h9,c8,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,6,h9,c8,gg)){aDB.wxVkey=1
var tEB=_v()
_(aDB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_v()
_(xIB,fKB)
if(_oz(z,10,oHB,bGB,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
return xIB
}
tEB.wxXCkey=2
_2z(z,8,eFB,h9,c8,gg,tEB,'valueItem','index','index')
}
lCB.wxXCkey=1
aDB.wxXCkey=1
_(o0,oBB)
return o0
}
o6.wxXCkey=2
_2z(z,3,f7,e,s,gg,o6,'item','index','index')
}
x5.wxXCkey=1
}
var cLB=_mz(z,'tms-overlay',['bind:on-click',11,'hideOnTap',1,'show',2,'zIndex',3],[],e,s,gg)
_(b3,cLB)
var hMB=_mz(z,'tms-overlay',['class',15,'hideOnTap',1,'show',2],[],e,s,gg)
_(b3,hMB)
var oNB=_mz(z,'tms-collapse-view',['popup',-1,'bind:on-click-overlay',18,'collapseHeight',1,'cover',2,'show',3],[],e,s,gg)
_(b3,oNB)
o4.wxXCkey=1
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/listeneveryday-options/listeneveryday-options.wxml'] = [$gwx1_XC_5, './modules/aiquting/components/listeneveryday-options/listeneveryday-options.wxml'];else __wxAppCode__['modules/aiquting/components/listeneveryday-options/listeneveryday-options.wxml'] = $gwx1_XC_5( './modules/aiquting/components/listeneveryday-options/listeneveryday-options.wxml' );
	;__wxRoute = "modules/aiquting/components/listeneveryday-options/listeneveryday-options";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/listeneveryday-options/listeneveryday-options.js";define("modules/aiquting/components/listeneveryday-options/listeneveryday-options.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=s(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../pages/listeneveryday/entity")),i=require("libpag-lite-miniprogram");function s(e){return e&&e.__esModule?e:{default:e}}var n=getApp({allowDefault:!0}).tms.getReporter();Component({properties:{selectOptionValues:Array,selectedValues:Array,userInfo:{}},data:{selectedCount:0,openCollapseIcon:"close-collapse.svg",closeCollapseIcon:"open-collapse.svg",previewIsShow:!0,collapseContentIsShow:!1,detainmentDialogIsShow:!1,saveSuccess:!1,canSaveModify:!0,animeFileReady:!1},lifetimes:{created:function(){var e=this;wx.request({url:"https://moss.tai.qq.com/src/mycar/aiquting/file/listen-everyday-save-successv2.pag",method:"GET",responseType:"arraybuffer",success:function(t){if(200==t.statusCode){var a=t.data,i=wx.arrayBufferToBase64(a);e.setData({pagDataBase64:i,animeFileReady:!0})}else e.setData({animeFileReady:!1})},fail:function(){e.setData({animeFileReady:!1})}})},attached:function(){n.report2("Dailymix_editpage_expose",{});var e=0;this.properties.selectedValues.forEach((function(t){e+=t.list.length})),this.setData({selectedCount:e})},moved:function(){},detached:function(){}},methods:{changeCollapseStatus:function(){this.setData({collapseContentIsShow:!this.data.collapseContentIsShow}),n.report2("chart_click",{})},onClickOverlay:function(){this.setData({collapseContentIsShow:!1}),n.report2("chart_click",{})},deleteSelectedItem:function(e){var t=e.currentTarget.dataset.categoryId,a=e.currentTarget.dataset.itemId,i=this.properties.selectOptionValues.filter((function(e){return e.id==t}))[0],s=i.list.filter((function(e){return e.tagId==a}))[0];s.selected=!1,i.selectedCount--,this.setData({selectOptionValues:this.properties.selectOptionValues});var r=0;this.properties.selectOptionValues.forEach((function(e){r+=e.selectedCount})),this.setData({selectedCount:r,canSaveModify:0!=r}),0==i.id&&n.report2("delete_music_tag_click\t",{tag_name:s.tagName}),1==i.id&&n.report2("delete_podcast_tag_click\t",{tag_name:s.tagName}),2==i.id&&n.report2("delete_news_tag_click\t",{"tag_name\t":s.tagName})},cancelModify:function(){this.setData({detainmentDialogIsShow:!0}),n.report2("dailymix_editpage_cancel_click",{})},closeDetainmentDialog:function(){n.report2("dailymix_cancel_continue_click",{}),this.setData({detainmentDialogIsShow:!1})},exitModifyStatus:function(){n.report2("dailymix_save_success_click",{}),this.triggerEvent("ExitModifyStatus",!1)},submitCancelModify:function(){n.report2("dailymix_cancel_confirm_click",{}),this.triggerEvent("ExitModifyStatus",!1)},saveModify:function(){var s=this;return t(e.default.mark((function t(){var r,o,c,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=s.properties.userInfo.userId,n.report2("dailymix_save_click",{userid:r}),o="",c="",l="",s.properties.selectOptionValues.forEach((function(e){switch(e.id){case 0:e.list.forEach((function(e){e.selected&&(o=o+","+e.tagId)}));break;case 1:e.list.forEach((function(e){e.selected&&(c=c+","+e.tagId)}));break;case 2:e.list.forEach((function(e){e.selected&&(l=l+","+e.tagId)}))}})),0!=o.length||0!=c.length||0!=l.length){e.next=9;break}return wx.showToast({icon:"none",title:"至少选择1个标签哦"}),e.abrupt("return");case 9:return o.length>0&&(o=o.substr(1)),c.length>0&&(c=c.substr(1)),l.length>0&&(l=l.substr(1)),e.next=14,a.default.updateUserTags(s.properties.userInfo.userId,s.properties.userInfo.wecarId,s.properties.userInfo.appVer,o,c,l);case 14:0==e.sent.errCode?(n.report2("dailymix_save_success_expose",{}),s.setData({saveSuccess:!0,collapseContentIsShow:!1,previewIsShow:!1}),s.data.animeFileReady&&wx.createSelectorQuery().in(s).select("#pag").fields({node:!0,size:!0}).exec((function(e){var t=e[0].node,a=t.getContext("webgl",{alpha:!0}),n=wx.getSystemInfoSync().pixelRatio;a.canvas.width=e[0].width*n,a.canvas.height=e[0].height*n,a.viewport(0,0,e[0].width*n,e[0].height*n),a.clearColor(0,0,0,0),i.PAGView.init(wx.base64ToArrayBuffer(s.data.pagDataBase64),t).play()}))):wx.showToast({title:"出状况了，保存出错，请稍后重试"});case 16:case"end":return e.stop()}}),t)})))()},itemClick:function(e){var t=e.currentTarget.dataset.categoryId,a=e.currentTarget.dataset.itemId,i=this.data.selectOptionValues.filter((function(e){return e.id==t}))[0],s=i.list.filter((function(e){return e.tagId==a}))[0];if(!s.selected&&i.selectedCount>=3)wx.showToast({icon:"none",title:"最多可选3个"+i.title.replace("想听","")+"标签哦"});else{s.selected=!s.selected,s.selected?i.selectedCount+=1:i.selectedCount-=1,this.setData({selectOptionValues:this.data.selectOptionValues});var r=0;this.properties.selectOptionValues.forEach((function(e){r+=e.selectedCount})),this.setData({selectedCount:r,canSaveModify:0!=r}),0==i.id&&n.report2("edit_music_click\t",{music_type:s.tagName}),1==i.id&&n.report2("edit_podcast_click\t",{podcast_type:s.tagName}),2==i.id&&n.report2("edit_news_click\t",{"news_type\t":s.tagName})}},clearSelectCategory:function(e){var t=e.currentTarget.dataset.categoryId,a=this.properties.selectOptionValues.filter((function(e){return e.id==t}))[0];a.list.forEach((function(e){e.selected=!1})),a.selectedCount=0,this.setData({selectOptionValues:this.properties.selectOptionValues});var i=0;this.properties.selectOptionValues.forEach((function(e){i+=e.selectedCount})),this.setData({selectedCount:i,canSaveModify:0!=i}),0==a.id&&n.report2("clear_music_click\t",{}),1==a.id&&n.report2("clear_podcast_click\t",{}),2==a.id&&n.report2("clear_news_click\t",{})}},tmsAutoReport:!0,tmsReportEvents:[{name:"clearSelectCategory",type:"bind:tap"},{name:"itemClick",type:"bind:tap"},{name:"changeCollapseStatus",type:"bind:tap"},{name:"cancelModify",type:"bind:tap"},{name:"saveModify",type:"bind:tap"},{name:"onClickOverlay",type:"bind:on-click"},{name:"closeDetainmentDialog",type:"bind:tap"},{name:"submitCancelModify",type:"bind:tap"},{name:"exitModifyStatus",type:"bind:on-click-overlay"}],tmsComponentName:"listeneveryday-options"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/listeneveryday-options/listeneveryday-options.js'});require("modules/aiquting/components/listeneveryday-options/listeneveryday-options.js");$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selected-wrap'])
Z([3,'item'])
Z([[7],[3,'selectedValues']])
Z([3,'index'])
Z([3,'selectedItems'])
Z([[6],[[7],[3,'item']],[3,'list']])
Z(z[3])
Z([[2,'>'],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'list']],[3,'length']],[1,1]],[[7],[3,'index']]])
Z([3,'howToFindStatusChange'])
Z([[7],[3,'howToFindPopupIsShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var oPB=_n('view')
_rz(z,oPB,'class',0,e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_v()
_(h1B,c3B)
if(_oz(z,7,cZB,fYB,gg)){c3B.wxVkey=1
}
c3B.wxXCkey=1
return h1B
}
xWB.wxXCkey=2
_2z(z,5,oXB,eTB,tSB,gg,xWB,'selectedItems','index','index')
return bUB
}
lQB.wxXCkey=2
_2z(z,2,aRB,e,s,gg,lQB,'item','index','index')
var o4B=_mz(z,'listen-howtofind',['bindHowToFindPopupStatus',8,'howToFindPopupIsShow',1],[],e,s,gg)
_(oPB,o4B)
_(r,oPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.wxml'] = [$gwx1_XC_6, './modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.wxml'];else __wxAppCode__['modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.wxml'] = $gwx1_XC_6( './modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.wxml' );
	;__wxRoute = "modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.js";define("modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp({allowDefault:!0}).tms.getReporter();Component({properties:{selectedValues:Array},data:{howToFindPopupIsShow:!1},lifetimes:{created:function(){},attached:function(){t.report2("Dailymix_page_expose\t",{})},moved:function(){},detached:function(){}},methods:{howToFindTextClick:function(){t.report2("dailymix_Howtofind_click",{}),t.report2("dailymix_howtofind_expose",{}),this.setData({howToFindPopupIsShow:!0})},howToFindStatusChange:function(t){this.setData({howToFindPopupIsShow:t.detail})},changeToEditableStatus:function(){t.report2("Dailymix_edit_click",{}),this.triggerEvent("ChangeToEditableStatus")}},tmsAutoReport:!0,tmsReportEvents:[{name:"changeToEditableStatus",type:"bind:tap"},{name:"howToFindTextClick",type:"bind:tap"},{name:"howToFindStatusChange",type:"bind:HowToFindPopupStatus"}],tmsComponentName:"listeneveryday-selected-part"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.js'});require("modules/aiquting/components/listeneveryday-selected-part/listeneveryday-selected-part.js");$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./modules/aiquting/components/network/network.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
var a6B=_v()
_(r,a6B)
if(_oz(z,0,e,s,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/network/network.wxml'] = [$gwx1_XC_7, './modules/aiquting/components/network/network.wxml'];else __wxAppCode__['modules/aiquting/components/network/network.wxml'] = $gwx1_XC_7( './modules/aiquting/components/network/network.wxml' );
	;__wxRoute = "modules/aiquting/components/network/network";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/network/network.js";define("modules/aiquting/components/network/network.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{showBtn:{type:Boolean,value:!1},network:{type:Boolean,value:!0}},methods:{handleRefresh:function(){this.data.network&&this.triggerEvent("handleRefresh",{})}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleRefresh",type:"catch:tap"}],tmsComponentName:"network"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/network/network.js'});require("modules/aiquting/components/network/network.js");$gwx1_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_8 || [];
function gz$gwx1_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_8=true;
var x=['./modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.wxml'] = [$gwx1_XC_8, './modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.wxml'];else __wxAppCode__['modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.wxml'] = $gwx1_XC_8( './modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.wxml' );
	;__wxRoute = "modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.js";define("modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../utils/eventBus"))&&e.__esModule?e:{default:e};Component({behaviors:[],properties:{orderedCount:Number},data:{},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{navigateOrderedList:function(){t.default.hideOverlay(),wx.navigateTo({url:"/modules/aiquting/pages/orderedsong/orderedsong"})}},tmsAutoReport:!0,tmsReportEvents:[{name:"navigateOrderedList",type:"catch:tap"}],tmsComponentName:"orderedbtn-tooltip"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.js'});require("modules/aiquting/components/orderedbtn-tooltip/orderedbtn-tooltip.js");$gwx1_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_9 || [];
function gz$gwx1_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_9=true;
var x=['./modules/aiquting/components/orderedbtn/orderedbtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/orderedbtn/orderedbtn.wxml'] = [$gwx1_XC_9, './modules/aiquting/components/orderedbtn/orderedbtn.wxml'];else __wxAppCode__['modules/aiquting/components/orderedbtn/orderedbtn.wxml'] = $gwx1_XC_9( './modules/aiquting/components/orderedbtn/orderedbtn.wxml' );
	;__wxRoute = "modules/aiquting/components/orderedbtn/orderedbtn";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/orderedbtn/orderedbtn.js";define("modules/aiquting/components/orderedbtn/orderedbtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{orderedCount:Number},data:{},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{navigateOrderedList:function(){wx.navigateTo({url:"/modules/aiquting/pages/orderedsong/orderedsong"})}},tmsAutoReport:!0,tmsReportEvents:[{name:"navigateOrderedList",type:"catch:tap"}],tmsComponentName:"orderedbtn"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/orderedbtn/orderedbtn.js'});require("modules/aiquting/components/orderedbtn/orderedbtn.js");$gwx1_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_10 || [];
function gz$gwx1_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'songs']])
Z([3,'index'])
Z([3,'clickSlideButton'])
Z([3,'tapCancel'])
Z([[7],[3,'slideButtons']])
Z([[6],[[7],[3,'item']],[3,'songId']])
Z([[7],[3,'index']])
Z([3,'400'])
Z([3,'slide-item'])
Z([3,'#slide-item'])
Z([3,'50'])
Z([3,'list-content'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'vip']],[1,1]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'sync']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_10=true;
var x=['./modules/aiquting/components/orderedsonglist/songlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_10_1()
var o0B=_v()
_(r,o0B)
var xAC=function(fCC,oBC,cDC,gg){
var oFC=_mz(z,'tms-swipe-action',['autoHide',-1,'bind:click-button',2,'bindbuttontap',1,'buttons',2,'data-id',3,'data-index',4,'duration',5,'id',6,'selector',7,'throttle',8],[],fCC,oBC,gg)
var cGC=_n('view')
_rz(z,cGC,'class',11,fCC,oBC,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,12,fCC,oBC,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,13,fCC,oBC,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(oFC,cGC)
_(cDC,oFC)
return cDC
}
o0B.wxXCkey=4
_2z(z,0,xAC,e,s,gg,o0B,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/orderedsonglist/songlist.wxml'] = [$gwx1_XC_10, './modules/aiquting/components/orderedsonglist/songlist.wxml'];else __wxAppCode__['modules/aiquting/components/orderedsonglist/songlist.wxml'] = $gwx1_XC_10( './modules/aiquting/components/orderedsonglist/songlist.wxml' );
	;__wxRoute = "modules/aiquting/components/orderedsonglist/songlist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/orderedsonglist/songlist.js";define("modules/aiquting/components/orderedsonglist/songlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=r(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}var o=["none","offline"];Component({properties:{songs:{type:Array},keyWord:{type:String},listType:{type:String}},data:{songid:"",showAdd:!1,network:!0,addSong:[],slideButtons:[{text:"删除",type:"warning",btnExtStyle:"min-width: 118rpx;max-width:118rpx;font-size: 28rpx;"}]},ready:function(){var n=this;return t(e.default.mark((function t(){var r,i,a,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.onNetworkStatusChange((function(e){var t=e.networkType,r=void 0===t?"":t,i=!o.includes(r);n.setData({network:i})})),e.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:r=e.sent,i=r.networkType,a=void 0===i?"":i,s=!o.includes(a),n.setData({network:s});case 8:case"end":return e.stop()}}),t)})))()},methods:{clickSlideButton:function(r){var o=this;return t(e.default.mark((function t(){var i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=r.currentTarget.dataset.id,console.log("clickSlideButton delete",r,i),e.prev=2,e.next=5,n.default.deleteSongOfOrderedSonglist({songId:[i]});case 5:wx.showToast({icon:"none",title:"删除成功",duration:1500}),o.triggerEvent("updateOrderedSong"),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),wx.showToast({icon:"none",title:"操作失败",duration:1500});case 12:case"end":return e.stop()}}),t,null,[[2,9]])})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"clickSlideButton",type:"bind:click-button"}],tmsComponentName:"songlist"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/orderedsonglist/songlist.js'});require("modules/aiquting/components/orderedsonglist/songlist.js");$gwx1_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_11 || [];
function gz$gwx1_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'点歌人数达到上限,请稍后再试'])
Z([1,true])
Z([3,'0'])
Z([[7],[3,'modalShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_11=true;
var x=['./modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_11_1()
var tKC=_mz(z,'tms-dialog',['bind:on-confirm',0,'content',1,'customConfirm',1,'duration',2,'show',3],[],e,s,gg)
_(r,tKC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'] = [$gwx1_XC_11, './modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'];else __wxAppCode__['modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'] = $gwx1_XC_11( './modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml' );
	;__wxRoute = "modules/aiquting/components/orderlimitdialog/orderlimitdialog";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/orderlimitdialog/orderlimitdialog.js";define("modules/aiquting/components/orderlimitdialog/orderlimitdialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var o=null;Component({behaviors:[],properties:{},data:{modalShow:!1},created:function(){},attached:function(){},detached:function(){console.log("~~~orderlimitdialog detached"),clearInterval(o)},pageLifetimes:{hide:function(){console.log("~~~orderlimitdialog hide"),clearInterval(o)},show:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("~~~orderlimitdialog show"),r.getTimeInterVersion();case 2:case"end":return e.stop()}}),t)})))()}},methods:{getTimeInterVersion:function(){var r=this;this.getOrderedSongListVersion(),o&&clearInterval(o),o=setInterval(t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.getOrderedSongListVersion();case 1:case"end":return e.stop()}}),t)}))),5e3)},getOrderedSongListVersion:function(){var n=this;return t(e.default.mark((function t(){var o,a,i,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o={},(a=wx.getStorageSync("ordersong.leaseTime"))&&(o.leaseTime=a),e.next=6,r.default.getOrderedSongListVersion(o);case 6:i=e.sent,n.triggerEvent("updateVersion",i),wx.setStorageSync("ordersong.leaseTime",i.leaseTime),n.setData({modalShow:!1}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(0),s=e.t0.errCode,16e3===(void 0===s?0:s)&&n.setData({modalShow:!0});case 16:case"end":return e.stop()}}),t,null,[[0,12]])})))()},closeModal:function(){}},tmsAutoReport:!0,tmsReportEvents:[{name:"closeModal",type:"bind:on-confirm"}],tmsComponentName:"orderlimitdialog"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/orderlimitdialog/orderlimitdialog.js'});require("modules/aiquting/components/orderlimitdialog/orderlimitdialog.js");$gwx1_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_12 || [];
function gz$gwx1_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'home-wrap'])
Z([[7],[3,'inputValue']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[2,'!'],[[7],[3,'inputValue']]]])
Z([3,'searchKeyWord'])
Z([3,'border'])
Z([[7],[3,'searchHistoryList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[7],[3,'inputValue']]])
Z([[7],[3,'suggestList']])
Z([3,'index'])
Z([3,'chooseSuggest'])
Z([3,'suggest-item'])
Z([[7],[3,'item']])
Z(z[1])
Z(z[11])
Z([[7],[3,'searchValue']])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z([3,'scrollBottom'])
Z([3,'search-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'searchPick'])
Z([3,'toDetail'])
Z(z[14])
Z([[7],[3,'activeType']])
Z([[7],[3,'searchList']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_12=true;
var x=['./modules/aiquting/components/picksearch/picksearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_12_1()
var bMC=_n('view')
_rz(z,bMC,'class',0,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,1,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,2,e,s,gg)){xOC.wxVkey=1
var cRC=_mz(z,'searchhistory',['bind:chooseKeyWord',3,'border',1,'searchHistoryList',2],[],e,s,gg)
_(xOC,cRC)
}
var oPC=_v()
_(bMC,oPC)
if(_oz(z,6,e,s,gg)){oPC.wxVkey=1
var hSC=_v()
_(oPC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_mz(z,'view',['catchtap',9,'class',1,'data-word',2],[],oVC,cUC,gg)
var eZC=_mz(z,'highlight',['key',12,'text',1],[],oVC,cUC,gg)
_(tYC,eZC)
_(lWC,tYC)
return lWC
}
hSC.wxXCkey=4
_2z(z,7,oTC,e,s,gg,hSC,'item','index','index')
}
var fQC=_v()
_(bMC,fQC)
if(_oz(z,14,e,s,gg)){fQC.wxVkey=1
var b1C=_v()
_(fQC,b1C)
if(_oz(z,15,e,s,gg)){b1C.wxVkey=1
var o2C=_v()
_(b1C,o2C)
if(_oz(z,16,e,s,gg)){o2C.wxVkey=1
var x3C=_n('empty')
_rz(z,x3C,'tips',17,e,s,gg)
_(o2C,x3C)
}
else{o2C.wxVkey=2
var o4C=_mz(z,'scroll-view',['bindscrolltolower',18,'class',1,'scrollY',2],[],e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,21,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'songlist',['bind:listItemClick',22,'bind:toDetail',1,'keyWord',2,'listType',3,'songs',4],[],e,s,gg)
_(f5C,c6C)
}
f5C.wxXCkey=1
f5C.wxXCkey=3
_(o2C,o4C)
}
o2C.wxXCkey=1
o2C.wxXCkey=3
o2C.wxXCkey=3
}
else{b1C.wxVkey=2
var h7C=_n('network')
_rz(z,h7C,'showBtn',27,e,s,gg)
_(b1C,h7C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
b1C.wxXCkey=3
}
oNC.wxXCkey=1
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
fQC.wxXCkey=1
fQC.wxXCkey=3
_(r,bMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/picksearch/picksearch.wxml'] = [$gwx1_XC_12, './modules/aiquting/components/picksearch/picksearch.wxml'];else __wxAppCode__['modules/aiquting/components/picksearch/picksearch.wxml'] = $gwx1_XC_12( './modules/aiquting/components/picksearch/picksearch.wxml' );
	;__wxRoute = "modules/aiquting/components/picksearch/picksearch";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/picksearch/picksearch.js";define("modules/aiquting/components/picksearch/picksearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var i,o=["none","offline","unknown"],c=0;getApp().tms;Component({behaviors:[],properties:{pickedSongs:{type:Array,value:[]}},data:{songList:[],singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,offset:0,pageSize:10,pageIndex:1,inputValue:"",network:!0,searchSingers:[],searchHistoryList:[],typeList:[{type:"Song",text:"歌曲"},{type:"SongList",text:"歌单"},{type:"Singer",text:"歌手"}],suggestList:[],activeType:"Song"},songList:[],singers:[],songs:[],lastNetwork:"",lifetimes:{created:function(){},attached:function(){var e=this;return n(a.default.mark((function t(){var r,s,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.initSearchHistoryList({}),wx.onNetworkStatusChange((function(t){var r=t.networkType,s=void 0===r?"":r,i=t.isConnected,c=void 0===i||i,u=!o.includes(s)||c;e.setData({network:u}),u&&n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getInitData();case 2:case"end":return t.stop()}}),t)})))(),e.lastNetwork=s})),t.next=4,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 4:r=t.sent,s=r.networkType,i=void 0===s?"":s,e.setData({network:"none"!==i});case 8:case"end":return t.stop()}}),t)})))()},moved:function(){},detached:function(){}},observers:{pickedSongs:function(e){console.log("observers pickedSongs",e);var t=this.data,a=t.searchList,n=t.activeType,r=(e.index,e.map((function(e){return e.songId})));"Song"===n&&(a.forEach((function(e){var t=r.includes(e.songId);console.log("observers isPick",t),e.isPick=t})),console.log("observers searchList, index",a),this.setData({searchList:a}))}},methods:{asyncSetData:function(e){var t=this;return new Promise((function(a){return t.setData(e,a)}))},initSearchHistoryList:function(e){var t=e.keyword,a=wx.getStorageSync("ordersong.searchHistory")||[];console.log("searchHistoryListCache",a),this.setData({searchHistoryList:a}),this.updateSearchHistory(t,a)},getInitData:function(){var e=this;return n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.searchValue){t.next=4;break}return t.next=4,e._getSearchList(e.data.searchValue);case 4:wx.hideLoading();case 5:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return n(a.default.mark((function n(){var r,s,i;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.detail,s=(void 0===r?{}:r).songList,i=void 0===s?[]:s,t.setData({songs:i});case 3:case"end":return a.stop()}}),n)})))()},searchConfirm:function(e){var t=e.detail.value,a=void 0===t?"":t;console.log("searchConfirm",a),this.setData({searchValue:a,offset:0}),this._getSearchList(a),a.trim()&&this.updateSearchHistory(a)},searchInput:function(e){var t=this;console.log("searchInput",e);var r=e.detail.value,s=void 0===r?"":r;this.setData({searchValue:"",inputValue:s});var o=(new Date).valueOf();0!==c&&o-c<300&&(clearTimeout(i),i=null),c=o,i=setTimeout((function(){n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchSuggest(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),500)},getSearchSuggest:function(e){var t=this;return n(a.default.mark((function n(){var s;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=2;break}return a.abrupt("return");case 2:return t.setData({suggestList:[]}),a.next=5,r.default.getSearchSuggest({w:e.trim()});case 5:s=a.sent,console.log("getSearchSuggest",s),t.setData({suggestList:s});case 8:case"end":return a.stop()}}),n)})))()},_getSearchList:function(e){var t=arguments,s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.length>1&&void 0!==t[1]?t[1]:0,o=s.data,c=o.activeType,u=o.pageSize,console.log("offset",i),0===i&&s.setData({loading:!0}),wx.showLoading({title:"加载中..."}),l={w:e.trim(),t:c},"Singer"===s.data.activeType&&(l.offset=i,l.limit=u),a.next=9,r.default.getSearchList(l);case 9:d=a.sent,console.log("_getSearchList",d),s.updateSearchList(d);case 12:case"end":return a.stop()}}),n)})))()},updateSearchList:function(r){var s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d,h,g,f,p,v,m,S,y;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=r.songs,o=void 0===i?[]:i,c=r.songLists,u=void 0===c?[]:c,l=r.singers,d=void 0===l?[]:l,h=r.total,g=void 0===h?0:h,f=r.offset,p=void 0===f?0:f,v=s.data.activeType,m=[],S=s.properties.pickedSongs,y=S.map((function(e){return e.songId})),"Song"===v?(s.songs=o,m=o.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic,isPick:y.includes(e.songId)},e)}))):"Singer"===v?(s.singers=d,m=d.map((function(e){return t({id:e.singerId,title:e.singerName,num:e.songNum,pic:e.singerPic},e)}))):(s.songLists=u,m=u.map((function(e){return t({id:e.dissId,title:e.dissTitle,num:e.songNum,pic:e.dissCover},e)}))),s.setData({total:g}),"Singer"===v&&0!==p&&(m=[].concat(e(s.data.searchList),e(m))),a.next=10,s.asyncSetData({searchList:m});case 10:return a.next=12,s.asyncSetData({loading:!1});case 12:wx.hideLoading();case 13:case"end":return a.stop()}}),n)})))()},onReachBottom:function(){return n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("onReachBottom");case 1:case"end":return e.stop()}}),e)})))()},reachBottomHandle:function(){var e=this;return n(a.default.mark((function t(){var n,r,s,i,o,c;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,r=n.offset,s=n.pageSize,i=n.total,n.network,o=n.searchValue,c=r+s,console.log("reachBottomHandle total",i),!(c>=i)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getSearchList(o,c);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({inputValue:"",total:0,offset:0,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset.id,n=this.data.searchSingers.find((function(e){return a===e.id}))||{},r=n.name,s=void 0===r?"":r,i=n.imageUrl,o=void 0===i?"":i;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(a,"&title=").concat(s,"&singerUrl=").concat(o)})},searchKeyWord:function(e){var t=e.detail;this.setData({inputValue:t,searchValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},changeType:function(e){var t=this;return n(a.default.mark((function n(){var r;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:console.log("changeType",e),r=e.target.dataset.type,t.setData({activeType:r,offset:0,total:0}),t._getSearchList(t.data.searchValue);case 4:case"end":return a.stop()}}),n)})))()},chooseSuggest:function(e){var t=e.currentTarget.dataset.word;console.log("chooseSuggest word",t),this.setData({searchValue:t,inputValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},updateSearchHistory:function(t,a){if(t){var n=t.trim(),r=a||e(this.data.searchHistoryList),s=r.findIndex((function(e){return e===n}));s>-1?(r.splice(s,1),r.unshift(n)):(r=[t].concat(e(r))).length>5&&(r=r.splice(0,5)),console.log("updateSearchHistory",r),this.setData({searchHistoryList:r}),wx.setStorageSync("ordersong.searchHistory",r)}},scrollBottom:function(e){"Singer"===this.data.activeType&&(console.log("scrollBottom",e),this.reachBottomHandle())},searchPick:function(e){console.log("~~~searchPick: e",e);var t=e.detail,a=t.isPick;t.index,this.data.searchList;a||this.triggerEvent("onSearchPick",t)},toDetail:function(e){console.log("~~~toDetail: e",e);var t=e.detail,a=t.id,n=t.listType;this.triggerEvent("toDetail",{id:a,listType:n})}},tmsAutoReport:!0,tmsReportEvents:[{name:"searchInput",type:"bind:input"},{name:"searchConfirm",type:"bind:confirm"},{name:"cancel",type:"catch:tap"},{name:"searchKeyWord",type:"bind:chooseKeyWord"},{name:"chooseSuggest",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"scrollBottom",type:"bind:scrolltolower"},{name:"searchPick",type:"bind:listItemClick"},{name:"toDetail",type:"bind:toDetail"}],tmsComponentName:"picksearch"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/picksearch/picksearch.js'});require("modules/aiquting/components/picksearch/picksearch.js");$gwx1_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_13 || [];
function gz$gwx1_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'network']])
Z([3,'order-song-detail'])
Z([[6],[[7],[3,'detailInfo']],[3,'title']])
Z([3,'onReachBottom'])
Z([3,'search-list'])
Z([1,true])
Z([3,'detailPick'])
Z([1,'Song'])
Z([[7],[3,'songList']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_13=true;
var x=['./modules/aiquting/components/picksongdetail/picksongdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_13_1()
var c9C=_v()
_(r,c9C)
if(_oz(z,0,e,s,gg)){c9C.wxVkey=1
var o0C=_n('view')
_rz(z,o0C,'class',1,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,2,e,s,gg)){lAD.wxVkey=1
}
var aBD=_mz(z,'scroll-view',['bindscrolltolower',3,'class',1,'scrollY',2],[],e,s,gg)
var tCD=_mz(z,'songlist',['bind:listItemClick',6,'listType',1,'songs',2],[],e,s,gg)
_(aBD,tCD)
_(o0C,aBD)
lAD.wxXCkey=1
_(c9C,o0C)
}
else{c9C.wxVkey=2
var eDD=_n('network')
_rz(z,eDD,'showBtn',9,e,s,gg)
_(c9C,eDD)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
c9C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/picksongdetail/picksongdetail.wxml'] = [$gwx1_XC_13, './modules/aiquting/components/picksongdetail/picksongdetail.wxml'];else __wxAppCode__['modules/aiquting/components/picksongdetail/picksongdetail.wxml'] = $gwx1_XC_13( './modules/aiquting/components/picksongdetail/picksongdetail.wxml' );
	;__wxRoute = "modules/aiquting/components/picksongdetail/picksongdetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/picksongdetail/picksongdetail.js";define("modules/aiquting/components/picksongdetail/picksongdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=o(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var a=getApp().tms,s=["none","offline","unknown"];Component({behaviors:[],properties:{detailType:{type:String},detailId:{type:String},pickedSongs:{type:Array,value:[]}},data:{navFixedHeight:a.rpxToPx(176),type:"",id:"",songList:[],network:!0,detailInfo:{},total:0,offset:0},lifetimes:{created:function(){},attached:function(){var e=this;console.log("detail properties",this.properties);var t=this.properties,i=t.detailType,o=t.detailId;o&&(this.setData({type:i,id:o}),this._getDetail(i,o),wx.onNetworkStatusChange((function(t){var i=t.networkType,o=void 0===i?"":i,a=t.isConnected,c=void 0===a||a,u=!s.includes(o)||c;e.setData({network:u}),u&&r(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.refreshData();case 2:case"end":return t.stop()}}),t)})))()})))},moved:function(){},detached:function(){}},observers:{pickedSongs:function(e){console.log("observers pickedSongs",e);var t=this.data.songList,n=e.map((function(e){return e.songId}));t.forEach((function(e){var t=n.includes(e.songId);console.log("observers isPick",t),e.isPick=t})),console.log("observers songList, index",t),this.setData({songList:t})}},methods:{onReachBottom:function(){var e=this;return r(n.default.mark((function t(){var r,i,o,a,s,c;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("onReachBottom"),r=e.data,i=r.type,o=r.id,a=r.offset,s=r.total,!((c=a+20)>=s)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getDetail(i,o,c);case 8:case"end":return t.stop()}}),t)})))()},refreshData:function(){var e=this.data,t=e.type,n=e.id;this._getDetail(t,n)},_getDetail:function(e,t){var i=arguments,o=this;return r(n.default.mark((function r(){var a;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(a=i.length>2&&void 0!==i[2]?i[2]:0,wx.showLoading({title:"加载中..."}),"Singer"!==e){n.next=7;break}return n.next=5,o._getSingerInfo(t,a);case 5:n.next=10;break;case 7:if("SongList"!==e){n.next=10;break}return n.next=10,o._getSongListDetail(t,a);case 10:console.log("hideLoading"),wx.hideLoading();case 12:case"end":return n.stop()}}),r)})))()},_getSingerInfo:function(e){var o=arguments,a=this;return r(n.default.mark((function r(){var s,c,u,l,d,g,f,p,m,h,v;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=o.length>1&&void 0!==o[1]?o[1]:0,n.next=3,i.default.getSingerInfo({singerId:e,limit:20,offset:s});case 3:if(c=n.sent,console.log("_getSingerInfo",c),u=c.singerInfo,l=c.songs,d=c.total,a.setData({total:d}),u){n.next=9;break}return n.abrupt("return");case 9:0===s?(g=u.singerPic,f=u.singerName,p=u.songNum,m={pic:g,title:f,num:p},h=a._formarSongList(l),a.setData({detailInfo:m,songList:h})):(v=a._formarSongList(l),a.setData({songList:[].concat(t(a.data.songList),t(v))}));case 10:case"end":return n.stop()}}),r)})))()},_getSongListDetail:function(e){var o=arguments,a=this;return r(n.default.mark((function r(){var s,c,u,l,d,g,f,p,m,h,v;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=o.length>1&&void 0!==o[1]?o[1]:0,n.next=3,i.default.getSongListDetail({dissId:e,limit:20,offset:s});case 3:if(c=n.sent,console.log("_getSongListDetail",c),u=c.songListInfo,l=c.songs,d=c.total,a.setData({total:d}),u){n.next=9;break}return n.abrupt("return");case 9:0===s?(g=u.dissCover,f=u.dissTitle,p=u.songNum,m={pic:g,title:f,num:p},h=a._formarSongList(l),a.setData({detailInfo:m,songList:h})):(v=a._formarSongList(l),a.setData({songList:[].concat(t(a.data.songList),t(v))}));case 10:case"end":return n.stop()}}),r)})))()},_formarSongList:function(t){var n=this.properties.pickedSongs.map((function(e){return e.songId}));return t.map((function(t){return e({id:t.songId,title:t.songName,name:t.singerName,pic:t.albumPic,isPick:n.includes(t.songId)},t)}))},detailPick:function(e){console.log("~~~detailPick: e",e);var t=e.detail,n=t.isPick;t.index,this.data.searchList;n||this.triggerEvent("onDetailPick",t)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onReachBottom",type:"bind:scrolltolower"},{name:"detailPick",type:"bind:listItemClick"}],tmsComponentName:"picksongdetail"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/picksongdetail/picksongdetail.js'});require("modules/aiquting/components/picksongdetail/picksongdetail.js");$gwx1_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_14 || [];
function gz$gwx1_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'songs']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onListItemClick'])
Z([3,'list-row'])
Z(z[1])
Z([[2,'?:'],[[2,'==='],[[7],[3,'listType']],[1,'Song']],[1,''],[1,'ordered']])
Z([3,'list-info-wrap'])
Z([[7],[3,'keyWord']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'list-person'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'listType']],[1,'Song']],[[2,'==='],[[6],[[7],[3,'item']],[3,'vip']],[1,1]]])
Z([3,'list-singer'])
Z([[2,'==='],[[7],[3,'listType']],[1,'Song']])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'name']])
Z(z[12])
Z([3,'onPickBtnClick'])
Z([3,'add-wrap'])
Z(z[1])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isPick']])
Z([[7],[3,'isPicked']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isPick']]])
Z(z[20])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_14=true;
var x=['./modules/aiquting/components/picksonglist/picksonglist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_14_1()
var oFD=_v()
_(r,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_mz(z,'view',['catchtap',2,'class',1,'data-id',2,'hoverClass',3],[],fID,oHD,gg)
var oND=_n('view')
_rz(z,oND,'class',6,fID,oHD,gg)
var lOD=_mz(z,'highlight',['key',7,'text',1],[],fID,oHD,gg)
_(oND,lOD)
var aPD=_n('view')
_rz(z,aPD,'class',9,fID,oHD,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,10,fID,oHD,gg)){tQD.wxVkey=1
}
var eRD=_n('view')
_rz(z,eRD,'class',11,fID,oHD,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,12,fID,oHD,gg)){bSD.wxVkey=1
var oTD=_mz(z,'highlight',['key',13,'text',1],[],fID,oHD,gg)
_(bSD,oTD)
}
else{bSD.wxVkey=2
}
bSD.wxXCkey=1
bSD.wxXCkey=3
_(aPD,eRD)
tQD.wxXCkey=1
_(oND,aPD)
_(oLD,oND)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,15,fID,oHD,gg)){cMD.wxVkey=1
var xUD=_mz(z,'view',['catchtap',16,'class',1,'data-id',2,'data-index',3,'data-ispick',4],[],fID,oHD,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,21,fID,oHD,gg)){oVD.wxVkey=1
}
else{oVD.wxVkey=2
var fWD=_v()
_(oVD,fWD)
if(_oz(z,22,fID,oHD,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,23,fID,oHD,gg)){cXD.wxVkey=1
}
fWD.wxXCkey=1
cXD.wxXCkey=1
}
oVD.wxXCkey=1
_(cMD,xUD)
}
cMD.wxXCkey=1
_(cJD,oLD)
return cJD
}
oFD.wxXCkey=4
_2z(z,0,xGD,e,s,gg,oFD,'item','index','{{item.id}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/picksonglist/picksonglist.wxml'] = [$gwx1_XC_14, './modules/aiquting/components/picksonglist/picksonglist.wxml'];else __wxAppCode__['modules/aiquting/components/picksonglist/picksonglist.wxml'] = $gwx1_XC_14( './modules/aiquting/components/picksonglist/picksonglist.wxml' );
	;__wxRoute = "modules/aiquting/components/picksonglist/picksonglist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/picksonglist/picksonglist.js";define("modules/aiquting/components/picksonglist/picksonglist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=n(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=(n(require("../../logic/Controller")),require("../../utils/util"));function n(e){return e&&e.__esModule?e:{default:e}}Component({properties:{songs:{type:Array},keyWord:{type:String},listType:{type:String},isPicked:{type:Boolean,value:!1}},data:{songid:"",showAdd:!1,addSong:[]},ready:function(){return r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},methods:{onPickBtnClick:(0,i.throttle)((function(t){var r=t.currentTarget.dataset,i=(r.id,r.index),n=this.properties.songs[i];console.log("onListItemClick: pickSong",n),this.triggerEvent("listItemClick",e(e({},n),{},{index:i}))})),onListItemClick:(0,i.throttle)((function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,i=void 0===r?"":r,n=this.properties.listType;"Song"!==n&&this.triggerEvent("toDetail",{listType:n,id:i})}))},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"picksonglist"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/picksonglist/picksonglist.js'});require("modules/aiquting/components/picksonglist/picksonglist.js");$gwx1_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_15 || [];
function gz$gwx1_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_15=true;
var x=['./modules/aiquting/components/pickupload/pickupload.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/pickupload/pickupload.wxml'] = [$gwx1_XC_15, './modules/aiquting/components/pickupload/pickupload.wxml'];else __wxAppCode__['modules/aiquting/components/pickupload/pickupload.wxml'] = $gwx1_XC_15( './modules/aiquting/components/pickupload/pickupload.wxml' );
	;__wxRoute = "modules/aiquting/components/pickupload/pickupload";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/pickupload/pickupload.js";define("modules/aiquting/components/pickupload/pickupload.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{pickTotal:{type:Number,value:0}},data:{},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{showPickList:function(){this.triggerEvent("showPickList")},upload:function(){0!==this.properties.pickTotal&&this.triggerEvent("upload")}},tmsAutoReport:!0,tmsReportEvents:[{name:"showPickList",type:"bind:tap"},{name:"upload",type:"bind:tap"}],tmsComponentName:"pickupload"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/pickupload/pickupload.js'});require("modules/aiquting/components/pickupload/pickupload.js");$gwx1_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_16 || [];
function gz$gwx1_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_16=true;
var x=['./modules/aiquting/components/searchbtn/searchbtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/searchbtn/searchbtn.wxml'] = [$gwx1_XC_16, './modules/aiquting/components/searchbtn/searchbtn.wxml'];else __wxAppCode__['modules/aiquting/components/searchbtn/searchbtn.wxml'] = $gwx1_XC_16( './modules/aiquting/components/searchbtn/searchbtn.wxml' );
	;__wxRoute = "modules/aiquting/components/searchbtn/searchbtn";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/searchbtn/searchbtn.js";define("modules/aiquting/components/searchbtn/searchbtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{searchType:{type:String},orderedCount:{type:Number}},data:{cndPath:"https://moss.tai.qq.com/src/mycar/aiquting/images/ordersong/"},methods:{navigateSearch:function(){"pick"===this.data.searchType?this.triggerEvent("searchClick"):wx.navigateTo({url:"/modules/aiquting/pages/ordersongsearch/ordersongsearch?orderedCount="+this.properties.orderedCount})}},tmsAutoReport:!0,tmsReportEvents:[{name:"navigateSearch",type:"bind:tap"}],tmsComponentName:"searchbtn"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/searchbtn/searchbtn.js'});require("modules/aiquting/components/searchbtn/searchbtn.js");$gwx1_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_17 || [];
function gz$gwx1_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_17=true;
var x=['./modules/aiquting/components/searchhistory/searchhistory.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/searchhistory/searchhistory.wxml'] = [$gwx1_XC_17, './modules/aiquting/components/searchhistory/searchhistory.wxml'];else __wxAppCode__['modules/aiquting/components/searchhistory/searchhistory.wxml'] = $gwx1_XC_17( './modules/aiquting/components/searchhistory/searchhistory.wxml' );
	;__wxRoute = "modules/aiquting/components/searchhistory/searchhistory";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/searchhistory/searchhistory.js";define("modules/aiquting/components/searchhistory/searchhistory.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{searchHistoryList:{type:Array,value:[]},border:{type:String,value:""}},data:{},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{onKeyWorkCick:function(t){var e=t.target.dataset.word;this.triggerEvent("chooseKeyWord",e)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onKeyWorkCick",type:"catch:tap"}],tmsComponentName:"searchhistory"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/searchhistory/searchhistory.js'});require("modules/aiquting/components/searchhistory/searchhistory.js");$gwx1_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_18 || [];
function gz$gwx1_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'songs']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onListItemClick'])
Z([3,'list-row'])
Z(z[1])
Z([[7],[3,'item']])
Z([3,'ordered'])
Z([3,'list-content'])
Z([[7],[3,'showIndex']])
Z([3,'list-info-wrap'])
Z([[7],[3,'keyWord']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'list-person'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'listType']],[1,'Song']],[[2,'==='],[[6],[[7],[3,'item']],[3,'vip']],[1,1]]])
Z([3,'list-singer'])
Z([[2,'==='],[[7],[3,'listType']],[1,'Song']])
Z(z[10])
Z([[12],[[6],[[7],[3,'tools']],[3,'getAllSingerName']],[[5],[[5],[[6],[[7],[3,'item']],[3,'name']]],[[6],[[7],[3,'item']],[3,'otherSingerList']]]])
Z([[12],[[6],[[7],[3,'tools']],[3,'checkIsAdded']],[[5],[[5],[[7],[3,'item']]],[[7],[3,'orderedSongIdList']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_18=true;
var x=['./modules/aiquting/components/songlist/songlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_18_1()
var l3D=_v()
_(r,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_mz(z,'view',['catchtap',2,'class',1,'data-id',2,'data-item',3,'hoverClass',4],[],e6D,t5D,gg)
var o0D=_n('view')
_rz(z,o0D,'class',7,e6D,t5D,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,8,e6D,t5D,gg)){fAE.wxVkey=1
}
var hCE=_n('view')
_rz(z,hCE,'class',9,e6D,t5D,gg)
var oDE=_mz(z,'highlight',['key',10,'text',1],[],e6D,t5D,gg)
_(hCE,oDE)
var cEE=_n('view')
_rz(z,cEE,'class',12,e6D,t5D,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,13,e6D,t5D,gg)){oFE.wxVkey=1
}
var lGE=_n('view')
_rz(z,lGE,'class',14,e6D,t5D,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,15,e6D,t5D,gg)){aHE.wxVkey=1
var tIE=_mz(z,'highlight',['key',16,'text',1],[],e6D,t5D,gg)
_(aHE,tIE)
}
else{aHE.wxVkey=2
}
aHE.wxXCkey=1
aHE.wxXCkey=3
_(cEE,lGE)
oFE.wxXCkey=1
_(hCE,cEE)
_(o0D,hCE)
var cBE=_v()
_(o0D,cBE)
if(_oz(z,18,e6D,t5D,gg)){cBE.wxVkey=1
}
fAE.wxXCkey=1
cBE.wxXCkey=1
_(x9D,o0D)
_(b7D,x9D)
return b7D
}
l3D.wxXCkey=4
_2z(z,0,a4D,e,s,gg,l3D,'item','index','{{item.id}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/songlist/songlist.wxml'] = [$gwx1_XC_18, './modules/aiquting/components/songlist/songlist.wxml'];else __wxAppCode__['modules/aiquting/components/songlist/songlist.wxml'] = $gwx1_XC_18( './modules/aiquting/components/songlist/songlist.wxml' );
	;__wxRoute = "modules/aiquting/components/songlist/songlist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/songlist/songlist.js";define("modules/aiquting/components/songlist/songlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=s(require("../../logic/Controller")),d=s(require("../../utils/eventBus")),a=require("../../utils/util");function s(e){return e&&e.__esModule?e:{default:e}}var i=0;Component({properties:{songs:{type:Array},keyWord:{type:String},listType:{type:String},showIndex:{type:Boolean,value:!1},orderedSongIdList:{type:Array}},data:{songid:"",showAdd:!1,addSong:[],addedIdList:[],orderedSongIdList:[]},ready:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=e.properties.orderedSongIdList,e.setData({orderedSongIdList:n});case 2:case"end":return t.stop()}}),t)})))()},methods:{onListItemClick:(0,a.throttle)((function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r,o=this.properties.listType;"Song"===o?this._addSongoforderedList(e):wx.navigateTo({url:"/modules/aiquting/pages/ordersongdetail/ordersongdetail?listType=".concat(o,"&id=").concat(n)})})),_addSongoforderedList:function(e){var t=this;return n(r.default.mark((function n(){var a,s,i,u,c,g,l,p,f;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.currentTarget,i=(s=void 0===a?{}:a).dataset,u=(void 0===i?{}:i).id,c=void 0===u?"":u,console.log("_addSongoforderedList",s),g=wx.getStorageSync("ordersong.userInfo")||{},l=g.nickName,p=g.avatarUrl,r.prev=6,r.next=9,o.default.addSongOfOrderedList({songId:c,userPic:p,nickName:l});case 9:return(f=t.data.orderedSongIdList).push(s.dataset.item.songId),t.setData({orderedSongIdList:f}),t.triggerEvent("OrderedCountChange",t.data.orderedSongIdList.length),d.default.updateOrderedCount(f.length),wx.showToast({icon:"none",title:"添加成功",duration:1500}),r.next=17,t.addSongAnimation();case 17:r.next=23;break;case 19:r.prev=19,r.t0=r.catch(6),16001===r.t0.errCode?r.t0.errMsg="点歌数量超过上限":16002===r.t0.errCode?r.t0.errMsg="当前内容已在列表中，请勿重复添加":r.t0.errMsg="操作失败",wx.showToast({icon:"none",title:"".concat(r.t0.errMsg),duration:1500});case 23:case"end":return r.stop()}}),n,null,[[6,19]])})))()},getOrderedSongList:function(){var e=this;return n(r.default.mark((function t(){var n,d,a,s,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),t.next=3,o.default.getOrderedSongList();case 3:n=t.sent,d=n.orderedSongListVersion,a=n.carOrderedSongListVersion,s=n.songs,i=void 0===s?[]:s,e.curOrderedSongListVersion=d,e.setData({songList:i,isEmpty:!i.length,isNeedSync:d!==a}),wx.setStorageSync("ordersong.orderedSongs",i);case 11:case"end":return t.stop()}}),t)})))()},toTop:function(e){var d=this;return n(r.default.mark((function n(){var a,s,i,u,c,g,l,p,f,v,S,h,m,w,L;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.currentTarget,s=(void 0===a?{}:a).dataset,u=(i=void 0===s?{}:s).songid,c=void 0===u?"":u,g=i.subid,l={songId:c,songSubId:void 0===g?"":g},p=d.data.songs,f=void 0===p?[]:p,r.prev=5,r.next=8,o.default.topthesongoforderedlist(l);case 8:v=r.sent,S=v.songId,h=void 0===S?"":S,m=v.songSubId,w=void 0===m?"":m,L=f.map((function(e){var r=t({},e);return e.id===h&&(r.subId=w,r.ordered=!0),r})),d.triggerEvent("uploadList",{songId:c,songList:L}),wx.showToast({title:"置顶成功",duration:1500}),r.next=24;break;case 18:r.prev=18,r.t0=r.catch(5),13003===r.t0.errCode&&(r.t0.errMsg="已点歌曲列表数量超出范围"),""===r.t0.errMsg&&(r.t0.errMsg="置顶失败"),wx.showToast({icon:"none",title:"".concat(r.t0.errMsg),duration:1500});case 24:case"end":return r.stop()}}),n,null,[[5,18]])})))()},addSongAnimation:function(){var t=this;return n(r.default.mark((function n(){var o,d,a;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i+=1,o=t.data.addSong,d=void 0===o?[]:o,a=(new Date).getTime(),t.setData({addSong:[].concat(e(d),[{time:a,show:!0}])}),r.next=6,new Promise((function(e){return setTimeout(e,1500)}));case 6:(i+=1)||t.setData({addSong:[]});case 8:case"end":return r.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"songlist"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/songlist/songlist.js'});require("modules/aiquting/components/songlist/songlist.js");$gwx1_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_19 || [];
function gz$gwx1_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'userinfo-set'])
Z([[2,'||'],[[2,'!'],[[7],[3,'enableGetUserprofile']]],[[7],[3,'canUseGetUserProfile']]])
Z([3,'handleConfirmtap'])
Z([[7],[3,'text']])
Z([[7],[3,'iconPath']])
Z([3,'userMask'])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_19=true;
var x=['./modules/aiquting/components/userinfoset/userinfoset.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_19_1()
var bKE=_v()
_(r,bKE)
if(_oz(z,0,e,s,gg)){bKE.wxVkey=1
var oLE=_n('view')
_rz(z,oLE,'class',1,e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,2,e,s,gg)){xME.wxVkey=1
}
var oNE=_mz(z,'userinfo-mask',['bind:confirmTap',3,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(oLE,oNE)
xME.wxXCkey=1
_(bKE,oLE)
}
bKE.wxXCkey=1
bKE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/userinfoset/userinfoset.wxml'] = [$gwx1_XC_19, './modules/aiquting/components/userinfoset/userinfoset.wxml'];else __wxAppCode__['modules/aiquting/components/userinfoset/userinfoset.wxml'] = $gwx1_XC_19( './modules/aiquting/components/userinfoset/userinfoset.wxml' );
	;__wxRoute = "modules/aiquting/components/userinfoset/userinfoset";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/userinfoset/userinfoset.js";define("modules/aiquting/components/userinfoset/userinfoset.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var a=getApp({allowDefault:!0});Component({properties:{show:{type:Boolean,value:!0},title:{type:String,value:""},text:{type:String,value:""},iconPath:{type:String,value:"./images/default_icon.png"}},data:{enableGetUserprofile:a.globalData.enableGetUserprofile,canUseGetUserProfile:wx.getUserProfile&&!0,userInfo:null},methods:{confirm:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.triggerEvent("close");case 1:case"end":return e.stop()}}),t)})))()},handleGetUserProfile:function(){var n=this;return t(e.default.mark((function t(){var a,o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){wx.getUserProfile({desc:"为向您提供更好的服务",complete:e})}));case 2:if(a=e.sent,o=a.userInfo){e.next=6;break}return e.abrupt("return");case 6:return console.log("handleGetUserProfile userInfo",o),s=o.nickName,i=o.avatarUrl,n.setData({userInfo:{nickName:s,avatarUrl:i}}),n.triggerEvent("close",{nickName:s,avatarUrl:i}),e.next=12,r.default.setUserInfo(s,i);case 12:case"end":return e.stop()}}),t)})))()},handleGetUserInfo:function(n){var a=this;return t(e.default.mark((function t(){var o,s,i,u,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.detail,s=o.errMsg,i=o.userInfo,l=(u=void 0===i?{}:i).nickName,f=u.avatarUrl,!/fail/.test(s)){e.next=4;break}return e.abrupt("return");case 4:return console.log("handleGetUserInfo userInfo",l,f),a.setData({userInfo:{nickName:l,avatarUrl:f}}),a.triggerEvent("close",{nickName:l,avatarUrl:f}),e.next=9,r.default.setUserInfo(l,f);case 9:case"end":return e.stop()}}),t)})))()},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},useDefaultUserInfo:function(){this.triggerEvent("useDefaultUserInfo")},handleConfirmtap:function(r){var n=this;return t(e.default.mark((function t(){var a,o,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=r.detail,o=a.userNickName,s=a.userAvatarUrl,console.log("handleConfirmtap userInfo",a),n.setData({userInfo:{nickName:o,avatarUrl:s}}),n.triggerEvent("close",{nickName:o,avatarUrl:s});case 5:case"end":return e.stop()}}),t)})))()}},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleGetUserProfile",type:"bind:tap"},{name:"handleGetUserInfo",type:"bind:getuserinfo"},{name:"showUserinfoMask",type:"bind:tap"},{name:"useDefaultUserInfo",type:"bind:tap"},{name:"handleConfirmtap",type:"bind:confirmTap"}],tmsComponentName:"userinfoset"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/userinfoset/userinfoset.js'});require("modules/aiquting/components/userinfoset/userinfoset.js");$gwx1_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_20 || [];
function gz$gwx1_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tms-badge-container container-class'])
Z([3,'onClick'])
Z([a,[3,'tms-badge-body '],[[2,'?:'],[[7],[3,'dotMode']],[1,'dot-mode'],[[2,'?:'],[[7],[3,'image']],[1,'image-mode'],[1,'text-mode']]],[3,' '],[[7],[3,'innerPosition']]])
Z([[7],[3,'customStyle']])
Z([3,'badge'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_20=true;
var x=['./modules/aiquting/copy-tms-ui/badge/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_20_1()
var cPE=_n('view')
_rz(z,cPE,'class',0,e,s,gg)
var hQE=_n('slot')
_(cPE,hQE)
var oRE=_mz(z,'view',['bind:tap',1,'class',1,'style',2],[],e,s,gg)
var cSE=_n('slot')
_rz(z,cSE,'name',4,e,s,gg)
_(oRE,cSE)
_(cPE,oRE)
_(r,cPE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/badge/index.wxml'] = [$gwx1_XC_20, './modules/aiquting/copy-tms-ui/badge/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/badge/index.wxml'] = $gwx1_XC_20( './modules/aiquting/copy-tms-ui/badge/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/badge/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/badge/index.js";define("modules/aiquting/copy-tms-ui/badge/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0,addGlobalClass:!0,virtualHost:!0},properties:{count:{type:Number,value:null},overflowAnchor:{type:Number,value:999},customStyle:{type:String,value:""},image:{type:String,value:""},text:{type:String,value:""},dotMode:{type:Boolean,value:!1}},data:{showCount:"",imageWidth:0,imageHeight:16,innerPosition:"right-top"},attached:function(){},methods:{onClick:function(){this.triggerEvent("click")},update:function(){var t=this.data,e=t.count,o=t.overflowAnchor;this.setData({showCount:e>o?"".concat(o,"+"):"".concat(e)})},imageLoaded:function(t){var e=t.detail.width/t.detail.height;this.setData({imageWidth:Math.round(e*this.data.imageHeight)})}},observers:{"count,overflowAnchor":function(){this.update()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClick",type:"bind:tap"},{name:"imageLoaded",type:"bind:load"}],tmsComponentName:"badge"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/badge/index.js'});require("modules/aiquting/copy-tms-ui/badge/index.js");$gwx1_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_21 || [];
function gz$gwx1_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickOverLay'])
Z([[7],[3,'control']])
Z([a,[3,'overflow:visible;padding:0;background:transparent;'],[[2,'?:'],[[2,'!'],[[7],[3,'popup']]],[[7],[3,'staticPopupStyle']],[1,'']],[3,';'],[[7],[3,'popupStyle']]])
Z([[2,'?:'],[[7],[3,'popup']],[[7],[3,'popupDuration']],[1,0]])
Z([[2,'!'],[[7],[3,'cover']]])
Z([[7],[3,'lockScroll']])
Z([1,false])
Z([[2,'||'],[[7],[3,'show']],[[2,'&&'],[[2,'!'],[[7],[3,'popup']]],[[7],[3,'already']]]])
Z(z[6])
Z([[7],[3,'zIndex']])
Z([3,'collapse-root-container'])
Z([[6],[[7],[3,'eventWxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'eventWxs']],[3,'onLockScrollChange']])
Z([3,'collapse-scroll-container container-class'])
Z(z[5])
Z([[7],[3,'animateDuration']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchEnd']])
Z(z[16])
Z([[6],[[7],[3,'wxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchDown']])
Z([[6],[[7],[3,'wxs']],[3,'animateDurationChange']])
Z([[6],[[7],[3,'wxs']],[3,'collapseChange']])
Z([[6],[[7],[3,'wxs']],[3,'collapseHeightChange']])
Z([[6],[[7],[3,'wxs']],[3,'disableChange']])
Z([[6],[[7],[3,'wxs']],[3,'enableNumberChange']])
Z([[6],[[7],[3,'wxs']],[3,'init']])
Z([[6],[[7],[3,'wxs']],[3,'maxHeightChange']])
Z([[6],[[7],[3,'wxs']],[3,'thresholdChange']])
Z([[6],[[7],[3,'wxs']],[3,'resize']])
Z([3,'collapse-full-height-content'])
Z([[7],[3,'collapse']])
Z([[7],[3,'collapseHeight']])
Z([[7],[3,'disable']])
Z([[7],[3,'enableNumber']])
Z([[7],[3,'init']])
Z([[7],[3,'maxHeight']])
Z([[7],[3,'threshold']])
Z([[7],[3,'wxsResize']])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_21=true;
var x=['./modules/aiquting/copy-tms-ui/collapse-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_21_1()
var lUE=_mz(z,'tms-popup',['bind:on-click-overlay',0,'control',1,'customStyle',1,'duration',2,'hideCover',3,'lockScroll',4,'round',5,'show',6,'showCloseIcon',7,'zIndex',8],[],e,s,gg)
var aVE=_n('view')
_rz(z,aVE,'class',10,e,s,gg)
var tWE=_mz(z,'scroll-view',['scrollY',-1,'bind:touchmove',11,'change:lockScroll',1,'class',2,'lockScroll',3],[],e,s,gg)
var eXE=_mz(z,'view',['animateDuration',15,'bind:touchcancel',1,'bind:touchend',2,'bind:touchmove',3,'bind:touchstart',4,'change:animateDuration',5,'change:collapse',6,'change:collapseHeight',7,'change:disable',8,'change:enableNumber',9,'change:init',10,'change:maxHeight',11,'change:threshold',12,'change:wxsResize',13,'class',14,'collapse',15,'collapseHeight',16,'disable',17,'enableNumber',18,'init',19,'maxHeight',20,'threshold',21,'wxsResize',22],[],e,s,gg)
var bYE=_n('slot')
_(eXE,bYE)
_(tWE,eXE)
_(aVE,tWE)
var oZE=_n('slot')
_rz(z,oZE,'name',38,e,s,gg)
_(aVE,oZE)
_(lUE,aVE)
_(r,lUE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/index.wxml'] = [$gwx1_XC_21, './modules/aiquting/copy-tms-ui/collapse-view/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/index.wxml'] = $gwx1_XC_21( './modules/aiquting/copy-tms-ui/collapse-view/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/collapse-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/collapse-view/index.js";define("modules/aiquting/copy-tms-ui/collapse-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0,addGlobalClass:!0},externalClasses:["container-class"],properties:{disable:Boolean,collapseHeight:{type:String,value:"45vh",observer:function(){this.inited&&this.reSize()}},maxHeight:{type:String,value:"100vh",observer:function(){this.inited&&this.reSize()}},collapse:{type:Boolean,value:!0},show:{type:Boolean,value:!1},popup:{type:Boolean,value:!1},cover:{type:Boolean,value:!1},control:{type:Boolean,value:!1},popupDuration:{type:Number,value:500},lockScroll:{type:Boolean,value:!0},zIndex:{type:Number,value:50},animateDuration:{type:Number,value:300},threshold:{type:Number,value:50},enableNumber:{type:Number,value:40},popupStyle:{type:String,value:""}},data:{scrollable:!1,staticPopupStyle:"position:relative",wxsResize:!1},ready:function(){this.inited=!0,this.setData({already:!0}),this.reSize()},methods:{onClickOverLay:function(){this.triggerEvent("on-click-overlay")},reSize:function(){var e=this;return this.data.disable?Promise.resolve({disable:!0}):(this.resizePromise||(this.resizePromise=new Promise((function(t){e.setData({wxsResize:!0}),e.resizeResolve=t}))),this.resizePromise)},resolveResize:function(e){var t;null===(t=this.resizeResolve)||void 0===t||t.call(this,e),this.resizePromise=null},onCollapse:function(){this.triggerEvent("on-collapse")},onExtend:function(){this.triggerEvent("on-extend")}},observers:{disable:function(e){e?this.data.scrollable&&this.setData({scrollable:!1}):this.reSize()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickOverLay",type:"bind:on-click-overlay"}],tmsComponentName:"collapse-view"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/collapse-view/index.js'});require("modules/aiquting/copy-tms-ui/collapse-view/index.js");$gwx1_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_22 || [];
function gz$gwx1_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_22=true;
var x=['./modules/aiquting/copy-tms-ui/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/icon/index.wxml'] = [$gwx1_XC_22, './modules/aiquting/copy-tms-ui/icon/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/icon/index.wxml'] = $gwx1_XC_22( './modules/aiquting/copy-tms-ui/icon/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/icon/index.js";define("modules/aiquting/copy-tms-ui/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/slicedToArray"),i=require("../utils/style"),c={"arrow-right":"https://static.img.tai.qq.com/mp/tmsui/icon/arrow-right.svg","home-black":"https://static.img.tai.qq.com/mp/tmsui/icon/home-black.svg","back-black":"https://static.img.tai.qq.com/mp/tmsui/icon/return_black_1.svg",radio:"https://static.img.tai.qq.com/mp/tmsui/icon/radio.svg","radio-active":"https://static.img.tai.qq.com/mp/tmsui/icon/radio-active.svg",checkbox:"https://static.img.tai.qq.com/mp/tmsui/icon/checkbox-inactive.png","checkbox-active":"https://static.img.tai.qq.com/mp/tmsui/icon/checkbox-active.svg",star:"https://static.img.tai.qq.com/mp/tmsui/icon/star.svg","star-o":"https://static.img.tai.qq.com/mp/tmsui/icon/star-o.svg",correct:"https://static.img.tai.qq.com/mp/tmsui/icon/correct.svg","correct-o":"https://static.img.tai.qq.com/mp/tmsui/icon/correct-o.svg",delete:"https://static.img.tai.qq.com/mp/tmsui/icon/delete.svg",upload:"https://static.img.tai.qq.com/mp/tmsui/icon/upload.svg",file:"https://static.img.tai.qq.com/mp/tmsui/icon/file.svg"};Component({options:{addGlobalClass:!0},externalClasses:["custom-class","img-class"],properties:{name:String,src:String,size:{type:String,optionalTypes:[String],value:""},fillMode:{type:Boolean,value:!1},fillColor:{type:String,value:""}},observers:{"name, src, size, color, fillMode, fillColor":function(){this.init()}},data:{imgSrc:"",imgStyle:""},attached:function(){this.inited=!0,this.init()},methods:{init:function(){if(this.inited){var s=this.data,o=s.name,a=s.src,e=s.size,m=s.fillMode,r=s.fillColor,n="";if(e){var p=e.toString().split(","),l=(p=p.map((function(t){return t.trim()})))[0],g="rpx",h=p[1]||l,u="rpx";if(!/^\d+$/.test(l)){var q=(0,i.getNumberUnit)(l,0,"rpx"),v=t(q,2);l=v[0],g=v[1]}if(!/^\d+$/.test(h)){var d=(0,i.getNumberUnit)(h,0,"rpx"),f=t(d,2);h=f[0],u=f[1]}n="width: ".concat(l).concat(g,"; height: ").concat(h).concat(u,";"),m&&(n+="font-size:".concat(l).concat(g,";"))}m&&r&&(n+="filter: drop-shadow(".concat(r," -1em 0);"));var b=c[o]?c[o]:a;this.setData({imgSrc:b,imgStyle:n})}},onTapIcon:function(){this.triggerEvent("on-click")}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTapIcon",type:"bind:tap"}],tmsComponentName:"icon"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/icon/index.js'});require("modules/aiquting/copy-tms-ui/icon/index.js");$gwx1_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_23 || [];
function gz$gwx1_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'helperWxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'helperWxs']],[3,'onLockScrollChange']])
Z([[12],[[6],[[7],[3,'wxs']],[3,'buildContainerClass']],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'windowShow']]],[[7],[3,'showOrHideAnimate']]],[[7],[3,'round']]],[[7],[3,'bottomSafeArea']]],[[7],[3,'topSafeArea']]],[[7],[3,'hideModeOpacity']]]])
Z([[7],[3,'lockScroll']])
Z([a,[[12],[[6],[[7],[3,'wxs']],[3,'buildAnimationStyle']],[[5],[[5],[[5],[[7],[3,'duration']]],[[7],[3,'zIndex']]],[[7],[3,'windowShow']]]],[3,';'],[[7],[3,'customStyle']],[3,';']])
Z([[7],[3,'showCloseIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_23=true;
var x=['./modules/aiquting/copy-tms-ui/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_23_1()
var f3E=_mz(z,'view',['bind:touchmove',0,'change:lockScroll',1,'class',1,'lockScroll',2,'style',3],[],e,s,gg)
var h5E=_n('slot')
_(f3E,h5E)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,5,e,s,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/popup/index.wxml'] = [$gwx1_XC_23, './modules/aiquting/copy-tms-ui/popup/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/popup/index.wxml'] = $gwx1_XC_23( './modules/aiquting/copy-tms-ui/popup/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/popup/index.js";define("modules/aiquting/copy-tms-ui/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},o=require("../../../../@babel/runtime/helpers/asyncToGenerator");Component({options:{multipleSlots:!0,addGlobalClass:!0},externalClasses:["container-class"],properties:{show:{type:Boolean,value:!1},round:{type:Boolean,value:!0},position:{type:String,value:"bottom"},customStyle:{type:String,value:""},closeIconStyle:{type:String,value:""},closeIcon:{type:String,value:""},duration:{type:Number,value:500},zIndex:{type:Number,value:void 0},hideCover:{type:Boolean,value:!1},showCloseIcon:{type:Boolean,value:!0},tapMaskClose:{type:Boolean,value:!0},control:{type:Boolean,value:!1},bottomSafeArea:{type:Boolean,value:!1},maskStyle:{type:String,value:""},lockScroll:{type:Boolean,value:!0},hideModeOpacity:{type:Boolean,value:!1},topSafeArea:{type:Boolean,value:!1}},data:{showOrHideAnimate:!1,windowShow:!1,computedPosition:"bottom"},methods:{onClickClose:function(){var e;this.triggerEvent("on-click-close-icon"),null===(e=this.bindCacncelAction)||void 0===e||e.call(this),this.data.control||this.hideWindow()},onClickBlank:function(){this.triggerEvent("on-click-overlay"),!this.data.control&&this.data.tapMaskClose&&this.hideWindow()},hideWindow:function(){var e=this;this.setData({showOrHideAnimate:!1}),this.timerPromise=new Promise((function(t){setTimeout((function(){e.setData({windowShow:!1},(function(){e.triggerEvent("closed"),t()}))}),e.data.duration)}))},show:function(){var e=arguments,n=this;return o(t.default.mark((function o(){var i,a;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.length>0&&void 0!==e[0]?e[0]:{},(a=i.cancel)&&(n.bindCacncelAction=a),!n.timerPromise){t.next=6;break}return t.next=6,n.timerPromise;case 6:"center"===n.data.position&&!1===n.data.hideModeOpacity?n.setData({windowShow:!0},(function(){setTimeout((function(){n.setData({showOrHideAnimate:!0})}),10)})):n.setData({windowShow:!0,showOrHideAnimate:!0});case 7:case"end":return t.stop()}}),o)})))()},hide:function(){this.hideWindow()}},observers:{position:function(e){var t="center";/^center|top|bottom|left|right$/i.test(e)&&(t=e),this.setData({computedPosition:t})},show:function(e){e?this.show():this.hideWindow()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickBlank",type:"catch:tap"},{name:"onClickClose",type:"bind:tap"}],tmsComponentName:"popup"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/popup/index.js'});require("modules/aiquting/copy-tms-ui/popup/index.js");$gwx1_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_24 || [];
function gz$gwx1_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_24=true;
var x=['./modules/aiquting/copy-tms-ui/sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_24_1()
var c7E=_n('slot')
_(r,c7E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/sticky/index.wxml'] = [$gwx1_XC_24, './modules/aiquting/copy-tms-ui/sticky/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/sticky/index.wxml'] = $gwx1_XC_24( './modules/aiquting/copy-tms-ui/sticky/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/sticky/index.js";define("modules/aiquting/copy-tms-ui/sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("./utils/scroll"))&&t.__esModule?t:{default:t},s=require("./utils/is"),o=require("../utils/rect");Component({behaviors:[(0,e.default)((function(t){(0,s.isFalsy)(this.data.scrollTop)&&this.onScroll(t)}))],externalClasses:["custom-class","wrapper-class"],properties:{offsetTop:{type:Number,value:0,observer:"onScroll"},zIndex:{type:Number,value:99},disabled:{type:Boolean,observer:"onScroll"},scrollTop:{type:null,observer:function(t){this.onScroll({scrollTop:t})}}},data:{fixed:!1,height:0,left:0,contentWidth:0},methods:{onScroll:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=e.scrollTop,i=this.data,l=i.offsetTop,r=i.disabled;r?this.setDataAfterDiff({fixed:!1}):(this.scrollTop=s||this.scrollTop,(0,o.getRect)(this,".tms-sticky").then((function(e){l>e.top?t.setDataAfterDiff({fixed:!0,left:e.left,contentWidth:e.right-e.left,height:e.height}):t.setDataAfterDiff({fixed:!1})})))},setDataAfterDiff:function(t){var e=this;wx.nextTick((function(){var s=Object.keys(t).reduce((function(s,o){return t[o]!==e.data[o]&&(s[o]=t[o]),s}),{});e.setData(s),e.triggerEvent("scroll",{scrollTop:e.scrollTop,isFixed:t.fixed||e.data.fixed})}))}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"sticky"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/sticky/index.js'});require("modules/aiquting/copy-tms-ui/sticky/index.js");$gwx1_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_25 || [];
function gz$gwx1_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'comp-slideout '],[[7],[3,'extClass']]])
Z([[6],[[7],[3,'wxs']],[3,'touchend']])
Z([[6],[[7],[3,'wxs']],[3,'touchmove']])
Z([[6],[[7],[3,'wxs']],[3,'touchstart']])
Z([[6],[[7],[3,'wxs']],[3,'onDisableChange']])
Z([[6],[[7],[3,'wxs']],[3,'onDurationChange']])
Z([[6],[[7],[3,'wxs']],[3,'onInit']])
Z([[6],[[7],[3,'wxs']],[3,'onShowChange']])
Z([3,'comp-slideout-left'])
Z([[7],[3,'disable']])
Z([[7],[3,'duration']])
Z([[7],[3,'init']])
Z([[7],[3,'showBtns']])
Z([[6],[[7],[3,'buttons']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_25=true;
var x=['./modules/aiquting/copy-tms-ui/swipe-action/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_25_1()
var l9E=_n('view')
_rz(z,l9E,'class',0,e,s,gg)
var tAF=_mz(z,'view',['bindtouchend',1,'bindtouchmove',1,'bindtouchstart',2,'change:disable',3,'change:duration',4,'change:prop',5,'change:show',6,'class',7,'disable',8,'duration',9,'prop',10,'show',11],[],e,s,gg)
var eBF=_n('slot')
_(tAF,eBF)
_(l9E,tAF)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,13,e,s,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
_(r,l9E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/swipe-action/index.wxml'] = [$gwx1_XC_25, './modules/aiquting/copy-tms-ui/swipe-action/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/swipe-action/index.wxml'] = $gwx1_XC_25( './modules/aiquting/copy-tms-ui/swipe-action/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/swipe-action/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/swipe-action/index.js";define("modules/aiquting/copy-tms-ui/swipe-action/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{addGlobalClass:!0,multipleSlots:!0},properties:{extClass:{type:String,value:""},buttons:{type:Array,value:[]},disable:{type:Boolean,value:!1},showBtns:{type:Boolean,value:!1},duration:{type:Number,value:350},throttle:{type:Number,value:40},autoHide:{type:Boolean,value:!0},selector:{type:String}},data:{init:null},lifetimes:{ready:function(){this.init()}},methods:{init:function(){var t=this,e=this.data,n=e.showBtns,i=e.disable,o=e.throttle;wx.createSelectorQuery().in(this).select(".comp-slideout-left").boundingClientRect((function(e){return t.setData({"init.slideView":e,"init.show":n,"init.throttle":o,"init.disable":i})})).exec(),wx.createSelectorQuery().in(this).selectAll(".comp-slideout-btn-wrp").boundingClientRect((function(e){return t.setData({"init.buttons":e})})).exec()},clickButton:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.selectOwnerComponent();e.selectAllComponents(),this.triggerEvent("click-button",t,{})},onTouchStart:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.triggerEvent("start",e);var n=this.data,i=n.autoHide,o=n.showBtns,s=n.selector;if(i&&!o){if(!s)throw Error("autoHide选项未生效：滑出时如需自动隐藏其他已滑出的项，请传入可选择页面中所有该组件实例的选择器，如 #slide-out");var l=this.selectOwnerComponent(),r=(null==l?void 0:l.selectAllComponents(s))||[];r.forEach((function(e){t.__wxExparserNodeId__!==e.__wxExparserNodeId__&&e.setData({showBtns:!1})}))}},onBtnsHide:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.triggerEvent("hide",t),this.setData({showBtns:!1})},onBtnsShow:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.triggerEvent("show",t),this.setData({showBtns:!0})}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"swipe-action"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/swipe-action/index.js'});require("modules/aiquting/copy-tms-ui/swipe-action/index.js");$gwx1_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_26 || [];
function gz$gwx1_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'tms-tabs-container '],[[2,'&&'],[[7],[3,'growHeight']],[1,'height-grow']]])
Z([3,'tabs-root'])
Z([3,'sticky-class'])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([3,'onTouchCancel'])
Z([3,'onTouchEnd'])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'content-body'])
Z([a,[3,'transform:translateX('],[[7],[3,'translateX']],[3,'px);transition-duration:'],[[7],[3,'duration']],[3,'ms;']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_26=true;
var x=['./modules/aiquting/copy-tms-ui/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_26_1()
var oDF=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var xEF=_mz(z,'tms-sticky',['class',2,'disabled',1,'offsetTop',2],[],e,s,gg)
_(oDF,xEF)
var oFF=_mz(z,'view',['bind:touchcancel',5,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4,'style',5],[],e,s,gg)
var fGF=_n('slot')
_(oFF,fGF)
_(oDF,oFF)
_(r,oDF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.wxml'] = [$gwx1_XC_26, './modules/aiquting/copy-tms-ui/tabs/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.wxml'] = $gwx1_XC_26( './modules/aiquting/copy-tms-ui/tabs/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/tabs/index.js";define("modules/aiquting/copy-tms-ui/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../@babel/runtime/helpers/toArray"),a=(t=require("../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/toConsumableArray");var o="on-tab-change";Component({properties:{currentIndex:{type:Number,value:0},scrollThreshold:{type:Number,value:4},control:{type:Boolean,value:!1},touchScrollable:{type:Boolean,value:!0},scrollAnimation:{type:Boolean,value:!0},sticky:{type:Boolean,value:!1},offsetTop:{type:Number,value:0},widthShrink:{type:Boolean,value:!1},indicatorStyle:{type:String,value:""},growHeight:{type:Boolean,value:!0}},relations:{"./tab/index":{type:"child",linked:function(t){var e=this.data,n=e.tabs,a=e.innerIndex;t.setData({innerIndex:a,selfIndex:n.length}),this.children.push(t),this.setData({tabs:[].concat(i(n),[{title:t.data.title,index:this.children.length-1}])})},unlinked:function(t){this.children=this.children.filter((function(e){return e!==t})),this.setData({tabs:this.children.map((function(t,e){return{title:t.data.title,index:e}}))})}}},data:{tabs:[],innerIndex:0,translateX:0,titleX:800,indicatorX:0,cellWidth:0,portWidth:0,$deltaX:0,$startX:0,duration:500},created:function(){this.children=[]},attached:function(){this.updateTab()},methods:{onClickTab:function(t){var e=t.currentTarget.dataset.index;this.data.innerIndex!==e&&(this.triggerEvent(o,{index:e,type:"tapTab"}),this.data.control||this.setData({innerIndex:e}))},updateTitleStyle:function(t,e){var n={};n["tabs[".concat(t,"].style")]=e,this.setData(n)},updateTab:function(){var t=this;return r(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.timer){e.next=2;break}return e.abrupt("return");case 2:t.timer=setTimeout((function(){t.timer=null,t.updateIndicatorPosition().then((function(){t.updateViewPortPosition()}))}),20);case 3:case"end":return e.stop()}}),e)})))()},updateViewPortPosition:function(){var t=this,e=this.data,n=e.portWidth,a=e.innerIndex,r=e.fromTouch,i=void 0!==r&&r,o=500;e.scrollAnimation||i||(o=0),this.setData({translateX:a*n*-1,duration:o},(function(){i&&t.setData({fromTouch:!1})}))},updateIndicatorPosition:function(){var t=this;return r(a.default.mark((function r(){var i,o,s,u,c,l;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.data,o=i.innerIndex,s=i.scrollThreshold,u=i.tabs,c=i.widthShrink,l=i.scrollAnimation,a.abrupt("return",t.getRect().then((function(a){var r=n(a),i=r[0],d=e(r.slice(1),1)[0],h={},f=i.width;if(h.portWidth=f,c){for(var p=0,b=0;b<u.length;b++){if(!(o>b)){p+=d[b].width/2;break}p+=d[b].width}h.indicatorX=p,p-=f/2,h.titleX=p<=0?.1:p}else{var v=f/(u.length>=s?s:u.length);h.cellWidth=v;var m=o*v+v/2;h.titleX=m-f/2,h.indicatorX=m}return h.duration=l?500:0,new Promise((function(e){t.setData(h,e)}))})));case 2:case"end":return a.stop()}}),r)})))()},getRect:function(){var t=this;return r(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){wx.createSelectorQuery().in(t).select("#scroll-view").boundingClientRect().selectAll(".title-cell-body").boundingClientRect().exec(e)})));case 1:case"end":return e.stop()}}),e)})))()},onTouchStart:function(t){this.data.touchScrollable&&this.setData({$startX:t.touches[0].clientX,duration:0})},onTouchMove:function(t){if(this.data.touchScrollable){var e=this.data,n=e.$startX,a=e.portWidth,r=e.innerIndex,i=e.tabs,o=r*a*-1,s=t.touches[0].clientX,u=o+(s-n);u>50||u+50<(i.length-1)*a*-1||this.setData({$deltaX:s-n,translateX:o+(s-n)})}},onTouchEnd:function(){if(this.data.touchScrollable){var t,e=this.data,n=e.portWidth,a=e.innerIndex,r=e.$deltaX,i=e.tabs;if(Math.abs(r)>n/5)if(!1!==(t=r>0?a>0&&a-1:a+1<i.length&&a+1)&&t!==a)return this.overPage(t);this.setData({$startX:0,translateX:a*n*-1,duration:500})}},overPage:function(t){this.triggerEvent(o,{index:t,type:"swipe"});var e={$startX:0,duration:500,fromTouch:!0};return this.data.control||(e.innerIndex=t),this.setData(e)},onTouchCancel:function(){var t=this.data,e=t.portWidth,n=t.innerIndex;this.setData({$startX:0,translateX:n*e*-1,duration:500})}},observers:{portWidth:function(t){this.children.forEach((function(e){e.setData({rootWidth:t})}))},currentIndex:function(t){var e;this.setData({innerIndex:t}),null===(e=this.children)||void 0===e||e.forEach((function(e){e.setData({innerIndex:t})}))},"innerIndex,tabs":function(){this.updateTab()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickTab",type:"bind:tap"},{name:"onTouchStart",type:"bind:touchstart"},{name:"onTouchEnd",type:"bind:touchend"},{name:"onTouchCancel",type:"bind:touchcancel"}],tmsComponentName:"tabs"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/tabs/index.js'});require("modules/aiquting/copy-tms-ui/tabs/index.js");$gwx1_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_27 || [];
function gz$gwx1_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'<'],[[7],[3,'selfIndex']],[[2,'-'],[[7],[3,'innerIndex']],[1,1]]],[[2,'>'],[[7],[3,'selfIndex']],[[2,'+'],[[7],[3,'innerIndex']],[1,1]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_27=true;
var x=['./modules/aiquting/copy-tms-ui/tabs/tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_27_1()
var hIF=_n('slot')
_rz(z,hIF,'hidden',0,e,s,gg)
_(r,hIF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/tab/index.wxml'] = [$gwx1_XC_27, './modules/aiquting/copy-tms-ui/tabs/tab/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/tab/index.wxml'] = $gwx1_XC_27( './modules/aiquting/copy-tms-ui/tabs/tab/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/tabs/tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/tabs/tab/index.js";define("modules/aiquting/copy-tms-ui/tabs/tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0,addGlobalClass:!0,virtualHost:!0},externalClasses:["container-class"],properties:{title:{type:String,value:""},titleStyle:{type:String,value:""}},data:{rootWidth:0,innerIndex:0,selfIndex:0,initialed:!1},relations:{"../index":{type:"parent",linked:function(t){var e;this.parent=t,this.setData({innerIndex:this.parent.data.innerIndex}),null===(e=this.parent)||void 0===e||e.updateTitleStyle(this.data.selfIndex,this.data.titleStyle)},unlinked:function(){this.parent=null}}},methods:{},observers:{titleStyle:function(t){var e;null===(e=this.parent)||void 0===e||e.updateTitleStyle(this.data.selfIndex,t)}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"tab"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/tabs/tab/index.js'});require("modules/aiquting/copy-tms-ui/tabs/tab/index.js");$gwx1_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_28 || [];
function gz$gwx1_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_28=true;
var x=['./modules/aiquting/pages/aggrement/aggrement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/aggrement/aggrement.wxml'] = [$gwx1_XC_28, './modules/aiquting/pages/aggrement/aggrement.wxml'];else __wxAppCode__['modules/aiquting/pages/aggrement/aggrement.wxml'] = $gwx1_XC_28( './modules/aiquting/pages/aggrement/aggrement.wxml' );
	;__wxRoute = "modules/aiquting/pages/aggrement/aggrement";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/aggrement/aggrement.js";define("modules/aiquting/pages/aggrement/aggrement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(){},onShow:function(){},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/aggrement/aggrement.js'});require("modules/aiquting/pages/aggrement/aggrement.js");$gwx1_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_29 || [];
function gz$gwx1_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'#fff'])
Z([3,'light'])
Z([3,'会员专属特权'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_29=true;
var x=['./modules/aiquting/pages/benefits/benefits.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_29_1()
var oLF=_mz(z,'tms-navbar',['backgroundColor',0,'frontColor',1,'styleName',1,'title',2],[],e,s,gg)
_(r,oLF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/benefits/benefits.wxml'] = [$gwx1_XC_29, './modules/aiquting/pages/benefits/benefits.wxml'];else __wxAppCode__['modules/aiquting/pages/benefits/benefits.wxml'] = $gwx1_XC_29( './modules/aiquting/pages/benefits/benefits.wxml' );
	;__wxRoute = "modules/aiquting/pages/benefits/benefits";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/benefits/benefits.js";define("modules/aiquting/pages/benefits/benefits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");Page({data:{scrollTop:0},onLoad:function(e){var r=e.selector,t=void 0===r?"":r;t&&this.scrollTo(t)},scrollTo:function(e){return t(r.default.mark((function t(){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,new Promise((function(e){return setTimeout(e,100)}));case 2:wx.pageScrollTo({selector:".card.".concat(e)});case 3:case"end":return r.stop()}}),t)})))()},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/benefits/benefits.js'});require("modules/aiquting/pages/benefits/benefits.js");$gwx1_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_30 || [];
function gz$gwx1_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_30=true;
var x=['./modules/aiquting/pages/error/error.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/error/error.wxml'] = [$gwx1_XC_30, './modules/aiquting/pages/error/error.wxml'];else __wxAppCode__['modules/aiquting/pages/error/error.wxml'] = $gwx1_XC_30( './modules/aiquting/pages/error/error.wxml' );
	;__wxRoute = "modules/aiquting/pages/error/error";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/error/error.js";define("modules/aiquting/pages/error/error.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");var a=getApp({allowDefault:!0}).tms.getReporter();Page({data:{},onLoad:function(e){return t(r.default.mark((function t(){var n,o;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=e.from,o=e.wecarId,a.report({26:"AE",27:"AE001",30:{entrance_source:n},38:n,39:o,40:"error"});case 2:case"end":return r.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/error/error.js'});require("modules/aiquting/pages/error/error.js");$gwx1_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_31 || [];
function gz$gwx1_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkStatus']])
Z([3,'onReportPageTouch'])
Z([3,'root'])
Z([3,'#00000000'])
Z([3,'navBarAttached'])
Z([3,'navbar'])
Z([3,'#FFF'])
Z([3,'light'])
Z([[7],[3,'navBarTitle']])
Z([[2,'!'],[[7],[3,'pageIsEditable']]])
Z([[7],[3,'userInfoIsShow']])
Z([3,'content-wrap'])
Z(z[9])
Z([3,'changeToEditableStatus'])
Z([[7],[3,'selectedValues']])
Z([1,false])
Z([[7],[3,'errorDialogIsShow']])
Z([3,'height: 100%;overflow:hidden;'])
Z([3,'test'])
Z([3,'exitModifyStatus'])
Z([[7],[3,'selectOptionValues']])
Z(z[14])
Z([[7],[3,'userInfo']])
Z(z[15])
Z([[7],[3,'loadingIsShow']])
Z([3,'数据加载中'])
Z([3,'#f0f0f0'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_31=true;
var x=['./modules/aiquting/pages/listeneveryday/listeneveryday.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_31_1()
var tOF=_v()
_(r,tOF)
if(_oz(z,0,e,s,gg)){tOF.wxVkey=1
var ePF=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var oRF=_mz(z,'tms-navbar',['backgroundColor',3,'bind:navBarAttached',1,'class',2,'frontColor',3,'styleName',4,'title',5],[],e,s,gg)
_(ePF,oRF)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,9,e,s,gg)){bQF.wxVkey=1
var xSF=_v()
_(bQF,xSF)
if(_oz(z,10,e,s,gg)){xSF.wxVkey=1
var oTF=_n('listen-banner')
_(xSF,oTF)
}
var fUF=_n('view')
_rz(z,fUF,'class',11,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,12,e,s,gg)){cVF.wxVkey=1
var hWF=_mz(z,'listen-selected-part',['bindChangeToEditableStatus',13,'selectedValues',1],[],e,s,gg)
_(cVF,hWF)
}
var oXF=_mz(z,'tms-overlay',['hideOnTap',15,'show',1],[],e,s,gg)
_(fUF,oXF)
cVF.wxXCkey=1
cVF.wxXCkey=3
_(bQF,fUF)
xSF.wxXCkey=1
xSF.wxXCkey=3
}
else{bQF.wxVkey=2
var cYF=_mz(z,'scroll-view',['scrollY',-1,'style',17],[],e,s,gg)
var oZF=_n('listen-banner')
_rz(z,oZF,'bind:tap',18,e,s,gg)
_(cYF,oZF)
var l1F=_mz(z,'listen-options-part',['bindExitModifyStatus',19,'selectOptionValues',1,'selectedValues',2,'userInfo',3],[],e,s,gg)
_(cYF,l1F)
_(bQF,cYF)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
bQF.wxXCkey=3
_(tOF,ePF)
}
else{tOF.wxVkey=2
var a2F=_n('network')
_rz(z,a2F,'showBtn',23,e,s,gg)
_(tOF,a2F)
}
var t3F=_n('tms-overlay')
_rz(z,t3F,'show',24,e,s,gg)
var e4F=_mz(z,'tms-loading',['text',25,'textColor',1],[],e,s,gg)
_(t3F,e4F)
_(r,t3F)
tOF.wxXCkey=1
tOF.wxXCkey=3
tOF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/listeneveryday/listeneveryday.wxml'] = [$gwx1_XC_31, './modules/aiquting/pages/listeneveryday/listeneveryday.wxml'];else __wxAppCode__['modules/aiquting/pages/listeneveryday/listeneveryday.wxml'] = $gwx1_XC_31( './modules/aiquting/pages/listeneveryday/listeneveryday.wxml' );
	;__wxRoute = "modules/aiquting/pages/listeneveryday/listeneveryday";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/listeneveryday/listeneveryday.js";define("modules/aiquting/pages/listeneveryday/listeneveryday.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=o(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("./entity")),s=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var i=getApp({allowDefault:!0}),u=i.tms.getReporter(),c=["none","offline","unknown"],l=i.tms.getLogManager();Page({data:{userInfoIsShow:!0,loadingIsShow:!1,navBarTitle:"",pageIsEditable:!1,howToFindIsShow:!1,networkStatus:!0,navFixedHeight:0,scrollViewHeightL:0,selectedValues:[],selectOptionValues:[],collapseIsShow:!1,openCloseCollapseIcon:"./images/open-collapse.svg",saveSuccess:!1,errorDialogIsShow:!1,errorCode:1,errorTitle:"您的爱趣听版本不支持",errorDialogSubtitle:"请到车机爱趣听中\n重新登录主账号或绑定音乐账号",pagDataBase64:"",saveSuccessful:!1,userInfo:{},isBind:!0,from:0},created:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.entity=new n.default;case 1:case"end":return t.stop()}}),t)})))()},requestData:function(){var e=this;return a(r.default.mark((function t(){var a,o,i,u,c,d,f;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({loadingIsShow:!0}),t.next=3,s.default.getUserInfo();case 3:return a=t.sent,a.nickname,a.headImgUrl,o=a.userId,t.next=9,e.isAiQuTinger();case 9:if(t.sent){t.next=12;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您还不是爱趣听的用户",errorDialogSubtitle:"我们会继续努力\n期待未来与您在爱车上见面",errorCode:1,loadingIsShow:!1}),t.abrupt("return");case 12:if(void 0!==e.data.currentCar.wecarflowAppVer){t.next=15;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的爱趣听版本不支持",errorDialogSubtitle:"每天听听功能仅支持2.6及以上版本\n期待未来您升级爱趣听后\n再次与您相见",errorCode:2,loadingIsShow:!1}),t.abrupt("return");case 15:if(e.versionSupport(e.data.currentCar.wecarflowAppVer,"2.6.0")){t.next=18;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的爱趣听版本不支持",errorDialogSubtitle:"每天听听功能仅支持2.6及以上版本\n期待未来您升级爱趣听后\n再次与您相见",errorCode:2,loadingIsShow:!1}),t.abrupt("return");case 18:return t.t0=n.default,t.t1=e.data.currentCar.wecarId,t.t2=e.data.currentCar.channel,t.next=23,n.default.isEarlyVersion(e.data.currentCar.wecarId);case 23:return t.t3=t.sent,t.next=26,t.t0.getMucicUserInfo.call(t.t0,t.t1,t.t2,t.t3);case 26:if(i=t.sent,l.log("是否早期：",n.default.isEarlyVersion(e.data.currentCar.wecarId)),l.log("绑定情况：",i),!(void 0===i.bindType||i.bindType<=0)){t.next=32;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的登录绑定状态异常",errorDialogSubtitle:"请到车机爱趣听中\n重新登录主账号或绑定音乐账号",errorCode:3,loadingIsShow:!1}),t.abrupt("return");case 32:return u=e.data.currentCar.wecarId,c=e.data.currentCar.wecarflowAppVer,e.setData({userInfo:{userId:o,wecarId:u,appVer:c}}),l.log("请求基础参数：userId:",o,"   wecarId:",u,"   arrVer:",c),t.next=38,n.default.getUserDailyTags(o,u,c);case 38:if(0==(d=t.sent).errCode&&null!=d.resData.musicTagList&&null!=d.resData.newsTagList&&null!=d.resData.podcastTagList){t.next=44;break}return e.setData({errorDialogIsShow:!0,errorTitle:"您的登录绑定状态异常",errorDialogSubtitle:"请到车机爱趣听中\n重新登录主账号或绑定音乐账号",errorCode:3,loadingIsShow:!1}),t.abrupt("return");case 44:e.formatUserSelectedTags(d.resData);case 45:return l.log("用户选择标签：",d),t.next=48,n.default.getAllDailytTags(o,u,c);case 48:0==(f=t.sent).errCode?e.formatOptionTags(f.resData,d.resData):wx.showToast({title:"出状况了，请稍后重试",icon:"none"}),l.log("可选标签：",f),e.setData({loadingIsShow:!1});case 52:case"end":return t.stop()}}),t)})))()},onLoad:function(){var e=arguments,t=this;return a(r.default.mark((function a(){var n,s,o;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=e.length>0&&void 0!==e[0]?e[0]:{},s=n.from,t.setData({from:s}),u.report2("Dailymix_from",{dailymix_from:s}),o=t,wx.getNetworkType({success:function(e){"none"==e.networkType?o.setData({networkStatus:!1}):o.requestData()}}),wx.onNetworkStatusChange((function(e){var r=e.networkType,a=void 0===r?"":r,n=e.isConnected,s=void 0===n||n,o=!c.includes(a)||s;o||t.setData({networkStatus:o})}));case 7:case"end":return r.stop()}}),a)})))()},onShow:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.resetScrollViewHeight(),e.setData({userInfoIsShow:!0});case 2:case"end":return t.stop()}}),t)})))()},onReady:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e;case 1:case"end":return t.stop()}}),t)})))()},resetScrollViewHeight:function(){},save_success:function(){this.setData({saveResult:!0})},getNavFixedHeight:function(){},howToFindTextClick:function(){this.setData({howToFindIsShow:!0})},notifyBtnClick:function(){this.setData({pageIsEditable:!0})},changeToEditableStatus:function(){this.setData({pageIsEditable:!0,navBarTitle:"每天听听"})},navBarAttached:function(){},getUserInfo:function(){var e=this;return a(r.default.mark((function t(){var a,n,o,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s.default.getUserInfo();case 2:return a=t.sent,n=a.nickname,o=a.headImgUrl,i=a.userId,e.setData({nickname:n,headImageUrl:o,userId:i}),t.abrupt("return",i);case 8:case"end":return t.stop()}}),t)})))()},formatUserSelectedTags:function(e){var t=0,r=[];if(e.musicTagList.length>0){var a={id:t++,title:"音乐",list:e.musicTagList};r.push(a)}if(e.podcastTagList.length>0){var n={id:t++,title:"播客",list:e.podcastTagList};r.push(n)}if(e.newsTagList.length>0){var s={id:t++,title:"新闻",list:e.newsTagList};r.push(s)}this.setData({selectedValues:r})},formatOptionTags:function(e,t){var r=e.musicTagList,a=e.newsTagList,n=e.podcastTagList,s=t.musicTagList,o=t.newsTagList,i=t.podcastTagList,u=[],c=0;r.length>0&&(r.forEach((function(e){e.selected=!1,s.forEach((function(t){e.tagId==t.tagId&&(e.selected=!0)}))})),u.push({id:c++,title:"想听音乐",selectedCount:s.length,list:r})),n.length>0&&(n.forEach((function(e){e.selected=!1,i.forEach((function(t){e.tagId==t.tagId&&(e.selected=!0)}))})),u.push({id:c++,title:"想听播客",selectedCount:i.length,list:n})),a.length>0&&(a.forEach((function(e){e.selected=!1,o.forEach((function(t){e.tagId==t.tagId&&(e.selected=!0)}))})),u.push({id:c++,title:"想听新闻",selectedCount:o.length,list:a})),this.setData({selectOptionValues:u})},exitModifyStatus:function(e){this.setData({pageIsEditable:!1,navBarTitle:""}),this.requestData()},versionSupport:function(e,t){var r=e.split(".").map((function(e){return Number(e)})),a=t.split(".").map((function(e){return Number(e)}));return l.log("版本验证：",e," vs ",t),r[0]>a[0]||!(r[0]<a[0])&&(r[1]>a[1]||!(r[1]<a[1])&&r[2]>=a[2])},errorBtnClick:function(){1==this.data.errorCode&&wx.reLaunch({url:"/modules/car/index/index?listeneverydayErrorCode=0"}),2!=this.data.errorCode&&3!=this.data.errorCode||wx.reLaunch({url:"/modules/car/index/index?listeneverydayErrorCode=1"})},isAiQuTinger:function(){var s=this;return a(r.default.mark((function a(){var o,i,u,c;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return l.log("爱趣听用户判断开始"),r.next=3,n.default.getCars();case 3:return o=r.sent,i=o.filter((function(e){return"720000"!==e.channel})).map((function(e){var t=e.wecarId,r=void 0===t?"":t;return n.default.queryWecarFlowAppVer(r)}))||[],r.next=7,Promise.all(i);case 7:if(r.t0=r.sent,r.t0){r.next=10;break}r.t0=[];case 10:return u=(u=(u=r.t0).filter((function(e){return e.appVerInfoList.length}))||[]).map((function(r){var a=r.appVerInfoList,n=void 0===a?[]:a,s=t(n,1)[0].wecarId,i=void 0===s?"":s,u=n.find((function(e){return"com.tencent.wecarflow"===e.packageName})),c=o.find((function(e){return e.wecarId===i}))||{};return e(e({},c),{},{appVerInfoList:n,wecarflowAppVer:u.appVer})})),s.setData({taiCars:u,cars:o}),c=u.find((function(e){return!!e.wecarflowAppVer}))||u[0]||o[0],s.setData({currentCar:c}),l.log("爱趣听用户判断-taiCars:",u),l.log("爱趣听用户判断-cars:",o),l.log("爱趣听用户判断-currentCar:",c),l.log("爱趣听用户判断结束"),r.abrupt("return",c);case 21:case"end":return r.stop()}}),a)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"changeToEditableStatus",type:"bind:ChangeToEditableStatus"},{name:"errorBtnClick",type:"bind:tap"},{name:"exitModifyStatus",type:"bind:ExitModifyStatus"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/listeneveryday/listeneveryday.js'});require("modules/aiquting/pages/listeneveryday/listeneveryday.js");$gwx1_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_32 || [];
function gz$gwx1_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_32=true;
var x=['./modules/aiquting/pages/member/member.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/member/member.wxml'] = [$gwx1_XC_32, './modules/aiquting/pages/member/member.wxml'];else __wxAppCode__['modules/aiquting/pages/member/member.wxml'] = $gwx1_XC_32( './modules/aiquting/pages/member/member.wxml' );
	;__wxRoute = "modules/aiquting/pages/member/member";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/member/member.js";define("modules/aiquting/pages/member/member.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator");var n=getApp({allowDefault:!0});Page({data:{},onLoad:function(e){return a(r.default.mark((function a(){var o,u,c,s,i,l,d,m,p;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=e.carUserId,u=e.wecarId,c=e.from,s=c||"car_iqt_pay",i=t(t({},e),{},{currentTab:1,amusementTab:"aiquting",wecarflowFrom:s}),l=n.tms.serialize(i),r.next=6,n.tms.getLoginInfo();case 6:if(d=r.sent,m=d.userId,p=void 0===m?"":m,console.log("paramStr",l),o===p||!o){r.next=13;break}return wx.redirectTo({url:"/modules/aiquting/pages/error/error?wecarId=".concat(u,"&from=").concat(c)}),r.abrupt("return");case 13:wx.reLaunch({url:"/modules/car/index/index?".concat(l)});case 14:case"end":return r.stop()}}),a)})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/member/member.js'});require("modules/aiquting/pages/member/member.js");$gwx1_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_33 || [];
function gz$gwx1_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'#000'])
Z([3,''])
Z([[7],[3,'network']])
Z([3,'onReportPageTouch'])
Z([3,'ordered-song'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isEmpty']]],[[7],[3,'isNeedSync']]])
Z([3,'scrollBottom'])
Z([3,'song-list-wrap'])
Z([1,true])
Z([3,'getOrderedSongList'])
Z([1,'song'])
Z([[7],[3,'songList']])
Z([3,'_toHome'])
Z([3,'empty-wrap'])
Z([3,'没有添加已点歌曲'])
Z([1,false])
Z([3,'https://moss.tai.qq.com/src/mycar/aiquting/images/ordersong/close.svg'])
Z([3,'width:24rpx;height:24rpx;'])
Z([[7],[3,'showPopup']])
Z([3,'getOrderedSongListVersion'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_33=true;
var x=['./modules/aiquting/pages/orderedsong/orderedsong.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_33_1()
var o8F=_mz(z,'tms-navbar',['backgroundColor',0,'frontColor',1,'title',1],[],e,s,gg)
_(r,o8F)
var x7F=_v()
_(r,x7F)
if(_oz(z,3,e,s,gg)){x7F.wxVkey=1
var f9F=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,6,e,s,gg)){c0F.wxVkey=1
var hAG=_mz(z,'scroll-view',['bindscrolltolower',7,'class',1,'scrollY',2],[],e,s,gg)
var oBG=_mz(z,'songlist',['bind:updateOrderedSong',10,'listType',1,'songs',2],[],e,s,gg)
_(hAG,oBG)
_(c0F,hAG)
}
else{c0F.wxVkey=2
var cCG=_mz(z,'view',['bind:tap',13,'class',1],[],e,s,gg)
var oDG=_n('empty')
_rz(z,oDG,'tips',15,e,s,gg)
_(cCG,oDG)
_(c0F,cCG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
c0F.wxXCkey=3
_(x7F,f9F)
}
else{x7F.wxVkey=2
var lEG=_n('network')
_rz(z,lEG,'showBtn',16,e,s,gg)
_(x7F,lEG)
}
var aFG=_mz(z,'tms-popup',['closeIcon',17,'closeIconStyle',1,'show',2],[],e,s,gg)
_(r,aFG)
var tGG=_n('orderlimitdialog')
_rz(z,tGG,'bind:updateVersion',20,e,s,gg)
_(r,tGG)
x7F.wxXCkey=1
x7F.wxXCkey=3
x7F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/orderedsong/orderedsong.wxml'] = [$gwx1_XC_33, './modules/aiquting/pages/orderedsong/orderedsong.wxml'];else __wxAppCode__['modules/aiquting/pages/orderedsong/orderedsong.wxml'] = $gwx1_XC_33( './modules/aiquting/pages/orderedsong/orderedsong.wxml' );
	;__wxRoute = "modules/aiquting/pages/orderedsong/orderedsong";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/orderedsong/orderedsong.js";define("modules/aiquting/pages/orderedsong/orderedsong.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=s(require("../../logic/Controller")),o=require("../../utils/util");function s(e){return e&&e.__esModule?e:{default:e}}var i=["none","offline","unknown"];Page({data:{songList:[],showPopup:!1,network:!0,isEmpty:!1,isNeedSync:!1},timer:null,curOrderedSongListVersion:"",onLoad:function(e){var r=this,o=wx.getStorageSync("ordersong.orderedSongs")||[];console.log("songs",o),this.setData({songList:o,isEmpty:!o.length}),this.getOrderedSongList("loading"),wx.onNetworkStatusChange((function(e){var o=e.networkType,s=void 0===o?"":o,a=e.isConnected,d=void 0===a||a,u=!i.includes(s)||d;r.setData({network:u}),u&&n(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getOrderedSongList("loading");case 2:case"end":return e.stop()}}),e)})))()}))},onReady:function(){},onShow:function(){console.log("ordersong onShow")},onHide:function(){console.log("ordersong onHide",this.timer),clearInterval(this.timer)},onUnload:function(){console.log("ordersong onUnload",this.timer),clearInterval(this.timer)},onShareAppMessage:function(){return{title:""}},getOrderedSongListVersion:function(e){var r=this;return n(t.default.mark((function n(){var o,s,i,a;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=e.detail,i=(s=o||{}).orderedSongListVersion,a=s.leaseTime,wx.setStorageSync("ordersong.leaseTime",a),r.curOrderedSongListVersion&&r.curOrderedSongListVersion!==i&&r.getOrderedSongList("toast");case 4:case"end":return t.stop()}}),n)})))()},getOrderedSongList:function(e){var o=this;return n(t.default.mark((function n(){var s,i,a,d,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),"loading"===e&&wx.showLoading({title:"加载中..."}),"toast"===e&&wx.showToast({icon:"none",title:"已点列表刷新成功",duration:3e3}),t.next=5,r.default.getOrderedSongList();case 5:s=t.sent,i=s.orderedSongListVersion,a=s.carOrderedSongListVersion,d=s.songs,u=void 0===d?[]:d,"loading"===e&&wx.hideLoading(),o.curOrderedSongListVersion=i,o.setData({songList:u,isEmpty:!u.length,isNeedSync:i!==a}),wx.setStorageSync("ordersong.orderedSongs",u);case 14:case"end":return t.stop()}}),n)})))()},_showPopup:function(){this.setData({showPopup:!0})},_sendToCar:(0,o.throttle)(n(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.data.isNeedSync){e.next=2;break}return e.abrupt("return");case 2:return e.prev=2,e.next=5,r.default.syncOrderedSongListToCar();case 5:wx.showToast({icon:"none",title:"同步到车机成功",duration:1500}),this.getOrderedSongList("none"),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),wx.showToast({icon:"none",title:"同步失败，请稍后再试",duration:1500});case 12:case"end":return e.stop()}}),e,this,[[2,9]])})))),_toHome:function(){wx.navigateBack()},_formarSongsList:function(t){var n=t.map((function(t){return e({id:t.songId,title:t.songName,name:t.singerName,pic:t.albumPic},t)}));this.setData({songList:n,isEmpty:!n.length})},tmsAutoReport:!0,tmsReportEvents:[{name:"_showPopup",type:"bind:tap"},{name:"getOrderedSongList",type:"bind:updateOrderedSong"},{name:"_toHome",type:"bind:tap"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/orderedsong/orderedsong.js'});require("modules/aiquting/pages/orderedsong/orderedsong.js");$gwx1_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_34 || [];
function gz$gwx1_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'热门歌手'])
Z([3,'onReportPageTouch'])
Z([3,'home-content'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([1,false])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z([3,'getOrderedSongListVersion'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_34=true;
var x=['./modules/aiquting/pages/ordersinger/ordersinger.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_34_1()
var bIG=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,bIG)
var oJG=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,6,e,s,gg)){xKG.wxVkey=1
}
var oLG=_mz(z,'tms-overlay',['hideOnTap',7,'lockScroll',1,'show',2],[],e,s,gg)
var fMG=_n('orderedbtn-tip')
_rz(z,fMG,'orderedCount',10,e,s,gg)
_(oLG,fMG)
_(oJG,oLG)
xKG.wxXCkey=1
_(r,oJG)
var cNG=_n('orderlimitdialog')
_rz(z,cNG,'bind:updateVersion',11,e,s,gg)
_(r,cNG)
var hOG=_n('orderedbtn')
_rz(z,hOG,'orderedCount',12,e,s,gg)
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.wxml'] = [$gwx1_XC_34, './modules/aiquting/pages/ordersinger/ordersinger.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.wxml'] = $gwx1_XC_34( './modules/aiquting/pages/ordersinger/ordersinger.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersinger/ordersinger";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersinger/ordersinger.js";define("modules/aiquting/pages/ordersinger/ordersinger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../logic/Controller")),n=a(require("../../utils/eventBus"));function a(e){return e&&e.__esModule?e:{default:e}}Page({data:{areaList:[],typeList:[],activeAreaId:"-100",activeTypeId:"-100",singers:[],singerListScrollTop:0,loading:!1,overlayIsShow:!1,orderedCount:0},curOrderedSongListVersion:"",onLoad:function(e){var t=this;n.default.subscribeOverlayStatus("singer",(function(e){t.setData({overlayIsShow:e})})),n.default.orderedCountSubscribe("singer",(function(e){t.setData({orderedCount:e})}));var r=this.options.orderedCount,a=this.data,i=a.activeAreaId,o=a.activeTypeId;this.getSingerType(),this.getSingerList({areaId:i,typeId:o}),this.setData({orderedCount:r})},onReady:function(){},onShow:function(){this.getOrderedSongList()},onHide:function(){},onUnload:function(){n.default.unsubscribeOverlayStatus("singer"),n.default.unsubscribeOrderedCount("singer")},onShareAppMessage:function(){return{title:""}},goToSingerDetail:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r;wx.navigateTo({url:"/modules/aiquting/pages/ordersongdetail/ordersongdetail?listType=Singer&id=".concat(n,"&orderedCount=").concat(this.data.orderedCount)})},getSingerType:function(){var n=this;return t(e.default.mark((function t(){var a,i,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.default.getSingerType();case 2:a=e.sent,i=a.areaList,o=a.typeList,console.log({areaList:i,typeList:o}),n.setData({areaList:i||[],typeList:o||[]});case 7:case"end":return e.stop()}}),t)})))()},getSingerList:function(n){var a=this;return t(e.default.mark((function t(){var i,o,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.areaId,o=n.typeId,wx.showLoading({title:"加载中"}),e.next=4,r.default.getSingerList({area:i,type:o});case 4:s=e.sent,a.setData({singers:s.singers||[],loading:!1}),wx.hideLoading();case 7:case"end":return e.stop()}}),t)})))()},changeArea:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r;n!==this.data.activeAreaId&&(this.setData({activeAreaId:n,singerListScrollTop:0,loading:!0}),this.getSingerList({areaId:n,typeId:this.data.activeTypeId}))},changeType:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r;n!==this.data.activeTypeId&&(this.setData({activeTypeId:n,singerListScrollTop:0,loading:!0}),this.getSingerList({areaId:this.data.activeAreaId,typeId:n}))},onSingerListScroll:function(e){var t=e.detail.scrollTop;console.log("onSingerListScroll scroll",e.detail),this.scrollTop=t},getOrderedSongListVersion:function(e){var t=e.detail;console.log("singer getOrderedSongListVersion",t,"currentVersion = ",this.curOrderedSongListVersion);var r=t||{},n=r.orderedSongListVersion,a=r.leaseTime;wx.setStorageSync("ordersong.leaseTime",a),this.curOrderedSongListVersion&&this.curOrderedSongListVersion!==n&&this.getOrderedSongList()},getOrderedSongList:function(){var n=this;return t(e.default.mark((function t(){var a,i,o,s,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("singer getOrderedSongList"),e.next=3,r.default.getOrderedSongList();case 3:a=e.sent,i=a.orderedSongListVersion,a.carOrderedSongListVersion,o=a.songs,d=[],(s=void 0===o?[]:o).forEach((function(e){d.push(e.songId)})),n.setData({orderedCount:d.length}),n.curOrderedSongListVersion=i,wx.setStorageSync("ordersong.orderedSongs",s),console.log("LGB","current order version = "+n.curOrderedSongListVersion);case 14:case"end":return e.stop()}}),t)})))()},navBarAttached:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"changeArea",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"goToSingerDetail",type:"catch:tap"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersinger/ordersinger.js'});require("modules/aiquting/pages/ordersinger/ordersinger.js");$gwx1_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_35 || [];
function gz$gwx1_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,''])
Z([[7],[3,'network']])
Z([3,'order-song-detail'])
Z([[6],[[7],[3,'detailInfo']],[3,'title']])
Z([3,'orderedCountChange'])
Z([1,'Song'])
Z([[7],[3,'orderedSongIdList']])
Z([[7],[3,'songList']])
Z([1,false])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z(z[11])
Z(z[14])
Z([3,'getOrderedSongListVersion'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_35=true;
var x=['./modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_35_1()
var oRG=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,oRG)
var cQG=_v()
_(r,cQG)
if(_oz(z,4,e,s,gg)){cQG.wxVkey=1
var lSG=_n('view')
_rz(z,lSG,'class',5,e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,6,e,s,gg)){aTG.wxVkey=1
}
var tUG=_mz(z,'songlist',['bindOrderedCountChange',7,'listType',1,'orderedSongIdList',2,'songs',3],[],e,s,gg)
_(lSG,tUG)
var eVG=_mz(z,'tms-overlay',['hideOnTap',11,'lockScroll',1,'show',2],[],e,s,gg)
var bWG=_n('orderedbtn-tip')
_rz(z,bWG,'orderedCount',14,e,s,gg)
_(eVG,bWG)
_(lSG,eVG)
aTG.wxXCkey=1
_(cQG,lSG)
}
else{cQG.wxVkey=2
var oXG=_n('network')
_rz(z,oXG,'showBtn',15,e,s,gg)
_(cQG,oXG)
}
var xYG=_n('orderedbtn')
_rz(z,xYG,'orderedCount',16,e,s,gg)
_(r,xYG)
var oZG=_n('orderlimitdialog')
_rz(z,oZG,'bind:updateVersion',17,e,s,gg)
_(r,oZG)
cQG.wxXCkey=1
cQG.wxXCkey=3
cQG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'] = [$gwx1_XC_35, './modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml'] = $gwx1_XC_35( './modules/aiquting/pages/ordersongdetail/ordersongdetail.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersongdetail/ordersongdetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersongdetail/ordersongdetail.js";define("modules/aiquting/pages/ordersongdetail/ordersongdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=i(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var o=i(require("../../logic/Controller")),a=i(require("../../utils/eventBus"));function i(e){return e&&e.__esModule?e:{default:e}}var s=getApp().tms,d=["none","offline","unknown"];Page({data:{navFixedHeight:s.rpxToPx(176),type:"",id:"",songList:[],network:!0,detailInfo:{},total:0,offset:0,orderedCount:0,orderedSongIdList:[],overlayIsShow:!1},curOrderedSongListVersion:"",onLoad:function(e){var t=this;console.log("detail options",e),a.default.subscribeOverlayStatus("detail",(function(e){t.setData({overlayIsShow:e})}));var o=e.listType,i=e.id;if(i){console.log("detail options",e);var s=this.options.orderedCount;this.setData({orderedCount:s,type:o,id:i}),this._getDetail(o,i),wx.onNetworkStatusChange((function(e){var o=e.networkType,a=void 0===o?"":o,i=e.isConnected,s=void 0===i||i,u=!d.includes(a)||s;t.setData({network:u}),u&&r(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.refreshData();case 2:case"end":return e.stop()}}),e)})))()})),this.getLocalCacheOrderedSongList()}},getLocalCacheOrderedSongList:function(){var e=wx.getStorageSync("ordersong.orderedSongs"),t=[];e.forEach((function(e){t.push(e.songId)})),this.setData({orderedSongIdList:t,orderedCount:t.length})},orderedCountChange:function(e){this.setData({orderedCount:e.detail}),a.default.startCountDown()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,r=void 0===n?0:n,o=t.navBarHeight,a=r+(void 0===o?0:o);this.setData({navFixedHeight:a})},onReachBottom:function(){var e=this;return r(n.default.mark((function t(){var r,o,a,i,s,d;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("onReachBottom"),r=e.data,o=r.type,a=r.id,i=r.offset,s=r.total,!((d=i+20)>=s)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:d}),e._getDetail(o,a,d);case 8:case"end":return t.stop()}}),t)})))()},onReady:function(){},onShow:function(){this.getOrderedSongList()},onHide:function(){},onUnload:function(){a.default.unsubscribeOverlayStatus("detail")},refreshData:function(){var e=this.data,t=e.type,n=e.id;this._getDetail(t,n)},_getDetail:function(e,t){var o=arguments,a=this;return r(n.default.mark((function r(){var i;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=o.length>2&&void 0!==o[2]?o[2]:0,wx.showLoading({title:"加载中..."}),"Singer"!==e){n.next=7;break}return n.next=5,a._getSingerInfo(t,i);case 5:n.next=10;break;case 7:if("SongList"!==e){n.next=10;break}return n.next=10,a._getSongListDetail(t,i);case 10:console.log("hideLoading"),wx.hideLoading();case 12:case"end":return n.stop()}}),r)})))()},_getSingerInfo:function(e){var a=arguments,i=this;return r(n.default.mark((function r(){var s,d,u,g,c,l,f,h,S,p,v;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=a.length>1&&void 0!==a[1]?a[1]:0,n.next=3,o.default.getSingerInfo({singerId:e,limit:20,offset:s});case 3:if(d=n.sent,console.log("_getSingerInfo",d),u=d.singerInfo,g=d.songs,c=d.total,i.setData({total:c}),u){n.next=9;break}return n.abrupt("return");case 9:0===s?(l=u.singerPic,f=u.singerName,h=u.songNum,S={pic:l,title:f,num:h},p=i._formarSongList(g),i.setData({detailInfo:S,songList:p})):(v=i._formarSongList(g),i.setData({songList:[].concat(t(i.data.songList),t(v))}));case 10:case"end":return n.stop()}}),r)})))()},_getSongListDetail:function(e){var a=arguments,i=this;return r(n.default.mark((function r(){var s,d,u,g,c,l,f,h,S,p,v;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=a.length>1&&void 0!==a[1]?a[1]:0,n.next=3,o.default.getSongListDetail({dissId:e,limit:20,offset:s});case 3:if(d=n.sent,console.log("_getSongListDetail",d),u=d.songListInfo,g=d.songs,c=d.total,i.setData({total:c}),u){n.next=9;break}return n.abrupt("return");case 9:0===s?(l=u.dissCover,f=u.dissTitle,h=u.songNum,S={pic:l,title:f,num:h},p=i._formarSongList(g),i.setData({detailInfo:S,songList:p})):(v=i._formarSongList(g),i.setData({songList:[].concat(t(i.data.songList),t(v))}));case 10:case"end":return n.stop()}}),r)})))()},_formarSongList:function(t){return t.map((function(t){return e({id:t.songId,title:t.songName,name:t.singerName,pic:t.albumPic},t)}))},getOrderedSongListVersion:function(e){var t=e.detail;console.log("detail getOrderedSongListVersion",t,"currentVersion = ",this.curOrderedSongListVersion);var n=t||{},r=n.orderedSongListVersion,o=n.leaseTime;wx.setStorageSync("ordersong.leaseTime",o),this.curOrderedSongListVersion&&this.curOrderedSongListVersion!==r&&this.getOrderedSongList()},getOrderedSongList:function(){var e=this;return r(n.default.mark((function t(){var r,a,i,s,d;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("detail getOrderedSongList"),t.next=3,o.default.getOrderedSongList();case 3:r=t.sent,a=r.orderedSongListVersion,r.carOrderedSongListVersion,i=r.songs,d=[],(s=void 0===i?[]:i).forEach((function(e){d.push(e.songId)})),e.setData({orderedSongList:s,orderedSongIdList:d,orderedCount:d.length}),e.curOrderedSongListVersion=a,wx.setStorageSync("ordersong.orderedSongs",s);case 13:case"end":return t.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"orderedCountChange",type:"bind:OrderedCountChange"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersongdetail/ordersongdetail.js'});require("modules/aiquting/pages/ordersongdetail/ordersongdetail.js");$gwx1_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_36 || [];
function gz$gwx1_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#7360EF'])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'position:fixed;z-index:1;'])
Z([3,'light'])
Z([[7],[3,'homeTitle']])
Z([3,'onReportPageTouch'])
Z([3,'ordersong-home'])
Z([3,'home-content'])
Z([3,'homeContent'])
Z([[7],[3,'network']])
Z([3,'groupScroll'])
Z([[7],[3,'navFixedHeight']])
Z([3,'top-song-list'])
Z([3,'topSongList'])
Z([3,'orderedCountChange'])
Z([[7],[3,'activeType']])
Z([[7],[3,'orderedSongIdList']])
Z([1,true])
Z([[7],[3,'topSongList']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'topSongList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([1,false])
Z(z[21])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z(z[25])
Z([3,'getOrderedSongListVersion'])
Z([3,'closeUserInfoSet'])
Z([3,'useDefaultUserInfo'])
Z([3,'./images/wecarflow.png'])
Z([[7],[3,'userInfoSetShow']])
Z([3,'设置你的头像昵称用于创建爱趣听账号'])
Z([3,'爱趣听'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_36=true;
var x=['./modules/aiquting/pages/ordersonghome/ordersonghome.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_36_1()
var c2G=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'style',2,'styleName',3,'title',4],[],e,s,gg)
_(r,c2G)
var h3G=_mz(z,'view',['bind:touchstart',6,'class',1],[],e,s,gg)
var o4G=_mz(z,'view',['class',8,'id',1],[],e,s,gg)
var o6G=_n('searchbtn')
_(o4G,o6G)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,10,e,s,gg)){c5G.wxVkey=1
var l7G=_mz(z,'tms-sticky',['bind:scroll',11,'offsetTop',1],[],e,s,gg)
_(c5G,l7G)
var a8G=_mz(z,'view',['class',13,'id',1],[],e,s,gg)
var e0G=_mz(z,'songlist',['bindOrderedCountChange',15,'listType',1,'orderedSongIdList',2,'showIndex',3,'songs',4],[],e,s,gg)
_(a8G,e0G)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,20,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(c5G,a8G)
}
else{c5G.wxVkey=2
var bAH=_n('network')
_rz(z,bAH,'showBtn',21,e,s,gg)
_(c5G,bAH)
}
c5G.wxXCkey=1
c5G.wxXCkey=3
c5G.wxXCkey=3
_(h3G,o4G)
var oBH=_mz(z,'tms-overlay',['hideOnTap',22,'lockScroll',1,'show',2],[],e,s,gg)
var xCH=_n('orderedbtn-tip')
_rz(z,xCH,'orderedCount',25,e,s,gg)
_(oBH,xCH)
_(h3G,oBH)
_(r,h3G)
var oDH=_n('orderedbtn')
_rz(z,oDH,'orderedCount',26,e,s,gg)
_(r,oDH)
var fEH=_n('orderlimitdialog')
_rz(z,fEH,'bind:updateVersion',27,e,s,gg)
_(r,fEH)
var cFH=_mz(z,'userinfoset',['bind:close',28,'bind:useDefaultUserInfo',1,'iconPath',2,'show',3,'text',4,'title',5],[],e,s,gg)
_(r,cFH)
var hGH=_n('protocol-modal')
_(r,hGH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersonghome/ordersonghome.wxml'] = [$gwx1_XC_36, './modules/aiquting/pages/ordersonghome/ordersonghome.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersonghome/ordersonghome.wxml'] = $gwx1_XC_36( './modules/aiquting/pages/ordersonghome/ordersonghome.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersonghome/ordersonghome";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersonghome/ordersonghome.js";define("modules/aiquting/pages/ordersonghome/ordersonghome.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=i(require("../../../../@babel/runtime/regenerator")),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),a=i(require("../../logic/Controller")),s=i(require("../../utils/eventBus"));function i(e){return e&&e.__esModule?e:{default:e}}var c=["none","offline","unknown"],u=getApp().tms,d=u.getReporter();Page({data:{homeTitle:"",cndPath:"https://moss.tai.qq.com/src/mycar/aiquting/images/ordersong/",navFixedHeight:u.rpxToPx(176),searchHistoryList:[],userInfoSetShow:!1,defaultUserInfo:null,isUseDefaultUserInfo:!1,topSongList:[],singers:[],activeGroupId:"0",topListGroups:[],topTypes:[],activeTopId:"62",loading:!1,songs:[],network:!0,activeType:"Song",topTypeScrollLeft:0,total:0,offset:0,overlayIsShow:!1,orderedSongIdList:[]},queryTimer:null,isUpLimit:!1,scrollLeft:0,titleWrapHeight:0,orderedSongTimeOutId:-1,curOrderedSongListVersion:"",onReady:function(){var e=this,t=wx.createSelectorQuery();t.select("#titleWrap").boundingClientRect(),t.selectViewport().scrollOffset(),t.exec((function(t){var r=n(t,1)[0];console.log("onReady titleWrap",t),e.titleWrapHeight=r.height}))},onLoad:function(e){var t=this;return o(r.default.mark((function o(){var n,a,i,c,u,d;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:s.default.subscribeOverlayStatus("home",(function(e){t.setData({overlayIsShow:e})})),n=e.wecarId,a=e.channelId,i=e.carUserId,c=e.protocolVersion,u=e.appVersionName,"orderedsong"!==e.from&&(d={wecarId:n,channelId:a,carUserId:i,protocolVersion:Number(c),appVersionName:u},console.log("ordersong baseParam",d),wx.setStorageSync("ordersong.baseParam",d)),t.initNetwork(),t.checkUserInfo(),t.getPageData();case 6:case"end":return r.stop()}}),o)})))()},onShow:function(){var e=this;return o(r.default.mark((function t(){var o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=wx.getStorageSync("ordersong.searchHistory")||[],e.getOrderedSongList(),e.setData({searchHistoryList:o,overlayIsShow:!1});case 3:case"end":return t.stop()}}),t)})))()},onUnload:function(){clearInterval(this.queryTimer),s.default.unsubscribeOverlayStatus("home")},onHide:function(){console.log("home onHide",this.queryTimer),clearInterval(this.queryTimer)},getOrderedSongList:function(){var e=this;return o(r.default.mark((function t(){var o,n,s,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),t.next=3,a.default.getOrderedSongList();case 3:o=t.sent,n=o.orderedSongListVersion,o.carOrderedSongListVersion,s=o.songs,c=[],(i=void 0===s?[]:s).forEach((function(e){c.push(e.songId)})),e.setData({orderedSongList:i,orderedSongIdList:c,orderedCount:c.length}),e.curOrderedSongListVersion=n,wx.setStorageSync("ordersong.orderedSongs",i);case 13:case"end":return t.stop()}}),t)})))()},orderedCountChange:function(e){this.setData({orderedCount:e.detail}),s.default.startCountDown()},asyncSetData:function(e){var t=this;return new Promise((function(r){return t.setData(e,r)}))},getOrderedSongListVersion:function(e){var t=e.detail;console.log("home getOrderedSongListVersion",t);var r=t||{},o=r.orderedSongListVersion,n=r.leaseTime;wx.setStorageSync("ordersong.leaseTime",n),this.curOrderedSongListVersion&&this.curOrderedSongListVersion!==o&&this.getOrderedSongList()},initNetwork:function(){var e=this;return o(r.default.mark((function t(){var n,a,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var n=t.networkType,a=void 0===n?"":n,s=t.isConnected,i=void 0===s||s,u=!c.includes(a)||i;e.setData({network:u}),u&&o(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getPageData();case 2:case"end":return t.stop()}}),t)})))()})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:n=t.sent,a=n.networkType,s=void 0===a?"":a,e.setData({network:"none"!==s});case 7:case"end":return t.stop()}}),t)})))()},getUserInfo:function(){var e=this;return o(r.default.mark((function t(){var o,n,s,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getUserInfo();case 2:o=t.sent,n=o.nickname,s=o.headImgUrl,i=wx.getStorageSync("ordersong.isUseDefaultUserInfo"),console.log("nickName",n),n&&"微信用户"!==n||i?(c={avatarUrl:s,nickName:n},wx.setStorageSync("ordersong.userInfo",c)):e.setData({userInfoSetShow:!0,defaultUserInfo:{nickName:n,avatarUrl:s}});case 8:case"end":return t.stop()}}),t)})))()},checkUserInfo:function(){console.log("checkUserInfo");var e=wx.getStorageSync("ordersong.userInfo");d.report2("report_checkUserInfo",e),e&&e.nickName||this.getUserInfo()},closeModal:function(){},closeUserInfoSet:function(e){var t=e.detail;this.setData({userInfoSetShow:!1}),wx.setStorageSync("ordersong.userInfo",t)},useDefaultUserInfo:function(){var e=this.data.defaultUserInfo;wx.setStorageSync("ordersong.userInfo",e),wx.setStorageSync("ordersong.isUseDefaultUserInfo",!0),this.setData({userInfoSetShow:!1})},navBarAttached:function(e){var t=e.detail,r=t.statusBarHeight,o=void 0===r?0:r,n=t.navBarHeight,a=o+(void 0===n?0:n);this.setData({navFixedHeight:a})},toSearchPage:function(e){var t=e.detail;wx.navigateTo({url:"/modules/aiquting/pages/ordersongsearch/ordersongsearch?keyword=".concat(t)})},toHotSingerPage:function(){wx.navigateTo({url:"/modules/aiquting/pages/ordersinger/ordersinger?orderedCount="+this.data.orderedCount})},formatSongList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic},e)}))},updateSongList:function(t){var n=arguments,a=this;return o(r.default.mark((function o(){var s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=n.length>1&&void 0!==n[1]?n[1]:0,i=a.formatSongList(t),0===s||(i=[].concat(e(a.data.topSongList),e(i))),a.setData({topSongList:i}),console.log("topSongList",i),r.next=6,a.asyncSetData({loading:!1});case 6:wx.hideLoading();case 7:case"end":return r.stop()}}),o)})))()},getPageData:function(){var e=this;return o(r.default.mark((function t(){var o,n,s,i,c,u;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中..."}),e.setData({loading:!0}),t.next=4,a.default.getOrderSongPage();case 4:o=t.sent,console.log("getPageData",o),n=o.singers,s=o.topListGroups,i=o.defaultTopListInfo,c=(null==i?void 0:i.songs)||[],u=e.formatSongList(c),e.setData({singers:n,topListGroups:s,topSongList:u,topTypes:(null==i?void 0:i.items)||[],loading:!1,activeGroupId:s.lenght?s[0].groupId:"0"}),wx.hideLoading();case 11:case"end":return t.stop()}}),t)})))()},getTopList:function(e){var t=this;return o(r.default.mark((function o(){var n,s,i,c,u;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,a.default.getTopList({groupId:e});case 2:n=r.sent,s=n.topListInfo,console.log("getTopList",s),i=s.items,c=s.songs,u=t.formatSongList(c),t.setData({topSongList:u,topTypes:i||[],activeTopId:i.length?i[0].topId:"62",loading:!1});case 8:case"end":return r.stop()}}),o)})))()},getTopListDetail:function(t){var n=arguments,s=this;return o(r.default.mark((function o(){var i,c,u,d,l;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=n.length>1&&void 0!==n[1]?n[1]:0,wx.showLoading({title:"加载中..."}),r.next=4,a.default.getTopListDetail({topId:t,offset:i,limit:50});case 4:c=r.sent,console.log("getTopListDetail",c),u=c.songInfos,d=c.total,l=s.formatSongList(u),s.setData({total:d,topSongList:i?[].concat(e(s.data.topSongList),e(l)):l}),wx.hideLoading();case 10:case"end":return r.stop()}}),o)})))()},goToSingerDetail:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,o=void 0===r?"":r;wx.navigateTo({url:"/modules/aiquting/pages/ordersongdetail/ordersongdetail?listType=Singer&id=".concat(o,"&orderedCount=").concat(this.data.orderedCount)})},changeGroup:function(e){var t=this;return o(r.default.mark((function o(){var n,a,s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.currentTarget||{},a=n.dataset,s=(void 0===a?{}:a).id,(i=void 0===s?"":s)===t.data.activeGroupId){r.next=7;break}return t.setData({activeGroupId:i,total:0,offset:0,topTypeScrollLeft:0}),r.next=6,t.getTopList(i);case 6:t.resetPageScroll();case 7:case"end":return r.stop()}}),o)})))()},changTop:function(e){var t=this;return o(r.default.mark((function o(){var n,a,s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.currentTarget||{},a=n.dataset,s=(void 0===a?{}:a).id,(i=void 0===s?"":s)===t.data.activeTopId){r.next=8;break}return t.setData({activeTopId:i,total:0,offset:0}),t.resetTopTypeScroll(i),r.next=7,t.getTopListDetail(i);case 7:t.resetPageScroll();case 8:case"end":return r.stop()}}),o)})))()},onReachBottom:function(){var e=this;return o(r.default.mark((function t(){var o,n,a,s,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("home onReachBottom"),o=e.data,n=o.activeTopId,a=o.offset,s=o.total,i=a+50,!(s&&i>=s)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:i}),e.getTopListDetail(n,i);case 8:case"end":return t.stop()}}),t)})))()},onTopTypeScroll:function(e){var t=e.detail,r=t.scrollLeft;t.scrollTop,t.scrollHeight,t.scrollWidth;console.log("onTopTypeScroll scroll",e.detail),this.scrollLeft=r},resetPageScroll:function(){var e=wx.createSelectorQuery();e.select("#titleWrap").boundingClientRect(),e.select("#searchbtn").boundingClientRect(),e.select("#hotSinger").boundingClientRect(),e.select("#singerList").boundingClientRect(),e.selectViewport().scrollOffset(),e.exec((function(e){var t=n(e,5),r=t[0],o=t[1],a=t[2],s=t[3],i=t[4],c=r.height+o.height+a.height+s.height;i.scrollTop>c&&wx.pageScrollTo({scrollTop:c+20,duration:20})}))},resetTopTypeScroll:function(e){var t=this,r=wx.createSelectorQuery(),o="#topType"+e;r.select("#topTypeWrap").boundingClientRect(),r.select(o).boundingClientRect(),r.exec((function(e){var r=n(e,2),o=r[0],a=r[1],s=a.left,i=a.width;if(s>o.width/2){var c=s-o.width/2+i/2;t.setData({topTypeScrollLeft:t.scrollLeft+c})}}))},groupScroll:function(e){var t=e.detail,r=(t.isFixed,t.scrollTop),o=this.data.homeTitle;r>=this.titleWrapHeight/2&&!o&&this.setData({homeTitle:"趣点歌"}),r<this.titleWrapHeight/2&&o&&this.setData({homeTitle:""})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"toHotSingerPage",type:"bind:tap"},{name:"goToSingerDetail",type:"catch:tap"},{name:"changeGroup",type:"catch:tap"},{name:"changTop",type:"catch:tap"},{name:"orderedCountChange",type:"bind:OrderedCountChange"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"},{name:"closeUserInfoSet",type:"bind:close"},{name:"useDefaultUserInfo",type:"bind:useDefaultUserInfo"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersonghome/ordersonghome.js'});require("modules/aiquting/pages/ordersonghome/ordersonghome.js");$gwx1_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_37 || [];
function gz$gwx1_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#7360EF'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'light'])
Z([3,''])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_37=true;
var x=['./modules/aiquting/pages/ordersongscan/ordersongscan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_37_1()
var cIH=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'styleName',2,'title',3],[],e,s,gg)
_(r,cIH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersongscan/ordersongscan.wxml'] = [$gwx1_XC_37, './modules/aiquting/pages/ordersongscan/ordersongscan.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersongscan/ordersongscan.wxml'] = $gwx1_XC_37( './modules/aiquting/pages/ordersongscan/ordersongscan.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersongscan/ordersongscan";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersongscan/ordersongscan.js";define("modules/aiquting/pages/ordersongscan/ordersongscan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onShareAppMessage:function(){return{title:""}},scanSode:function(){wx.scanCode({success:function(n){return wx.reLaunch({url:"/".concat(n.path)})}})},tmsAutoReport:!0,tmsReportEvents:[{name:"scanSode",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersongscan/ordersongscan.js'});require("modules/aiquting/pages/ordersongscan/ordersongscan.js");$gwx1_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_38 || [];
function gz$gwx1_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'home-wrap'])
Z([[7],[3,'inputValue']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[2,'!'],[[7],[3,'inputValue']]]])
Z([[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]])
Z([3,'searchKeyWord'])
Z([3,'border'])
Z([[7],[3,'searchHistoryList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[7],[3,'inputValue']]])
Z([[7],[3,'suggestList']])
Z([3,'index'])
Z([3,'chooseSuggest'])
Z([3,'suggest-item'])
Z([[7],[3,'item']])
Z([3,'hightlight'])
Z(z[6])
Z(z[17])
Z([[7],[3,'searchValue']])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z([3,'scrollBottom'])
Z([3,'search-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'orderedCountChange'])
Z(z[21])
Z([[7],[3,'activeType']])
Z([[7],[3,'orderedSongIdList']])
Z([[7],[3,'searchList']])
Z([1,false])
Z(z[34])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z(z[38])
Z([3,'getOrderedSongListVersion'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_38=true;
var x=['./modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_38_1()
var lKH=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,lKH)
var aLH=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,6,e,s,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(aLH,eNH)
if(_oz(z,7,e,s,gg)){eNH.wxVkey=1
var xQH=_v()
_(eNH,xQH)
if(_oz(z,8,e,s,gg)){xQH.wxVkey=1
}
var oRH=_mz(z,'searchhistory',['bind:chooseKeyWord',9,'border',1,'searchHistoryList',2],[],e,s,gg)
_(eNH,oRH)
xQH.wxXCkey=1
}
var bOH=_v()
_(aLH,bOH)
if(_oz(z,12,e,s,gg)){bOH.wxVkey=1
var fSH=_v()
_(bOH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_mz(z,'view',['catchtap',15,'class',1,'data-word',2],[],oVH,hUH,gg)
var aZH=_mz(z,'highlight',['class',18,'key',1,'text',2],[],oVH,hUH,gg)
_(lYH,aZH)
_(cWH,lYH)
return cWH
}
fSH.wxXCkey=4
_2z(z,13,cTH,e,s,gg,fSH,'item','index','index')
}
var oPH=_v()
_(aLH,oPH)
if(_oz(z,21,e,s,gg)){oPH.wxVkey=1
var t1H=_v()
_(oPH,t1H)
if(_oz(z,22,e,s,gg)){t1H.wxVkey=1
var e2H=_v()
_(t1H,e2H)
if(_oz(z,23,e,s,gg)){e2H.wxVkey=1
var b3H=_n('empty')
_rz(z,b3H,'tips',24,e,s,gg)
_(e2H,b3H)
}
else{e2H.wxVkey=2
var o4H=_mz(z,'scroll-view',['bindscrolltolower',25,'class',1,'scrollY',2],[],e,s,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,28,e,s,gg)){x5H.wxVkey=1
var o6H=_mz(z,'songlist',['bindOrderedCountChange',29,'keyWord',1,'listType',2,'orderedSongIdList',3,'songs',4],[],e,s,gg)
_(x5H,o6H)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
_(e2H,o4H)
}
e2H.wxXCkey=1
e2H.wxXCkey=3
e2H.wxXCkey=3
}
else{t1H.wxVkey=2
var f7H=_n('network')
_rz(z,f7H,'showBtn',34,e,s,gg)
_(t1H,f7H)
}
t1H.wxXCkey=1
t1H.wxXCkey=3
t1H.wxXCkey=3
}
var c8H=_mz(z,'tms-overlay',['hideOnTap',35,'lockScroll',1,'show',2],[],e,s,gg)
var h9H=_n('orderedbtn-tip')
_rz(z,h9H,'orderedCount',38,e,s,gg)
_(c8H,h9H)
_(aLH,c8H)
tMH.wxXCkey=1
eNH.wxXCkey=1
eNH.wxXCkey=3
bOH.wxXCkey=1
bOH.wxXCkey=3
oPH.wxXCkey=1
oPH.wxXCkey=3
_(r,aLH)
var o0H=_n('orderedbtn')
_rz(z,o0H,'orderedCount',39,e,s,gg)
_(r,o0H)
var cAI=_n('orderlimitdialog')
_rz(z,cAI,'bind:updateVersion',40,e,s,gg)
_(r,cAI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'] = [$gwx1_XC_38, './modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'] = $gwx1_XC_38( './modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersongsearch/ordersongsearch";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersongsearch/ordersongsearch.js";define("modules/aiquting/pages/ordersongsearch/ordersongsearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=o(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../logic/Controller")),s=o(require("../../utils/eventBus"));function o(e){return e&&e.__esModule?e:{default:e}}var i,c=["none","offline","unknown"],u=0,d=getApp().tms;Page({data:{navFixedHeight:d.rpxToPx(176),songList:[],singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,offset:0,pageSize:10,pageIndex:1,inputValue:"",network:!0,searchSingers:[],searchHistoryList:[],orderedCount:0,typeList:[{type:"Song",text:"歌曲"},{type:"SongList",text:"歌单"},{type:"Singer",text:"歌手"}],suggestList:[],activeType:"Song",hotSearchList:[],orderedSongIdList:[],orderedSongList:[],overlayIsShow:!1},curOrderedSongListVersion:"",songList:[],singers:[],songs:[],lastNetwork:"",asyncSetData:function(e){var t=this;return new Promise((function(r){return t.setData(e,r)}))},onLoad:function(e){var t=this;return n(r.default.mark((function a(){var o,i,u,d;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s.default.subscribeOverlayStatus("search",(function(e){t.setData({overlayIsShow:e})})),o=t.options.orderedCount,t.setData({orderedCount:o}),t.initSearchHistoryList(e),t.initInputValue(e),wx.onNetworkStatusChange((function(e){var a=e.networkType,s=void 0===a?"":a,o=e.isConnected,i=void 0===o||o,u=!c.includes(s)||i;t.setData({network:u}),u&&n(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getInitData();case 2:case"end":return e.stop()}}),e)})))(),t.lastNetwork=s})),a.next=8,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 8:i=a.sent,u=i.networkType,d=void 0===u?"":u,t.setData({network:"none"!==d}),t.getHotSearchList();case 13:case"end":return a.stop()}}),a)})))()},onShow:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.getLocalCacheOrderedSongList(),e.getOrderedSongList();case 2:case"end":return t.stop()}}),t)})))()},onUnload:function(){s.default.unsubscribeOverlayStatus("search")},getLocalCacheOrderedSongList:function(){var e=wx.getStorageSync("ordersong.orderedSongs"),t=[];e.forEach((function(e){t.push(e.songId)})),this.setData({orderedSongIdList:t,orderedCount:t.length})},initInputValue:function(e){var t=e.keyword;t&&(this.setData({searchValue:t,inputValue:t}),this._getSearchList(t))},orderedCountChange:function(e){this.setData({orderedCount:e.detail}),s.default.startCountDown()},initSearchHistoryList:function(e){var t=e.keyword,r=wx.getStorageSync("ordersong.searchHistory")||[];console.log("searchHistoryListCache",r),this.setData({searchHistoryList:r}),this.updateSearchHistory(t,r)},getInitData:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.searchValue){t.next=4;break}return t.next=4,e._getSearchList(e.data.searchValue);case 4:wx.hideLoading();case 5:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,r=t.statusBarHeight,n=void 0===r?0:r,a=t.navBarHeight,s=n+(void 0===a?0:a);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return n(r.default.mark((function n(){var a,s,o;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:a=e.detail,s=(void 0===a?{}:a).songList,o=void 0===s?[]:s,t.setData({songs:o});case 3:case"end":return r.stop()}}),n)})))()},searchConfirm:function(e){var t=e.detail.value,r=void 0===t?"":t;console.log("searchConfirm",r),this.setData({searchValue:r,offset:0}),this._getSearchList(r),r.trim()&&this.updateSearchHistory(r)},searchInput:function(e){var t=this;console.log("searchInput",e);var a=e.detail.value,s=void 0===a?"":a;this.setData({searchValue:"",inputValue:s});var o=(new Date).valueOf();0!==u&&o-u<300&&(clearTimeout(i),i=null),u=o,i=setTimeout((function(){n(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchSuggest(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),500)},getSearchSuggest:function(e){var t=this;return n(r.default.mark((function n(){var s;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e){r.next=2;break}return r.abrupt("return");case 2:return t.setData({suggestList:[]}),r.next=5,a.default.getSearchSuggest({w:e.trim()});case 5:s=r.sent,console.log("getSearchSuggest",s),t.setData({suggestList:s});case 8:case"end":return r.stop()}}),n)})))()},_getSearchList:function(e){var t=arguments,s=this;return n(r.default.mark((function n(){var o,i,c,u,d,l;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=t.length>1&&void 0!==t[1]?t[1]:0,i=s.data,c=i.activeType,u=i.pageSize,console.log("offset",o),0===o&&s.setData({loading:!0}),wx.showLoading({title:"加载中..."}),d={w:e.trim(),t:c},"Singer"===s.data.activeType&&(d.offset=o,d.limit=u),r.next=9,a.default.getSearchList(d);case 9:l=r.sent,console.log("_getSearchList",l),s.updateSearchList(l);case 12:case"end":return r.stop()}}),n)})))()},updateSearchList:function(a){var s=this;return n(r.default.mark((function n(){var o,i,c,u,d,l,g,h,f,p,S,v;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=a.songs,i=void 0===o?[]:o,c=a.songLists,u=void 0===c?[]:c,d=a.singers,l=void 0===d?[]:d,g=a.total,h=void 0===g?0:g,f=a.offset,p=void 0===f?0:f,S=s.data.activeType,v=[],"Song"===S?(s.songs=i,v=i.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic},e)}))):"Singer"===S?(s.singers=l,v=l.map((function(e){return t({id:e.singerId,title:e.singerName,num:e.songNum,pic:e.singerPic},e)}))):(s.songLists=u,v=u.map((function(e){return t({id:e.dissId,title:e.dissTitle,num:e.songNum,pic:e.dissCover},e)}))),s.setData({total:h}),"Singer"===S&&0!==p&&(v=[].concat(e(s.data.searchList),e(v))),r.next=8,s.asyncSetData({searchList:v});case 8:return r.next=10,s.asyncSetData({loading:!1});case 10:wx.hideLoading();case 11:case"end":return r.stop()}}),n)})))()},onReachBottom:function(){return n(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("onReachBottom");case 1:case"end":return e.stop()}}),e)})))()},reachBottomHandle:function(){var e=this;return n(r.default.mark((function t(){var n,a,s,o,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,a=n.offset,s=n.pageSize,o=n.total,n.network,i=n.searchValue,c=a+s,console.log("reachBottomHandle total",o),!(c>=o)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getSearchList(i,c);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({inputValue:"",total:0,offset:0,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,r=(void 0===t?{}:t).dataset.id,n=this.data.searchSingers.find((function(e){return r===e.id}))||{},a=n.name,s=void 0===a?"":a,o=n.imageUrl,i=void 0===o?"":o;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(r,"&title=").concat(s,"&singerUrl=").concat(i)})},searchKeyWord:function(e){var t=e.detail;this.setData({inputValue:t,searchValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},changeType:function(e){var t=this;return n(r.default.mark((function n(){var a;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:console.log("changeType",e),a=e.target.dataset.type,t.setData({activeType:a,offset:0,total:0}),t._getSearchList(t.data.searchValue);case 4:case"end":return r.stop()}}),n)})))()},chooseSuggest:function(e){var t=e.currentTarget.dataset.word;console.log("chooseSuggest word",t),this.setData({searchValue:t,inputValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},updateSearchHistory:function(t,r){if(t){var n=t.trim(),a=r||e(this.data.searchHistoryList),s=a.findIndex((function(e){return e===n}));s>-1?(a.splice(s,1),a.unshift(n)):(a=[t].concat(e(a))).length>5&&(a=a.splice(0,5)),console.log("updateSearchHistory",a),this.setData({searchHistoryList:a}),wx.setStorageSync("ordersong.searchHistory",a)}},scrollBottom:function(e){"Singer"===this.data.activeType?(console.log("scrollBottom",e),this.reachBottomHandle()):wx.showToast({icon:"none",title:"已经到底了",duration:1500})},getHotSearchList:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getHotsearch({});case 2:n=t.sent,console.log("hotSearchList",n),e.setData({hotSearchList:n.items||[]});case 5:case"end":return t.stop()}}),t)})))()},onHotSearch:function(e){var t=e.currentTarget.dataset.word;this.searchKeyWord({detail:t})},getOrderedSongListVersion:function(e){var t=e.detail;console.log("search getOrderedSongListVersion",t,"currentVersion = ",this.curOrderedSongListVersion);var r=t||{},n=r.orderedSongListVersion,a=r.leaseTime;wx.setStorageSync("ordersong.leaseTime",a),this.curOrderedSongListVersion&&this.curOrderedSongListVersion!==n&&this.getOrderedSongList()},getOrderedSongList:function(){var e=this;return n(r.default.mark((function t(){var n,s,o,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),t.next=3,a.default.getOrderedSongList();case 3:n=t.sent,s=n.orderedSongListVersion,n.carOrderedSongListVersion,o=n.songs,c=[],(i=void 0===o?[]:o).forEach((function(e){c.push(e.songId)})),e.setData({orderedSongList:i,orderedSongIdList:c,orderedCount:c.length}),e.curOrderedSongListVersion=s,wx.setStorageSync("ordersong.orderedSongs",i);case 13:case"end":return t.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"searchInput",type:"bind:input"},{name:"searchConfirm",type:"bind:confirm"},{name:"cancel",type:"catch:tap"},{name:"searchKeyWord",type:"bind:chooseKeyWord"},{name:"onHotSearch",type:"catch:tap"},{name:"chooseSuggest",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"scrollBottom",type:"bind:scrolltolower"},{name:"orderedCountChange",type:"bind:OrderedCountChange"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersongsearch/ordersongsearch.js'});require("modules/aiquting/pages/ordersongsearch/ordersongsearch.js");$gwx1_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_39 || [];
function gz$gwx1_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([[7],[3,'styleName']])
Z([[2,'?:'],[[7],[3,'isUp']],[1,'车主共创·国庆出游'],[1,'']])
Z([[2,'==='],[[7],[3,'pageType']],[1,'home']])
Z([3,'onReportPageTouch'])
Z([a,[3,'pick '],[[2,'?:'],[[7],[3,'isUp']],[1,'up'],[1,'']]])
Z([a,[3,'margin-top:-'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'pick-content'])
Z([3,'showSearch'])
Z([1,'pick'])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'songList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'暂无数据'])
Z([3,'reachBottomHandle'])
Z([3,'reachTopHandle'])
Z([3,'top-song-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'onPick'])
Z([3,'Song'])
Z([[7],[3,'songList']])
Z([1,false])
Z([[2,'!=='],[[7],[3,'pageType']],[1,'home']])
Z(z[20])
Z([3,'showDetail'])
Z([[7],[3,'pickedSongs']])
Z([a,[3,'padding-top:'],z[8][2],[3,'px;display:'],[[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,'search']],[1,'flex'],[1,'none']]])
Z([[2,'==='],[[7],[3,'pageType']],[1,'detail']])
Z(z[20])
Z([[7],[3,'detailId']])
Z([[7],[3,'detailType']])
Z(z[27])
Z([a,z[28][1],z[8][2],z[8][3]])
Z(z[24])
Z([3,'showPickList'])
Z([3,'doUpload'])
Z([[6],[[7],[3,'pickedSongs']],[3,'length']])
Z([3,'closeModal'])
Z([[7],[3,'maskClose']])
Z([[7],[3,'modalType']])
Z([[7],[3,'showModal']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'upload']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'cover']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'picked']])
Z([3,'modal-body'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'pickedSongs']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z(z[19])
Z([3,'onDelete'])
Z(z[18])
Z(z[21])
Z(z[27])
Z([[2,'==='],[[7],[3,'modalType']],[1,'expiration']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'noTai']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_39=true;
var x=['./modules/aiquting/pages/pick/pick.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_39_1()
var bGI=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'styleName',2,'title',3],[],e,s,gg)
_(r,bGI)
var lCI=_v()
_(r,lCI)
if(_oz(z,5,e,s,gg)){lCI.wxVkey=1
var oHI=_mz(z,'view',['bind:touchstart',6,'class',1,'style',2],[],e,s,gg)
var xII=_n('view')
_rz(z,xII,'class',9,e,s,gg)
var fKI=_mz(z,'searchbtn',['bind:searchClick',10,'searchType',1],[],e,s,gg)
_(xII,fKI)
var oJI=_v()
_(xII,oJI)
if(_oz(z,12,e,s,gg)){oJI.wxVkey=1
var cLI=_v()
_(oJI,cLI)
if(_oz(z,13,e,s,gg)){cLI.wxVkey=1
var hMI=_n('empty')
_rz(z,hMI,'tips',14,e,s,gg)
_(cLI,hMI)
}
else{cLI.wxVkey=2
var oNI=_mz(z,'scroll-view',['bindscrolltolower',15,'bindscrolltoupper',1,'class',2,'scrollY',3],[],e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,19,e,s,gg)){cOI.wxVkey=1
var oPI=_mz(z,'songlist',['bind:listItemClick',20,'listType',1,'songs',2],[],e,s,gg)
_(cOI,oPI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
_(cLI,oNI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
cLI.wxXCkey=3
}
else{oJI.wxVkey=2
var lQI=_n('network')
_rz(z,lQI,'showBtn',23,e,s,gg)
_(oJI,lQI)
}
oJI.wxXCkey=1
oJI.wxXCkey=3
oJI.wxXCkey=3
_(oHI,xII)
_(lCI,oHI)
}
var aDI=_v()
_(r,aDI)
if(_oz(z,24,e,s,gg)){aDI.wxVkey=1
var aRI=_mz(z,'picksearch',['bind:onSearchPick',25,'bind:toDetail',1,'pickedSongs',2,'style',3],[],e,s,gg)
_(aDI,aRI)
}
var tEI=_v()
_(r,tEI)
if(_oz(z,29,e,s,gg)){tEI.wxVkey=1
var tSI=_mz(z,'picksongdetail',['bind:onDetailPick',30,'detailId',1,'detailType',2,'pickedSongs',3,'style',4],[],e,s,gg)
_(tEI,tSI)
}
var eFI=_v()
_(r,eFI)
if(_oz(z,35,e,s,gg)){eFI.wxVkey=1
}
var eTI=_mz(z,'pickupload',['bind:showPickList',36,'bind:upload',1,'pickTotal',2],[],e,s,gg)
_(r,eTI)
var bUI=_mz(z,'custom-modal',['bindclose',39,'maskClose',1,'modalType',2,'showModal',3],[],e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,43,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,44,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(bUI,oXI)
if(_oz(z,45,e,s,gg)){oXI.wxVkey=1
var h1I=_n('view')
_rz(z,h1I,'class',46,e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,47,e,s,gg)){o2I.wxVkey=1
var c3I=_n('empty')
_rz(z,c3I,'tips',48,e,s,gg)
_(o2I,c3I)
}
else{o2I.wxVkey=2
var o4I=_v()
_(o2I,o4I)
if(_oz(z,49,e,s,gg)){o4I.wxVkey=1
var l5I=_mz(z,'songlist',['bind:listItemClick',50,'isPicked',1,'listType',2,'songs',3],[],e,s,gg)
_(o4I,l5I)
}
o4I.wxXCkey=1
o4I.wxXCkey=3
}
o2I.wxXCkey=1
o2I.wxXCkey=3
o2I.wxXCkey=3
_(oXI,h1I)
}
var fYI=_v()
_(bUI,fYI)
if(_oz(z,54,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(bUI,cZI)
if(_oz(z,55,e,s,gg)){cZI.wxVkey=1
}
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
oXI.wxXCkey=3
fYI.wxXCkey=1
cZI.wxXCkey=1
_(r,bUI)
lCI.wxXCkey=1
lCI.wxXCkey=3
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
tEI.wxXCkey=3
eFI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/pick/pick.wxml'] = [$gwx1_XC_39, './modules/aiquting/pages/pick/pick.wxml'];else __wxAppCode__['modules/aiquting/pages/pick/pick.wxml'] = $gwx1_XC_39( './modules/aiquting/pages/pick/pick.wxml' );
	;__wxRoute = "modules/aiquting/pages/pick/pick";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/pick/pick.js";define("modules/aiquting/pages/pick/pick.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),a=i(require("../../../../@babel/runtime/regenerator")),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../logic/Controller")),s=i(require("../../../car/logic/Controller"));function i(e){return e&&e.__esModule?e:{default:e}}var c=["none","offline"],u=getApp().tms,l=u.getLogManager(),d=u.getRealtimeLogManager();function p(){var e;(e=console).log.apply(e,arguments),l.log.apply(l,arguments),d.info.apply(d,arguments)}Page({data:{cndPath:"https://moss.tai.qq.com/src/mycar/aiquting/images/ordersong/",navFixedHeight:u.rpxToPx(176),styleName:"light",searchHistoryList:[],userInfoSetShow:!1,defaultUserInfo:null,isUseDefaultUserInfo:!1,loading:!1,activeType:"recTop",isUp:!1,curScrollTop:0,showModal:!1,modalType:"",isSearch:!1,pageType:"home",total:0,offset:0,pageSize:50,network:!0,visible:!0,maskClose:!1,options:{},taiCars:[],cars:[],isShowNoMoreTips:!1,isReachBottom:!1,groups:[{groupType:"recTop",groupName:"推荐"},{groupType:"userCollect",groupName:"收藏"}],songList:[],pickedSongs:[]},isUpLimit:!1,lastNetwork:"",dissId:"",cover:!1,onLoad:function(e){var t=this;return o(a.default.mark((function n(){return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.checkExpiration(),t.setData({options:e}),t.initNetWork(),n.next=5,t.initData(e);case 5:case"end":return n.stop()}}),n)})))()},onShow:function(){return o(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},onUnload:function(){},onHide:function(){},asyncSetData:function(e){var t=this;return new Promise((function(n){return t.setData(e,n)}))},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,a=void 0===n?0:n,o=t.navBarHeight,r=a+(void 0===o?0:o);this.setData({navFixedHeight:r})},checkExpiration:function(){var e=this;return o(a.default.mark((function t(){var n,o,r,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=wx.getStorageSync("pickExpiration")){t.next=7;break}return t.next=4,u.getConfig("/mycar/index/mark/etc");case 4:o=t.sent,n=o.pickExpiration||"2023-09-26 00:00:00",console.log("pick-getConfig",n);case 7:console.log("pick-checkExpiration",n),r=(new Date).getTime(),s=new Date(n).getTime(),p("checkExpiration: currentTime,endTime",r,s),r>s&&e.openModal("expiration");case 12:case"end":return t.stop()}}),t)})))()},initData:function(e){var t=this;return o(a.default.mark((function n(){var o,r;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=wx.getStorageSync("currentCar"),console.log("currentCar",o),o){n.next=9;break}return n.next=5,t.getCurrentCar();case 5:if(o=n.sent){n.next=9;break}return t.openModal("noTai"),n.abrupt("return");case 9:return r=wx.getStorageSync("pickedSongs")||[],t.setData({pickedSongs:r,loading:!0}),wx.showLoading({title:"加载中..."}),n.next=14,t.initBaseParam(e,o);case 14:t._getSongs();case 15:case"end":return n.stop()}}),n)})))()},getCurrentCar:function(){var e=this;return o(a.default.mark((function o(){var r,i,c,u;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,s.default.getCars();case 2:if(a.t0=a.sent,a.t0){a.next=5;break}a.t0=[];case 5:return r=a.t0,i=r.filter((function(e){return"720000"!==e.channel})).map((function(e){var t=e.wecarId,n=void 0===t?"":t;return s.default.queryWecarFlowAppVer(n)}))||[],a.next=9,Promise.all(i);case 9:if(a.t1=a.sent,a.t1){a.next=12;break}a.t1=[];case 12:return c=(c=(c=a.t1).filter((function(e){return e.appVerInfoList.length}))||[]).map((function(e){var a=e.appVerInfoList,o=void 0===a?[]:a,s=n(o,1)[0].wecarId,i=void 0===s?"":s,c=o.find((function(e){return"com.tencent.wecarflow"===e.packageName})),u=r.find((function(e){return e.wecarId===i}))||{};return t(t({},u),{},{appVerInfoList:o,wecarflowAppVer:c.appVer})})),e.setData({taiCars:c,cars:r}),u=c.find((function(e){return!!e.wecarflowAppVer}))||c[0]||r[0],a.abrupt("return",u);case 18:case"end":return a.stop()}}),o)})))()},initBaseParam:function(e,t){return o(a.default.mark((function n(){var o,s,i,c,u,l,d,p;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=e.wecarId,s=e.channelId,i=e.protocolVersion,c=e.appVer,u={wecarId:o||t.wecarId,channelId:s||t.channel,protocolVersion:i||100,appVersionName:c||t.wecarflowAppVer||"3.1.3.0"},l=wx.getStorageSync("userInfo")){n.next=7;break}u.carUserId=l.uid,n.next=12;break;case 7:return n.next=9,r.default.getUserInfo();case 9:d=n.sent,p=d.userId,u.carUserId=p;case 12:console.log("ordersong baseParam",u),wx.setStorageSync("ordersong.baseParam",u);case 14:case"end":return n.stop()}}),n)})))()},initNetWork:function(){var e=this;return o(a.default.mark((function t(){var n,r,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var n=t.networkType,r=void 0===n?"":n,s=t.isConnected,i=void 0===s||s,u=!c.includes(r)||i;e.setData({network:u}),u&&o(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e._getSongs();case 2:case"end":return t.stop()}}),t)})))(),e.lastNetwork=r})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:n=t.sent,r=n.networkType,s=void 0===r?"":r,e.setData({network:"none"!==s});case 7:case"end":return t.stop()}}),t)})))()},getCurrentCarTaiStatus:function(e){var t=this.data,n=t.taiCars,a=void 0===n?[]:n,o=t.cars,r=void 0===o?[]:o,s=e.wecarId,i=r.length?r[0].wecarId:"",c=s||u.getCarManager().getCarInfo().wecarId||i;return a.some((function(e){return e.wecarId===c}))},_getSongs:function(){var e=arguments,t=this;return o(a.default.mark((function n(){var o,s,i,c,u,l,d;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=e.length>0&&void 0!==e[0]?e[0]:0,s=t.data,i=s.activeType,c=s.pageSize,console.log("offset,activeType",o,i),0===o&&(t.setData({loading:!0,isReachBottom:!1}),t.dissId=""),wx.showLoading({title:"加载中..."}),u={offset:o,limit:c},l={},n.prev=7,"recTop"!==i){n.next=15;break}return n.next=11,r.default.getrectopsongs(u);case 11:p("_getSongs getrectopsongs",l=n.sent),n.next=20;break;case 15:return u.dissId=t.dissId,n.next=18,r.default.getusercollectsongs(u);case 18:l=n.sent,console.log("getusercollectsongs",l);case 20:t.updateSearchList(l),n.next=31;break;case 23:return n.prev=23,n.t0=n.catch(7),wx.hideLoading(),p("_getSongs error",n.t0),d=n.t0.errCode,n.t0.errMsg,11003===d?wx.showToast({icon:"none",title:"未找到绑定的QQ音乐账号,请检查绑定状态",duration:3e3}):11010===d&&wx.showToast({icon:"none",title:"服务绑定过期",duration:3e3}),n.next=31,t.asyncSetData({songList:[],total:0,offset:0,loading:!1});case 31:case"end":return n.stop()}}),n,null,[[7,23]])})))()},updateSearchList:function(n){var r=this;return o(a.default.mark((function o(){var s,i,c,u,l,d,p,f,g,h,w,m;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=n.total,i=void 0===s?0:s,c=n.offset,u=void 0===c?0:c,l=n.dissId,d=n.songInfos||[],p=r.data,f=p.pickedSongs,g=p.activeType,h=f.map((function(e){return e.songId})),w=[],w=d.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic,isPick:h.includes(e.songId)},e)})),r.setData({total:i}),l&&(r.dissId=l),0!==u&&(w=[].concat(e(r.data.songList),e(w))),m=w.length>=i&&i,a.next=12,r.asyncSetData({songList:w,isShowNoMoreTips:m});case 12:return console.log("isShowNoMoreTips",m),a.next=15,r.asyncSetData({loading:!1});case 15:wx.hideLoading(),console.log("updateSearchList searchList",w),"userCollect"!==g||n&&n.songInfos&&0!==n.songInfos.length||wx.showToast({icon:"none",title:"您还没有收藏歌曲哦",duration:3e3});case 18:case"end":return a.stop()}}),o)})))()},doUpload:function(e){var t=this;return o(a.default.mark((function n(){var o,s,i,c;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=t.data.pickedSongs,s=e.currentTarget.dataset.type,i=o.map((function(e){return e.songId})),wx.showLoading({title:"上传中"}),n.prev=4,n.next=7,r.default.uploaduserpicksongs({songIds:i,cover:"cover"===s});case 7:c=n.sent,console.log("uploaduserpicksongs",c),wx.hideLoading(),t.removePickedSongs(),t.openModal("upload"),n.next=20;break;case 14:n.prev=14,n.t0=n.catch(4),p("doUpload error",n.t0),wx.hideLoading(),36001===n.t0.errCode?t.openModal("cover"):wx.showToast({title:"上传失败",duration:3e3});case 20:case"end":return n.stop()}}),n,null,[[4,14]])})))()},removePickedSongs:function(){var e=this.data.songList;e.map((function(e){e.isPick=!1})),this.setData({pickedSongs:[],songList:e}),wx.setStorageSync("pickedSongs",[])},generate:function(){var e=this;return o(a.default.mark((function t(){var n,o;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.default.generateselfsonglist();case 3:n=t.sent,console.log("generate",n),wx.showToast({icon:"none",title:"导入成功",duration:2e3}),e.closeModal(),t.next=16;break;case 9:t.prev=9,t.t0=t.catch(0),p("generate error",t.t0),11003===(o=t.t0.errCode)&&wx.showToast({icon:"none",title:"未找到绑定的QQ音乐账号,请检查绑定状态",duration:3e3}),11010===o&&wx.showToast({icon:"none",title:"服务绑定过期",duration:3e3}),e.closeModal();case 16:case"end":return t.stop()}}),t,null,[[0,9]])})))()},onReachBottom:function(){console.log("onReachBottom"),"home"===this.data.pageType&&this.setData({isUp:!0})},onSongClisk:function(e){e.detail.isPick&&this.onDelete()},onPick:function(t){var n=t.detail,a=n.isPick,o=this.data,r=o.songList,s=o.pickedSongs;if(!a)if(s.length>=20)wx.showToast({title:"最多只能选择20首歌曲哦",icon:"none",duration:2e3});else{n.isPick=!0,r.map((function(e){e.songId===n.songId&&(e.isPick=!0)}));var i=[].concat(e(s),[n]);this.setData({pickedSongs:i,songList:r}),wx.setStorageSync("pickedSongs",i),console.log("~~~pickhome newPickedSongs",i)}},onDelete:function(e){var t=e.detail,n=this.data,a=n.songList,o=n.pickedSongs;a.map((function(e){e.songId===t.songId&&(e.isPick=!1)}));var r=o.filter((function(e){return e.songId!==t.songId}));console.log("~~~pickhome onDelete: songList",a),console.log("~~~pickhome onDelete",r),this.setData({pickedSongs:r,songList:a}),wx.setStorageSync("pickedSongs",r)},onPageScroll:function(e){if("home"===this.data.pageType){var t=e.scrollTop,n=this.data,a=(n.navFixedHeight,n.curScrollTop),o=n.isUp;t<a&&o&&this.setData({isUp:!1}),this.setData({curScrollTop:t})}},closeModal:function(){this.setData({showModal:!1,visible:!0})},openModal:function(e){var t="picked"===e;console.log("maskClose",t),this.setData({showModal:!0,visible:!1,modalType:e,maskClose:t})},showPickList:function(){this.openModal("picked")},showSearch:function(){console.log("showSearch"),this.setData({pageType:"search"}),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#000000"})},goBack:function(){console.log("goBack"),"detail"===this.data.pageType?this.setData({pageType:"search"}):(this.setData({pageType:"home",isUp:!1}),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#ffffff"}))},showDetail:function(e){console.log("showDetail",e);var t=e.detail,n=t.id,a=t.listType;this.setData({pageType:"detail",detailType:a,detailId:n})},showHome:function(){console.log("showHome"),this.setData({pageType:"home"}),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#ffffff"})},reachTopHandle:function(){this.setData({visible:!0})},reachBottomHandle:function(){var e=this;return o(a.default.mark((function t(){var n,o,r,s,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,o=n.offset,r=n.pageSize,s=n.total,n.network,n.searchValue,i=o+r,console.log("reachBottomHandle total,newOffset",s,i),!(i>=s)){t.next=7;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),e.setData({isReachBottom:!0}),t.abrupt("return");case 7:e.setData({offset:i}),e._getSongs(i);case 9:case"end":return t.stop()}}),t)})))()},changeType:function(e){var t=this;return o(a.default.mark((function n(){var o;return a.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:console.log("changeType",e),o=e.currentTarget.dataset.type,t.setData({activeType:o,offset:0,total:0}),t._getSongs(0);case 4:case"end":return n.stop()}}),n)})))()},exitMiniProgram:function(){wx.navigateBackMiniProgram({extraData:{foo:"bar"},success:function(e){console.log("navigateBackMiniProgram success",e)}})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"showSearch",type:"bind:searchClick"},{name:"changeType",type:"bind:tap"},{name:"reachTopHandle",type:"bind:scrolltoupper"},{name:"reachBottomHandle",type:"bind:scrolltolower"},{name:"onPick",type:"bind:listItemClick"},{name:"showDetail",type:"bind:toDetail"},{name:"goBack",type:"bind:tap"},{name:"showPickList",type:"bind:showPickList"},{name:"doUpload",type:"bind:upload"},{name:"closeModal",type:"bind:close"},{name:"generate",type:"catch:tap"},{name:"onDelete",type:"bind:listItemClick"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/pick/pick.js'});require("modules/aiquting/pages/pick/pick.js");$gwx1_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_40 || [];
function gz$gwx1_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'home-wrap'])
Z([[7],[3,'inputValue']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[2,'!'],[[7],[3,'inputValue']]]])
Z([3,'searchKeyWord'])
Z([3,'border'])
Z([[7],[3,'searchHistoryList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[7],[3,'inputValue']]])
Z([[7],[3,'suggestList']])
Z([3,'index'])
Z([3,'chooseSuggest'])
Z([3,'suggest-item'])
Z([[7],[3,'item']])
Z(z[6])
Z(z[16])
Z([[7],[3,'searchValue']])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z([3,'scrollBottom'])
Z([3,'search-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'onPick'])
Z(z[19])
Z([[7],[3,'activeType']])
Z([[7],[3,'searchList']])
Z([1,false])
Z([3,'showPickList'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_40=true;
var x=['./modules/aiquting/pages/picksearch/picksearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_40_1()
var t7I=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,t7I)
var e8I=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,6,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(e8I,o0I)
if(_oz(z,7,e,s,gg)){o0I.wxVkey=1
var fCJ=_mz(z,'searchhistory',['bind:chooseKeyWord',8,'border',1,'searchHistoryList',2],[],e,s,gg)
_(o0I,fCJ)
}
var xAJ=_v()
_(e8I,xAJ)
if(_oz(z,11,e,s,gg)){xAJ.wxVkey=1
var cDJ=_v()
_(xAJ,cDJ)
var hEJ=function(cGJ,oFJ,oHJ,gg){
var aJJ=_mz(z,'view',['catchtap',14,'class',1,'data-word',2],[],cGJ,oFJ,gg)
var tKJ=_mz(z,'highlight',['key',17,'text',1],[],cGJ,oFJ,gg)
_(aJJ,tKJ)
_(oHJ,aJJ)
return oHJ
}
cDJ.wxXCkey=4
_2z(z,12,hEJ,e,s,gg,cDJ,'item','index','index')
}
var oBJ=_v()
_(e8I,oBJ)
if(_oz(z,19,e,s,gg)){oBJ.wxVkey=1
var eLJ=_v()
_(oBJ,eLJ)
if(_oz(z,20,e,s,gg)){eLJ.wxVkey=1
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,21,e,s,gg)){bMJ.wxVkey=1
var oNJ=_n('empty')
_rz(z,oNJ,'tips',22,e,s,gg)
_(bMJ,oNJ)
}
else{bMJ.wxVkey=2
var xOJ=_mz(z,'scroll-view',['bindscrolltolower',23,'class',1,'scrollY',2],[],e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,26,e,s,gg)){oPJ.wxVkey=1
var fQJ=_mz(z,'songlist',['bind:listItemClick',27,'keyWord',1,'listType',2,'songs',3],[],e,s,gg)
_(oPJ,fQJ)
}
oPJ.wxXCkey=1
oPJ.wxXCkey=3
_(bMJ,xOJ)
}
bMJ.wxXCkey=1
bMJ.wxXCkey=3
bMJ.wxXCkey=3
}
else{eLJ.wxVkey=2
var cRJ=_n('network')
_rz(z,cRJ,'showBtn',31,e,s,gg)
_(eLJ,cRJ)
}
eLJ.wxXCkey=1
eLJ.wxXCkey=3
eLJ.wxXCkey=3
}
b9I.wxXCkey=1
o0I.wxXCkey=1
o0I.wxXCkey=3
xAJ.wxXCkey=1
xAJ.wxXCkey=3
oBJ.wxXCkey=1
oBJ.wxXCkey=3
_(r,e8I)
var hSJ=_n('pickupload')
_rz(z,hSJ,'bind:showPickList',32,e,s,gg)
_(r,hSJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/picksearch/picksearch.wxml'] = [$gwx1_XC_40, './modules/aiquting/pages/picksearch/picksearch.wxml'];else __wxAppCode__['modules/aiquting/pages/picksearch/picksearch.wxml'] = $gwx1_XC_40( './modules/aiquting/pages/picksearch/picksearch.wxml' );
	;__wxRoute = "modules/aiquting/pages/picksearch/picksearch";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/picksearch/picksearch.js";define("modules/aiquting/pages/picksearch/picksearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var a=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var i,o=["none","offline","unknown"],c=0,u=getApp().tms;Page({data:{navFixedHeight:u.rpxToPx(176),songList:[],singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,offset:0,pageSize:10,pageIndex:1,inputValue:"",network:!0,searchSingers:[],searchHistoryList:[],typeList:[{type:"Song",text:"歌曲"},{type:"SongList",text:"歌单"},{type:"Singer",text:"歌手"}],suggestList:[],activeType:"Song"},songList:[],singers:[],songs:[],lastNetwork:"",asyncSetData:function(e){var t=this;return new Promise((function(a){return t.setData(e,a)}))},onLoad:function(e){var t=this;return n(a.default.mark((function r(){var s,i,c;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return t.initSearchHistoryList(e),t.initInputValue(e),wx.onNetworkStatusChange((function(e){var r=e.networkType,s=void 0===r?"":r,i=e.isConnected,c=void 0===i||i,u=!o.includes(s)||c;t.setData({network:u}),u&&n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getInitData();case 2:case"end":return e.stop()}}),e)})))(),t.lastNetwork=s})),r.next=5,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 5:s=r.sent,i=s.networkType,c=void 0===i?"":i,t.setData({network:"none"!==c});case 9:case"end":return r.stop()}}),r)})))()},initInputValue:function(e){var t=e.keyword;t&&(this.setData({searchValue:t,inputValue:t}),this._getSearchList(t))},initSearchHistoryList:function(e){var t=e.keyword,a=wx.getStorageSync("ordersong.searchHistory")||[];console.log("searchHistoryListCache",a),this.setData({searchHistoryList:a}),this.updateSearchHistory(t,a)},getInitData:function(){var e=this;return n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.searchValue){t.next=4;break}return t.next=4,e._getSearchList(e.data.searchValue);case 4:wx.hideLoading();case 5:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return n(a.default.mark((function n(){var r,s,i;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.detail,s=(void 0===r?{}:r).songList,i=void 0===s?[]:s,t.setData({songs:i});case 3:case"end":return a.stop()}}),n)})))()},searchConfirm:function(e){var t=e.detail.value,a=void 0===t?"":t;console.log("searchConfirm",a),this.setData({searchValue:a,offset:0}),this._getSearchList(a),a.trim()&&this.updateSearchHistory(a)},searchInput:function(e){var t=this;console.log("searchInput",e);var r=e.detail.value,s=void 0===r?"":r;this.setData({searchValue:"",inputValue:s});var o=(new Date).valueOf();0!==c&&o-c<300&&(clearTimeout(i),i=null),c=o,i=setTimeout((function(){n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchSuggest(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),500)},getSearchSuggest:function(e){var t=this;return n(a.default.mark((function n(){var s;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=2;break}return a.abrupt("return");case 2:return t.setData({suggestList:[]}),a.next=5,r.default.getSearchSuggest({w:e.trim()});case 5:s=a.sent,console.log("getSearchSuggest",s),t.setData({suggestList:s});case 8:case"end":return a.stop()}}),n)})))()},_getSearchList:function(e){var t=arguments,s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.length>1&&void 0!==t[1]?t[1]:0,o=s.data,c=o.activeType,u=o.pageSize,console.log("offset",i),0===i&&s.setData({loading:!0}),wx.showLoading({title:"加载中..."}),l={w:e.trim(),t:c},"Singer"===s.data.activeType&&(l.offset=i,l.limit=u),a.next=9,r.default.getSearchList(l);case 9:d=a.sent,console.log("_getSearchList",d),s.updateSearchList(d);case 12:case"end":return a.stop()}}),n)})))()},updateSearchList:function(r){var s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d,h,g,f,p,v,m;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=r.songs,o=void 0===i?[]:i,c=r.songLists,u=void 0===c?[]:c,l=r.singers,d=void 0===l?[]:l,h=r.total,g=void 0===h?0:h,f=r.offset,p=void 0===f?0:f,v=s.data.activeType,m=[],"Song"===v?(s.songs=o,m=o.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic},e)}))):"Singer"===v?(s.singers=d,m=d.map((function(e){return t({id:e.singerId,title:e.singerName,num:e.songNum,pic:e.singerPic},e)}))):(s.songLists=u,m=u.map((function(e){return t({id:e.dissId,title:e.dissTitle,num:e.songNum,pic:e.dissCover},e)}))),s.setData({total:g}),"Singer"===v&&0!==p&&(m=[].concat(e(s.data.searchList),e(m))),a.next=8,s.asyncSetData({searchList:m});case 8:return a.next=10,s.asyncSetData({loading:!1});case 10:wx.hideLoading();case 11:case"end":return a.stop()}}),n)})))()},onReachBottom:function(){return n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("onReachBottom");case 1:case"end":return e.stop()}}),e)})))()},reachBottomHandle:function(){var e=this;return n(a.default.mark((function t(){var n,r,s,i,o,c;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,r=n.offset,s=n.pageSize,i=n.total,n.network,o=n.searchValue,c=r+s,console.log("reachBottomHandle total",i),!(c>=i)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getSearchList(o,c);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({inputValue:"",total:0,offset:0,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset.id,n=this.data.searchSingers.find((function(e){return a===e.id}))||{},r=n.name,s=void 0===r?"":r,i=n.imageUrl,o=void 0===i?"":i;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(a,"&title=").concat(s,"&singerUrl=").concat(o)})},searchKeyWord:function(e){var t=e.detail;this.setData({inputValue:t,searchValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},changeType:function(e){var t=this;return n(a.default.mark((function n(){var r;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:console.log("changeType",e),r=e.target.dataset.type,t.setData({activeType:r,offset:0,total:0}),t._getSearchList(t.data.searchValue);case 4:case"end":return a.stop()}}),n)})))()},chooseSuggest:function(e){var t=e.currentTarget.dataset.word;console.log("chooseSuggest word",t),this.setData({searchValue:t,inputValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},updateSearchHistory:function(t,a){if(t){var n=t.trim(),r=a||e(this.data.searchHistoryList),s=r.findIndex((function(e){return e===n}));s>-1?(r.splice(s,1),r.unshift(n)):(r=[t].concat(e(r))).length>5&&(r=r.splice(0,5)),console.log("updateSearchHistory",r),this.setData({searchHistoryList:r}),wx.setStorageSync("ordersong.searchHistory",r)}},scrollBottom:function(e){"Singer"===this.data.activeType&&(console.log("scrollBottom",e),this.reachBottomHandle())},onPick:function(e){console.log("~~~onPick",e);var t=e.detail,a=t.id;t.index;console.log("~~~onPic: id",a)},showPickList:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"searchInput",type:"bind:input"},{name:"searchConfirm",type:"bind:confirm"},{name:"cancel",type:"catch:tap"},{name:"searchKeyWord",type:"bind:chooseKeyWord"},{name:"chooseSuggest",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"scrollBottom",type:"bind:scrolltolower"},{name:"onPick",type:"bind:listItemClick"},{name:"showPickList",type:"bind:showPickList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/picksearch/picksearch.js'});require("modules/aiquting/pages/picksearch/picksearch.js");$gwx1_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_41 || [];
function gz$gwx1_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'#fff'])
Z([3,'light'])
Z([3,'充值记录'])
Z([3,'onReportPageTouch'])
Z([3,'rechargelist-wrap'])
Z([[2,'==='],[[6],[[7],[3,'recordList']],[3,'length']],[1,0]])
Z([[7],[3,'recordList']])
Z([3,'orderId'])
Z([3,'card'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'contractStatus']]],[1,'padding-bottom: 32rpx;']])
Z([3,'detail'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'packageType']],[1,1]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'packageType']],[1,1]],[[2,'!'],[[6],[[7],[3,'item']],[3,'contractStatus']]]])
Z([[6],[[7],[3,'item']],[3,'packageType']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_41=true;
var x=['./modules/aiquting/pages/rechargelist/rechargelist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_41_1()
var cUJ=_v()
_(r,cUJ)
if(_oz(z,0,e,s,gg)){cUJ.wxVkey=1
var oVJ=_n('page')
var lWJ=_mz(z,'tms-navbar',['backgroundColor',1,'frontColor',1,'styleName',2,'title',3],[],e,s,gg)
_(oVJ,lWJ)
var aXJ=_mz(z,'view',['bind:touchstart',5,'class',1],[],e,s,gg)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,7,e,s,gg)){tYJ.wxVkey=1
}
var eZJ=_v()
_(aXJ,eZJ)
var b1J=function(x3J,o2J,o4J,gg){
var c6J=_mz(z,'view',['class',10,'style',1],[],x3J,o2J,gg)
var o8J=_n('view')
_rz(z,o8J,'class',12,x3J,o2J,gg)
var c9J=_v()
_(o8J,c9J)
if(_oz(z,13,x3J,o2J,gg)){c9J.wxVkey=1
}
var o0J=_v()
_(o8J,o0J)
if(_oz(z,14,x3J,o2J,gg)){o0J.wxVkey=1
}
c9J.wxXCkey=1
o0J.wxXCkey=1
_(c6J,o8J)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,15,x3J,o2J,gg)){h7J.wxVkey=1
}
h7J.wxXCkey=1
_(o4J,c6J)
return o4J
}
eZJ.wxXCkey=2
_2z(z,8,b1J,e,s,gg,eZJ,'item','index','orderId')
tYJ.wxXCkey=1
_(oVJ,aXJ)
_(cUJ,oVJ)
}
cUJ.wxXCkey=1
cUJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/rechargelist/rechargelist.wxml'] = [$gwx1_XC_41, './modules/aiquting/pages/rechargelist/rechargelist.wxml'];else __wxAppCode__['modules/aiquting/pages/rechargelist/rechargelist.wxml'] = $gwx1_XC_41( './modules/aiquting/pages/rechargelist/rechargelist.wxml' );
	;__wxRoute = "modules/aiquting/pages/rechargelist/rechargelist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/rechargelist/rechargelist.js";define("modules/aiquting/pages/rechargelist/rechargelist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=a(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("./entity"));function a(t){return t&&t.__esModule?t:{default:t}}var o=getApp({allowDefault:!0});Page({data:{recordList:[],loading:!0,scrollTop:0},onShow:function(){var t=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading(),e.next=3,t.getChargeRecord();case 3:wx.hideLoading();case 4:case"end":return e.stop()}}),r)})))()},getChargeRecord:function(){var t=this;return r(e.default.mark((function r(){var a,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getChargeRecord();case 2:a=e.sent,o=t.formateList(a),t.setData({recordList:o,loading:!1});case 5:case"end":return e.stop()}}),r)})))()},formateList:function(t){return t.sort((function(t,e){return e.payTime-t.payTime})).map((function(t){var e=t;e.payTimeShow=o.tms.dateToString(1e3*e.payTime,!0,!1,"-");var r=o.tms.dateToString(e.contractEndTime,!1,!1,"-").split("-");return e.contractEndDate="".concat(r[0],"年").concat(r[1],"月").concat(r[2],"日"),e}))},onPageScroll:function(t){this.setData({scrollTop:t.scrollTop})},terminateContract:function(t){var a=this;return r(e.default.mark((function r(){var o,c,i,s,u,d,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=t.target.dataset,i=(c=void 0===o?{}:o).id,s=void 0===i?"":i,u=c.time,d=void 0===u?"":u,l=a.data.recordList.find((function(t){return t.contractId===s}))||{},a.report({terminate_status:"click_terminate",terminate_record:l}),e.next=6,new Promise((function(t){wx.showModal({title:"",content:"关闭自动续费后连续包月服务将于".concat(d,"结束，是否要关闭？"),confirmText:"是",cancelText:"否",confirmColor:"#7360EF",success:function(e){var r=e.confirm;return t(r)}})}));case 6:if(e.sent){e.next=10;break}return a.report({terminate_status:"cancel_terminate",terminate_record:l}),e.abrupt("return");case 10:return e.prev=10,e.next=13,n.default.terminateContract(s);case 13:return e.next=15,a.getChargeRecord();case 15:wx.showToast({title:"自动续费已关闭"}),a.report({terminate_status:"success_terminate",terminate_record:l}),e.next=23;break;case 19:e.prev=19,e.t0=e.catch(10),wx.showToast({icon:"none",title:"关闭自动续费失败"}),a.report({terminate_status:"fail_terminate",terminate_record:l});case 23:case"end":return e.stop()}}),r,null,[[10,19]])})))()},report:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return o.tms.getReporter().report({26:"AE",27:"AE009",30:t({},e)})},tmsAutoReport:!0,tmsReportEvents:[{name:"terminateContract",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/rechargelist/rechargelist.js'});require("modules/aiquting/pages/rechargelist/rechargelist.js");$gwx1_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_42 || [];
function gz$gwx1_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[7],[3,'network']])
Z([3,'onReportPageTouch'])
Z([3,'rechargelist-wrap'])
Z([[2,'==='],[[6],[[7],[3,'recordList']],[3,'length']],[1,0]])
Z([[7],[3,'recordList']])
Z([3,'orderId'])
Z([3,'card'])
Z([3,'detail'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'packageType']],[1,1]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'packageType']],[1,1]],[[2,'!'],[[6],[[7],[3,'item']],[3,'contractStatus']]]])
Z([[6],[[7],[3,'item']],[3,'packageType']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_42=true;
var x=['./modules/aiquting/pages/rechargesviplist/rechargelist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_42_1()
var aBK=_v()
_(r,aBK)
if(_oz(z,0,e,s,gg)){aBK.wxVkey=1
var tCK=_n('page')
var eDK=_v()
_(tCK,eDK)
if(_oz(z,1,e,s,gg)){eDK.wxVkey=1
var bEK=_mz(z,'view',['bind:touchstart',2,'class',1],[],e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,4,e,s,gg)){oFK.wxVkey=1
}
var xGK=_v()
_(bEK,xGK)
var oHK=function(cJK,fIK,hKK,gg){
var cMK=_n('view')
_rz(z,cMK,'class',7,cJK,fIK,gg)
var lOK=_n('view')
_rz(z,lOK,'class',8,cJK,fIK,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,9,cJK,fIK,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,10,cJK,fIK,gg)){tQK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
_(cMK,lOK)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,11,cJK,fIK,gg)){oNK.wxVkey=1
}
oNK.wxXCkey=1
_(hKK,cMK)
return hKK
}
xGK.wxXCkey=2
_2z(z,5,oHK,e,s,gg,xGK,'item','index','orderId')
oFK.wxXCkey=1
_(eDK,bEK)
}
else{eDK.wxVkey=2
var eRK=_n('network')
_rz(z,eRK,'showBtn',12,e,s,gg)
_(eDK,eRK)
}
eDK.wxXCkey=1
eDK.wxXCkey=3
_(aBK,tCK)
}
aBK.wxXCkey=1
aBK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/rechargesviplist/rechargelist.wxml'] = [$gwx1_XC_42, './modules/aiquting/pages/rechargesviplist/rechargelist.wxml'];else __wxAppCode__['modules/aiquting/pages/rechargesviplist/rechargelist.wxml'] = $gwx1_XC_42( './modules/aiquting/pages/rechargesviplist/rechargelist.wxml' );
	;__wxRoute = "modules/aiquting/pages/rechargesviplist/rechargelist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/rechargesviplist/rechargelist.js";define("modules/aiquting/pages/rechargesviplist/rechargelist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var t=a(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("./entity"));function a(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0}),c=["none","offline","unknown"];Page({data:{recordList:[],loading:!0,scrollTop:0,network:!0},onLoad:function(){var e=this;return r(t.default.mark((function n(){var a,o,i;return t.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return wx.onNetworkStatusChange((function(n){var a=n.networkType,o=void 0===a?"":a,i=n.isConnected,s=void 0===i||i,u=!c.includes(o)||s;e.setData({network:u}),u&&r(t.default.mark((function r(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getChargeRecord();case 2:case"end":return t.stop()}}),r)})))(),e.lastNetwork=o})),n.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:a=n.sent,o=a.networkType,i=void 0===o?"":o,console.log("networkType",i),e.setData({network:!c.includes(i)});case 8:case"end":return n.stop()}}),n)})))()},onShow:function(){var e=this;return r(t.default.mark((function r(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),t.next=3,e.getChargeRecord();case 3:wx.hideLoading();case 4:case"end":return t.stop()}}),r)})))()},getChargeRecord:function(){var e=this;return r(t.default.mark((function r(){var a,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.default.getChargeRecord();case 2:a=t.sent,o=e.formateList(a),e.setData({recordList:o,loading:!1});case 5:case"end":return t.stop()}}),r)})))()},formateList:function(e){return e.sort((function(e,t){return t.payTime-e.payTime})).map((function(e){var t=e;t.payTimeShow=o.tms.dateToString(1e3*t.payTime,!0,!1,"-");var r=o.tms.dateToString(t.contractEndTime,!1,!1,"-").split("-");return t.contractEndDate="".concat(r[0],"年").concat(r[1],"月").concat(r[2],"日"),t}))},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},terminateContract:function(e){var a=this;return r(t.default.mark((function r(){var o,c,i,s,u,d,f;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.target.dataset,i=(c=void 0===o?{}:o).id,s=void 0===i?"":i,u=c.time,d=void 0===u?"":u,f=a.data.recordList.find((function(e){return e.contractId===s}))||{},a.report({terminate_status:"click_terminate",terminate_record:f}),t.next=6,new Promise((function(e){wx.showModal({title:"",content:"关闭自动续费后连续包月服务将于".concat(d,"结束，是否要关闭？"),confirmText:"是",cancelText:"否",confirmColor:"#7360EF",success:function(t){var r=t.confirm;return e(r)}})}));case 6:if(t.sent){t.next=10;break}return a.report({terminate_status:"cancel_terminate",terminate_record:f}),t.abrupt("return");case 10:return t.prev=10,t.next=13,n.default.terminateContract(s);case 13:return t.next=15,a.getChargeRecord();case 15:wx.showToast({title:"自动续费已关闭"}),a.report({terminate_status:"success_terminate",terminate_record:f}),t.next=23;break;case 19:t.prev=19,t.t0=t.catch(10),wx.showToast({icon:"none",title:"关闭自动续费失败"}),a.report({terminate_status:"fail_terminate",terminate_record:f});case 23:case"end":return t.stop()}}),r,null,[[10,19]])})))()},report:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return o.tms.getReporter().report({26:"AE",27:"AE009",30:e({},t)})},tmsAutoReport:!0,tmsReportEvents:[{name:"terminateContract",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/rechargesviplist/rechargelist.js'});require("modules/aiquting/pages/rechargesviplist/rechargelist.js");