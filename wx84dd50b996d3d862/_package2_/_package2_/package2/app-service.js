var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['package2/components/dealerCardNew/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/guessCard/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/newCarCard/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/offCard/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/brandSortCard/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/carScienceSort/index.json'] = {"component":true,"usingComponents":{"dataOrigin":"../dataOrigin/index","pop-up":"/component/pop-up/index","page-loading":"/component/common/page-loading/index","page-nodata":"/component/common/list-nodata/index","nodata":"../nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/dataOrigin/index.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","auto-switch":"/component/auto-switch/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/filterLayer/index.json'] = {"component":true,"usingComponents":{"price-slider":"/component/price-slider/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/nodata/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/sortCard/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/subtabs/index.json'] = {"component":true,"usingComponents":{"filterlayer":"/package2/components/rankings/filterLayer/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rankings/topFilter/index.json'] = {"component":true,"usingComponents":{"filterlayer":"/package2/components/rankings/filterLayer/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/rotation-banner/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/select-car/select-car.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/components/welfareCard/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/carRanking/index.json'] = {"navigationBarTitleText":"汽车之家排行榜","usingComponents":{"app-inquiry-popup":"/component/app-inquiry-popup/index","topfilter":"/package2/components/rankings/topFilter/index","carScienceSort":"/package2/components/rankings/carScienceSort/index","moto-inquiry":"/component/moto-inquiry/index","subtabs":"/package2/components/rankings/subtabs/index","sortcard":"/package2/components/rankings/sortCard/index","dataOrigin":"/package2/components/rankings/dataOrigin/index","nodata":"/package2/components/rankings/nodata/index","page-nodata":"/component/common/list-nodata/index","brandSortCard":"/package2/components/rankings/brandSortCard/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/grabWelfare/index.json'] = {"navigationBarTitleText":"抢福利","usingComponents":{"welfareCard":"/package2/components/welfareCard/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/guessYouLiked/index.json'] = {"navigationBarTitleText":"猜你喜欢","usingComponents":{"guesscard":"/package2/components/guessCard/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/guide-follow/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/inquiry-result/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"询底价","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/inquiry/commercial/index.json'] = {"navigationBarTitleText":"商业保险","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/inquiry/essential/index.json'] = {"navigationBarTitleText":"必要花费","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/inquiry/inquiry.json'] = {"navigationBarTitleText":"询底价","usingComponents":{"dealerActList":"/component/dealerActivity/list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/inquiry/select/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/lookMinimumPrice/index.json'] = {"navigationBarTitleText":"查看最低成交价","usingComponents":{"list-nodata":"/component/common/list-nodata/index","dealercard":"/package2/components/dealerCardNew/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/minimumPrice/index.json'] = {"navigationBarTitleText":"查看最低成交价","usingComponents":{"select-car":"/package2/components/select-car/select-car","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/newCarListing/index.json'] = {"navigationBarTitleText":"新车上市","usingComponents":{"card":"/package2/components/newCarCard/index","app-inquiry-popup":"/component/app-inquiry-popup/index","interactive-forward":"/component/interactive/common/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/price/detail.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/price/index.json'] = {"usingComponents":{"app-inquiry-popup":"/component/app-inquiry-popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/priceoff/notice.json'] = {"navigationBarTitleText":"降价通知","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/priceoff/result/result.json'] = {"navigationBarTitleText":"降价通知","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/priceoffList/index.json'] = {"navigationBarTitleText":"降价排行","usingComponents":{"offCard":"/package2/components/offCard/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/ranking/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"排行榜","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/select/spec.json'] = {"navigationBarTitleText":"选择车型","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/specification/play/video.json'] = {"navigationBarTitleText":"车系视频说明书","navigationBarBackgroundColor":"#000","navigationBarTextStyle":"white","usingComponents":{"final-price":"/component/final-price/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/specification/video.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#000","navigationBarTextStyle":"white","usingComponents":{"switchtap":"/component/switchvideo/switchvideo","final-price":"/component/final-price/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/travel/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/travel/strategy/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/component/all-spec-swiper/index.json'] = {"component":true,"usingComponents":{"public-tab-list":"../public-tab-list/index","app-loading":"../loading/index","app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/component/final-price/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/component/line-canvas/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/component/loading/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/component/public-tab-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/index.json'] = {"navigationStyle":"custom","usingComponents":{"all-spec-swiper":"./component/all-spec-swiper/index","public-tab-list":"./component/public-tab-list/index","final-price":"./component/final-price/index","line-canvas":"./component/line-canvas/index","app-loading":"/component/common/page-loading/index","app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/price-detail/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"价格详情","usingComponents":{"final-price":"../component/final-price/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/vehicle-owner-price/price-list/index.json'] = {"navigationStyle":"custom","usingComponents":{"public-tab-list":"../component/public-tab-list/index","final-price":"../component/final-price/index","app-loading-page":"/component/common/page-loading/index","app-loading":"../component/loading/index","app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/pages/xiaoshipin/index.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#000","navigationBarTextStyle":"white","disableScroll":true,"usingComponents":{"interactive-poster":"/component/little-poster/index","switchtap":"/component/switchvideo/switchvideo","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"},"enablePassiveEvent":{"touchstart":false}};
		__wxAppCode__['package2/tools/final-price/components/car-info/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/tools/final-price/components/inquiry-success/index.json'] = {"component":true,"usingComponents":{"car-info":"../car-info/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/tools/final-price/index.json'] = {"usingComponents":{"rotation-banner":"../../components/rotation-banner/index","car-info":"./components/car-info/index","select-car":"../../components/select-car/select-car","inquiry-success":"./components/inquiry-success/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/tools/finance-loan-result/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/tools/finance-loan/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/tools/maintain-dealer/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"保养店面","navigationBarTextStyle":"black","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/tools/maintain-detail/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package2/tools/maintain/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./package2/pages/grabWelfare/index.wxml"]=["./tmpl/loading/index.wxml",];__WXML_DEP__["./package2/pages/priceoff/notice.wxml"]=["./tmpl/list-view.wxml","./tmpl/prompt/prompt.wxml",];__WXML_DEP__["./package2/pages/ranking/index.wxml"]=["./tmpl/backhome/backhome.wxml","./tmpl/list-view.wxml",];__WXML_DEP__["./package2/pages/specification/play/video.wxml"]=["./tmpl/loading/index.wxml",];__WXML_DEP__["./package2/pages/specification/video.wxml"]=["./tmpl/loading/index.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={"m_./package2/pages/carRanking/index.wxml:handleFilterStyle":np_0,"p_./package2/pages/vehicle-owner-price/format.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./package2/pages/carRanking/index.wxml']={};
f_['./package2/pages/carRanking/index.wxml']['handleFilterStyle'] =nv_require("m_./package2/pages/carRanking/index.wxml:handleFilterStyle");
function np_0(){var nv_module={nv_exports:{}};function nv_getFilterTabClass(nv_status){if (nv_status){return('filter__tab--fixed')};return('')};function nv_getFilterTabStyle(nv_status,nv_navigationBarHeight){if (nv_status){return('top:' + nv_navigationBarHeight + 'px;')};return('')};function nv_getFilterSubTabClass(nv_status){if (nv_status){return('filter__subtab--fixed')};return('')};function nv_getFilterSubTabStyle(nv_status,nv_navigationBarHeight,nv_substatus){if (nv_status){return('top: calc(' + nv_navigationBarHeight + 'px + ' + Math.nv_floor(88 + (nv_substatus ? 70:0)) + 'rpx);')};return('')};function nv_getFilterTypesClass(nv_status){if (nv_status){return('filter__class--fixed')};return('')};function nv_getFilterTypesStyle(nv_status,nv_navigationBarHeight,nv_substatus1,nv_substatus2){if (nv_status){return('top: calc(' + nv_navigationBarHeight + 'px + ' + Math.nv_floor(88 + (nv_substatus1 ? 70:0) + (nv_substatus2 ? 70:0)) + 'rpx);')};return('')};nv_module.nv_exports = ({nv_getFilterTabClass:nv_getFilterTabClass,nv_getFilterTabStyle:nv_getFilterTabStyle,nv_getFilterSubTabClass:nv_getFilterSubTabClass,nv_getFilterSubTabStyle:nv_getFilterSubTabStyle,nv_getFilterTypesClass:nv_getFilterTypesClass,nv_getFilterTypesStyle:nv_getFilterTypesStyle,});return nv_module.nv_exports;}

f_['./package2/pages/vehicle-owner-price/format.wxs'] = nv_require("p_./package2/pages/vehicle-owner-price/format.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_formatPercentage(nv_data){return(nv_data.nv_replace('%',''))};nv_module.nv_exports = ({nv_formatPercentage:nv_formatPercentage,});return nv_module.nv_exports;}

f_['./package2/pages/vehicle-owner-price/index.wxml']={};
f_['./package2/pages/vehicle-owner-price/index.wxml']['format'] =f_['./package2/pages/vehicle-owner-price/format.wxs'] || nv_require("p_./package2/pages/vehicle-owner-price/format.wxs");
f_['./package2/pages/vehicle-owner-price/index.wxml']['format']();

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package2/pages/vehicle-owner-price/component/line-canvas/charts/u-charts.min.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../../../../@babel/runtime/helpers/typeof"),a={version:"v2.5.0-20230101",yAxisWidth:15,xAxisHeight:22,padding:[10,10,10,10],rotate:!1,fontSize:13,fontColor:"#666666",dataPointShape:["circle","circle","circle","circle"],color:["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],linearColor:["#0EE2F8","#2BDCA8","#FA7D8D","#EB88E2","#2AE3A0","#0EE2F8","#EB88E2","#6773E3","#F78A85"],pieChartLinePadding:15,pieChartTextPadding:5,titleFontSize:20,subtitleFontSize:15,radarLabelTextMargin:13},i=function(t){for(var e=arguments.length,a=new Array(e>1?e-1:0),i=1;i<e;i++)a[i-1]=arguments[i];if(null==t)throw new TypeError("[uCharts] Cannot convert undefined or null to object");if(!a||a.length<=0)return t;function o(t,e){for(var a in e)t[a]=t[a]&&"[object Object]"===t[a].toString()?o(t[a],e[a]):t[a]=e[a];return t}return a.forEach((function(e){t=o(t,e)})),t},o={toFixed:function(t,e){return e=e||2,this.isFloat(t)&&(t=t.toFixed(e)),t},isFloat:function(t){return t%1!=0},approximatelyEqual:function(t,e){return Math.abs(t-e)<1e-10},isSameSign:function(t,e){return Math.abs(t)===t&&Math.abs(e)===e||Math.abs(t)!==t&&Math.abs(e)!==e},isSameXCoordinateArea:function(t,e){return this.isSameSign(t.x,e.x)},isCollision:function(t,e){return t.end={},t.end.x=t.start.x+t.width,t.end.y=t.start.y-t.height,e.end={},e.end.x=e.start.x+e.width,e.end.y=e.start.y-e.height,!(e.start.x>t.end.x||e.end.x<t.start.x||e.end.y>t.start.y||e.start.y<t.end.y)}};function r(t,e){var a=t.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i,(function(t,e,a,i){return e+e+a+a+i+i})),i=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(a);return"rgba("+parseInt(i[1],16)+","+parseInt(i[2],16)+","+parseInt(i[3],16)+","+e+")"}function n(t,e,a){if(isNaN(t))throw new Error("[uCharts] series数据需为Number格式");a=a||10,e=e||"upper";for(var i=1;a<1;)a*=10,i*=10;for(t="upper"===e?Math.ceil(t*i):Math.floor(t*i);t%a!=0;)if("upper"===e){if(t==t+1)break;t++}else t--;return t/i}function l(t,e,a,i,o){var r=o.width-o.area[1]-o.area[3],n=a.eachSpacing*(o.chartData.xAxisData.xAxisPoints.length-1);"mount"==o.type&&o.extra&&o.extra.mount&&o.extra.mount.widthRatio&&o.extra.mount.widthRatio>1&&(o.extra.mount.widthRatio>2&&(o.extra.mount.widthRatio=2),n+=(o.extra.mount.widthRatio-1)*a.eachSpacing);var l=e;return e>=0?(l=0,t.uevent.trigger("scrollLeft"),t.scrollOption.position="left",o.xAxis.scrollPosition="left"):Math.abs(e)>=n-r?(l=r-n,t.uevent.trigger("scrollRight"),t.scrollOption.position="right",o.xAxis.scrollPosition="right"):(t.scrollOption.position=e,o.xAxis.scrollPosition=e),l}function s(t,e,a){function i(t){for(;t<0;)t+=2*Math.PI;for(;t>2*Math.PI;)t-=2*Math.PI;return t}return t=i(t),(e=i(e))>(a=i(a))&&(a+=2*Math.PI,t<e&&(t+=2*Math.PI)),t>=e&&t<=a}function h(t,e){function a(t,e){return!(!t[e-1]||!t[e+1])&&(t[e].y>=Math.max(t[e-1].y,t[e+1].y)||t[e].y<=Math.min(t[e-1].y,t[e+1].y))}function i(t,e){return!(!t[e-1]||!t[e+1])&&(t[e].x>=Math.max(t[e-1].x,t[e+1].x)||t[e].x<=Math.min(t[e-1].x,t[e+1].x))}var o=.2,r=.2,n=null,l=null,s=null,h=null;if(e<1?(n=t[0].x+(t[1].x-t[0].x)*o,l=t[0].y+(t[1].y-t[0].y)*o):(n=t[e].x+(t[e+1].x-t[e-1].x)*o,l=t[e].y+(t[e+1].y-t[e-1].y)*o),e>t.length-3){var c=t.length-1;s=t[c].x-(t[c].x-t[c-1].x)*r,h=t[c].y-(t[c].y-t[c-1].y)*r}else s=t[e+1].x-(t[e+2].x-t[e].x)*r,h=t[e+1].y-(t[e+2].y-t[e].y)*r;return a(t,e+1)&&(h=t[e+1].y),a(t,e)&&(l=t[e].y),i(t,e+1)&&(s=t[e+1].x),i(t,e)&&(n=t[e].x),(l>=Math.max(t[e].y,t[e+1].y)||l<=Math.min(t[e].y,t[e+1].y))&&(l=t[e].y),(h>=Math.max(t[e].y,t[e+1].y)||h<=Math.min(t[e].y,t[e+1].y))&&(h=t[e+1].y),(n>=Math.max(t[e].x,t[e+1].x)||n<=Math.min(t[e].x,t[e+1].x))&&(n=t[e].x),(s>=Math.max(t[e].x,t[e+1].x)||s<=Math.min(t[e].x,t[e+1].x))&&(s=t[e+1].x),{ctrA:{x:n,y:l},ctrB:{x:s,y:h}}}function c(t,e,a){return{x:a.x+t,y:a.y-e}}function x(t,e){if(e)for(;o.isCollision(t,e);)t.start.x>0?t.start.y--:t.start.x<0||t.start.y>0?t.start.y++:t.start.y--;return t}function d(t,e,a){for(var i=0,o=0;o<t.length;o++){var r=t[o];if(r.color||(r.color=a.color[i],i=(i+1)%a.color.length),r.linearIndex||(r.linearIndex=o),r.index||(r.index=0),r.type||(r.type=e.type),void 0===r.show&&(r.show=!0),r.type||(r.type=e.type),r.pointShape||(r.pointShape="circle"),!r.legendShape)switch(r.type){case"line":r.legendShape="line";break;case"column":case"bar":r.legendShape="rect";break;case"area":case"mount":r.legendShape="triangle";break;default:r.legendShape="circle"}}return t}function p(t,e,a,i){var o=e||[];if("custom"==t&&0==o.length&&(o=i.linearColor),"custom"==t&&o.length<a.length)for(var r=a.length-o.length,n=0;n<r;n++)o.push(i.linearColor[(n+1)%i.linearColor.length]);return o}function f(t,e){var a=0,i=e-t;return{minRange:n(t,"lower",a=i>=1e4?1e3:i>=1e3?100:i>=100?10:i>=10?5:i>=1?1:i>=.1?.1:i>=.01?.01:i>=.001?.001:i>=1e-4?1e-4:i>=1e-5?1e-5:1e-6),maxRange:n(e,"upper",a)}}function u(t,e,a){var i=0;t=(t=String(t)).split("");for(var o=0;o<t.length;o++){var r=t[o];/[a-zA-Z]/.test(r)?i+=7:/[0-9]/.test(r)?i+=5.5:/\./.test(r)?i+=2.7:/-/.test(r)?i+=3.25:/:/.test(r)?i+=2.5:/[\u4e00-\u9fa5]/.test(r)?i+=10:/\(|\)/.test(r)?i+=3.73:/\s/.test(r)?i+=2.5:/%/.test(r)?i+=8:i+=10}return i*e/10}function g(t){return t.reduce((function(t,e){return(t.data?t.data:t).concat(e.data)}),[])}function y(t,e){for(var a=new Array(e),i=0;i<a.length;i++)a[i]=0;for(var o=0;o<t.length;o++)for(i=0;i<a.length;i++)a[i]+=t[o].data[i];return t.reduce((function(t,e){return(t.data?t.data:t).concat(e.data).concat(a)}),[])}function v(t,e,a){var i,o;return t.clientX?e.rotate?(o=e.height-t.clientX*e.pix,i=(t.pageY-a.currentTarget.offsetTop-e.height/e.pix/2*(e.pix-1))*e.pix):(i=t.clientX*e.pix,o=(t.pageY-a.currentTarget.offsetTop-e.height/e.pix/2*(e.pix-1))*e.pix):e.rotate?(o=e.height-t.x*e.pix,i=t.y*e.pix):(i=t.x*e.pix,o=t.y*e.pix),{x:i,y:o}}function m(t,e,a){var i=[],o=[],r=e.constructor.toString().indexOf("Array")>-1;if(r)for(var n=w(t),l=0;l<a.length;l++)o.push(n[a[l]]);else o=t;for(var s=0;s<o.length;s++){var h=o[s],c=-1;if(c=r?e[s]:e,null!==h.data[c]&&void 0!==h.data[c]&&h.show){var x={};x.color=h.color,x.type=h.type,x.style=h.style,x.pointShape=h.pointShape,x.disableLegend=h.disableLegend,x.legendShape=h.legendShape,x.name=h.name,x.show=h.show,x.data=h.formatter?h.formatter(h.data[c]):h.data[c],i.push(x)}}return i}function S(t,e,a){var i=t.map((function(t){return u(t,e)}));return Math.max.apply(null,i)}function b(t){for(var e=2*Math.PI/t,a=[],i=0;i<t;i++)a.push(e*i);return a.map((function(t){return-1*t+Math.PI/2}))}function A(t,e,a,i,o){var r=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{},n=e.chartData.calPoints?e.chartData.calPoints:[],l={};if(i.length>0){for(var s=[],h=0;h<i.length;h++)s.push(n[i[h]]);l=s[0][a[0]]}else for(var c=0;c<n.length;c++)if(n[c][a]){l=n[c][a];break}var x=t.map((function(t){var i=null;return e.categories&&e.categories.length>0&&(i=o[a]),{text:r.formatter?r.formatter(t,i,a,e):t.name+": "+t.data,color:t.color,legendShape:"auto"==e.extra.tooltip.legendShape?t.legendShape:e.extra.tooltip.legendShape}})),d={x:Math.round(l.x),y:Math.round(l.y)};return{textList:x,offset:d}}function T(t,e,a,i){var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},r=e.chartData.xAxisPoints[a]+e.chartData.eachSpacing/2,n=t.map((function(t){return{text:o.formatter?o.formatter(t,i[a],a,e):t.name+": "+t.data,color:t.color,disableLegend:!!t.disableLegend,legendShape:"auto"==e.extra.tooltip.legendShape?t.legendShape:e.extra.tooltip.legendShape}}));n=n.filter((function(t){if(!0!==t.disableLegend)return t}));var l={x:Math.round(r),y:0};return{textList:n,offset:l}}function P(t,e,a,i,o,r){var n=a.chartData.calPoints,l=r.color.upFill,s=r.color.downFill,h=[l,l,s,l],c=[];e.map((function(e){0==i?e.data[1]-e.data[0]<0?h[1]=s:h[1]=l:(e.data[0]<t[i-1][1]&&(h[0]=s),e.data[1]<e.data[0]&&(h[1]=s),e.data[2]>t[i-1][1]&&(h[2]=l),e.data[3]<t[i-1][1]&&(h[3]=s));var o={text:"开盘："+e.data[0],color:h[0],legendShape:"auto"==a.extra.tooltip.legendShape?e.legendShape:a.extra.tooltip.legendShape},r={text:"收盘："+e.data[1],color:h[1],legendShape:"auto"==a.extra.tooltip.legendShape?e.legendShape:a.extra.tooltip.legendShape},n={text:"最低："+e.data[2],color:h[2],legendShape:"auto"==a.extra.tooltip.legendShape?e.legendShape:a.extra.tooltip.legendShape},x={text:"最高："+e.data[3],color:h[3],legendShape:"auto"==a.extra.tooltip.legendShape?e.legendShape:a.extra.tooltip.legendShape};c.push(o,r,n,x)}));for(var x=[],d={x:0,y:0},p=0;p<n.length;p++){var f=n[p];void 0!==f[i]&&null!==f[i]&&x.push(f[i])}return d.x=Math.round(x[0][0].x),{textList:c,offset:d}}function w(t){for(var e=[],a=0;a<t.length;a++)1==t[a].show&&e.push(t[a]);return e}function C(t,e,a){return t.x<=e.width-e.area[1]+10&&t.x>=e.area[3]-10&&t.y>=e.area[0]&&t.y<=e.height-e.area[2]}function M(t,e,a){return Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)<=Math.pow(a,2)}function _(t,e){var a=[],i=[];return t.forEach((function(t,o){e.connectNulls?null!==t&&i.push(t):null!==t?i.push(t):(i.length&&a.push(i),i=[])})),i.length&&a.push(i),a}function F(t,e,a,i,o){var r={angle:0,xAxisHeight:e.xAxis.lineHeight*e.pix+e.xAxis.marginTop*e.pix},n=e.xAxis.fontSize*e.pix,l=t.map((function(t,a){var i=e.xAxis.formatter?e.xAxis.formatter(t,a,e):t;return u(String(i),n)})),s=Math.max.apply(this,l);if(1==e.xAxis.rotateLabel){r.angle=e.xAxis.rotateAngle*Math.PI/180;var h=e.xAxis.marginTop*e.pix*2+Math.abs(s*Math.sin(r.angle));h=h<n+e.xAxis.marginTop*e.pix*2?h+e.xAxis.marginTop*e.pix*2:h,r.xAxisHeight=h}return e.enableScroll&&e.xAxis.scrollShow&&(r.xAxisHeight+=6*e.pix),e.xAxis.disabled&&(r.xAxisHeight=0),r}function D(t,a,r,n){var l=i({},{type:""},a.extra.bar),s={angle:0,xAxisHeight:a.xAxis.lineHeight*a.pix+a.xAxis.marginTop*a.pix};s.ranges=function(t,a,i,o){var r,n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1;r="stack"==o?y(t,a.categories.length):g(t);var l=[];(r=r.filter((function(t){return"object"===e(t)&&null!==t?t.constructor.toString().indexOf("Array")>-1?null!==t:null!==t.value:null!==t}))).map((function(t){"object"===e(t)?t.constructor.toString().indexOf("Array")>-1?"candle"==a.type?t.map((function(t){l.push(t)})):l.push(t[0]):l.push(t.value):l.push(t)}));var s=0,h=0;if(l.length>0&&(s=Math.min.apply(this,l),h=Math.max.apply(this,l)),n>-1?("number"==typeof a.xAxis.data[n].min&&(s=Math.min(a.xAxis.data[n].min,s)),"number"==typeof a.xAxis.data[n].max&&(h=Math.max(a.xAxis.data[n].max,h))):("number"==typeof a.xAxis.min&&(s=Math.min(a.xAxis.min,s)),"number"==typeof a.xAxis.max&&(h=Math.max(a.xAxis.max,h))),s===h){var c=h||10;h+=c}for(var x=s,d=h,p=[],f=(d-x)/a.xAxis.splitNumber,u=0;u<=a.xAxis.splitNumber;u++)p.push(x+f*u);return p}(t,a,r,l.type),s.rangesFormat=s.ranges.map((function(t){return t=o.toFixed(t,2)}));var h=s.ranges.map((function(t){return t=o.toFixed(t,2)}));(s=Object.assign(s,j(h,a,r))).eachSpacing,h.map((function(t){return u(t,a.xAxis.fontSize*a.pix)}));return!0===a.xAxis.disabled&&(s.xAxisHeight=0),s}function L(t,e,a,i,o){var r=arguments.length>5&&void 0!==arguments[5]?arguments[5]:1,n=o.extra.radar||{};n.max=n.max||0;for(var l=Math.max(n.max,Math.max.apply(null,g(i))),s=[],h=function(){var o=i[x],n={};n.color=o.color,n.legendShape=o.legendShape,n.pointShape=o.pointShape,n.data=[],o.data.forEach((function(i,o){var s={};s.angle=t[o],s.proportion=i/l,s.value=i,s.position=c(a*s.proportion*r*Math.cos(s.angle),a*s.proportion*r*Math.sin(s.angle),e),n.data.push(s)})),s.push(n)},x=0;x<i.length;x++)h();return s}function k(t,e){for(var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,i=0,o=0,r=0;r<t.length;r++){var n=t[r];n.data=null===n.data?0:n.data,i+=n.data}for(var l=0;l<t.length;l++){var s=t[l];s.data=null===s.data?0:s.data,s._proportion_=0===i?1/t.length*a:s.data/i*a,s._radius_=e}for(var h=0;h<t.length;h++){var c=t[h];c._start_=o,o+=2*c._proportion_*Math.PI}return t}function I(t,e,a,i){for(var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,r=0;r<t.length;r++)"funnel"==a.type?t[r].radius=t[r].data/t[0].data*e*o:t[r].radius=i*(t.length-r)/(i*t.length)*e*o,t[r]._proportion_=t[r].data/t[0].data;return t}function O(t,e,a,i){for(var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,r=0,n=0,l=[],s=0;s<t.length;s++){var h=t[s];h.data=null===h.data?0:h.data,r+=h.data,l.push(h.data)}for(var c=Math.min.apply(null,l),x=Math.max.apply(null,l),d=i-a,p=0;p<t.length;p++){var f=t[p];f.data=null===f.data?0:f.data,0===r?(f._proportion_=1/t.length*o,f._rose_proportion_=1/t.length*o):(f._proportion_=f.data/r*o,f._rose_proportion_="area"==e?1/t.length*o:f.data/r*o),f._radius_=a+d*((f.data-c)/(x-c))||i}for(var u=0;u<t.length;u++){var g=t[u];g._start_=n,n+=2*g._rose_proportion_*Math.PI}return t}function z(t,e){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;1==a&&(a=.999999);for(var i=0;i<t.length;i++){var o=t[i];o.data=null===o.data?0:o.data;var r=void 0;r="circle"==e.type?2:"ccw"==e.direction?e.startAngle<e.endAngle?2+e.startAngle-e.endAngle:e.startAngle-e.endAngle:e.endAngle<e.startAngle?2+e.endAngle-e.startAngle:e.startAngle-e.endAngle,o._proportion_=r*o.data*a+e.startAngle,"ccw"==e.direction&&(o._proportion_=e.startAngle-r*o.data*a),o._proportion_>=2&&(o._proportion_=o._proportion_%2)}return t}function W(t,e){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;1==a&&(a=.999999);for(var i=0;i<t.length;i++){var o=t[i];o.data=null===o.data?0:o.data;var r=void 0;r="circle"==e.type?2:e.endAngle<e.startAngle?2+e.endAngle-e.startAngle:e.startAngle-e.endAngle,o._proportion_=r*o.data*a+e.startAngle,o._proportion_>=2&&(o._proportion_=o._proportion_%2)}return t}function R(t,e,a){var i;i=a<e?2+a-e:e-a;for(var o=e,r=0;r<t.length;r++)t[r].value=null===t[r].value?0:t[r].value,t[r]._startAngle_=o,t[r]._endAngle_=i*t[r].value+e,t[r]._endAngle_>=2&&(t[r]._endAngle_=t[r]._endAngle_%2),o=t[r]._endAngle_;return t}function E(t,e,a){for(var i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1,o=0;o<t.length;o++){var r=t[o];if(r.data=null===r.data?0:r.data,"auto"==a.pointer.color){for(var n=0;n<e.length;n++)if(r.data<=e[n].value){r.color=e[n].color;break}}else r.color=a.pointer.color;var l=void 0;l=a.endAngle<a.startAngle?2+a.endAngle-a.startAngle:a.startAngle-a.endAngle,r._endAngle_=l*r.data+a.startAngle,r._oldAngle_=a.oldAngle,a.oldAngle<a.endAngle&&(r._oldAngle_+=2),r.data>=a.oldData?r._proportion_=(r._endAngle_-r._oldAngle_)*i+a.oldAngle:r._proportion_=r._oldAngle_-(r._oldAngle_-r._endAngle_)*i,r._proportion_>=2&&(r._proportion_=r._proportion_%2)}return t}function B(t,e,a,i,o,r){return t.map((function(t){if(null===t)return null;var o=0,n=0;return"mix"==r.type?(o=r.extra.mix.column.seriesGap*r.pix||0,n=r.extra.mix.column.categoryGap*r.pix||0):(o=r.extra.column.seriesGap*r.pix||0,n=r.extra.column.categoryGap*r.pix||0),o=Math.min(o,e/a),n=Math.min(n,e/a),t.width=Math.ceil((e-2*n-o*(a-1))/a),r.extra.mix&&r.extra.mix.column.width&&+r.extra.mix.column.width>0&&(t.width=Math.min(t.width,+r.extra.mix.column.width*r.pix)),r.extra.column&&r.extra.column.width&&+r.extra.column.width>0&&(t.width=Math.min(t.width,+r.extra.column.width*r.pix)),t.width<=0&&(t.width=1),t.x+=(i+.5-a/2)*(t.width+o),t}))}function G(t,e,a,i,o,r){return t.map((function(t){if(null===t)return null;var o=0,n=0;return o=r.extra.bar.seriesGap*r.pix||0,n=r.extra.bar.categoryGap*r.pix||0,o=Math.min(o,e/a),n=Math.min(n,e/a),t.width=Math.ceil((e-2*n-o*(a-1))/a),r.extra.bar&&r.extra.bar.width&&+r.extra.bar.width>0&&(t.width=Math.min(t.width,+r.extra.bar.width*r.pix)),t.width<=0&&(t.width=1),t.y+=(i+.5-a/2)*(t.width+o),t}))}function X(t,e,a,i,o,r,n){var l=r.extra.column.categoryGap*r.pix||0;return t.map((function(t){return null===t?null:(t.width=e-2*l,r.extra.column&&r.extra.column.width&&+r.extra.column.width>0&&(t.width=Math.min(t.width,+r.extra.column.width*r.pix)),i>0&&(t.width-=n),t)}))}function N(t,e,a,i,o,r,n){var l=r.extra.column.categoryGap*r.pix||0;return t.map((function(t,a){return null===t?null:(t.width=Math.ceil(e-2*l),r.extra.column&&r.extra.column.width&&+r.extra.column.width>0&&(t.width=Math.min(t.width,+r.extra.column.width*r.pix)),t.width<=0&&(t.width=1),t)}))}function H(t,e,a,i,o,r,n){var l=r.extra.bar.categoryGap*r.pix||0;return t.map((function(t,a){return null===t?null:(t.width=Math.ceil(e-2*l),r.extra.bar&&r.extra.bar.width&&+r.extra.bar.width>0&&(t.width=Math.min(t.width,+r.extra.bar.width*r.pix)),t.width<=0&&(t.width=1),t)}))}function j(t,e,a){var i=e.width-e.area[1]-e.area[3],o=e.enableScroll?Math.min(e.xAxis.itemCount,t.length):t.length;("line"==e.type||"area"==e.type||"scatter"==e.type||"bubble"==e.type||"bar"==e.type)&&o>1&&"justify"==e.xAxis.boundaryGap&&(o-=1);var r=0;"mount"==e.type&&e.extra&&e.extra.mount&&e.extra.mount.widthRatio&&e.extra.mount.widthRatio>1&&(e.extra.mount.widthRatio>2&&(e.extra.mount.widthRatio=2),o+=r=e.extra.mount.widthRatio-1);var n=i/o,l=[],s=e.area[3],h=e.width-e.area[1];return t.forEach((function(t,e){l.push(s+r/2*n+e*n)})),"justify"!==e.xAxis.boundaryGap&&(!0===e.enableScroll?l.push(s+r*n+t.length*n):l.push(h)),{xAxisPoints:l,startX:s,endX:h,eachSpacing:n}}function Y(t,e,a,i,o,r,n){var l=arguments.length>7&&void 0!==arguments[7]?arguments[7]:1,s=[],h=r.height-r.area[0]-r.area[2];return t.forEach((function(t,n){if(null===t)s.push(null);else{var c=[];t.forEach((function(t,s){var x={};x.x=i[n]+Math.round(o/2);var d=t.value||t,p=h*(d-e)/(a-e);p*=l,x.y=r.height-Math.round(p)-r.area[2],c.push(x)})),s.push(c)}})),s}function q(t,a,i,o,r,n,l){var s=arguments.length>7&&void 0!==arguments[7]?arguments[7]:1,h="center";"line"!=n.type&&"area"!=n.type&&"scatter"!=n.type&&"bubble"!=n.type||(h=n.xAxis.boundaryGap);var c=[],x=n.height-n.area[0]-n.area[2],d=n.width-n.area[1]-n.area[3];return t.forEach((function(t,l){if(null===t)c.push(null);else{var p={};p.color=t.color,p.x=o[l];var f,u,g,y=t;if("object"===e(t)&&null!==t)if(t.constructor.toString().indexOf("Array")>-1)u=(f=[].concat(n.chartData.xAxisData.ranges)).shift(),g=f.pop(),y=t[1],p.x=n.area[3]+d*(t[0]-u)/(g-u),"bubble"==n.type&&(p.r=t[2],p.t=t[3]);else y=t.value;"center"==h&&(p.x+=r/2);var v=x*(y-a)/(i-a);v*=s,p.y=n.height-v-n.area[2],c.push(p)}})),c}function J(t,a,i,o,r,n,l,s,h){h=arguments.length>8&&void 0!==arguments[8]?arguments[8]:1;var c=n.xAxis.boundaryGap,x=[],d=n.height-n.area[0]-n.area[2],p=n.width-n.area[1]-n.area[3];return t.forEach((function(t,l){if(null===t)x.push(null);else{var f={};if(f.color=t.color,"vertical"==s.animation){f.x=o[l];var u,g,y,v=t;if("object"===e(t)&&null!==t)if(t.constructor.toString().indexOf("Array")>-1)g=(u=[].concat(n.chartData.xAxisData.ranges)).shift(),y=u.pop(),v=t[1],f.x=n.area[3]+p*(t[0]-g)/(y-g);else v=t.value;"center"==c&&(f.x+=r/2);var m=d*(v-a)/(i-a);m*=h,f.y=n.height-m-n.area[2],x.push(f)}else{f.x=o[0]+r*l*h;v=t;"center"==c&&(f.x+=r/2);m=d*(v-a)/(i-a);f.y=n.height-m-n.area[2],x.push(f)}}})),x}function Z(t,a,i,o,r,n,l,s,h){h=arguments.length>8&&void 0!==arguments[8]?arguments[8]:1;var c=[],x=n.height-n.area[0]-n.area[2],d=n.width-n.area[1]-n.area[3];return t.forEach((function(t,l){if(null===t)c.push(null);else{var s={};s.color=t.color,s.x=o[l];var p,f,u,g=t;if("object"===e(t)&&null!==t)if(t.constructor.toString().indexOf("Array")>-1)f=(p=[].concat(n.chartData.xAxisData.ranges)).shift(),u=p.pop(),g=t[1],s.x=n.area[3]+d*(t[0]-f)/(u-f);else g=t.value;s.x+=r/2;var y=x*(g*h-a)/(i-a);s.y=n.height-y-n.area[2],c.push(s)}})),c}function $(t,e,a,i,o,r,n,l){var s=arguments.length>8&&void 0!==arguments[8]?arguments[8]:1,h=[],c=r.height-r.area[0]-r.area[2],x=(r.width,r.area[1],r.area[3],o*n.widthRatio);return t.forEach((function(t,n){if(null===t)h.push(null);else{var l={};l.color=t.color,l.x=i[n],l.x+=o/2;var d=t.data,p=c*(d*s-e)/(a-e);l.y=r.height-p-r.area[2],l.value=d,l.width=x,h.push(l)}})),h}function K(t,a,i,o,r,n,l){var s=arguments.length>7&&void 0!==arguments[7]?arguments[7]:1,h=[],c=(n.height,n.area[0],n.area[2],n.width-n.area[1]-n.area[3]);return t.forEach((function(t,r){if(null===t)h.push(null);else{var l={};l.color=t.color,l.y=o[r];var x=t;"object"===e(t)&&null!==t&&(x=t.value);var d=c*(x-a)/(i-a);d*=s,l.height=d,l.value=x,l.x=d+n.area[3],h.push(l)}})),h}function Q(t,a,i,o,r,n,l,s,h){var c=arguments.length>9&&void 0!==arguments[9]?arguments[9]:1,x=[],d=n.height-n.area[0]-n.area[2];return t.forEach((function(t,l){if(null===t)x.push(null);else{var p={};if(p.color=t.color,p.x=o[l]+Math.round(r/2),s>0){for(var f=0,u=0;u<=s;u++)f+=h[u].data[l];var g=d*(f-a)/(i-a),y=d*(f-t-a)/(i-a)}else{f=t;"object"===e(t)&&null!==t&&(f=t.value);g=d*(f-a)/(i-a),y=0}var v=y;g*=c,v*=c,p.y=n.height-Math.round(g)-n.area[2],p.y0=n.height-Math.round(v)-n.area[2],x.push(p)}})),x}function U(t,a,i,o,r,n,l,s,h){var c=arguments.length>9&&void 0!==arguments[9]?arguments[9]:1,x=[],d=n.width-n.area[1]-n.area[3];return t.forEach((function(t,r){if(null===t)x.push(null);else{var l={};if(l.color=t.color,l.y=o[r],s>0){for(var p=0,f=0;f<=s;f++)p+=h[f].data[r];var u=d*(p-a)/(i-a),g=d*(p-t-a)/(i-a)}else{p=t;"object"===e(t)&&null!==t&&(p=t.value);u=d*(p-a)/(i-a),g=0}var y=g;u*=c,y*=c,l.height=u-y,l.x=n.area[3]+u,l.x0=n.area[3]+y,x.push(l)}})),x}function V(t,a,i,o,r){var n;n="stack"==o?y(t,a.categories.length):g(t);var l=[];(n=n.filter((function(t){return"object"===e(t)&&null!==t?t.constructor.toString().indexOf("Array")>-1?null!==t:null!==t.value:null!==t}))).map((function(t){"object"===e(t)?t.constructor.toString().indexOf("Array")>-1?"candle"==a.type?t.map((function(t){l.push(t)})):l.push(t[1]):l.push(t.value):l.push(t)}));var s=r.min||0,h=r.max||0;l.length>0&&(s=Math.min.apply(this,l),h=Math.max.apply(this,l)),s===h&&(0==h?h=10:s=0);for(var c=f(s,h),x=void 0===r.min||null===r.min?c.minRange:r.min,d=void 0===r.max||null===r.max?c.maxRange:r.max,p=(d-x)/a.yAxis.splitNumber,u=[],v=0;v<=a.yAxis.splitNumber;v++)u.push(x+p*v);return u.reverse()}function tt(t,e,a,r){var n=i({},{type:""},e.extra.column),l=e.yAxis.data.length,s=new Array(l);if(l>0){for(var h=0;h<l;h++){s[h]=[];for(var c=0;c<t.length;c++)t[c].index==h&&s[h].push(t[c])}for(var x=new Array(l),d=new Array(l),p=new Array(l),f=function(t){var i=e.yAxis.data[t];1==e.yAxis.disabled&&(i.disabled=!0),"categories"===i.type?(i.formatter||(i.formatter=function(t,e,a){return t+(i.unit||"")}),i.categories=i.categories||e.categories,x[t]=i.categories):(i.formatter||(i.formatter=function(t,e,a){return o.toFixed(t,i.tofix||0)+(i.unit||"")}),x[t]=V(s[t],e,a,n.type,i,t));var r=i.fontSize*e.pix||a.fontSize;p[t]={position:i.position?i.position:"left",width:0},d[t]=x[t].map((function(a,o){return a=i.formatter(a,o,e),p[t].width=Math.max(p[t].width,u(a,r)+5),a}));var l=i.calibration?4*e.pix:0;p[t].width+=l+3*e.pix,!0===i.disabled&&(p[t].width=0)},g=0;g<l;g++)f(g)}else{x=new Array(1),d=new Array(1),p=new Array(1);"bar"===e.type?(x[0]=e.categories,e.yAxis.formatter||(e.yAxis.formatter=function(t,e,a){return t+(a.yAxis.unit||"")})):(e.yAxis.formatter||(e.yAxis.formatter=function(t,e,a){return t.toFixed(a.yAxis.tofix)+(a.yAxis.unit||"")}),x[0]=V(t,e,a,n.type,{})),p[0]={position:"left",width:0};var y=e.yAxis.fontSize*e.pix||a.fontSize;d[0]=x[0].map((function(t,a){return t=e.yAxis.formatter(t,a,e),p[0].width=Math.max(p[0].width,u(t,y)+5),t})),p[0].width+=3*e.pix,!0===e.yAxis.disabled?(p[0]={position:"left",width:0},e.yAxis.data[0]={disabled:!0}):(e.yAxis.data[0]={disabled:!1,position:"left",max:e.yAxis.max,min:e.yAxis.min,formatter:e.yAxis.formatter},"bar"===e.type&&(e.yAxis.data[0].categories=e.categories,e.yAxis.data[0].type="categories"))}return{rangesFormat:d,ranges:x,yAxisWidth:p}}function et(t,e){!0!==e.rotateLock?(t.translate(e.height,0),t.rotate(90*Math.PI/180)):!0!==e._rotate_&&(t.translate(e.height,0),t.rotate(90*Math.PI/180),e._rotate_=!0)}function at(t,e,a,i,o){if(i.beginPath(),"hollow"==o.dataPointShapeType?(i.setStrokeStyle(e),i.setFillStyle(o.background),i.setLineWidth(2*o.pix)):(i.setStrokeStyle("#ffffff"),i.setFillStyle(e),i.setLineWidth(1*o.pix)),"diamond"===a)t.forEach((function(t,e){null!==t&&(i.moveTo(t.x,t.y-4.5),i.lineTo(t.x-4.5,t.y),i.lineTo(t.x,t.y+4.5),i.lineTo(t.x+4.5,t.y),i.lineTo(t.x,t.y-4.5))}));else if("circle"===a)t.forEach((function(t,e){null!==t&&(i.moveTo(t.x+2.5*o.pix,t.y),i.arc(t.x,t.y,3*o.pix,0,2*Math.PI,!1))}));else if("square"===a)t.forEach((function(t,e){null!==t&&(i.moveTo(t.x-3.5,t.y-3.5),i.rect(t.x-3.5,t.y-3.5,7,7))}));else if("triangle"===a)t.forEach((function(t,e){null!==t&&(i.moveTo(t.x,t.y-4.5),i.lineTo(t.x-4.5,t.y+4.5),i.lineTo(t.x+4.5,t.y+4.5),i.lineTo(t.x,t.y-4.5))}));else if("none"===a)return;i.closePath(),i.fill(),i.stroke()}function it(t,e,a,i,o,r,n){if(o.tooltip&&!(o.tooltip.group.length>0&&0==o.tooltip.group.includes(n))){var l="number"==typeof o.tooltip.index?o.tooltip.index:o.tooltip.index[o.tooltip.group.indexOf(n)];if(i.beginPath(),"hollow"==r.activeType?(i.setStrokeStyle(e),i.setFillStyle(o.background),i.setLineWidth(2*o.pix)):(i.setStrokeStyle("#ffffff"),i.setFillStyle(e),i.setLineWidth(1*o.pix)),"diamond"===a)t.forEach((function(t,e){null!==t&&l==e&&(i.moveTo(t.x,t.y-4.5),i.lineTo(t.x-4.5,t.y),i.lineTo(t.x,t.y+4.5),i.lineTo(t.x+4.5,t.y),i.lineTo(t.x,t.y-4.5))}));else if("circle"===a)t.forEach((function(t,e){null!==t&&l==e&&(i.moveTo(t.x+2.5*o.pix,t.y),i.arc(t.x,t.y,3*o.pix,0,2*Math.PI,!1))}));else if("square"===a)t.forEach((function(t,e){null!==t&&l==e&&(i.moveTo(t.x-3.5,t.y-3.5),i.rect(t.x-3.5,t.y-3.5,7,7))}));else if("triangle"===a)t.forEach((function(t,e){null!==t&&l==e&&(i.moveTo(t.x,t.y-4.5),i.lineTo(t.x-4.5,t.y+4.5),i.lineTo(t.x+4.5,t.y+4.5),i.lineTo(t.x,t.y-4.5))}));else if("none"===a)return;i.closePath(),i.fill(),i.stroke()}}function ot(t,e,a,i){var o=t.title.fontSize||e.titleFontSize,r=t.subtitle.fontSize||e.subtitleFontSize,n=t.title.name||"",l=t.subtitle.name||"",s=t.title.color||t.fontColor,h=t.subtitle.color||t.fontColor,c=n?o:0,x=l?r:0;if(l){var d=u(l,r*t.pix),p=i.x-d/2+(t.subtitle.offsetX||0)*t.pix,f=i.y+r*t.pix/2+(t.subtitle.offsetY||0)*t.pix;n&&(f+=(c*t.pix+5)/2),a.beginPath(),a.setFontSize(r*t.pix),a.setFillStyle(h),a.fillText(l,p,f),a.closePath(),a.stroke()}if(n){var g=u(n,o*t.pix),y=i.x-g/2+(t.title.offsetX||0),v=i.y+o*t.pix/2+(t.title.offsetY||0)*t.pix;l&&(v-=(x*t.pix+5)/2),a.beginPath(),a.setFontSize(o*t.pix),a.setFillStyle(s),a.fillText(n,y,v),a.closePath(),a.stroke()}}function rt(t,a,i,o,r){var n=a.data,l=a.textOffset?a.textOffset:0;t.forEach((function(t,s){if(null!==t){o.beginPath();var h=a.textSize?a.textSize*r.pix:i.fontSize;o.setFontSize(h),o.setFillStyle(a.textColor||r.fontColor);var c=n[s];"object"===e(n[s])&&null!==n[s]&&(c=n[s].constructor.toString().indexOf("Array")>-1?n[s][1]:n[s].value);var x=a.formatter?a.formatter(c,s,a,r):c;o.setTextAlign("center"),o.fillText(String(x),t.x,t.y-4+l*r.pix),o.closePath(),o.stroke(),o.setTextAlign("left")}}))}function nt(t,a,i,o,r){var n=a.data,l=a.textOffset?a.textOffset:0,s=r.extra.column.labelPosition;t.forEach((function(t,h){if(null!==t){o.beginPath();var c=a.textSize?a.textSize*r.pix:i.fontSize;o.setFontSize(c),o.setFillStyle(a.textColor||r.fontColor);var x=n[h];"object"===e(n[h])&&null!==n[h]&&(x=n[h].constructor.toString().indexOf("Array")>-1?n[h][1]:n[h].value);var d=a.formatter?a.formatter(x,h,a,r):x;o.setTextAlign("center");var p=t.y-4*r.pix+l*r.pix;t.y>a.zeroPoints&&(p=t.y+l*r.pix+c),"insideTop"==s&&(p=t.y+c+l*r.pix,t.y>a.zeroPoints&&(p=t.y-l*r.pix-4*r.pix)),"center"==s&&(p=t.y+l*r.pix+(r.height-r.area[2]-t.y+c)/2,a.zeroPoints<r.height-r.area[2]&&(p=t.y+l*r.pix+(a.zeroPoints-t.y+c)/2),t.y>a.zeroPoints&&(p=t.y-l*r.pix-(t.y-a.zeroPoints-c)/2),"stack"==r.extra.column.type&&(p=t.y+l*r.pix+(t.y0-t.y+c)/2)),"bottom"==s&&(p=r.height-r.area[2]+l*r.pix-4*r.pix,a.zeroPoints<r.height-r.area[2]&&(p=a.zeroPoints+l*r.pix-4*r.pix),t.y>a.zeroPoints&&(p=a.zeroPoints-l*r.pix+c+2*r.pix),"stack"==r.extra.column.type&&(p=t.y0+l*r.pix-4*r.pix)),o.fillText(String(d),t.x,p),o.closePath(),o.stroke(),o.setTextAlign("left")}}))}function lt(t,e,a,i,o,r){e.data;var n=e.textOffset?e.textOffset:0;o.extra.mount.labelPosition;t.forEach((function(t,l){if(null!==t){i.beginPath();var s=e[l].textSize?e[l].textSize*o.pix:a.fontSize;i.setFontSize(s),i.setFillStyle(e[l].textColor||o.fontColor);var h=t.value,c=e[l].formatter?e[l].formatter(h,l,e,o):h;i.setTextAlign("center");var x=t.y-4*o.pix+n*o.pix;t.y>r&&(x=t.y+n*o.pix+s),i.fillText(String(c),t.x,x),i.closePath(),i.stroke(),i.setTextAlign("left")}}))}function st(t,a,i,o,r){var n=a.data;a.textOffset&&a.textOffset;t.forEach((function(t,l){if(null!==t){o.beginPath();var s=a.textSize?a.textSize*r.pix:i.fontSize;o.setFontSize(s),o.setFillStyle(a.textColor||r.fontColor);var h=n[l];"object"===e(n[l])&&null!==n[l]&&(h=n[l].value);var c=a.formatter?a.formatter(h,l,a,r):h;o.setTextAlign("left"),o.fillText(String(c),t.x+4*r.pix,t.y+s/2-3),o.closePath(),o.stroke()}}))}function ht(t,e,a,i,o,r){e=(e-=t.width/2+t.labelOffset*i.pix)<10?10:e;for(var n=(t.endAngle<t.startAngle?2+t.endAngle-t.startAngle:t.startAngle-t.endAngle)/t.splitLine.splitNumber,l=(t.endNumber-t.startNumber)/t.splitLine.splitNumber,s=t.startAngle,h=t.startNumber,c=0;c<t.splitLine.splitNumber+1;c++){var x={x:e*Math.cos(s*Math.PI),y:e*Math.sin(s*Math.PI)},d=t.formatter?t.formatter(h,c,i):h;x.x+=a.x-u(d,o.fontSize)/2,x.y+=a.y;var p=x.x,f=x.y;r.beginPath(),r.setFontSize(o.fontSize),r.setFillStyle(t.labelColor||i.fontColor),r.fillText(d,p,f+o.fontSize/2),r.closePath(),r.stroke(),(s+=n)>=2&&(s%=2),h+=l}}function ct(t,e,a,i,r,n){var l=i.extra.radar||{};t.forEach((function(t,s){if(!0===l.labelPointShow&&""!==i.categories[s]){var h={x:e*Math.cos(t),y:e*Math.sin(t)},x=c(h.x,h.y,a);n.setFillStyle(l.labelPointColor),n.beginPath(),n.arc(x.x,x.y,l.labelPointRadius*i.pix,0,2*Math.PI,!1),n.closePath(),n.fill()}if(!0===l.labelShow){var d={x:(e+r.radarLabelTextMargin*i.pix)*Math.cos(t),y:(e+r.radarLabelTextMargin*i.pix)*Math.sin(t)},p=c(d.x,d.y,a),f=p.x,g=p.y;o.approximatelyEqual(d.x,0)?f-=u(i.categories[s]||"",r.fontSize)/2:d.x<0&&(f-=u(i.categories[s]||"",r.fontSize)),n.beginPath(),n.setFontSize(r.fontSize),n.setFillStyle(l.labelColor||i.fontColor),n.fillText(i.categories[s]||"",f,g+r.fontSize/2),n.closePath(),n.stroke()}}))}function xt(t,e,a,i,r,n){for(var l=a.pieChartLinePadding,s=[],h=null,d=t.map((function(a,i){var r=a.formatter?a.formatter(a,i,t,e):o.toFixed(100*a._proportion_.toFixed(4))+"%";r=a.labelText?a.labelText:r;var n=2*Math.PI-(a._start_+2*Math.PI*a._proportion_/2);return a._rose_proportion_&&(n=2*Math.PI-(a._start_+2*Math.PI*a._rose_proportion_/2)),{arc:n,text:r,color:a.color,radius:a._radius_,textColor:a.textColor,textSize:a.textSize,labelShow:a.labelShow}})),p=0;p<d.length;p++){var f=d[p],g=Math.cos(f.arc)*(f.radius+l),y=Math.sin(f.arc)*(f.radius+l),v=Math.cos(f.arc)*f.radius,m=Math.sin(f.arc)*f.radius,S=g>=0?g+a.pieChartTextPadding:g-a.pieChartTextPadding,b=y,A=u(f.text,f.textSize*e.pix||a.fontSize),T=b;h&&o.isSameXCoordinateArea(h.start,{x:S})&&(T=S>0?Math.min(b,h.start.y):g<0||b>0?Math.max(b,h.start.y):Math.min(b,h.start.y)),S<0&&(S-=A),h=x({lineStart:{x:v,y:m},lineEnd:{x:g,y:y},start:{x:S,y:T},width:A,height:a.fontSize,text:f.text,color:f.color,textColor:f.textColor,textSize:f.textSize},h),s.push(h)}for(var P=0;P<s.length;P++)if(!1!==d[P].labelShow){var w=s[P],C=c(w.lineStart.x,w.lineStart.y,n),M=c(w.lineEnd.x,w.lineEnd.y,n),_=c(w.start.x,w.start.y,n);i.setLineWidth(1*e.pix),i.setFontSize(w.textSize*e.pix||a.fontSize),i.beginPath(),i.setStrokeStyle(w.color),i.setFillStyle(w.color),i.moveTo(C.x,C.y);var F=w.start.x<0?_.x+w.width:_.x,D=w.start.x<0?_.x-5:_.x+5;i.quadraticCurveTo(M.x,M.y,F,_.y),i.moveTo(C.x,C.y),i.stroke(),i.closePath(),i.beginPath(),i.moveTo(_.x+w.width,_.y),i.arc(F,_.y,2*e.pix,0,2*Math.PI),i.closePath(),i.fill(),i.beginPath(),i.setFontSize(w.textSize*e.pix||a.fontSize),i.setFillStyle(w.textColor||e.fontColor),i.fillText(w.text,D,_.y+3),i.closePath(),i.stroke(),i.closePath()}}function dt(t,e,a){for(var o=i({},{type:"solid",dashLength:4,data:[]},t.extra.markLine),n=t.area[3],l=t.width-t.area[1],s=function(t,e){for(var a,i,o=e.height-e.area[0]-e.area[2],r=0;r<t.length;r++){t[r].yAxisIndex=t[r].yAxisIndex?t[r].yAxisIndex:0;var n=[].concat(e.chartData.yAxisData.ranges[t[r].yAxisIndex]);a=n.pop(),i=n.shift();var l=o*(t[r].value-a)/(i-a);t[r].y=e.height-Math.round(l)-e.area[2]}return t}(o.data,t),h=0;h<s.length;h++){var c=i({},{lineColor:"#DE4A42",showLabel:!1,labelFontSize:13,labelPadding:6,labelFontColor:"#666666",labelBgColor:"#DFE8FF",labelBgOpacity:.8,labelAlign:"left",labelOffsetX:0,labelOffsetY:0},s[h]);if("dash"==o.type&&a.setLineDash([o.dashLength,o.dashLength]),a.setStrokeStyle(c.lineColor),a.setLineWidth(1*t.pix),a.beginPath(),a.moveTo(n,c.y),a.lineTo(l,c.y),a.stroke(),a.setLineDash([]),c.showLabel){var x=c.labelFontSize*t.pix,d=c.labelText?c.labelText:c.value;a.setFontSize(x);var p=u(d,x)+c.labelPadding*t.pix*2,f="left"==c.labelAlign?t.area[3]-p:t.width-t.area[1];f+=c.labelOffsetX;var g=c.y-.5*x-c.labelPadding*t.pix;g+=c.labelOffsetY;var y=f+c.labelPadding*t.pix;c.y;a.setFillStyle(r(c.labelBgColor,c.labelBgOpacity)),a.setStrokeStyle(c.labelBgColor),a.setLineWidth(1*t.pix),a.beginPath(),a.rect(f,g,p,x+2*c.labelPadding*t.pix),a.closePath(),a.stroke(),a.fill(),a.setFontSize(x),a.setTextAlign("left"),a.setFillStyle(c.labelFontColor),a.fillText(String(d),y,g+x+c.labelPadding*t.pix/2),a.stroke(),a.setTextAlign("left")}}}function pt(t,e,a,o,n){var l=i({},{gridType:"solid",dashLength:4},t.extra.tooltip),s=t.area[3],h=t.width-t.area[1];if("dash"==l.gridType&&a.setLineDash([l.dashLength,l.dashLength]),a.setStrokeStyle(l.gridColor||"#cccccc"),a.setLineWidth(1*t.pix),a.beginPath(),a.moveTo(s,t.tooltip.offset.y),a.lineTo(h,t.tooltip.offset.y),a.stroke(),a.setLineDash([]),l.yAxisLabel)for(var c=l.boxPadding*t.pix,x=function(t,e,a,i,o){for(var r=[].concat(a.chartData.yAxisData.ranges),n=a.height-a.area[0]-a.area[2],l=a.area[0],s=[],h=0;h<r.length;h++){var c=Math.max.apply(this,r[h]),x=c-(c-Math.min.apply(this,r[h]))*(t-l)/n;x=a.yAxis.data&&a.yAxis.data[h].formatter?a.yAxis.data[h].formatter(x,h,a):x.toFixed(0),s.push(String(x))}return s}(t.tooltip.offset.y,t.series,t),d=t.chartData.yAxisData.yAxisWidth,p=t.area[3],f=t.width-t.area[1],g=0;g<x.length;g++){a.setFontSize(l.fontSize*t.pix);var y,v=u(x[g],l.fontSize*t.pix),m=void 0,S=void 0;"left"==d[g].position?(m=p-(v+2*c)-2*t.pix,S=Math.max(m,m+v+2*c)):(m=f+2*t.pix,S=Math.max(m+d[g].width,m+v+2*c));var b=m+((y=S-m)-v)/2,A=t.tooltip.offset.y;a.beginPath(),a.setFillStyle(r(l.labelBgColor||e.toolTipBackground,l.labelBgOpacity||e.toolTipOpacity)),a.setStrokeStyle(l.labelBgColor||e.toolTipBackground),a.setLineWidth(1*t.pix),a.rect(m,A-.5*e.fontSize-c,y,e.fontSize+2*c),a.closePath(),a.stroke(),a.fill(),a.beginPath(),a.setFontSize(e.fontSize),a.setFillStyle(l.labelFontColor||t.fontColor),a.fillText(x[g],b,A+.5*e.fontSize),a.closePath(),a.stroke(),"left"==d[g].position?p-=d[g].width+t.yAxis.padding*t.pix:f+=d[g].width+t.yAxis.padding*t.pix}}function ft(t,e,a,o,n){var l=i({},{activeBgColor:"#000000",activeBgOpacity:.08,activeWidth:n},e.extra.column);l.activeWidth=l.activeWidth>n?n:l.activeWidth;var s=e.area[0],h=e.height-e.area[2];o.beginPath(),o.setFillStyle(r(l.activeBgColor,l.activeBgOpacity)),o.rect(t-l.activeWidth/2,s,l.activeWidth,h-s),o.closePath(),o.fill(),o.setFillStyle("#FFFFFF")}function ut(t,e,a,o,n){var l=i({},{activeBgColor:"#000000",activeBgOpacity:.08},e.extra.bar),s=e.area[3],h=e.width-e.area[1];o.beginPath(),o.setFillStyle(r(l.activeBgColor,l.activeBgOpacity)),o.rect(s,t-n/2,h-s,n),o.closePath(),o.fill(),o.setFillStyle("#FFFFFF")}function gt(t,e,a,o,n,l,s){var h=i({},{showBox:!0,showArrow:!0,showCategory:!1,bgColor:"#000000",bgOpacity:.7,borderColor:"#000000",borderWidth:0,borderRadius:0,borderOpacity:.7,boxPadding:3,fontColor:"#FFFFFF",fontSize:13,lineHeight:20,legendShow:!0,legendShape:"auto",splitLine:!0},a.extra.tooltip);1==h.showCategory&&a.categories&&t.unshift({text:a.categories[a.tooltip.index],color:null});var c=h.fontSize*a.pix,x=h.lineHeight*a.pix,d=h.boxPadding*a.pix,p=c,f=5*a.pix;0==h.legendShow&&(p=0,f=0);var g=h.showArrow?8*a.pix:0,y=!1;"line"!=a.type&&"mount"!=a.type&&"area"!=a.type&&"candle"!=a.type&&"mix"!=a.type||1==h.splitLine&&function(t,e,a,i){var o=e.extra.tooltip||{};o.gridType=null==o.gridType?"solid":o.gridType,o.dashLength=null==o.dashLength?4:o.dashLength;var n=e.area[0],l=e.height-e.area[2];if("dash"==o.gridType&&i.setLineDash([o.dashLength,o.dashLength]),i.setStrokeStyle(o.gridColor||"#cccccc"),i.setLineWidth(1*e.pix),i.beginPath(),i.moveTo(t,n),i.lineTo(t,l),i.stroke(),i.setLineDash([]),o.xAxisLabel){var s=e.categories[e.tooltip.index];i.setFontSize(a.fontSize);var h=u(s,a.fontSize),c=t-.5*h,x=l+2*e.pix;i.beginPath(),i.setFillStyle(r(o.labelBgColor||a.toolTipBackground,o.labelBgOpacity||a.toolTipOpacity)),i.setStrokeStyle(o.labelBgColor||a.toolTipBackground),i.setLineWidth(1*e.pix),i.rect(c-o.boxPadding*e.pix,x,h+2*o.boxPadding*e.pix,a.fontSize+2*o.boxPadding*e.pix),i.closePath(),i.stroke(),i.fill(),i.beginPath(),i.setFontSize(a.fontSize),i.setFillStyle(o.labelFontColor||e.fontColor),i.fillText(String(s),c,x+o.boxPadding*e.pix+a.fontSize),i.closePath(),i.stroke()}}(a.tooltip.offset.x,a,o,n),(e=i({x:0,y:0},e)).y-=8*a.pix;var v=t.map((function(t){return u(t.text,c)})),m=p+f+4*d+Math.max.apply(null,v),S=2*d+t.length*x;if(0!=h.showBox){e.x-Math.abs(a._scrollDistance_||0)+g+m>a.width&&(y=!0),S+e.y>a.height&&(e.y=a.height-S),n.beginPath(),n.setFillStyle(r(h.bgColor,h.bgOpacity)),n.setLineWidth(h.borderWidth*a.pix),n.setStrokeStyle(r(h.borderColor,h.borderOpacity));var b=h.borderRadius;y?(m+g>a.width&&(e.x=a.width+Math.abs(a._scrollDistance_||0)+g+(m-a.width)),m>e.x&&(e.x=a.width+Math.abs(a._scrollDistance_||0)+g+(m-a.width)),h.showArrow&&(n.moveTo(e.x,e.y+10*a.pix),n.lineTo(e.x-g,e.y+10*a.pix+5*a.pix)),n.arc(e.x-g-b,e.y+S-b,b,0,Math.PI/2,!1),n.arc(e.x-g-Math.round(m)+b,e.y+S-b,b,Math.PI/2,Math.PI,!1),n.arc(e.x-g-Math.round(m)+b,e.y+b,b,-Math.PI,-Math.PI/2,!1),n.arc(e.x-g-b,e.y+b,b,-Math.PI/2,0,!1),h.showArrow&&(n.lineTo(e.x-g,e.y+10*a.pix-5*a.pix),n.lineTo(e.x,e.y+10*a.pix))):(h.showArrow&&(n.moveTo(e.x,e.y+10*a.pix),n.lineTo(e.x+g,e.y+10*a.pix-5*a.pix)),n.arc(e.x+g+b,e.y+b,b,-Math.PI,-Math.PI/2,!1),n.arc(e.x+g+Math.round(m)-b,e.y+b,b,-Math.PI/2,0,!1),n.arc(e.x+g+Math.round(m)-b,e.y+S-b,b,0,Math.PI/2,!1),n.arc(e.x+g+b,e.y+S-b,b,Math.PI/2,Math.PI,!1),h.showArrow&&(n.lineTo(e.x+g,e.y+10*a.pix+5*a.pix),n.lineTo(e.x,e.y+10*a.pix))),n.closePath(),n.fill(),h.borderWidth>0&&n.stroke(),h.legendShow&&t.forEach((function(t,i){if(null!==t.color){n.beginPath(),n.setFillStyle(t.color);var o=e.x+g+2*d,r=e.y+(x-c)/2+x*i+d+1;switch(y&&(o=e.x-m-g+2*d),t.legendShape){case"line":n.moveTo(o,r+.5*p-2*a.pix),n.fillRect(o,r+.5*p-2*a.pix,p,4*a.pix);break;case"triangle":n.moveTo(o+7.5*a.pix,r+.5*p-5*a.pix),n.lineTo(o+2.5*a.pix,r+.5*p+5*a.pix),n.lineTo(o+12.5*a.pix,r+.5*p+5*a.pix),n.lineTo(o+7.5*a.pix,r+.5*p-5*a.pix);break;case"diamond":n.moveTo(o+7.5*a.pix,r+.5*p-5*a.pix),n.lineTo(o+2.5*a.pix,r+.5*p),n.lineTo(o+7.5*a.pix,r+.5*p+5*a.pix),n.lineTo(o+12.5*a.pix,r+.5*p),n.lineTo(o+7.5*a.pix,r+.5*p-5*a.pix);break;case"circle":n.moveTo(o+7.5*a.pix,r+.5*p),n.arc(o+7.5*a.pix,r+.5*p,5*a.pix,0,2*Math.PI);break;case"rect":n.moveTo(o,r+.5*p-5*a.pix),n.fillRect(o,r+.5*p-5*a.pix,15*a.pix,10*a.pix);break;case"square":n.moveTo(o+2*a.pix,r+.5*p-5*a.pix),n.fillRect(o+2*a.pix,r+.5*p-5*a.pix,10*a.pix,10*a.pix);break;default:n.moveTo(o,r+.5*p-5*a.pix),n.fillRect(o,r+.5*p-5*a.pix,15*a.pix,10*a.pix)}n.closePath(),n.fill()}})),t.forEach((function(t,a){var i=e.x+g+2*d+p+f;y&&(i=e.x-m-g+2*d+p+f);var o=e.y+x*a+(x-c)/2-1+d+c;n.beginPath(),n.setFontSize(c),n.setTextBaseline("normal"),n.setFillStyle(h.fontColor),n.fillText(t.text,i,o),n.closePath(),n.stroke()}))}}function yt(t,e,a,i,o,r){(t.extra.tooltip||{}).horizentalLine&&t.tooltip&&1===i&&("line"==t.type||"area"==t.type||"column"==t.type||"mount"==t.type||"candle"==t.type||"mix"==t.type)&&pt(t,e,a),a.save(),t._scrollDistance_&&0!==t._scrollDistance_&&!0===t.enableScroll&&a.translate(t._scrollDistance_,0),t.tooltip&&t.tooltip.textList&&t.tooltip.textList.length&&1===i&&gt(t.tooltip.textList,t.tooltip.offset,t,e,a),a.restore()}function vt(t,e,a,i){var o=e.chartData.xAxisData,r=o.xAxisPoints,n=o.startX,l=o.endX,s=o.eachSpacing,h="center";"bar"!=e.type&&"line"!=e.type&&"area"!=e.type&&"scatter"!=e.type&&"bubble"!=e.type||(h=e.xAxis.boundaryGap);var c=e.height-e.area[2],x=e.area[0];if(e.enableScroll&&e.xAxis.scrollShow){var d=e.height-e.area[2]+a.xAxisHeight,p=l-n,f=s*(r.length-1);"mount"==e.type&&e.extra&&e.extra.mount&&e.extra.mount.widthRatio&&e.extra.mount.widthRatio>1&&(e.extra.mount.widthRatio>2&&(e.extra.mount.widthRatio=2),f+=(e.extra.mount.widthRatio-1)*s);var g=p*p/f,y=0;e._scrollDistance_&&(y=-e._scrollDistance_*p/f),i.beginPath(),i.setLineCap("round"),i.setLineWidth(6*e.pix),i.setStrokeStyle(e.xAxis.scrollBackgroundColor||"#EFEBEF"),i.moveTo(n,d),i.lineTo(l,d),i.stroke(),i.closePath(),i.beginPath(),i.setLineCap("round"),i.setLineWidth(6*e.pix),i.setStrokeStyle(e.xAxis.scrollColor||"#A6A6A6"),i.moveTo(n+y,d),i.lineTo(n+y+g,d),i.stroke(),i.closePath(),i.setLineCap("butt")}if(i.save(),e._scrollDistance_&&0!==e._scrollDistance_&&i.translate(e._scrollDistance_,0),!0===e.xAxis.calibration&&(i.setStrokeStyle(e.xAxis.gridColor||"#cccccc"),i.setLineCap("butt"),i.setLineWidth(1*e.pix),r.forEach((function(t,a){a>0&&(i.beginPath(),i.moveTo(t-s/2,c),i.lineTo(t-s/2,c+3*e.pix),i.closePath(),i.stroke())}))),!0!==e.xAxis.disableGrid&&(i.setStrokeStyle(e.xAxis.gridColor||"#cccccc"),i.setLineCap("butt"),i.setLineWidth(1*e.pix),"dash"==e.xAxis.gridType&&i.setLineDash([e.xAxis.dashLength*e.pix,e.xAxis.dashLength*e.pix]),e.xAxis.gridEval=e.xAxis.gridEval||1,r.forEach((function(t,a){a%e.xAxis.gridEval==0&&(i.beginPath(),i.moveTo(t,c),i.lineTo(t,x),i.stroke())})),i.setLineDash([])),!0!==e.xAxis.disabled){var v=t.length;e.xAxis.labelCount&&(v=e.xAxis.itemCount?Math.ceil(t.length/e.xAxis.itemCount*e.xAxis.labelCount):e.xAxis.labelCount,v-=1);for(var m=Math.ceil(t.length/v),S=[],b=t.length,A=0;A<b;A++)A%m!=0?S.push(""):S.push(t[A]);S[b-1]=t[b-1];var T=e.xAxis.fontSize*e.pix||a.fontSize;0===a._xAxisTextAngle_?S.forEach((function(t,a){var o=e.xAxis.formatter?e.xAxis.formatter(t,a,e):t,n=-u(String(o),T)/2;"center"==h&&(n+=s/2);e.xAxis.scrollShow&&e.pix;var l=e._scrollDistance_||0,x="center"==h?r[a]+s/2:r[a];x-Math.abs(l)>=e.area[3]-1&&x-Math.abs(l)<=e.width-e.area[1]+1&&(i.beginPath(),i.setFontSize(T),i.setFillStyle(e.xAxis.fontColor||e.fontColor),i.fillText(String(o),r[a]+n,c+e.xAxis.marginTop*e.pix+(e.xAxis.lineHeight-e.xAxis.fontSize)*e.pix/2+e.xAxis.fontSize*e.pix),i.closePath(),i.stroke())})):S.forEach((function(t,o){var n=e.xAxis.formatter?e.xAxis.formatter(t):t,l=e._scrollDistance_||0,x="center"==h?r[o]+s/2:r[o];if(x-Math.abs(l)>=e.area[3]-1&&x-Math.abs(l)<=e.width-e.area[1]+1){i.save(),i.beginPath(),i.setFontSize(T),i.setFillStyle(e.xAxis.fontColor||e.fontColor);var d=u(String(n),T),p=r[o];"center"==h&&(p=r[o]+s/2);e.xAxis.scrollShow&&6*e.pix;var f=c+e.xAxis.marginTop*e.pix+T-T*Math.abs(Math.sin(a._xAxisTextAngle_));e.xAxis.rotateAngle<0?(p-=T/2,d=0):(p+=T/2,d=-d),i.translate(p,f),i.rotate(-1*a._xAxisTextAngle_),i.fillText(String(n),d,0),i.closePath(),i.stroke(),i.restore()}}))}i.restore(),e.xAxis.title&&(i.beginPath(),i.setFontSize(e.xAxis.titleFontSize*e.pix),i.setFillStyle(e.xAxis.titleFontColor),i.fillText(String(e.xAxis.title),e.width-e.area[1]+e.xAxis.titleOffsetX*e.pix,e.height-e.area[2]+e.xAxis.marginTop*e.pix+(e.xAxis.lineHeight-e.xAxis.titleFontSize)*e.pix/2+(e.xAxis.titleFontSize+e.xAxis.titleOffsetY)*e.pix),i.closePath(),i.stroke()),e.xAxis.axisLine&&(i.beginPath(),i.setStrokeStyle(e.xAxis.axisLineColor),i.setLineWidth(1*e.pix),i.moveTo(n,e.height-e.area[2]),i.lineTo(l,e.height-e.area[2]),i.stroke())}function mt(t,e,a,i){if(!0!==e.yAxis.disableGrid){var o=(e.height-e.area[0]-e.area[2])/e.yAxis.splitNumber,r=e.area[3],n=e.chartData.xAxisData.xAxisPoints,l=e.chartData.xAxisData.eachSpacing,s=l*(n.length-1);"mount"==e.type&&e.extra&&e.extra.mount&&e.extra.mount.widthRatio&&e.extra.mount.widthRatio>1&&(e.extra.mount.widthRatio>2&&(e.extra.mount.widthRatio=2),s+=(e.extra.mount.widthRatio-1)*l);var h=r+s,c=[],x=1;!1===e.xAxis.axisLine&&(x=0);for(var d=x;d<e.yAxis.splitNumber+1;d++)c.push(e.height-e.area[2]-o*d);i.save(),e._scrollDistance_&&0!==e._scrollDistance_&&i.translate(e._scrollDistance_,0),"dash"==e.yAxis.gridType&&i.setLineDash([e.yAxis.dashLength*e.pix,e.yAxis.dashLength*e.pix]),i.setStrokeStyle(e.yAxis.gridColor),i.setLineWidth(1*e.pix),c.forEach((function(t,e){i.beginPath(),i.moveTo(r,t),i.lineTo(h,t),i.stroke()})),i.setLineDash([]),i.restore()}}function St(t,e,a,i){if(!0!==e.yAxis.disabled){var o=e.height-e.area[0]-e.area[2],r=o/e.yAxis.splitNumber,n=e.area[3],l=e.width-e.area[1],s=e.height-e.area[2];i.beginPath(),i.setFillStyle(e.background),1==e.enableScroll&&e.xAxis.scrollPosition&&"left"!==e.xAxis.scrollPosition&&i.fillRect(0,0,n,s+2*e.pix),1==e.enableScroll&&e.xAxis.scrollPosition&&"right"!==e.xAxis.scrollPosition&&i.fillRect(l,0,e.width,s+2*e.pix),i.closePath(),i.stroke();var h=e.area[3],c=e.width-e.area[1],x=e.area[3]+(e.width-e.area[1]-e.area[3])/2;if(e.yAxis.data)for(var d,p=function(){var t=e.yAxis.data[f];if(d=[],"categories"===t.type)for(var n=0;n<=t.categories.length;n++)d.push(e.area[0]+o/t.categories.length/2+o/t.categories.length*n);else for(var l=0;l<=e.yAxis.splitNumber;l++)d.push(e.area[0]+r*l);if(!0!==t.disabled){var s=e.chartData.yAxisData.rangesFormat[f],p=t.fontSize?t.fontSize*e.pix:a.fontSize,g=e.chartData.yAxisData.yAxisWidth[f],y=t.textAlign||"right";if(s.forEach((function(a,o){var r=d[o];i.beginPath(),i.setFontSize(p),i.setLineWidth(1*e.pix),i.setStrokeStyle(t.axisLineColor||"#cccccc"),i.setFillStyle(t.fontColor||e.fontColor);var n=0,l=4*e.pix;if("left"==g.position){switch(1==t.calibration&&(i.moveTo(h,r),i.lineTo(h-3*e.pix,r),l+=3*e.pix),y){case"left":i.setTextAlign("left"),n=h-g.width;break;case"right":i.setTextAlign("right"),n=h-l;break;default:i.setTextAlign("center"),n=h-g.width/2}i.fillText(String(a),n,r+p/2-3*e.pix)}else if("right"==g.position){switch(1==t.calibration&&(i.moveTo(c,r),i.lineTo(c+3*e.pix,r),l+=3*e.pix),y){case"left":i.setTextAlign("left"),n=c+l;break;case"right":i.setTextAlign("right"),n=c+g.width;break;default:i.setTextAlign("center"),n=c+g.width/2}i.fillText(String(a),n,r+p/2-3*e.pix)}else if("center"==g.position){switch(1==t.calibration&&(i.moveTo(x,r),i.lineTo(x-3*e.pix,r),l+=3*e.pix),y){case"left":i.setTextAlign("left"),n=x-g.width;break;case"right":i.setTextAlign("right"),n=x-l;break;default:i.setTextAlign("center"),n=x-g.width/2}i.fillText(String(a),n,r+p/2-3*e.pix)}i.closePath(),i.stroke(),i.setTextAlign("left")})),!1!==t.axisLine&&(i.beginPath(),i.setStrokeStyle(t.axisLineColor||"#cccccc"),i.setLineWidth(1*e.pix),"left"==g.position?(i.moveTo(h,e.height-e.area[2]),i.lineTo(h,e.area[0])):"right"==g.position?(i.moveTo(c,e.height-e.area[2]),i.lineTo(c,e.area[0])):"center"==g.position&&(i.moveTo(x,e.height-e.area[2]),i.lineTo(x,e.area[0])),i.stroke()),e.yAxis.showTitle){var v=t.titleFontSize*e.pix||a.fontSize,m=t.title;i.beginPath(),i.setFontSize(v),i.setFillStyle(t.titleFontColor||e.fontColor),"left"==g.position?i.fillText(m,h-u(m,v)/2+(t.titleOffsetX||0),e.area[0]-(10-(t.titleOffsetY||0))*e.pix):"right"==g.position?i.fillText(m,c-u(m,v)/2+(t.titleOffsetX||0),e.area[0]-(10-(t.titleOffsetY||0))*e.pix):"center"==g.position&&i.fillText(m,x-u(m,v)/2+(t.titleOffsetX||0),e.area[0]-(10-(t.titleOffsetY||0))*e.pix),i.closePath(),i.stroke()}"left"==g.position?h-=g.width+e.yAxis.padding*e.pix:c+=g.width+e.yAxis.padding*e.pix}},f=0;f<e.yAxis.data.length;f++)p()}}function bt(t,e,a,i,o){if(!1!==e.legend.show){var r=o.legendData,n=r.points,l=r.area,s=e.legend.padding*e.pix,h=e.legend.fontSize*e.pix,c=15*e.pix,x=5*e.pix,d=e.legend.itemGap*e.pix,p=Math.max(e.legend.lineHeight*e.pix,h);i.beginPath(),i.setLineWidth(e.legend.borderWidth*e.pix),i.setStrokeStyle(e.legend.borderColor),i.setFillStyle(e.legend.backgroundColor),i.moveTo(l.start.x,l.start.y),i.rect(l.start.x,l.start.y,l.width,l.height),i.closePath(),i.fill(),i.stroke(),n.forEach((function(t,o){var n,f=0;f=r.widthArr[o],n=r.heightArr[o];var g=0,y=0;if("top"==e.legend.position||"bottom"==e.legend.position){switch(e.legend.float){case"left":g=l.start.x+s;break;case"right":g=l.start.x+l.width-f;break;default:g=l.start.x+(l.width-f)/2}y=l.start.y+s+o*p}else f=0==o?0:r.widthArr[o-1],g=l.start.x+s+f,y=l.start.y+s+(l.height-n)/2;i.setFontSize(a.fontSize);for(var v=0;v<t.length;v++){var m=t[v];switch(m.area=[0,0,0,0],m.area[0]=g,m.area[1]=y,m.area[3]=y+p,i.beginPath(),i.setLineWidth(1*e.pix),i.setStrokeStyle(m.show?m.color:e.legend.hiddenColor),i.setFillStyle(m.show?m.color:e.legend.hiddenColor),m.legendShape){case"line":i.moveTo(g,y+.5*p-2*e.pix),i.fillRect(g,y+.5*p-2*e.pix,15*e.pix,4*e.pix);break;case"triangle":i.moveTo(g+7.5*e.pix,y+.5*p-5*e.pix),i.lineTo(g+2.5*e.pix,y+.5*p+5*e.pix),i.lineTo(g+12.5*e.pix,y+.5*p+5*e.pix),i.lineTo(g+7.5*e.pix,y+.5*p-5*e.pix);break;case"diamond":i.moveTo(g+7.5*e.pix,y+.5*p-5*e.pix),i.lineTo(g+2.5*e.pix,y+.5*p),i.lineTo(g+7.5*e.pix,y+.5*p+5*e.pix),i.lineTo(g+12.5*e.pix,y+.5*p),i.lineTo(g+7.5*e.pix,y+.5*p-5*e.pix);break;case"circle":i.moveTo(g+7.5*e.pix,y+.5*p),i.arc(g+7.5*e.pix,y+.5*p,5*e.pix,0,2*Math.PI);break;case"rect":i.moveTo(g,y+.5*p-5*e.pix),i.fillRect(g,y+.5*p-5*e.pix,15*e.pix,10*e.pix);break;case"square":i.moveTo(g+5*e.pix,y+.5*p-5*e.pix),i.fillRect(g+5*e.pix,y+.5*p-5*e.pix,10*e.pix,10*e.pix);break;case"none":break;default:i.moveTo(g,y+.5*p-5*e.pix),i.fillRect(g,y+.5*p-5*e.pix,15*e.pix,10*e.pix)}i.closePath(),i.fill(),i.stroke(),g+=c+x;var S=.5*p+.5*h-2,b=m.legendText?m.legendText:m.name;i.beginPath(),i.setFontSize(h),i.setFillStyle(m.show?e.legend.fontColor:e.legend.hiddenColor),i.fillText(b,g,y+S),i.closePath(),i.stroke(),"top"==e.legend.position||"bottom"==e.legend.position?(g+=u(b,h)+d,m.area[2]=g):(m.area[2]=g+u(b,h)+d,g-=c+x,y+=p)}}))}}function At(t,e,a,o){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,l=i({},{activeOpacity:.5,activeRadius:10,offsetAngle:0,labelWidth:15,ringWidth:30,customRadius:0,border:!1,borderWidth:2,borderColor:"#FFFFFF",centerColor:"#FFFFFF",linearType:"none",customColor:[]},"pie"==e.type?e.extra.pie:e.extra.ring),s={x:e.area[3]+(e.width-e.area[1]-e.area[3])/2,y:e.area[0]+(e.height-e.area[0]-e.area[2])/2};0==a.pieChartLinePadding&&(a.pieChartLinePadding=l.activeRadius*e.pix);var h=Math.min((e.width-e.area[1]-e.area[3])/2-a.pieChartLinePadding-a.pieChartTextPadding-a._pieTextMaxLength_,(e.height-e.area[0]-e.area[2])/2-a.pieChartLinePadding-a.pieChartTextPadding);h=h<10?10:h,l.customRadius>0&&(h=l.customRadius*e.pix),t=k(t,h,n);var c=l.activeRadius*e.pix;if(l.customColor=p(l.linearType,l.customColor,t,a),(t=t.map((function(t){return t._start_+=l.offsetAngle*Math.PI/180,t}))).forEach((function(t,a){e.tooltip&&e.tooltip.index==a&&(o.beginPath(),o.setFillStyle(r(t.color,l.activeOpacity||.5)),o.moveTo(s.x,s.y),o.arc(s.x,s.y,t._radius_+c,t._start_,t._start_+2*t._proportion_*Math.PI),o.closePath(),o.fill()),o.beginPath(),o.setLineWidth(l.borderWidth*e.pix),o.lineJoin="round",o.setStrokeStyle(l.borderColor);var i,n=t.color;"custom"==l.linearType&&((i=o.createCircularGradient?o.createCircularGradient(s.x,s.y,t._radius_):o.createRadialGradient(s.x,s.y,0,s.x,s.y,t._radius_)).addColorStop(0,r(l.customColor[t.linearIndex],1)),i.addColorStop(1,r(t.color,1)),n=i);o.setFillStyle(n),o.moveTo(s.x,s.y),o.arc(s.x,s.y,t._radius_,t._start_,t._start_+2*t._proportion_*Math.PI),o.closePath(),o.fill(),1==l.border&&o.stroke()})),"ring"===e.type){var x=.6*h;"number"==typeof l.ringWidth&&l.ringWidth>0&&(x=Math.max(0,h-l.ringWidth*e.pix)),o.beginPath(),o.setFillStyle(l.centerColor),o.moveTo(s.x,s.y),o.arc(s.x,s.y,x,0,2*Math.PI),o.closePath(),o.fill()}return!1!==e.dataLabel&&1===n&&xt(t,e,a,o,0,s),1===n&&"ring"===e.type&&ot(e,a,o,s),{center:s,radius:h,series:t}}function Tt(t,e){var a=Array(2),i=20037508.34*t/180,o=Math.log(Math.tan((90+e)*Math.PI/360))/(Math.PI/180);return o=20037508.34*o/180,a[0]=i,a[1]=o,a}function Pt(t,e,a,i,o,r){return{x:(e-a.xMin)*i+o,y:(a.yMax-t)*i+r}}function wt(t,e,a){return e[1]!=a[1]&&(!(e[1]>t[1]&&a[1]>t[1])&&(!(e[1]<t[1]&&a[1]<t[1])&&(!(e[1]==t[1]&&a[1]>t[1])&&(!(a[1]==t[1]&&e[1]>t[1])&&(!(e[0]<t[0]&&a[1]<t[1])&&!(a[0]-(a[0]-e[0])*(a[1]-t[1])/(a[1]-e[1])<t[0]))))))}function Ct(t,e,a){for(var i=0,o=0;o<e.length;o++){var r=e[o][0];1==e.length&&(r=e[o][0]);for(var n=0;n<r.length-1;n++){var l=r[n],s=r[n+1];a&&(l=Tt(r[n][0],r[n][1]),s=Tt(r[n+1][0],r[n+1][1])),wt(t,l,s)&&(i+=1)}}return i%2==1}function Mt(t,e,a){a=0==a?1:a;for(var i=[],o=0;o<a;o++)i[o]=Math.random();return Math.floor(i.reduce((function(t,e){return t+e}))/a*(e-t))+t}function _t(t,e,a,i){for(var o=!1,r=0;r<e.length;r++)if(e[r].area){if(!(t[3]<e[r].area[1]||t[0]>e[r].area[2]||t[1]>e[r].area[3]||t[2]<e[r].area[0])){o=!0;break}if(t[0]<0||t[1]<0||t[2]>a||t[3]>i){o=!0;break}o=!1}return o}function Ft(t,e,a){var i=t.series;switch(e){case"normal":for(var o=0;o<i.length;o++){for(var r=i[o].name,n=i[o].textSize*t.pix,l=u(r,n),s=void 0,h=void 0,c=void 0,x=0;;){if(x++,s=Mt(-t.width/2,t.width/2,5)-l/2,h=Mt(-t.height/2,t.height/2,5)+n/2,!_t(c=[s-5+t.width/2,h-5-n+t.height/2,s+l+5+t.width/2,h+5+t.height/2],i,t.width,t.height))break;if(1e3==x){c=[-100,-100,-100,-100];break}}i[o].area=c}break;case"vertical":for(var d=0;d<i.length;d++){for(var p=i[d].name,f=i[d].textSize*t.pix,g=u(p,f),y=Math.random()>.7,v=void 0,m=void 0,S=void 0,b=void 0,A=0;;){A++;var T=void 0;if(y?(v=Mt(-t.width/2,t.width/2,5)-g/2,S=[(m=Mt(-t.height/2,t.height/2,5)+f/2)-5-g+t.width/2,-v-5+t.height/2,m+5+t.width/2,-v+f+5+t.height/2],T=_t(b=[t.width-(t.width/2-t.height/2)-(-v+f+5+t.height/2)-5,t.height/2-t.width/2+(m-5-g+t.width/2)-5,t.width-(t.width/2-t.height/2)-(-v+f+5+t.height/2)+f,t.height/2-t.width/2+(m-5-g+t.width/2)+g+5],i,t.height,t.width)):(v=Mt(-t.width/2,t.width/2,5)-g/2,m=Mt(-t.height/2,t.height/2,5)+f/2,T=_t(S=[v-5+t.width/2,m-5-f+t.height/2,v+g+5+t.width/2,m+5+t.height/2],i,t.width,t.height)),!T)break;if(1e3==A){S=[-1e3,-1e3,-1e3,-1e3];break}}y?(i[d].area=b,i[d].areav=S):i[d].area=S,i[d].rotate=y}}return i}function Dt(t,e,a,i,r,n,l){for(var s=0;s<t.length;s++){var h=t[s];if(!1!==h.labelShow){var c=void 0,x=void 0,d=void 0,p=void 0,f=h.formatter?h.formatter(h,s,t,e):o.toFixed(100*h._proportion_)+"%";f=h.labelText?h.labelText:f,"right"==r&&(x=(c=s==t.length-1?(h.funnelArea[2]+l.x)/2:(h.funnelArea[2]+t[s+1].funnelArea[2])/2)+2*n,d=h.funnelArea[1]+i/2,p=h.textSize*e.pix||e.fontSize*e.pix,a.setLineWidth(1*e.pix),a.setStrokeStyle(h.color),a.setFillStyle(h.color),a.beginPath(),a.moveTo(c,d),a.lineTo(x,d),a.stroke(),a.closePath(),a.beginPath(),a.moveTo(x,d),a.arc(x,d,2*e.pix,0,2*Math.PI),a.closePath(),a.fill(),a.beginPath(),a.setFontSize(p),a.setFillStyle(h.textColor||e.fontColor),a.fillText(f,x+5,d+p/2-2),a.closePath(),a.stroke(),a.closePath()),"left"==r&&(x=(c=s==t.length-1?(h.funnelArea[0]+l.x)/2:(h.funnelArea[0]+t[s+1].funnelArea[0])/2)-2*n,d=h.funnelArea[1]+i/2,p=h.textSize*e.pix||e.fontSize*e.pix,a.setLineWidth(1*e.pix),a.setStrokeStyle(h.color),a.setFillStyle(h.color),a.beginPath(),a.moveTo(c,d),a.lineTo(x,d),a.stroke(),a.closePath(),a.beginPath(),a.moveTo(x,d),a.arc(x,d,2,0,2*Math.PI),a.closePath(),a.fill(),a.beginPath(),a.setFontSize(p),a.setFillStyle(h.textColor||e.fontColor),a.fillText(f,x-5-u(f,p),d+p/2-2),a.closePath(),a.stroke(),a.closePath())}}}function Lt(t,e,a,i,o,r,n){for(var l=0;l<t.length;l++){var s=t[l],h=void 0,c=void 0;s.centerText&&(h=s.funnelArea[1]+i/2,c=s.centerTextSize*e.pix||e.fontSize*e.pix,a.beginPath(),a.setFontSize(c),a.setFillStyle(s.centerTextColor||"#FFFFFF"),a.fillText(s.centerText,n.x-u(s.centerText,c)/2,h+c/2-2),a.closePath(),a.stroke(),a.closePath())}}function kt(t,e){e.save(),e.translate(0,.5),e.restore(),e.draw()}var It={easeIn:function(t){return Math.pow(t,3)},easeOut:function(t){return Math.pow(t-1,3)+1},easeInOut:function(t){return(t/=.5)<1?.5*Math.pow(t,3):.5*(Math.pow(t-2,3)+2)},linear:function(t){return t}};function Ot(t){this.isStop=!1,t.duration=void 0===t.duration?1e3:t.duration,t.timing=t.timing||"easeInOut";var e="undefined"!=typeof setTimeout?function(t,e){setTimeout((function(){var e=+new Date;t(e)}),e)}:"undefined"!=typeof requestAnimationFrame?requestAnimationFrame:function(t){t(null)},a=null,i=function(o){if(null===o||!0===this.isStop)return t.onProcess&&t.onProcess(1),void(t.onAnimationFinish&&t.onAnimationFinish());if(null===a&&(a=o),o-a<t.duration){var r=(o-a)/t.duration;r=(0,It[t.timing])(r),t.onProcess&&t.onProcess(r),e(i,17)}else t.onProcess&&t.onProcess(1),t.onAnimationFinish&&t.onAnimationFinish()};i=i.bind(this),e(i,17)}function zt(e,a,n,l){var s=this,x=this,f=a.series;"pie"!==e&&"ring"!==e&&"mount"!==e&&"rose"!==e&&"funnel"!==e||(f=function(t,e,a){var i=[];if(t.length>0&&t[0].data.constructor.toString().indexOf("Array")>-1){e._pieSeries_=t;for(var o=t[0].data,r=0;r<o.length;r++)o[r].formatter=t[0].formatter,o[r].data=o[r].value,i.push(o[r]);e.series=i}else i=t;return i}(f,a));var y=a.categories;if("mount"===e){y=[];for(var v=0;v<f.length;v++)!1!==f[v].show&&y.push(f[v].name);a.categories=y}f=d(f,a,n);var m=a.animation?a.duration:0;x.animationInstance&&x.animationInstance.stop();var A=null;if("candle"==e){var T=i({},a.extra.candle.average);T.show?(A=d(A=function(t,e,a,i){for(var o=[],r=0;r<t.length;r++){for(var n={data:[],name:e[r],color:a[r]},l=0,s=i.length;l<s;l++)if(l<t[r])n.data.push(null);else{for(var h=0,c=0;c<t[r];c++)h+=i[l-c][1];n.data.push(+(h/t[r]).toFixed(3))}o.push(n)}return o}(T.day,T.name,T.color,f[0].data),a,n),a.seriesMA=A):A=a.seriesMA?a.seriesMA=d(a.seriesMA,a,n):f}else A=f;a._series_=f=w(f),a.area=new Array(4);for(var P=0;P<4;P++)a.area[P]=a.padding[P]*a.pix;var C=function(t,e,a,i,o){var r={area:{start:{x:0,y:0},end:{x:0,y:0},width:0,height:0,wholeWidth:0,wholeHeight:0},points:[],widthArr:[],heightArr:[]};if(!1===e.legend.show)return i.legendData=r,r;var n=e.legend.padding*e.pix,l=e.legend.margin*e.pix,s=e.legend.fontSize?e.legend.fontSize*e.pix:a.fontSize,h=15*e.pix,c=5*e.pix,x=Math.max(e.legend.lineHeight*e.pix,s);if("top"==e.legend.position||"bottom"==e.legend.position){for(var d=[],p=0,f=[],g=[],y=0;y<t.length;y++){var v=t[y],m=h+c+u((v.legendText?v.legendText:v.name)||"undefined",s)+e.legend.itemGap*e.pix;p+m>e.width-e.area[1]-e.area[3]?(d.push(g),f.push(p-e.legend.itemGap*e.pix),p=m,g=[v]):(p+=m,g.push(v))}if(g.length){d.push(g),f.push(p-e.legend.itemGap*e.pix),r.widthArr=f;var S=Math.max.apply(null,f);switch(e.legend.float){case"left":r.area.start.x=e.area[3],r.area.end.x=e.area[3]+S+2*n;break;case"right":r.area.start.x=e.width-e.area[1]-S-2*n,r.area.end.x=e.width-e.area[1];break;default:r.area.start.x=(e.width-S)/2-n,r.area.end.x=(e.width+S)/2+n}r.area.width=S+2*n,r.area.wholeWidth=S+2*n,r.area.height=d.length*x+2*n,r.area.wholeHeight=d.length*x+2*n+2*l,r.points=d}}else{var b=t.length,A=e.height-e.area[0]-e.area[2]-2*l-2*n,T=Math.min(Math.floor(A/x),b);switch(r.area.height=T*x+2*n,r.area.wholeHeight=T*x+2*n,e.legend.float){case"top":r.area.start.y=e.area[0]+l,r.area.end.y=e.area[0]+l+r.area.height;break;case"bottom":r.area.start.y=e.height-e.area[2]-l-r.area.height,r.area.end.y=e.height-e.area[2]-l;break;default:r.area.start.y=(e.height-r.area.height)/2,r.area.end.y=(e.height+r.area.height)/2}for(var P=b%T==0?b/T:Math.floor(b/T+1),w=[],C=0;C<P;C++){var M=t.slice(C*T,C*T+T);w.push(M)}if(r.points=w,w.length){for(var _=0;_<w.length;_++){for(var F=w[_],D=0,L=0;L<F.length;L++){var k=h+c+u(F[L].name||"undefined",s)+e.legend.itemGap*e.pix;k>D&&(D=k)}r.widthArr.push(D),r.heightArr.push(F.length*x+2*n)}for(var I=0,O=0;O<r.widthArr.length;O++)I+=r.widthArr[O];r.area.width=I-e.legend.itemGap*e.pix+2*n,r.area.wholeWidth=r.area.width+n}}switch(e.legend.position){case"top":r.area.start.y=e.area[0]+l,r.area.end.y=e.area[0]+l+r.area.height;break;case"bottom":r.area.start.y=e.height-e.area[2]-r.area.height-l,r.area.end.y=e.height-e.area[2]-l;break;case"left":r.area.start.x=e.area[3],r.area.end.x=e.area[3]+r.area.width;break;case"right":r.area.start.x=e.width-e.area[1]-r.area.width,r.area.end.x=e.width-e.area[1]}return i.legendData=r,r}(A,a,n,a.chartData),M=C.area.wholeHeight,V=C.area.wholeWidth;switch(a.legend.position){case"top":a.area[0]+=M;break;case"bottom":a.area[2]+=M;break;case"left":a.area[3]+=V;break;case"right":a.area[1]+=V}var pt={},gt=0;if("line"===a.type||"column"===a.type||"mount"===a.type||"area"===a.type||"mix"===a.type||"candle"===a.type||"scatter"===a.type||"bubble"===a.type||"bar"===a.type){if(gt=(pt=tt(f,a,n)).yAxisWidth,a.yAxis.showTitle){for(var wt=0,Ct=0;Ct<a.yAxis.data.length;Ct++)wt=Math.max(wt,a.yAxis.data[Ct].titleFontSize?a.yAxis.data[Ct].titleFontSize*a.pix:n.fontSize);a.area[0]+=wt}for(var Mt=0,_t=0,It=0;It<gt.length;It++)"left"==gt[It].position?(a.area[3]+=_t>0?gt[It].width+a.yAxis.padding*a.pix:gt[It].width,_t+=1):"right"==gt[It].position&&(a.area[1]+=Mt>0?gt[It].width+a.yAxis.padding*a.pix:gt[It].width,Mt+=1)}else n.yAxisWidth=gt;if(a.chartData.yAxisData=pt,a.categories&&a.categories.length&&"radar"!==a.type&&"gauge"!==a.type&&"bar"!==a.type){a.chartData.xAxisData=j(a.categories,a);var zt=F(a.categories,a,0,a.chartData.xAxisData.eachSpacing),Wt=zt.xAxisHeight,Rt=zt.angle;n.xAxisHeight=Wt,n._xAxisTextAngle_=Rt,a.area[2]+=Wt,a.chartData.categoriesData=zt}else if("line"===a.type||"area"===a.type||"scatter"===a.type||"bubble"===a.type||"bar"===a.type){a.chartData.xAxisData=D(f,a,n);var Et=F(y=a.chartData.xAxisData.rangesFormat,a,0,a.chartData.xAxisData.eachSpacing),Bt=Et.xAxisHeight,Gt=Et.angle;n.xAxisHeight=Bt,n._xAxisTextAngle_=Gt,a.area[2]+=Bt,a.chartData.categoriesData=Et}else a.chartData.xAxisData={xAxisPoints:[]};if(a.enableScroll&&"right"==a.xAxis.scrollAlign&&void 0===a._scrollDistance_){var Xt,Nt=a.chartData.xAxisData.xAxisPoints,Ht=a.chartData.xAxisData.startX;Xt=a.chartData.xAxisData.endX-Ht-a.chartData.xAxisData.eachSpacing*(Nt.length-1),x.scrollOption.currentOffset=Xt,x.scrollOption.startTouchX=Xt,x.scrollOption.distance=0,x.scrollOption.lastMoveTime=0,a._scrollDistance_=Xt}switch("pie"!==e&&"ring"!==e&&"rose"!==e||(n._pieTextMaxLength_=!1===a.dataLabel?0:function(t,e,a,i){t=k(t);for(var r=0,n=0;n<t.length;n++){var l=t[n],s=l.formatter?l.formatter(+l._proportion_.toFixed(2)):o.toFixed(100*l._proportion_)+"%";r=Math.max(r,u(s,l.textSize*i.pix||e.fontSize))}return r}(A,n,0,a)),e){case"word":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),function(t,e,a,o){var r=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,n=i({},{type:"normal",autoColors:!0},e.extra.word);e.chartData.wordCloudData||(e.chartData.wordCloudData=Ft(e,n.type)),o.beginPath(),o.setFillStyle(e.background),o.rect(0,0,e.width,e.height),o.fill(),o.save();var l=e.chartData.wordCloudData;o.translate(e.width/2,e.height/2);for(var s=0;s<l.length;s++){o.save(),l[s].rotate&&o.rotate(90*Math.PI/180);var h=l[s].name,c=l[s].textSize*e.pix,x=u(h,c);o.beginPath(),o.setStrokeStyle(l[s].color),o.setFillStyle(l[s].color),o.setFontSize(c),l[s].rotate?l[s].areav[0]>0&&(e.tooltip&&e.tooltip.index==s?o.strokeText(h,(l[s].areav[0]+5-e.width/2)*r-x*(1-r)/2,(l[s].areav[1]+5+c-e.height/2)*r):o.fillText(h,(l[s].areav[0]+5-e.width/2)*r-x*(1-r)/2,(l[s].areav[1]+5+c-e.height/2)*r)):l[s].area[0]>0&&(e.tooltip&&e.tooltip.index==s?o.strokeText(h,(l[s].area[0]+5-e.width/2)*r-x*(1-r)/2,(l[s].area[1]+5+c-e.height/2)*r):o.fillText(h,(l[s].area[0]+5-e.width/2)*r-x*(1-r)/2,(l[s].area[1]+5+c-e.height/2)*r)),o.stroke(),o.restore()}o.restore()}(f,a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"map":l.clearRect(0,0,a.width,a.height),function(t,e,a,o){var n,l,s=i({},{border:!0,mercator:!1,borderWidth:1,active:!0,borderColor:"#666666",fillOpacity:.6,activeBorderColor:"#f04864",activeFillColor:"#facc14",activeFillOpacity:1},e.extra.map),h=t,c=function(t){for(var e,a={xMin:180,xMax:0,yMin:90,yMax:0},i=0;i<t.length;i++)for(var o=t[i].geometry.coordinates,r=0;r<o.length;r++){1==(e=o[r]).length&&(e=e[0]);for(var n=0;n<e.length;n++){var l={x:e[n][0],y:e[n][1]};a.xMin=a.xMin<l.x?a.xMin:l.x,a.xMax=a.xMax>l.x?a.xMax:l.x,a.yMin=a.yMin<l.y?a.yMin:l.y,a.yMax=a.yMax>l.y?a.yMax:l.y}}return a}(h);if(s.mercator){var x=Tt(c.xMax,c.yMax),d=Tt(c.xMin,c.yMin);c.xMax=x[0],c.yMax=x[1],c.xMin=d[0],c.yMin=d[1]}for(var p=e.width/Math.abs(c.xMax-c.xMin),f=e.height/Math.abs(c.yMax-c.yMin),g=p<f?p:f,y=e.width/2-Math.abs(c.xMax-c.xMin)/2*g,v=e.height/2-Math.abs(c.yMax-c.yMin)/2*g,m=0;m<h.length;m++){o.beginPath(),o.setLineWidth(s.borderWidth*e.pix),o.setStrokeStyle(s.borderColor),o.setFillStyle(r(t[m].color,t[m].fillOpacity||s.fillOpacity)),1==s.active&&e.tooltip&&e.tooltip.index==m&&(o.setStrokeStyle(s.activeBorderColor),o.setFillStyle(r(s.activeFillColor,s.activeFillOpacity)));for(var S=h[m].geometry.coordinates,b=0;b<S.length;b++){1==(n=S[b]).length&&(n=n[0]);for(var A=0;A<n.length;A++){var T=Array(2);l=Pt((T=s.mercator?Tt(n[A][0],n[A][1]):n[A])[1],T[0],c,g,y,v),0===A?(o.beginPath(),o.moveTo(l.x,l.y)):o.lineTo(l.x,l.y)}o.fill(),1==s.border&&o.stroke()}}if(1==e.dataLabel)for(m=0;m<h.length;m++){var P=h[m].properties.centroid;if(P){s.mercator&&(P=Tt(h[m].properties.centroid[0],h[m].properties.centroid[1])),l=Pt(P[1],P[0],c,g,y,v);var w=h[m].textSize*e.pix||a.fontSize,C=h[m].textColor||e.fontColor;s.active&&s.activeTextColor&&e.tooltip&&e.tooltip.index==m&&(C=s.activeTextColor);var M=h[m].properties.name;o.beginPath(),o.setFontSize(w),o.setFillStyle(C),o.fillText(M,l.x-u(M,w)/2,l.y+w/2),o.closePath(),o.stroke()}}e.chartData.mapData={bounds:c,scale:g,xoffset:y,yoffset:v,mercator:s.mercator},yt(e,a,o,1),o.draw()}(f,a,n,l),setTimeout((function(){s.uevent.trigger("renderComplete")}),50);break;case"funnel":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),a.chartData.funnelData=function(t,e,a,o){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,l=i({},{type:"funnel",activeWidth:10,activeOpacity:.3,border:!1,borderWidth:2,borderColor:"#FFFFFF",fillOpacity:1,minSize:0,labelAlign:"right",linearType:"none",customColor:[]},e.extra.funnel),s=(e.height-e.area[0]-e.area[2])/t.length,h={x:e.area[3]+(e.width-e.area[1]-e.area[3])/2,y:e.height-e.area[2]},c=l.activeWidth*e.pix,x=Math.min((e.width-e.area[1]-e.area[3])/2-c,(e.height-e.area[0]-e.area[2])/2-c),d=I(t,x,l,s,n);if(o.save(),o.translate(h.x,h.y),l.customColor=p(l.linearType,l.customColor,t,a),"pyramid"==l.type)for(var f=0;f<d.length;f++){if(f==d.length-1){e.tooltip&&e.tooltip.index==f&&(o.beginPath(),o.setFillStyle(r(d[f].color,l.activeOpacity)),o.moveTo(-c,-s),o.lineTo(-d[f].radius-c,0),o.lineTo(d[f].radius+c,0),o.lineTo(c,-s),o.lineTo(-c,-s),o.closePath(),o.fill()),d[f].funnelArea=[h.x-d[f].radius,h.y-s*(f+1),h.x+d[f].radius,h.y-s*f],o.beginPath(),o.setLineWidth(l.borderWidth*e.pix),o.setStrokeStyle(l.borderColor);var u=r(d[f].color,l.fillOpacity);if("custom"==l.linearType)(y=o.createLinearGradient(d[f].radius,-s,-d[f].radius,-s)).addColorStop(0,r(d[f].color,l.fillOpacity)),y.addColorStop(.5,r(l.customColor[d[f].linearIndex],l.fillOpacity)),y.addColorStop(1,r(d[f].color,l.fillOpacity)),u=y;o.setFillStyle(u),o.moveTo(0,-s),o.lineTo(-d[f].radius,0),o.lineTo(d[f].radius,0),o.lineTo(0,-s),o.closePath(),o.fill(),1==l.border&&o.stroke()}else{e.tooltip&&e.tooltip.index==f&&(o.beginPath(),o.setFillStyle(r(d[f].color,l.activeOpacity)),o.moveTo(0,0),o.lineTo(-d[f].radius-c,0),o.lineTo(-d[f+1].radius-c,-s),o.lineTo(d[f+1].radius+c,-s),o.lineTo(d[f].radius+c,0),o.lineTo(0,0),o.closePath(),o.fill()),d[f].funnelArea=[h.x-d[f].radius,h.y-s*(f+1),h.x+d[f].radius,h.y-s*f],o.beginPath(),o.setLineWidth(l.borderWidth*e.pix),o.setStrokeStyle(l.borderColor);u=r(d[f].color,l.fillOpacity);if("custom"==l.linearType)(y=o.createLinearGradient(d[f].radius,-s,-d[f].radius,-s)).addColorStop(0,r(d[f].color,l.fillOpacity)),y.addColorStop(.5,r(l.customColor[d[f].linearIndex],l.fillOpacity)),y.addColorStop(1,r(d[f].color,l.fillOpacity)),u=y;o.setFillStyle(u),o.moveTo(0,0),o.lineTo(-d[f].radius,0),o.lineTo(-d[f+1].radius,-s),o.lineTo(d[f+1].radius,-s),o.lineTo(d[f].radius,0),o.lineTo(0,0),o.closePath(),o.fill(),1==l.border&&o.stroke()}o.translate(0,-s)}else{o.translate(0,-(d.length-1)*s);for(var g=0;g<d.length;g++){if(g==d.length-1){e.tooltip&&e.tooltip.index==g&&(o.beginPath(),o.setFillStyle(r(d[g].color,l.activeOpacity)),o.moveTo(-c-l.minSize/2,0),o.lineTo(-d[g].radius-c,-s),o.lineTo(d[g].radius+c,-s),o.lineTo(c+l.minSize/2,0),o.lineTo(-c-l.minSize/2,0),o.closePath(),o.fill()),d[g].funnelArea=[h.x-d[g].radius,h.y-s,h.x+d[g].radius,h.y],o.beginPath(),o.setLineWidth(l.borderWidth*e.pix),o.setStrokeStyle(l.borderColor);u=r(d[g].color,l.fillOpacity);if("custom"==l.linearType)(y=o.createLinearGradient(d[g].radius,-s,-d[g].radius,-s)).addColorStop(0,r(d[g].color,l.fillOpacity)),y.addColorStop(.5,r(l.customColor[d[g].linearIndex],l.fillOpacity)),y.addColorStop(1,r(d[g].color,l.fillOpacity)),u=y;o.setFillStyle(u),o.moveTo(0,0),o.lineTo(-l.minSize/2,0),o.lineTo(-d[g].radius,-s),o.lineTo(d[g].radius,-s),o.lineTo(l.minSize/2,0),o.lineTo(0,0),o.closePath(),o.fill(),1==l.border&&o.stroke()}else{e.tooltip&&e.tooltip.index==g&&(o.beginPath(),o.setFillStyle(r(d[g].color,l.activeOpacity)),o.moveTo(0,0),o.lineTo(-d[g+1].radius-c,0),o.lineTo(-d[g].radius-c,-s),o.lineTo(d[g].radius+c,-s),o.lineTo(d[g+1].radius+c,0),o.lineTo(0,0),o.closePath(),o.fill()),d[g].funnelArea=[h.x-d[g].radius,h.y-s*(d.length-g),h.x+d[g].radius,h.y-s*(d.length-g-1)],o.beginPath(),o.setLineWidth(l.borderWidth*e.pix),o.setStrokeStyle(l.borderColor);var y;u=r(d[g].color,l.fillOpacity);if("custom"==l.linearType)(y=o.createLinearGradient(d[g].radius,-s,-d[g].radius,-s)).addColorStop(0,r(d[g].color,l.fillOpacity)),y.addColorStop(.5,r(l.customColor[d[g].linearIndex],l.fillOpacity)),y.addColorStop(1,r(d[g].color,l.fillOpacity)),u=y;o.setFillStyle(u),o.moveTo(0,0),o.lineTo(-d[g+1].radius,0),o.lineTo(-d[g].radius,-s),o.lineTo(d[g].radius,-s),o.lineTo(d[g+1].radius,0),o.lineTo(0,0),o.closePath(),o.fill(),1==l.border&&o.stroke()}o.translate(0,s)}}return o.restore(),!1!==e.dataLabel&&1===n&&Dt(d,e,o,s,l.labelAlign,c,h),1===n&&Lt(d,e,o,s,l.labelAlign,c,h),{center:h,radius:x,series:d}}(f,a,n,l,t),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"line":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var e=function(t,e,a,o){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,l=i({},{type:"straight",width:2,activeType:"none",linearType:"none",onShadow:!1,animation:"vertical"},e.extra.line);l.width*=e.pix;var s=e.chartData.xAxisData,c=s.xAxisPoints,x=s.eachSpacing,d=[];o.save();var p=0,f=e.width+x;return e._scrollDistance_&&0!==e._scrollDistance_&&!0===e.enableScroll&&(o.translate(e._scrollDistance_,0),p=-e._scrollDistance_-2*x+e.area[3],f=p+(e.xAxis.itemCount+4)*x),t.forEach((function(t,i){var s,u,g;o.beginPath(),o.setStrokeStyle(t.color),o.moveTo(-1e4,-1e4),o.lineTo(-10001,-10001),o.stroke(),u=(s=[].concat(e.chartData.yAxisData.ranges[t.index])).pop(),g=s.shift();var y=J(t.data,u,g,c,x,e,a,l,n);d.push(y);var v=_(y,t);if("dash"==t.lineType){var m=t.dashLength?t.dashLength:8;m*=e.pix,o.setLineDash([m,m])}o.beginPath();var S=t.color;if("none"!==l.linearType&&t.linearColor&&t.linearColor.length>0){for(var b=o.createLinearGradient(e.chartData.xAxisData.startX,e.height/2,e.chartData.xAxisData.endX,e.height/2),A=0;A<t.linearColor.length;A++)b.addColorStop(t.linearColor[A][0],r(t.linearColor[A][1],1));S=b}o.setStrokeStyle(S),1==l.onShadow&&t.setShadow&&t.setShadow.length>0?o.setShadow(t.setShadow[0],t.setShadow[1],t.setShadow[2],t.setShadow[3]):o.setShadow(0,0,0,"rgba(0,0,0,0)"),o.setLineWidth(l.width),v.forEach((function(t,e){if(1===t.length)o.moveTo(t[0].x,t[0].y);else{o.moveTo(t[0].x,t[0].y);var a=0;if("curve"===l.type)for(var i=0;i<t.length;i++){var r=t[i];if(0==a&&r.x>p&&(o.moveTo(r.x,r.y),a=1),i>0&&r.x>p&&r.x<f){var n=h(t,i-1);o.bezierCurveTo(n.ctrA.x,n.ctrA.y,n.ctrB.x,n.ctrB.y,r.x,r.y)}}if("straight"===l.type)for(var s=0;s<t.length;s++){var c=t[s];0==a&&c.x>p&&(o.moveTo(c.x,c.y),a=1),s>0&&c.x>p&&c.x<f&&o.lineTo(c.x,c.y)}if("step"===l.type)for(var x=0;x<t.length;x++){var d=t[x];0==a&&d.x>p&&(o.moveTo(d.x,d.y),a=1),x>0&&d.x>p&&d.x<f&&(o.lineTo(d.x,t[x-1].y),o.lineTo(d.x,d.y))}o.moveTo(t[0].x,t[0].y)}})),o.stroke(),o.setLineDash([]),!1!==e.dataPointShape&&at(y,t.color,t.pointShape,o,e),it(y,t.color,t.pointShape,o,e,l)})),!1!==e.dataLabel&&1===n&&t.forEach((function(t,i){var r,l,s;l=(r=[].concat(e.chartData.yAxisData.ranges[t.index])).pop(),s=r.shift(),rt(q(t.data,l,s,c,x,e,a,n),t,a,o,e)})),o.restore(),{xAxisPoints:c,calPoints:d,eachSpacing:x}}(f,a,n,l,t),o=e.xAxisPoints,s=e.calPoints,c=e.eachSpacing;a.chartData.xAxisPoints=o,a.chartData.calPoints=s,a.chartData.eachSpacing=c,St(0,a,n,l),!1!==a.enableMarkLine&&1===t&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"scatter":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var e=function(t,e,a,o){var r=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,n=(i({},{type:"circle"},e.extra.scatter),e.chartData.xAxisData),l=n.xAxisPoints,s=n.eachSpacing,h=[];return o.save(),e.width,e._scrollDistance_&&0!==e._scrollDistance_&&!0===e.enableScroll&&(o.translate(e._scrollDistance_,0),e._scrollDistance_,e.area[3],e.xAxis.itemCount),t.forEach((function(t,i){var n,h,c;h=(n=[].concat(e.chartData.yAxisData.ranges[t.index])).pop(),c=n.shift();var x=q(t.data,h,c,l,s,e,a,r);o.beginPath(),o.setStrokeStyle(t.color),o.setFillStyle(t.color),o.setLineWidth(1*e.pix);var d=t.pointShape;if("diamond"===d)x.forEach((function(t,e){null!==t&&(o.moveTo(t.x,t.y-4.5),o.lineTo(t.x-4.5,t.y),o.lineTo(t.x,t.y+4.5),o.lineTo(t.x+4.5,t.y),o.lineTo(t.x,t.y-4.5))}));else if("circle"===d)x.forEach((function(t,a){null!==t&&(o.moveTo(t.x+2.5*e.pix,t.y),o.arc(t.x,t.y,3*e.pix,0,2*Math.PI,!1))}));else if("square"===d)x.forEach((function(t,e){null!==t&&(o.moveTo(t.x-3.5,t.y-3.5),o.rect(t.x-3.5,t.y-3.5,7,7))}));else if("triangle"===d)x.forEach((function(t,e){null!==t&&(o.moveTo(t.x,t.y-4.5),o.lineTo(t.x-4.5,t.y+4.5),o.lineTo(t.x+4.5,t.y+4.5),o.lineTo(t.x,t.y-4.5))}));else if("triangle"===d)return;o.closePath(),o.fill(),o.stroke()})),!1!==e.dataLabel&&1===r&&t.forEach((function(t,i){var n,h,c;h=(n=[].concat(e.chartData.yAxisData.ranges[t.index])).pop(),c=n.shift(),rt(q(t.data,h,c,l,s,e,a,r),t,a,o,e)})),o.restore(),{xAxisPoints:l,calPoints:h,eachSpacing:s}}(f,a,n,l,t),o=e.xAxisPoints,r=e.calPoints,s=e.eachSpacing;a.chartData.xAxisPoints=o,a.chartData.calPoints=r,a.chartData.eachSpacing=s,St(0,a,n,l),!1!==a.enableMarkLine&&1===t&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"bubble":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var e=function(t,e,a,o){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,l=i({},{opacity:1,border:2},e.extra.bubble),s=e.chartData.xAxisData,h=s.xAxisPoints,c=s.eachSpacing,x=[];return o.save(),e.width,e._scrollDistance_&&0!==e._scrollDistance_&&!0===e.enableScroll&&(o.translate(e._scrollDistance_,0),e._scrollDistance_,e.area[3],e.xAxis.itemCount),t.forEach((function(t,i){var s,x,d;x=(s=[].concat(e.chartData.yAxisData.ranges[t.index])).pop(),d=s.shift();var p=q(t.data,x,d,h,c,e,a,n);o.beginPath(),o.setStrokeStyle(t.color),o.setLineWidth(l.border*e.pix),o.setFillStyle(r(t.color,l.opacity)),p.forEach((function(t,a){o.moveTo(t.x+t.r,t.y),o.arc(t.x,t.y,t.r*e.pix,0,2*Math.PI,!1)})),o.closePath(),o.fill(),o.stroke(),!1!==e.dataLabel&&1===n&&p.forEach((function(i,r){o.beginPath();var n=t.textSize*e.pix||a.fontSize;o.setFontSize(n),o.setFillStyle(t.textColor||"#FFFFFF"),o.setTextAlign("center"),o.fillText(String(i.t),i.x,i.y+n/2),o.closePath(),o.stroke(),o.setTextAlign("left")}))})),o.restore(),{xAxisPoints:h,calPoints:x,eachSpacing:c}}(f,a,n,l,t),o=e.xAxisPoints,s=e.calPoints,h=e.eachSpacing;a.chartData.xAxisPoints=o,a.chartData.calPoints=s,a.chartData.eachSpacing=h,St(0,a,n,l),!1!==a.enableMarkLine&&1===t&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"mix":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(e){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var o=function(e,a,o,n){var l=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,s=a.chartData.xAxisData,c=s.xAxisPoints,x=s.eachSpacing,d=i({},{width:x/2,barBorderCircle:!1,barBorderRadius:[],seriesGap:2,linearType:"none",linearOpacity:1,customColor:[],colorStop:0},a.extra.mix.column),f=i({},{opacity:.2,gradient:!1},a.extra.mix.area),u=i({},{width:2},a.extra.mix.line),g=a.height-a.area[2],y=[],v=0,m=0;e.forEach((function(t,e){"column"==t.type&&(m+=1)})),n.save();var S=-2,b=c.length+2,A=0,T=a.width+x;if(a._scrollDistance_&&0!==a._scrollDistance_&&!0===a.enableScroll&&(n.translate(a._scrollDistance_,0),S=Math.floor(-a._scrollDistance_/x)-2,b=S+a.xAxis.itemCount+4,A=-a._scrollDistance_-2*x+a.area[3],T=A+(a.xAxis.itemCount+4)*x),d.customColor=p(d.linearType,d.customColor,e,o),e.forEach((function(e,i){var s,p,P;p=(s=[].concat(a.chartData.yAxisData.ranges[e.index])).pop(),P=s.shift();var w=q(e.data,p,P,c,x,a,o,l);if(y.push(w),"column"==e.type){w=B(w,x,m,v,0,a);for(var C=0;C<w.length;C++){var M=w[C];if(null!==M&&C>S&&C<b){var F=M.x-M.width/2;a.height,M.y,a.area[2];n.beginPath();var D=M.color||e.color,L=M.color||e.color;if("none"!==d.linearType){var k=n.createLinearGradient(F,M.y,F,a.height-a.area[2]);"opacity"==d.linearType?(k.addColorStop(0,r(D,d.linearOpacity)),k.addColorStop(1,r(D,1))):(k.addColorStop(0,r(d.customColor[e.linearIndex],d.linearOpacity)),k.addColorStop(d.colorStop,r(d.customColor[e.linearIndex],d.linearOpacity)),k.addColorStop(1,r(D,1))),D=k}if(d.barBorderRadius&&4===d.barBorderRadius.length||d.barBorderCircle){var I=F,O=M.y,z=M.width,W=a.height-a.area[2]-M.y;d.barBorderCircle&&(d.barBorderRadius=[z/2,z/2,0,0]);var R=t(d.barBorderRadius,4),E=R[0],G=R[1],X=R[2],N=R[3],H=Math.min(z/2,W/2);E=(E=E>H?H:E)<0?0:E,G=(G=G>H?H:G)<0?0:G,X=(X=X>H?H:X)<0?0:X,N=(N=N>H?H:N)<0?0:N,n.arc(I+E,O+E,E,-Math.PI,-Math.PI/2),n.arc(I+z-G,O+G,G,-Math.PI/2,0),n.arc(I+z-X,O+W-X,X,0,Math.PI/2),n.arc(I+N,O+W-N,N,Math.PI/2,Math.PI)}else n.moveTo(F,M.y),n.lineTo(F+M.width,M.y),n.lineTo(F+M.width,a.height-a.area[2]),n.lineTo(F,a.height-a.area[2]),n.lineTo(F,M.y),n.setLineWidth(1),n.setStrokeStyle(L);n.setFillStyle(D),n.closePath(),n.fill()}}v+=1}if("area"==e.type)for(var j=_(w,e),Y=0;Y<j.length;Y++){var J=j[Y];if(n.beginPath(),n.setStrokeStyle(e.color),n.setStrokeStyle(r(e.color,f.opacity)),f.gradient){var Z=n.createLinearGradient(0,a.area[0],0,a.height-a.area[2]);Z.addColorStop("0",r(e.color,f.opacity)),Z.addColorStop("1.0",r("#FFFFFF",.1)),n.setFillStyle(Z)}else n.setFillStyle(r(e.color,f.opacity));if(n.setLineWidth(2*a.pix),J.length>1){var $=J[0],K=J[J.length-1];n.moveTo($.x,$.y);var Q=0;if("curve"===e.style)for(var U=0;U<J.length;U++){var V=J[U];if(0==Q&&V.x>A&&(n.moveTo(V.x,V.y),Q=1),U>0&&V.x>A&&V.x<T){var tt=h(J,U-1);n.bezierCurveTo(tt.ctrA.x,tt.ctrA.y,tt.ctrB.x,tt.ctrB.y,V.x,V.y)}}else for(var et=0;et<J.length;et++){var it=J[et];0==Q&&it.x>A&&(n.moveTo(it.x,it.y),Q=1),et>0&&it.x>A&&it.x<T&&n.lineTo(it.x,it.y)}n.lineTo(K.x,g),n.lineTo($.x,g),n.lineTo($.x,$.y)}else{var ot=J[0];n.moveTo(ot.x-x/2,ot.y)}n.closePath(),n.fill()}"line"==e.type&&_(w,e).forEach((function(t,i){if("dash"==e.lineType){var o=e.dashLength?e.dashLength:8;o*=a.pix,n.setLineDash([o,o])}if(n.beginPath(),n.setStrokeStyle(e.color),n.setLineWidth(u.width*a.pix),1===t.length)n.moveTo(t[0].x,t[0].y);else{n.moveTo(t[0].x,t[0].y);var r=0;if("curve"==e.style)for(var l=0;l<t.length;l++){var s=t[l];if(0==r&&s.x>A&&(n.moveTo(s.x,s.y),r=1),l>0&&s.x>A&&s.x<T){var c=h(t,l-1);n.bezierCurveTo(c.ctrA.x,c.ctrA.y,c.ctrB.x,c.ctrB.y,s.x,s.y)}}else for(var x=0;x<t.length;x++){var d=t[x];0==r&&d.x>A&&(n.moveTo(d.x,d.y),r=1),x>0&&d.x>A&&d.x<T&&n.lineTo(d.x,d.y)}n.moveTo(t[0].x,t[0].y)}n.stroke(),n.setLineDash([])}));"point"==e.type&&(e.addPoint=!0),1==e.addPoint&&"column"!==e.type&&at(w,e.color,e.pointShape,n,a)})),!1!==a.dataLabel&&1===l){v=0;e.forEach((function(t,e){var i,r,s;r=(i=[].concat(a.chartData.yAxisData.ranges[t.index])).pop(),s=i.shift();var h=q(t.data,r,s,c,x,a,o,l);"column"!==t.type?rt(h,t,o,n,a):(rt(h=B(h,x,m,v,0,a),t,o,n,a),v+=1)}))}return n.restore(),{xAxisPoints:c,calPoints:y,eachSpacing:x}}(f,a,n,l,e),s=o.xAxisPoints,c=o.calPoints,x=o.eachSpacing;a.chartData.xAxisPoints=s,a.chartData.calPoints=c,a.chartData.eachSpacing=x,St(0,a,n,l),!1!==a.enableMarkLine&&1===e&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,e),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"column":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(e){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var o=function(e,a,o,n){var l=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,s=a.chartData.xAxisData,h=s.xAxisPoints,c=s.eachSpacing,x=i({},{type:"group",width:c/2,meterBorder:4,meterFillColor:"#FFFFFF",barBorderCircle:!1,barBorderRadius:[],seriesGap:2,linearType:"none",linearOpacity:1,customColor:[],colorStop:0,labelPosition:"outside"},a.extra.column),d=[];n.save();var f=-2,u=h.length+2;return a._scrollDistance_&&0!==a._scrollDistance_&&!0===a.enableScroll&&(n.translate(a._scrollDistance_,0),f=Math.floor(-a._scrollDistance_/c)-2,u=f+a.xAxis.itemCount+4),a.tooltip&&a.tooltip.textList&&a.tooltip.textList.length&&1===l&&ft(a.tooltip.offset.x,a,0,n,c),x.customColor=p(x.linearType,x.customColor,e,o),e.forEach((function(i,s){var p,g,y;g=(p=[].concat(a.chartData.yAxisData.ranges[i.index])).pop(),y=p.shift();var v=(a.height-a.area[0]-a.area[2])*(0-g)/(y-g),m=a.height-Math.round(v)-a.area[2];i.zeroPoints=m;var S=i.data;switch(x.type){case"group":var b=Z(S,g,y,h,c,a,o,m,l),A=Q(S,g,y,h,c,a,o,s,e,l);d.push(A),b=B(b,c,e.length,s,0,a);for(var T=0;T<b.length;T++){var P=b[T];if(null!==P&&T>f&&T<u){var w=P.x-P.width/2,C=a.height-P.y-a.area[2];n.beginPath();var M=P.color||i.color,_=P.color||i.color;if("none"!==x.linearType){var F=n.createLinearGradient(w,P.y,w,m);"opacity"==x.linearType?(F.addColorStop(0,r(M,x.linearOpacity)),F.addColorStop(1,r(M,1))):(F.addColorStop(0,r(x.customColor[i.linearIndex],x.linearOpacity)),F.addColorStop(x.colorStop,r(x.customColor[i.linearIndex],x.linearOpacity)),F.addColorStop(1,r(M,1))),M=F}if(x.barBorderRadius&&4===x.barBorderRadius.length||!0===x.barBorderCircle){var D=w,L=P.y>m?m:P.y,k=P.width,I=Math.abs(m-P.y);x.barBorderCircle&&(x.barBorderRadius=[k/2,k/2,0,0]),P.y>m&&(x.barBorderRadius=[0,0,k/2,k/2]);var O=t(x.barBorderRadius,4),z=O[0],W=O[1],R=O[2],E=O[3],G=Math.min(k/2,I/2);z=(z=z>G?G:z)<0?0:z,W=(W=W>G?G:W)<0?0:W,R=(R=R>G?G:R)<0?0:R,E=(E=E>G?G:E)<0?0:E,n.arc(D+z,L+z,z,-Math.PI,-Math.PI/2),n.arc(D+k-W,L+W,W,-Math.PI/2,0),n.arc(D+k-R,L+I-R,R,0,Math.PI/2),n.arc(D+E,L+I-E,E,Math.PI/2,Math.PI)}else n.moveTo(w,P.y),n.lineTo(w+P.width,P.y),n.lineTo(w+P.width,m),n.lineTo(w,m),n.lineTo(w,P.y),n.setLineWidth(1),n.setStrokeStyle(_);n.setFillStyle(M),n.closePath(),n.fill()}}break;case"stack":b=Q(S,g,y,h,c,a,o,s,e,l);d.push(b),b=N(b,c,e.length,0,0,a);for(var H=0;H<b.length;H++){var j=b[H];if(null!==j&&H>f&&H<u){n.beginPath();M=j.color||i.color,w=j.x-j.width/2+1,C=a.height-j.y-a.area[2];var Y=a.height-j.y0-a.area[2];s>0&&(C-=Y),n.setFillStyle(M),n.moveTo(w,j.y),n.fillRect(w,j.y,j.width,C),n.closePath(),n.fill()}}break;case"meter":b=q(S,g,y,h,c,a,o,l);d.push(b),b=X(b,c,e.length,s,0,a,x.meterBorder);for(var J=0;J<b.length;J++){var $=b[J];if(null!==$&&J>f&&J<u){n.beginPath(),0==s&&x.meterBorder>0&&(n.setStrokeStyle(i.color),n.setLineWidth(x.meterBorder*a.pix)),0==s?n.setFillStyle(x.meterFillColor):n.setFillStyle($.color||i.color);w=$.x-$.width/2,C=a.height-$.y-a.area[2];if(x.barBorderRadius&&4===x.barBorderRadius.length||!0===x.barBorderCircle){var K=w,U=$.y,V=$.width,tt=m-$.y;x.barBorderCircle&&(x.barBorderRadius=[V/2,V/2,0,0]);var et=t(x.barBorderRadius,4),at=et[0],it=et[1],ot=et[2],rt=et[3],nt=Math.min(V/2,tt/2);at=(at=at>nt?nt:at)<0?0:at,it=(it=it>nt?nt:it)<0?0:it,ot=(ot=ot>nt?nt:ot)<0?0:ot,rt=(rt=rt>nt?nt:rt)<0?0:rt,n.arc(K+at,U+at,at,-Math.PI,-Math.PI/2),n.arc(K+V-it,U+it,it,-Math.PI/2,0),n.arc(K+V-ot,U+tt-ot,ot,0,Math.PI/2),n.arc(K+rt,U+tt-rt,rt,Math.PI/2,Math.PI),n.fill()}else n.moveTo(w,$.y),n.lineTo(w+$.width,$.y),n.lineTo(w+$.width,m),n.lineTo(w,m),n.lineTo(w,$.y),n.fill();0==s&&x.meterBorder>0&&(n.closePath(),n.stroke())}}}})),!1!==a.dataLabel&&1===l&&e.forEach((function(t,i){var r,s,d;s=(r=[].concat(a.chartData.yAxisData.ranges[t.index])).pop(),d=r.shift();var p=t.data;switch(x.type){case"group":nt(B(Z(p,s,d,h,c,a,o,l),c,e.length,i,0,a),t,o,n,a);break;case"stack":nt(Q(p,s,d,h,c,a,o,i,e,l),t,o,n,a);break;case"meter":nt(q(p,s,d,h,c,a,o,l),t,o,n,a)}})),n.restore(),{xAxisPoints:h,calPoints:d,eachSpacing:c}}(f,a,n,l,e),s=o.xAxisPoints,h=o.calPoints,c=o.eachSpacing;a.chartData.xAxisPoints=s,a.chartData.calPoints=h,a.chartData.eachSpacing=c,St(0,a,n,l),!1!==a.enableMarkLine&&1===e&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,e),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"mount":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(e){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var o=function(e,a,o,n){var l=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,s=a.chartData.xAxisData,h=s.xAxisPoints,c=s.eachSpacing,x=i({},{type:"mount",widthRatio:1,borderWidth:1,barBorderCircle:!1,barBorderRadius:[],linearType:"none",linearOpacity:1,customColor:[],colorStop:0},a.extra.mount);x.widthRatio=x.widthRatio<=0?0:x.widthRatio,x.widthRatio=x.widthRatio>=2?2:x.widthRatio,n.save();var d,f,u,g=-2,y=h.length+2;a._scrollDistance_&&0!==a._scrollDistance_&&!0===a.enableScroll&&(n.translate(a._scrollDistance_,0),y=(g=Math.floor(-a._scrollDistance_/c)-2)+a.xAxis.itemCount+4),x.customColor=p(x.linearType,x.customColor,e,o),f=(d=[].concat(a.chartData.yAxisData.ranges[0])).pop(),u=d.shift();var v,m=a.height-a.area[0]-a.area[2],S=m*(0-f)/(u-f),b=a.height-Math.round(S)-a.area[2],A=$(e,f,u,h,c,a,x,b,l);switch(x.type){case"bar":for(var T=0;T<A.length;T++){var P=A[T];if(null!==P&&T>g&&T<y){var w=P.x-c*x.widthRatio/2,C=a.height-P.y-a.area[2];n.beginPath();var M=P.color||e[T].color,_=P.color||e[T].color;if("none"!==x.linearType){var F=n.createLinearGradient(w,P.y,w,b);"opacity"==x.linearType?(F.addColorStop(0,r(M,x.linearOpacity)),F.addColorStop(1,r(M,1))):(F.addColorStop(0,r(x.customColor[e[T].linearIndex],x.linearOpacity)),F.addColorStop(x.colorStop,r(x.customColor[e[T].linearIndex],x.linearOpacity)),F.addColorStop(1,r(M,1))),M=F}if(x.barBorderRadius&&4===x.barBorderRadius.length||!0===x.barBorderCircle){var D=w,L=P.y>b?b:P.y,k=P.width,I=Math.abs(b-P.y);x.barBorderCircle&&(x.barBorderRadius=[k/2,k/2,0,0]),P.y>b&&(x.barBorderRadius=[0,0,k/2,k/2]);var O=t(x.barBorderRadius,4),z=O[0],W=O[1],R=O[2],E=O[3],B=Math.min(k/2,I/2);z=(z=z>B?B:z)<0?0:z,W=(W=W>B?B:W)<0?0:W,R=(R=R>B?B:R)<0?0:R,E=(E=E>B?B:E)<0?0:E,n.arc(D+z,L+z,z,-Math.PI,-Math.PI/2),n.arc(D+k-W,L+W,W,-Math.PI/2,0),n.arc(D+k-R,L+I-R,R,0,Math.PI/2),n.arc(D+E,L+I-E,E,Math.PI/2,Math.PI)}else n.moveTo(w,P.y),n.lineTo(w+P.width,P.y),n.lineTo(w+P.width,b),n.lineTo(w,b),n.lineTo(w,P.y);n.setStrokeStyle(_),n.setFillStyle(M),x.borderWidth>0&&(n.setLineWidth(x.borderWidth*a.pix),n.closePath(),n.stroke()),n.fill()}}break;case"triangle":for(var G=0;G<A.length;G++){var X=A[G];if(null!==X&&G>g&&G<y){w=X.x-c*x.widthRatio/2,C=a.height-X.y-a.area[2];n.beginPath();M=X.color||e[G].color,_=X.color||e[G].color;if("none"!==x.linearType){F=n.createLinearGradient(w,X.y,w,b);"opacity"==x.linearType?(F.addColorStop(0,r(M,x.linearOpacity)),F.addColorStop(1,r(M,1))):(F.addColorStop(0,r(x.customColor[e[G].linearIndex],x.linearOpacity)),F.addColorStop(x.colorStop,r(x.customColor[e[G].linearIndex],x.linearOpacity)),F.addColorStop(1,r(M,1))),M=F}n.moveTo(w,b),n.lineTo(X.x,X.y),n.lineTo(w+X.width,b),n.setStrokeStyle(_),n.setFillStyle(M),x.borderWidth>0&&(n.setLineWidth(x.borderWidth*a.pix),n.stroke()),n.fill()}}break;case"mount":for(var N=0;N<A.length;N++){var H=A[N];if(null!==H&&N>g&&N<y){w=H.x-c*x.widthRatio/2,C=a.height-H.y-a.area[2];n.beginPath();M=H.color||e[N].color,_=H.color||e[N].color;if("none"!==x.linearType){F=n.createLinearGradient(w,H.y,w,b);"opacity"==x.linearType?(F.addColorStop(0,r(M,x.linearOpacity)),F.addColorStop(1,r(M,1))):(F.addColorStop(0,r(x.customColor[e[N].linearIndex],x.linearOpacity)),F.addColorStop(x.colorStop,r(x.customColor[e[N].linearIndex],x.linearOpacity)),F.addColorStop(1,r(M,1))),M=F}n.moveTo(w,b),n.bezierCurveTo(H.x-H.width/4,b,H.x-H.width/4,H.y,H.x,H.y),n.bezierCurveTo(H.x+H.width/4,H.y,H.x+H.width/4,b,w+H.width,b),n.setStrokeStyle(_),n.setFillStyle(M),x.borderWidth>0&&(n.setLineWidth(x.borderWidth*a.pix),n.stroke()),n.fill()}}break;case"sharp":for(var j=0;j<A.length;j++){var Y=A[j];if(null!==Y&&j>g&&j<y){w=Y.x-c*x.widthRatio/2,C=a.height-Y.y-a.area[2];n.beginPath();M=Y.color||e[j].color,_=Y.color||e[j].color;if("none"!==x.linearType){F=n.createLinearGradient(w,Y.y,w,b);"opacity"==x.linearType?(F.addColorStop(0,r(M,x.linearOpacity)),F.addColorStop(1,r(M,1))):(F.addColorStop(0,r(x.customColor[e[j].linearIndex],x.linearOpacity)),F.addColorStop(x.colorStop,r(x.customColor[e[j].linearIndex],x.linearOpacity)),F.addColorStop(1,r(M,1))),M=F}n.moveTo(w,b),n.quadraticCurveTo(Y.x-0,b-C/4,Y.x,Y.y),n.quadraticCurveTo(Y.x+0,b-C/4,w+Y.width,b),n.setStrokeStyle(_),n.setFillStyle(M),x.borderWidth>0&&(n.setLineWidth(x.borderWidth*a.pix),n.stroke()),n.fill()}}}return!1!==a.dataLabel&&1===l&&lt(A=$(e,(v=[].concat(a.chartData.yAxisData.ranges[0])).pop(),v.shift(),h,c,a,x,b,l),e,o,n,a,b),n.restore(),{xAxisPoints:h,calPoints:A,eachSpacing:c}}(f,a,n,l,e),s=o.xAxisPoints,h=o.calPoints,c=o.eachSpacing;a.chartData.xAxisPoints=s,a.chartData.calPoints=h,a.chartData.eachSpacing=c,St(0,a,n,l),!1!==a.enableMarkLine&&1===e&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,e),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"bar":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(e){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),vt(y,a,n,l);var o=function(e,a,o,n){for(var l=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,s=[],h=(a.height-a.area[0]-a.area[2])/a.categories.length,c=0;c<a.categories.length;c++)s.push(a.area[0]+h/2+h*c);var x=i({},{type:"group",width:h/2,meterBorder:4,meterFillColor:"#FFFFFF",barBorderCircle:!1,barBorderRadius:[],seriesGap:2,linearType:"none",linearOpacity:1,customColor:[],colorStop:0},a.extra.bar),d=[];n.save();var f=-2,u=s.length+2;return a.tooltip&&a.tooltip.textList&&a.tooltip.textList.length&&1===l&&ut(a.tooltip.offset.y,a,0,n,h),x.customColor=p(x.linearType,x.customColor,e,o),e.forEach((function(i,c){var p,g,y;y=(p=[].concat(a.chartData.xAxisData.ranges)).pop(),g=p.shift();var v=i.data;switch(x.type){case"group":var m=K(v,g,y,s,h,a,o,l),S=U(v,g,y,s,h,a,o,c,e,l);d.push(S),m=G(m,h,e.length,c,0,a);for(var b=0;b<m.length;b++){var A=m[b];if(null!==A&&b>f&&b<u){var T=a.area[3],P=A.y-A.width/2;A.height;n.beginPath();var w=A.color||i.color,C=A.color||i.color;if("none"!==x.linearType){var M=n.createLinearGradient(T,A.y,A.x,A.y);"opacity"==x.linearType?(M.addColorStop(0,r(w,x.linearOpacity)),M.addColorStop(1,r(w,1))):(M.addColorStop(0,r(x.customColor[i.linearIndex],x.linearOpacity)),M.addColorStop(x.colorStop,r(x.customColor[i.linearIndex],x.linearOpacity)),M.addColorStop(1,r(w,1))),w=M}if(x.barBorderRadius&&4===x.barBorderRadius.length||!0===x.barBorderCircle){var _=T,F=A.width,D=A.y-A.width/2,L=A.height;x.barBorderCircle&&(x.barBorderRadius=[F/2,F/2,0,0]);var k=t(x.barBorderRadius,4),I=k[0],O=k[1],z=k[2],W=k[3],R=Math.min(F/2,L/2);I=(I=I>R?R:I)<0?0:I,O=(O=O>R?R:O)<0?0:O,z=(z=z>R?R:z)<0?0:z,W=(W=W>R?R:W)<0?0:W,n.arc(_+W,D+W,W,-Math.PI,-Math.PI/2),n.arc(A.x-I,D+I,I,-Math.PI/2,0),n.arc(A.x-O,D+F-O,O,0,Math.PI/2),n.arc(_+z,D+F-z,z,Math.PI/2,Math.PI)}else n.moveTo(T,P),n.lineTo(A.x,P),n.lineTo(A.x,P+A.width),n.lineTo(T,P+A.width),n.lineTo(T,P),n.setLineWidth(1),n.setStrokeStyle(C);n.setFillStyle(w),n.closePath(),n.fill()}}break;case"stack":m=U(v,g,y,s,h,a,o,c,e,l);d.push(m),m=H(m,h,e.length,0,0,a);for(var E=0;E<m.length;E++){var B=m[E];if(null!==B&&E>f&&E<u){n.beginPath();w=B.color||i.color,T=B.x0;n.setFillStyle(w),n.moveTo(T,B.y-B.width/2),n.fillRect(T,B.y-B.width/2,B.height,B.width),n.closePath(),n.fill()}}}})),!1!==a.dataLabel&&1===l&&e.forEach((function(t,i){var r,c,d;d=(r=[].concat(a.chartData.xAxisData.ranges)).pop(),c=r.shift();var p=t.data;switch(x.type){case"group":st(G(K(p,c,d,s,h,a,o,l),h,e.length,i,0,a),t,o,n,a);break;case"stack":st(U(p,c,d,s,h,a,o,i,e,l),t,o,n,a)}})),{yAxisPoints:s,calPoints:d,eachSpacing:h}}(f,a,n,l,e),s=o.yAxisPoints,h=o.calPoints,c=o.eachSpacing;a.chartData.yAxisPoints=s,a.chartData.xAxisPoints=a.chartData.xAxisData.xAxisPoints,a.chartData.calPoints=h,a.chartData.eachSpacing=c,St(0,a,n,l),!1!==a.enableMarkLine&&1===e&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,e),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"area":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var e=function(t,e,a,o){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,l=i({},{type:"straight",opacity:.2,addLine:!1,width:2,gradient:!1,activeType:"none"},e.extra.area),s=e.chartData.xAxisData,c=s.xAxisPoints,x=s.eachSpacing,d=e.height-e.area[2],p=[];o.save();var f=0,u=e.width+x;return e._scrollDistance_&&0!==e._scrollDistance_&&!0===e.enableScroll&&(o.translate(e._scrollDistance_,0),f=-e._scrollDistance_-2*x+e.area[3],u=f+(e.xAxis.itemCount+4)*x),t.forEach((function(t,i){var s,g,y;g=(s=[].concat(e.chartData.yAxisData.ranges[t.index])).pop(),y=s.shift();var v=q(t.data,g,y,c,x,e,a,n);p.push(v);for(var m=_(v,t),S=0;S<m.length;S++){var b=m[S];if(o.beginPath(),o.setStrokeStyle(r(t.color,l.opacity)),l.gradient){var A=o.createLinearGradient(0,e.area[0],0,e.height-e.area[2]);A.addColorStop("0",r(t.color,l.opacity)),A.addColorStop("1.0",r("#FFFFFF",.1)),o.setFillStyle(A)}else o.setFillStyle(r(t.color,l.opacity));if(o.setLineWidth(l.width*e.pix),b.length>1){var T=b[0],P=b[b.length-1];o.moveTo(T.x,T.y);var w=0;if("curve"===l.type)for(var C=0;C<b.length;C++){var M=b[C];if(0==w&&M.x>f&&(o.moveTo(M.x,M.y),w=1),C>0&&M.x>f&&M.x<u){var F=h(b,C-1);o.bezierCurveTo(F.ctrA.x,F.ctrA.y,F.ctrB.x,F.ctrB.y,M.x,M.y)}}if("straight"===l.type)for(var D=0;D<b.length;D++){var L=b[D];0==w&&L.x>f&&(o.moveTo(L.x,L.y),w=1),D>0&&L.x>f&&L.x<u&&o.lineTo(L.x,L.y)}if("step"===l.type)for(var k=0;k<b.length;k++){var I=b[k];0==w&&I.x>f&&(o.moveTo(I.x,I.y),w=1),k>0&&I.x>f&&I.x<u&&(o.lineTo(I.x,b[k-1].y),o.lineTo(I.x,I.y))}o.lineTo(P.x,d),o.lineTo(T.x,d),o.lineTo(T.x,T.y)}else{var O=b[0];o.moveTo(O.x-x/2,O.y)}if(o.closePath(),o.fill(),l.addLine){if("dash"==t.lineType){var z=t.dashLength?t.dashLength:8;z*=e.pix,o.setLineDash([z,z])}if(o.beginPath(),o.setStrokeStyle(t.color),o.setLineWidth(l.width*e.pix),1===b.length)o.moveTo(b[0].x,b[0].y);else{o.moveTo(b[0].x,b[0].y);var W=0;if("curve"===l.type)for(var R=0;R<b.length;R++){var E=b[R];if(0==W&&E.x>f&&(o.moveTo(E.x,E.y),W=1),R>0&&E.x>f&&E.x<u){var B=h(b,R-1);o.bezierCurveTo(B.ctrA.x,B.ctrA.y,B.ctrB.x,B.ctrB.y,E.x,E.y)}}if("straight"===l.type)for(var G=0;G<b.length;G++){var X=b[G];0==W&&X.x>f&&(o.moveTo(X.x,X.y),W=1),G>0&&X.x>f&&X.x<u&&o.lineTo(X.x,X.y)}if("step"===l.type)for(var N=0;N<b.length;N++){var H=b[N];0==W&&H.x>f&&(o.moveTo(H.x,H.y),W=1),N>0&&H.x>f&&H.x<u&&(o.lineTo(H.x,b[N-1].y),o.lineTo(H.x,H.y))}o.moveTo(b[0].x,b[0].y)}o.stroke(),o.setLineDash([])}}!1!==e.dataPointShape&&at(v,t.color,t.pointShape,o,e),it(v,t.color,t.pointShape,o,e,l,i)})),!1!==e.dataLabel&&1===n&&t.forEach((function(t,i){var r,l,s;l=(r=[].concat(e.chartData.yAxisData.ranges[t.index])).pop(),s=r.shift(),rt(q(t.data,l,s,c,x,e,a,n),t,a,o,e)})),o.restore(),{xAxisPoints:c,calPoints:p,eachSpacing:x}}(f,a,n,l,t),o=e.xAxisPoints,s=e.calPoints,c=e.eachSpacing;a.chartData.xAxisPoints=o,a.chartData.calPoints=s,a.chartData.eachSpacing=c,St(0,a,n,l),!1!==a.enableMarkLine&&1===t&&dt(a,0,l),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"ring":case"pie":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),a.chartData.pieData=At(f,a,n,l,t),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"rose":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),a.chartData.pieData=function(t,e,a,o){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,l=i({},{type:"area",activeOpacity:.5,activeRadius:10,offsetAngle:0,labelWidth:15,border:!1,borderWidth:2,borderColor:"#FFFFFF",linearType:"none",customColor:[]},e.extra.rose);0==a.pieChartLinePadding&&(a.pieChartLinePadding=l.activeRadius*e.pix);var s={x:e.area[3]+(e.width-e.area[1]-e.area[3])/2,y:e.area[0]+(e.height-e.area[0]-e.area[2])/2},h=Math.min((e.width-e.area[1]-e.area[3])/2-a.pieChartLinePadding-a.pieChartTextPadding-a._pieTextMaxLength_,(e.height-e.area[0]-e.area[2])/2-a.pieChartLinePadding-a.pieChartTextPadding);h=h<10?10:h;var c=l.minRadius||.5*h;h<c&&(h=c+10),t=O(t,l.type,c,h,n);var x=l.activeRadius*e.pix;return l.customColor=p(l.linearType,l.customColor,t,a),(t=t.map((function(t){return t._start_+=(l.offsetAngle||0)*Math.PI/180,t}))).forEach((function(t,a){e.tooltip&&e.tooltip.index==a&&(o.beginPath(),o.setFillStyle(r(t.color,l.activeOpacity||.5)),o.moveTo(s.x,s.y),o.arc(s.x,s.y,x+t._radius_,t._start_,t._start_+2*t._rose_proportion_*Math.PI),o.closePath(),o.fill()),o.beginPath(),o.setLineWidth(l.borderWidth*e.pix),o.lineJoin="round",o.setStrokeStyle(l.borderColor);var i,n=t.color;"custom"==l.linearType&&((i=o.createCircularGradient?o.createCircularGradient(s.x,s.y,t._radius_):o.createRadialGradient(s.x,s.y,0,s.x,s.y,t._radius_)).addColorStop(0,r(l.customColor[t.linearIndex],1)),i.addColorStop(1,r(t.color,1)),n=i);o.setFillStyle(n),o.moveTo(s.x,s.y),o.arc(s.x,s.y,t._radius_,t._start_,t._start_+2*t._rose_proportion_*Math.PI),o.closePath(),o.fill(),1==l.border&&o.stroke()})),!1!==e.dataLabel&&1===n&&xt(t,e,a,o,0,s),{center:s,radius:h,series:t}}(f,a,n,l,t),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"radar":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),a.chartData.radarData=function(t,e,a,o){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,l=i({},{gridColor:"#cccccc",gridType:"radar",gridEval:1,axisLabel:!1,axisLabelTofix:0,labelShow:!0,labelColor:"#666666",labelPointShow:!1,labelPointRadius:3,labelPointColor:"#cccccc",opacity:.2,gridCount:3,border:!1,borderWidth:2,linearType:"none",customColor:[]},e.extra.radar),s=b(e.categories.length),h={x:e.area[3]+(e.width-e.area[1]-e.area[3])/2,y:e.area[0]+(e.height-e.area[0]-e.area[2])/2},x=(e.width-e.area[1]-e.area[3])/2,d=(e.height-e.area[0]-e.area[2])/2,f=Math.min(x-(S(e.categories,a.fontSize)+a.radarLabelTextMargin),d-a.radarLabelTextMargin);f=(f-=a.radarLabelTextMargin*e.pix)<10?10:f,f=l.radius?l.radius:f,o.beginPath(),o.setLineWidth(1*e.pix),o.setStrokeStyle(l.gridColor),s.forEach((function(t,e){var a=c(f*Math.cos(t),f*Math.sin(t),h);o.moveTo(h.x,h.y),e%l.gridEval==0&&o.lineTo(a.x,a.y)})),o.stroke(),o.closePath();for(var u=function(t){var a={};if(o.beginPath(),o.setLineWidth(1*e.pix),o.setStrokeStyle(l.gridColor),"radar"==l.gridType)s.forEach((function(e,i){var r=c(f/l.gridCount*t*Math.cos(e),f/l.gridCount*t*Math.sin(e),h);0===i?(a=r,o.moveTo(r.x,r.y)):o.lineTo(r.x,r.y)})),o.lineTo(a.x,a.y);else{var i=c(f/l.gridCount*t*Math.cos(1.5),f/l.gridCount*t*Math.sin(1.5),h);o.arc(h.x,h.y,h.y-i.y,0,2*Math.PI,!1)}o.stroke(),o.closePath()},y=1;y<=l.gridCount;y++)u(y);l.customColor=p(l.linearType,l.customColor,t,a);var v=L(s,h,f,t,e,n);if(v.forEach((function(a,i){o.beginPath(),o.setLineWidth(l.borderWidth*e.pix),o.setStrokeStyle(a.color);var n,s=r(a.color,l.opacity);"custom"==l.linearType&&((n=o.createCircularGradient?o.createCircularGradient(h.x,h.y,f):o.createRadialGradient(h.x,h.y,0,h.x,h.y,f)).addColorStop(0,r(l.customColor[t[i].linearIndex],l.opacity)),n.addColorStop(1,r(a.color,l.opacity)),s=n);(o.setFillStyle(s),a.data.forEach((function(t,e){0===e?o.moveTo(t.position.x,t.position.y):o.lineTo(t.position.x,t.position.y)})),o.closePath(),o.fill(),!0===l.border&&o.stroke(),o.closePath(),!1!==e.dataPointShape)&&at(a.data.map((function(t){return t.position})),a.color,a.pointShape,o,e)})),!0===l.axisLabel){var m=Math.max(l.max,Math.max.apply(null,g(t))),A=f/l.gridCount,T=e.fontSize*e.pix;o.setFontSize(T),o.setFillStyle(e.fontColor),o.setTextAlign("left");for(y=0;y<l.gridCount+1;y++){var P=y*m/l.gridCount;P=P.toFixed(l.axisLabelTofix),o.fillText(String(P),h.x+3*e.pix,h.y-y*A+T/2)}}return ct(s,f,h,e,a,o),!1!==e.dataLabel&&1===n&&(v.forEach((function(t,i){o.beginPath();var r=t.textSize*e.pix||a.fontSize;o.setFontSize(r),o.setFillStyle(t.textColor||e.fontColor),t.data.forEach((function(t,e){Math.abs(t.position.x-h.x)<2?t.position.y<h.y?(o.setTextAlign("center"),o.fillText(t.value,t.position.x,t.position.y-4)):(o.setTextAlign("center"),o.fillText(t.value,t.position.x,t.position.y+r+2)):t.position.x<h.x?(o.setTextAlign("right"),o.fillText(t.value,t.position.x-4,t.position.y+r/2-2)):(o.setTextAlign("left"),o.fillText(t.value,t.position.x+4,t.position.y+r/2-2))})),o.closePath(),o.stroke()})),o.setTextAlign("left")),{center:h,radius:f,angleList:s}}(f,a,n,l,t),bt(a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"arcbar":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),a.chartData.arcbarData=function(t,e,a,o){var n,l,s=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,h=i({},{startAngle:.75,endAngle:.25,type:"default",direction:"cw",lineCap:"round",width:12,gap:2,linearType:"none",customColor:[]},e.extra.arcbar);t=z(t,h,s),n=h.centerX||h.centerY?{x:h.centerX?h.centerX:e.width/2,y:h.centerY?h.centerY:e.height/2}:{x:e.width/2,y:e.height/2},h.radius?l=h.radius:(l=Math.min(n.x,n.y),l-=5*e.pix,l-=h.width/2),l=l<10?10:l,h.customColor=p(h.linearType,h.customColor,t,a);for(var c=0;c<t.length;c++){var x=t[c];o.setLineWidth(h.width*e.pix),o.setStrokeStyle(h.backgroundColor||"#E9E9E9"),o.setLineCap(h.lineCap),o.beginPath(),"default"==h.type?o.arc(n.x,n.y,l-(h.width*e.pix+h.gap*e.pix)*c,h.startAngle*Math.PI,h.endAngle*Math.PI,"ccw"==h.direction):o.arc(n.x,n.y,l-(h.width*e.pix+h.gap*e.pix)*c,0,2*Math.PI,"ccw"==h.direction),o.stroke();var d=x.color;if("custom"==h.linearType){var f=o.createLinearGradient(n.x-l,n.y,n.x+l,n.y);f.addColorStop(1,r(h.customColor[x.linearIndex],1)),f.addColorStop(0,r(x.color,1)),d=f}o.setLineWidth(h.width*e.pix),o.setStrokeStyle(d),o.setLineCap(h.lineCap),o.beginPath(),o.arc(n.x,n.y,l-(h.width*e.pix+h.gap*e.pix)*c,h.startAngle*Math.PI,x._proportion_*Math.PI,"ccw"==h.direction),o.stroke()}return ot(e,a,o,n),{center:n,radius:l,series:t}}(f,a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"gauge":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),a.chartData.gaugeData=function(t,e,a,o,n){var l=arguments.length>5&&void 0!==arguments[5]?arguments[5]:1,s=i({},{type:"default",startAngle:.75,endAngle:.25,width:15,labelOffset:13,splitLine:{fixRadius:0,splitNumber:10,width:15,color:"#FFFFFF",childNumber:5,childWidth:5},pointer:{width:15,color:"auto"}},a.extra.gauge);null==s.oldAngle&&(s.oldAngle=s.startAngle),null==s.oldData&&(s.oldData=0),t=R(t,s.startAngle,s.endAngle);var h={x:a.width/2,y:a.height/2},c=Math.min(h.x,h.y);c-=5*a.pix;var x=(c=(c-=s.width/2)<10?10:c)-s.width,d=0;if("progress"==s.type){var p=c-3*s.width;n.beginPath();var f=n.createLinearGradient(h.x,h.y-p,h.x,h.y+p);f.addColorStop("0",r(e[0].color,.3)),f.addColorStop("1.0",r("#FFFFFF",.1)),n.setFillStyle(f),n.arc(h.x,h.y,p,0,2*Math.PI,!1),n.fill(),n.setLineWidth(s.width),n.setStrokeStyle(r(e[0].color,.3)),n.setLineCap("round"),n.beginPath(),n.arc(h.x,h.y,x,s.startAngle*Math.PI,s.endAngle*Math.PI,!1),n.stroke();d=s.endAngle<s.startAngle?2+s.endAngle-s.startAngle:s.startAngle-s.endAngle,s.splitLine.splitNumber;var u=d/s.splitLine.splitNumber/s.splitLine.childNumber,g=-c-.5*s.width-s.splitLine.fixRadius,y=-c-s.width-s.splitLine.fixRadius+s.splitLine.width;n.save(),n.translate(h.x,h.y),n.rotate((s.startAngle-1)*Math.PI);for(var v=s.splitLine.splitNumber*s.splitLine.childNumber+1,m=e[0].data*l,S=0;S<v;S++)n.beginPath(),m>S/v?n.setStrokeStyle(r(e[0].color,1)):n.setStrokeStyle(r(e[0].color,.3)),n.setLineWidth(3*a.pix),n.moveTo(g,0),n.lineTo(y,0),n.stroke(),n.rotate(u*Math.PI);n.restore(),e=W(e,s,l),n.setLineWidth(s.width),n.setStrokeStyle(e[0].color),n.setLineCap("round"),n.beginPath(),n.arc(h.x,h.y,x,s.startAngle*Math.PI,e[0]._proportion_*Math.PI,!1),n.stroke();var b=c-2.5*s.width;n.save(),n.translate(h.x,h.y),n.rotate((e[0]._proportion_-1)*Math.PI),n.beginPath(),n.setLineWidth(s.width/3);var A=n.createLinearGradient(0,.6*-b,0,.6*b);A.addColorStop("0",r("#FFFFFF",0)),A.addColorStop("0.5",r(e[0].color,1)),A.addColorStop("1.0",r("#FFFFFF",0)),n.setStrokeStyle(A),n.arc(0,0,b,.85*Math.PI,1.15*Math.PI,!1),n.stroke(),n.beginPath(),n.setLineWidth(1),n.setStrokeStyle(e[0].color),n.setFillStyle(e[0].color),n.moveTo(-b-s.width/3/2,-4),n.lineTo(-b-s.width/3/2-4,0),n.lineTo(-b-s.width/3/2,4),n.lineTo(-b-s.width/3/2,-4),n.stroke(),n.fill(),n.restore()}else{n.setLineWidth(s.width),n.setLineCap("butt");for(var T=0;T<t.length;T++){var P=t[T];n.beginPath(),n.setStrokeStyle(P.color),n.arc(h.x,h.y,c,P._startAngle_*Math.PI,P._endAngle_*Math.PI,!1),n.stroke()}n.save();var w=(d=s.endAngle<s.startAngle?2+s.endAngle-s.startAngle:s.startAngle-s.endAngle)/s.splitLine.splitNumber,C=d/s.splitLine.splitNumber/s.splitLine.childNumber,M=-c-.5*s.width-s.splitLine.fixRadius,_=-c-.5*s.width-s.splitLine.fixRadius+s.splitLine.width,F=-c-.5*s.width-s.splitLine.fixRadius+s.splitLine.childWidth;n.translate(h.x,h.y),n.rotate((s.startAngle-1)*Math.PI);for(var D=0;D<s.splitLine.splitNumber+1;D++)n.beginPath(),n.setStrokeStyle(s.splitLine.color),n.setLineWidth(2*a.pix),n.moveTo(M,0),n.lineTo(_,0),n.stroke(),n.rotate(w*Math.PI);n.restore(),n.save(),n.translate(h.x,h.y),n.rotate((s.startAngle-1)*Math.PI);for(var L=0;L<s.splitLine.splitNumber*s.splitLine.childNumber+1;L++)n.beginPath(),n.setStrokeStyle(s.splitLine.color),n.setLineWidth(1*a.pix),n.moveTo(M,0),n.lineTo(F,0),n.stroke(),n.rotate(C*Math.PI);n.restore(),e=E(e,t,s,l);for(var k=0;k<e.length;k++){var I=e[k];n.save(),n.translate(h.x,h.y),n.rotate((I._proportion_-1)*Math.PI),n.beginPath(),n.setFillStyle(I.color),n.moveTo(s.pointer.width,0),n.lineTo(0,-s.pointer.width/2),n.lineTo(-x,0),n.lineTo(0,s.pointer.width/2),n.lineTo(s.pointer.width,0),n.closePath(),n.fill(),n.beginPath(),n.setFillStyle("#FFFFFF"),n.arc(0,0,s.pointer.width/6,0,2*Math.PI,!1),n.fill(),n.restore()}!1!==a.dataLabel&&ht(s,c,h,a,o,n)}return ot(a,o,n,h),1===l&&"gauge"===a.type&&(a.extra.gauge.oldAngle=e[0]._proportion_,a.extra.gauge.oldData=e[0].data),{center:h,radius:c,innerRadius:x,categories:t,totalAngle:d}}(y,f,a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}});break;case"candle":this.animationInstance=new Ot({timing:a.timing,duration:m,onProcess:function(t){l.clearRect(0,0,a.width,a.height),a.rotate&&et(l,a),mt(0,a,0,l),vt(y,a,n,l);var e=function(t,e,a,o,r){var n=arguments.length>5&&void 0!==arguments[5]?arguments[5]:1,l=i({},{color:{},average:{}},a.extra.candle);l.color=i({},{upLine:"#f04864",upFill:"#f04864",downLine:"#2fc25b",downFill:"#2fc25b"},l.color),l.average=i({},{show:!1,name:[],day:[],color:o.color},l.average),a.extra.candle=l;var s=a.chartData.xAxisData,c=s.xAxisPoints,x=s.eachSpacing,d=[];r.save();var p=-2,f=c.length+2,u=0,g=a.width+x;return a._scrollDistance_&&0!==a._scrollDistance_&&!0===a.enableScroll&&(r.translate(a._scrollDistance_,0),p=Math.floor(-a._scrollDistance_/x)-2,f=p+a.xAxis.itemCount+4,u=-a._scrollDistance_-2*x+a.area[3],g=u+(a.xAxis.itemCount+4)*x),(l.average.show||e)&&e.forEach((function(t,e){var i,l,s;l=(i=[].concat(a.chartData.yAxisData.ranges[t.index])).pop(),s=i.shift();for(var d=_(q(t.data,l,s,c,x,a,o,n),t),p=0;p<d.length;p++){var f=d[p];if(r.beginPath(),r.setStrokeStyle(t.color),r.setLineWidth(1),1===f.length)r.moveTo(f[0].x,f[0].y),r.arc(f[0].x,f[0].y,1,0,2*Math.PI);else{r.moveTo(f[0].x,f[0].y);for(var y=0,v=0;v<f.length;v++){var m=f[v];if(0==y&&m.x>u&&(r.moveTo(m.x,m.y),y=1),v>0&&m.x>u&&m.x<g){var S=h(f,v-1);r.bezierCurveTo(S.ctrA.x,S.ctrA.y,S.ctrB.x,S.ctrB.y,m.x,m.y)}}r.moveTo(f[0].x,f[0].y)}r.closePath(),r.stroke()}})),t.forEach((function(t,e){var i,s,h;s=(i=[].concat(a.chartData.yAxisData.ranges[t.index])).pop(),h=i.shift();var u=t.data,g=Y(u,s,h,c,x,a,o,n);d.push(g);for(var y=_(g,t),v=0;v<y[0].length;v++)if(v>p&&v<f){var m=y[0][v];r.beginPath(),u[v][1]-u[v][0]>0?(r.setStrokeStyle(l.color.upLine),r.setFillStyle(l.color.upFill),r.setLineWidth(1*a.pix),r.moveTo(m[3].x,m[3].y),r.lineTo(m[1].x,m[1].y),r.lineTo(m[1].x-x/4,m[1].y),r.lineTo(m[0].x-x/4,m[0].y),r.lineTo(m[0].x,m[0].y),r.lineTo(m[2].x,m[2].y),r.lineTo(m[0].x,m[0].y),r.lineTo(m[0].x+x/4,m[0].y),r.lineTo(m[1].x+x/4,m[1].y),r.lineTo(m[1].x,m[1].y),r.moveTo(m[3].x,m[3].y)):(r.setStrokeStyle(l.color.downLine),r.setFillStyle(l.color.downFill),r.setLineWidth(1*a.pix),r.moveTo(m[3].x,m[3].y),r.lineTo(m[0].x,m[0].y),r.lineTo(m[0].x-x/4,m[0].y),r.lineTo(m[1].x-x/4,m[1].y),r.lineTo(m[1].x,m[1].y),r.lineTo(m[2].x,m[2].y),r.lineTo(m[1].x,m[1].y),r.lineTo(m[1].x+x/4,m[1].y),r.lineTo(m[0].x+x/4,m[0].y),r.lineTo(m[0].x,m[0].y),r.moveTo(m[3].x,m[3].y)),r.closePath(),r.fill(),r.stroke()}})),r.restore(),{xAxisPoints:c,calPoints:d,eachSpacing:x}}(f,A,a,n,l,t),o=e.xAxisPoints,r=e.calPoints,s=e.eachSpacing;a.chartData.xAxisPoints=o,a.chartData.calPoints=r,a.chartData.eachSpacing=s,St(0,a,n,l),!1!==a.enableMarkLine&&1===t&&dt(a,0,l),bt(A?0:a.series,a,n,l,a.chartData),yt(a,n,l,t),kt(0,l)},onAnimationFinish:function(){x.uevent.trigger("renderComplete")}})}}function Wt(){this.events={}}Ot.prototype.stop=function(){this.isStop=!0},Wt.prototype.addEventListener=function(t,e){this.events[t]=this.events[t]||[],this.events[t].push(e)},Wt.prototype.delEventListener=function(t){this.events[t]=[]},Wt.prototype.trigger=function(){for(var t=arguments.length,e=Array(t),a=0;a<t;a++)e[a]=arguments[a];var i=e[0],o=e.slice(1);this.events[i]&&this.events[i].forEach((function(t){try{t.apply(null,o)}catch(t){}}))};var Rt=function(t){t.pix=t.pixelRatio?t.pixelRatio:1,t.fontSize=t.fontSize?t.fontSize:13,t.fontColor=t.fontColor?t.fontColor:a.fontColor,""!=t.background&&"none"!=t.background||(t.background="#FFFFFF"),t.title=i({},t.title),t.subtitle=i({},t.subtitle),t.duration=t.duration?t.duration:1e3,t.yAxis=i({},{data:[],showTitle:!1,disabled:!1,disableGrid:!1,gridSet:"number",splitNumber:5,gridType:"solid",dashLength:4*t.pix,gridColor:"#cccccc",padding:10,fontColor:"#666666"},t.yAxis),t.xAxis=i({},{rotateLabel:!1,rotateAngle:45,disabled:!1,disableGrid:!1,splitNumber:5,calibration:!1,fontColor:"#666666",fontSize:13,lineHeight:20,marginTop:0,gridType:"solid",dashLength:4,scrollAlign:"left",boundaryGap:"center",axisLine:!0,axisLineColor:"#cccccc",titleFontSize:13,titleOffsetY:0,titleOffsetX:0,titleFontColor:"#666666"},t.xAxis),t.xAxis.scrollPosition=t.xAxis.scrollAlign,t.legend=i({},{show:!0,position:"bottom",float:"center",backgroundColor:"rgba(0,0,0,0)",borderColor:"rgba(0,0,0,0)",borderWidth:0,padding:5,margin:5,itemGap:10,fontSize:t.fontSize,lineHeight:t.fontSize,fontColor:t.fontColor,formatter:{},hiddenColor:"#CECECE"},t.legend),t.extra=i({tooltip:{legendShape:"auto"}},t.extra),t.rotate=!!t.rotate,t.animation=!!t.animation,t.rotate=!!t.rotate,t.canvas2d=!!t.canvas2d;var e=i({},a);if(e.color=t.color?t.color:e.color,"pie"==t.type&&(e.pieChartLinePadding=!1===t.dataLabel?0:t.extra.pie.labelWidth*t.pix||e.pieChartLinePadding*t.pix),"ring"==t.type&&(e.pieChartLinePadding=!1===t.dataLabel?0:t.extra.ring.labelWidth*t.pix||e.pieChartLinePadding*t.pix),"rose"==t.type&&(e.pieChartLinePadding=!1===t.dataLabel?0:t.extra.rose.labelWidth*t.pix||e.pieChartLinePadding*t.pix),e.pieChartTextPadding=!1===t.dataLabel?0:e.pieChartTextPadding*t.pix,e.rotate=t.rotate,t.rotate){var o=t.width,r=t.height;t.width=r,t.height=o}if(t.padding=t.padding?t.padding:e.padding,e.yAxisWidth=a.yAxisWidth*t.pix,e.fontSize=t.fontSize*t.pix,e.titleFontSize=a.titleFontSize*t.pix,e.subtitleFontSize=a.subtitleFontSize*t.pix,!t.context)throw new Error("[uCharts] 未获取到context！注意：v2.0版本后，需要自行获取canvas的绘图上下文并传入opts.context！");this.context=t.context,this.context.setTextAlign||(this.context.setStrokeStyle=function(t){return this.strokeStyle=t},this.context.setLineWidth=function(t){return this.lineWidth=t},this.context.setLineCap=function(t){return this.lineCap=t},this.context.setFontSize=function(t){return this.font=t+"px sans-serif"},this.context.setFillStyle=function(t){return this.fillStyle=t},this.context.setTextAlign=function(t){return this.textAlign=t},this.context.setTextBaseline=function(t){return this.textBaseline=t},this.context.setShadow=function(t,e,a,i){this.shadowColor=i,this.shadowOffsetX=t,this.shadowOffsetY=e,this.shadowBlur=a},this.context.draw=function(){}),this.context.setLineDash||(this.context.setLineDash=function(t){}),t.chartData={},this.uevent=new Wt,this.scrollOption={currentOffset:0,startTouchX:0,distance:0,lastMoveTime:0},this.opts=t,this.config=e,zt.call(this,t.type,t,e,this.context)};Rt.prototype.updateData=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.opts=i({},this.opts,t),this.opts.updateData=!0;var e=t.scrollPosition||"current";switch(e){case"current":this.opts._scrollDistance_=this.scrollOption.currentOffset;break;case"left":this.opts._scrollDistance_=0,this.scrollOption={currentOffset:0,startTouchX:0,distance:0,lastMoveTime:0};break;case"right":var a=tt(this.opts.series,this.opts,this.config,this.context),o=a.yAxisWidth;this.config.yAxisWidth=o;var r=0,n=j(this.opts.categories,this.opts,this.config),l=n.xAxisPoints,s=n.startX,h=n.endX,c=n.eachSpacing,x=c*(l.length-1),d=h-s;r=d-x,this.scrollOption={currentOffset:r,startTouchX:r,distance:0,lastMoveTime:0},this.opts._scrollDistance_=r}zt.call(this,this.opts.type,this.opts,this.config,this.context)},Rt.prototype.zoom=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.opts.xAxis.itemCount;if(!0===this.opts.enableScroll){var e=Math.round(Math.abs(this.scrollOption.currentOffset)/this.opts.chartData.eachSpacing)+Math.round(this.opts.xAxis.itemCount/2);this.opts.animation=!1,this.opts.xAxis.itemCount=t.itemCount;var a=tt(this.opts.series,this.opts,this.config,this.context),i=a.yAxisWidth;this.config.yAxisWidth=i;var o=0,r=j(this.opts.categories,this.opts,this.config),n=r.xAxisPoints,s=r.startX,h=r.endX,c=r.eachSpacing,x=c*e,d=h-s,p=d-c*(n.length-1);(o=d/2-x)>0&&(o=0),o<p&&(o=p),this.scrollOption={currentOffset:o,startTouchX:0,distance:0,lastMoveTime:0},l(this,o,this.opts.chartData,this.config,this.opts),this.opts._scrollDistance_=o,zt.call(this,this.opts.type,this.opts,this.config,this.context)}else console.log("[uCharts] 请启用滚动条后使用")},Rt.prototype.dobuleZoom=function(t){if(!0===this.opts.enableScroll){var e=t.changedTouches;if(!(e.length<2)){for(var a=0;a<e.length;a++)e[a].x=e[a].x?e[a].x:e[a].clientX,e[a].y=e[a].y?e[a].y:e[a].clientY;var i=[v(e[0],this.opts,t),v(e[1],this.opts,t)],o=Math.abs(i[0].x-i[1].x);if(!this.scrollOption.moveCount){var r={changedTouches:[{x:e[0].x,y:this.opts.area[0]/this.opts.pix+2}]},n={changedTouches:[{x:e[1].x,y:this.opts.area[0]/this.opts.pix+2}]};this.opts.rotate&&(r={changedTouches:[{x:this.opts.height/this.opts.pix-this.opts.area[0]/this.opts.pix-2,y:e[0].y}]},n={changedTouches:[{x:this.opts.height/this.opts.pix-this.opts.area[0]/this.opts.pix-2,y:e[1].y}]});var s=this.getCurrentDataIndex(r).index,h=this.getCurrentDataIndex(n).index,c=Math.abs(s-h);return this.scrollOption.moveCount=c,this.scrollOption.moveCurrent1=Math.min(s,h),void(this.scrollOption.moveCurrent2=Math.max(s,h))}var x=o/this.scrollOption.moveCount,d=(this.opts.width-this.opts.area[1]-this.opts.area[3])/x;d=(d=d<=2?2:d)>=this.opts.categories.length?this.opts.categories.length:d,this.opts.animation=!1,this.opts.xAxis.itemCount=d;var p=0,f=j(this.opts.categories,this.opts,this.config),u=f.xAxisPoints,g=f.startX,y=f.endX,m=f.eachSpacing,S=m*this.scrollOption.moveCurrent1,b=y-g-m*(u.length-1);(p=-S+Math.min(i[0].x,i[1].x)-this.opts.area[3]-m)>0&&(p=0),p<b&&(p=b),this.scrollOption.currentOffset=p,this.scrollOption.startTouchX=0,this.scrollOption.distance=0,l(this,p,this.opts.chartData,this.config,this.opts),this.opts._scrollDistance_=p,zt.call(this,this.opts.type,this.opts,this.config,this.context)}}else console.log("[uCharts] 请启用滚动条后使用")},Rt.prototype.stopAnimation=function(){this.animationInstance&&this.animationInstance.stop()},Rt.prototype.addEventListener=function(t,e){this.uevent.addEventListener(t,e)},Rt.prototype.delEventListener=function(t){this.uevent.delEventListener(t)},Rt.prototype.getCurrentDataIndex=function(t){var e=null;if(e=t.changedTouches?t.changedTouches[0]:t.mp.changedTouches[0]){var a=v(e,this.opts,t);return"pie"===this.opts.type||"ring"===this.opts.type?function(t,e,a){var i=-1,o=k(e.series);if(e&&e.center&&M(t,e.center,e.radius)){var r=Math.atan2(e.center.y-t.y,t.x-e.center.x);r=-r,a.extra.pie&&a.extra.pie.offsetAngle&&(r-=a.extra.pie.offsetAngle*Math.PI/180),a.extra.ring&&a.extra.ring.offsetAngle&&(r-=a.extra.ring.offsetAngle*Math.PI/180);for(var n=0,l=o.length;n<l;n++)if(s(r,o[n]._start_,o[n]._start_+2*o[n]._proportion_*Math.PI)){i=n;break}}return i}({x:a.x,y:a.y},this.opts.chartData.pieData,this.opts):"rose"===this.opts.type?function(t,e,a){var i=-1,o=O(a._series_,a.extra.rose.type,e.radius,e.radius);if(e&&e.center&&M(t,e.center,e.radius)){var r=Math.atan2(e.center.y-t.y,t.x-e.center.x);r=-r,a.extra.rose&&a.extra.rose.offsetAngle&&(r-=a.extra.rose.offsetAngle*Math.PI/180);for(var n=0,l=o.length;n<l;n++)if(s(r,o[n]._start_,o[n]._start_+2*o[n]._rose_proportion_*Math.PI)){i=n;break}}return i}({x:a.x,y:a.y},this.opts.chartData.pieData,this.opts):"radar"===this.opts.type?function(t,e,a){var i=2*Math.PI/a,o=-1;if(M(t,e.center,e.radius)){var r=function(t){return t<0&&(t+=2*Math.PI),t>2*Math.PI&&(t-=2*Math.PI),t},n=Math.atan2(e.center.y-t.y,t.x-e.center.x);(n*=-1)<0&&(n+=2*Math.PI),e.angleList.map((function(t){return t=r(-1*t)})).forEach((function(t,e){var a=r(t-i/2),l=r(t+i/2);l<a&&(l+=2*Math.PI),(n>=a&&n<=l||n+2*Math.PI>=a&&n+2*Math.PI<=l)&&(o=e)}))}return o}({x:a.x,y:a.y},this.opts.chartData.radarData,this.opts.categories.length):"funnel"===this.opts.type?function(t,e){for(var a=-1,i=0,o=e.series.length;i<o;i++){var r=e.series[i];if(t.x>r.funnelArea[0]&&t.x<r.funnelArea[2]&&t.y>r.funnelArea[1]&&t.y<r.funnelArea[3]){a=i;break}}return a}({x:a.x,y:a.y},this.opts.chartData.funnelData):"map"===this.opts.type?function(t,e){for(var a=-1,i=e.chartData.mapData,o=e.series,r=function(t,e,a,i,o,r){return{x:(e-o)/i+a.xMin,y:a.yMax-(t-r)/i}}(t.y,t.x,i.bounds,i.scale,i.xoffset,i.yoffset),n=[r.x,r.y],l=0,s=o.length;l<s;l++){if(Ct(n,o[l].geometry.coordinates,e.chartData.mapData.mercator)){a=l;break}}return a}({x:a.x,y:a.y},this.opts):"word"===this.opts.type?function(t,e){for(var a=-1,i=0,o=e.length;i<o;i++){var r=e[i];if(t.x>r.area[0]&&t.x<r.area[2]&&t.y>r.area[1]&&t.y<r.area[3]){a=i;break}}return a}({x:a.x,y:a.y},this.opts.chartData.wordCloudData):"bar"===this.opts.type?function(t,e,a,i){var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:0,r={index:-1,group:[]},n=a.chartData.eachSpacing/2,l=a.chartData.yAxisPoints;return e&&e.length>0&&C(t,a,i)&&l.forEach((function(e,a){t.y+o+n>e&&(r.index=a)})),r}({x:a.x,y:a.y},this.opts.chartData.calPoints,this.opts,this.config,Math.abs(this.scrollOption.currentOffset)):function(t,e,a,i){var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:0,r={index:-1,group:[]},n=a.chartData.eachSpacing/2,l=[];if(e&&e.length>0){if(a.categories){for(var s=1;s<a.chartData.xAxisPoints.length;s++)l.push(a.chartData.xAxisPoints[s]-n);"line"!=a.type&&"area"!=a.type||"justify"!=a.xAxis.boundaryGap||(l=a.chartData.xAxisPoints)}else n=0;if(C(t,a,i))if(a.categories)l.forEach((function(e,a){t.x+o+n>e&&(r.index=a)}));else{for(var h=Array(e.length),c=0;c<e.length;c++){h[c]=Array(e[c].length);for(var x=0;x<e[c].length;x++)h[c][x]=Math.abs(e[c][x].x-t.x)}for(var d=Array(h.length),p=Array(h.length),f=0;f<h.length;f++)d[f]=Math.min.apply(null,h[f]),p[f]=h[f].indexOf(d[f]);var u=Math.min.apply(null,d);r.index=[];for(var g=0;g<d.length;g++)d[g]==u&&(r.group.push(g),r.index.push(p[g]))}}return r}({x:a.x,y:a.y},this.opts.chartData.calPoints,this.opts,this.config,Math.abs(this.scrollOption.currentOffset))}return-1},Rt.prototype.getLegendDataIndex=function(t){var e=null;if(e=t.changedTouches?t.changedTouches[0]:t.mp.changedTouches[0]){var a=v(e,this.opts,t);return function(t,e,a){var i=-1;if(function(t,e){return t.x>e.start.x&&t.x<e.end.x&&t.y>e.start.y&&t.y<e.end.y}(t,e.area)){for(var o=e.points,r=-1,n=0,l=o.length;n<l;n++)for(var s=o[n],h=0;h<s.length;h++){r+=1;var c=s[h].area;if(c&&t.x>c[0]-0&&t.x<c[2]+0&&t.y>c[1]-0&&t.y<c[3]+0){i=r;break}}return i}return i}({x:a.x,y:a.y},this.opts.chartData.legendData)}return-1},Rt.prototype.touchLegend=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=null;if(a=t.changedTouches?t.changedTouches[0]:t.mp.changedTouches[0]){v(a,this.opts,t);var i=this.getLegendDataIndex(t);i>=0&&("candle"==this.opts.type?this.opts.seriesMA[i].show=!this.opts.seriesMA[i].show:this.opts.series[i].show=!this.opts.series[i].show,this.opts.animation=!!e.animation,this.opts._scrollDistance_=this.scrollOption.currentOffset,zt.call(this,this.opts.type,this.opts,this.config,this.context))}},Rt.prototype.showToolTip=function(t){var e=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=null;(o=t.changedTouches?t.changedTouches[0]:t.mp.changedTouches[0])||console.log("[uCharts] 未获取到event坐标信息");var r=v(o,this.opts,t),n=this.scrollOption.currentOffset,l=i({},this.opts,{_scrollDistance_:n,animation:!1});if("line"===this.opts.type||"area"===this.opts.type||"column"===this.opts.type||"scatter"===this.opts.type||"bubble"===this.opts.type){var s=this.getCurrentDataIndex(t);if((f=null==a.index?s.index:a.index)>-1||f.length>0)if(0!==(c=m(this.opts.series,f,s.group)).length){var h=(p=A(c,this.opts,f,s.group,this.opts.categories,a)).textList;(x=p.offset).y=r.y,l.tooltip={textList:void 0!==a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f,group:s.group}}zt.call(this,l.type,l,this.config,this.context)}if("mount"===this.opts.type){if((f=null==a.index?this.getCurrentDataIndex(t).index:a.index)>-1){l=i({},this.opts,{animation:!1});var c=i({},l._series_[f]),x=(h=[{text:a.formatter?a.formatter(c,void 0,f,l):c.name+": "+c.data,color:c.color,legendShape:"auto"==this.opts.extra.tooltip.legendShape?c.legendShape:this.opts.extra.tooltip.legendShape}],{x:l.chartData.calPoints[f].x,y:r.y});l.tooltip={textList:a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}zt.call(this,l.type,l,this.config,this.context)}if("bar"===this.opts.type){s=this.getCurrentDataIndex(t);if((f=null==a.index?s.index:a.index)>-1||f.length>0)if(0!==(c=m(this.opts.series,f,s.group)).length){h=(p=A(c,this.opts,f,s.group,this.opts.categories,a)).textList;(x=p.offset).x=r.x,l.tooltip={textList:void 0!==a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}zt.call(this,l.type,l,this.config,this.context)}if("mix"===this.opts.type){s=this.getCurrentDataIndex(t);if((f=null==a.index?s.index:a.index)>-1){n=this.scrollOption.currentOffset,l=i({},this.opts,{_scrollDistance_:n,animation:!1});if(0!==(c=m(this.opts.series,f)).length){var d=T(c,this.opts,f,this.opts.categories,a);h=d.textList;(x=d.offset).y=r.y,l.tooltip={textList:a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}}zt.call(this,l.type,l,this.config,this.context)}if("candle"===this.opts.type){s=this.getCurrentDataIndex(t);if((f=null==a.index?s.index:a.index)>-1){n=this.scrollOption.currentOffset,l=i({},this.opts,{_scrollDistance_:n,animation:!1});if(0!==(c=m(this.opts.series,f)).length){var p;h=(p=P(this.opts.series[0].data,c,this.opts,f,this.opts.categories,this.opts.extra.candle,a)).textList;(x=p.offset).y=r.y,l.tooltip={textList:a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}}zt.call(this,l.type,l,this.config,this.context)}if("pie"===this.opts.type||"ring"===this.opts.type||"rose"===this.opts.type||"funnel"===this.opts.type){if((f=null==a.index?this.getCurrentDataIndex(t):a.index)>-1){l=i({},this.opts,{animation:!1}),c=i({},l._series_[f]),h=[{text:a.formatter?a.formatter(c,void 0,f,l):c.name+": "+c.data,color:c.color,legendShape:"auto"==this.opts.extra.tooltip.legendShape?c.legendShape:this.opts.extra.tooltip.legendShape}],x={x:r.x,y:r.y};l.tooltip={textList:a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}zt.call(this,l.type,l,this.config,this.context)}if("map"===this.opts.type){if((f=null==a.index?this.getCurrentDataIndex(t):a.index)>-1){l=i({},this.opts,{animation:!1});(c=i({},this.opts.series[f])).name=c.properties.name;h=[{text:a.formatter?a.formatter(c,void 0,f,this.opts):c.name,color:c.color,legendShape:"auto"==this.opts.extra.tooltip.legendShape?c.legendShape:this.opts.extra.tooltip.legendShape}],x={x:r.x,y:r.y};l.tooltip={textList:a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}l.updateData=!1,zt.call(this,l.type,l,this.config,this.context)}if("word"===this.opts.type){if((f=null==a.index?this.getCurrentDataIndex(t):a.index)>-1){l=i({},this.opts,{animation:!1}),c=i({},this.opts.series[f]),h=[{text:a.formatter?a.formatter(c,void 0,f,this.opts):c.name,color:c.color,legendShape:"auto"==this.opts.extra.tooltip.legendShape?c.legendShape:this.opts.extra.tooltip.legendShape}],x={x:r.x,y:r.y};l.tooltip={textList:a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}l.updateData=!1,zt.call(this,l.type,l,this.config,this.context)}if("radar"===this.opts.type){var f;if((f=null==a.index?this.getCurrentDataIndex(t):a.index)>-1){l=i({},this.opts,{animation:!1});if(0!==(c=m(this.opts.series,f)).length){h=c.map((function(t){return{text:a.formatter?a.formatter(t,e.opts.categories[f],f,e.opts):t.name+": "+t.data,color:t.color,legendShape:"auto"==e.opts.extra.tooltip.legendShape?t.legendShape:e.opts.extra.tooltip.legendShape}})),x={x:r.x,y:r.y};l.tooltip={textList:a.textList?a.textList:h,offset:void 0!==a.offset?a.offset:x,option:a,index:f}}}zt.call(this,l.type,l,this.config,this.context)}},Rt.prototype.translate=function(t){this.scrollOption={currentOffset:t,startTouchX:t,distance:0,lastMoveTime:0};var e=i({},this.opts,{_scrollDistance_:t,animation:!1});zt.call(this,this.opts.type,e,this.config,this.context)},Rt.prototype.scrollStart=function(t){var e=null,a=v(e=t.changedTouches?t.changedTouches[0]:t.mp.changedTouches[0],this.opts,t);e&&!0===this.opts.enableScroll&&(this.scrollOption.startTouchX=a.x)},Rt.prototype.scroll=function(t){0===this.scrollOption.lastMoveTime&&(this.scrollOption.lastMoveTime=Date.now());var e=this.opts.touchMoveLimit||60,a=Date.now();if(!(a-this.scrollOption.lastMoveTime<Math.floor(1e3/e))&&0!=this.scrollOption.startTouchX){this.scrollOption.lastMoveTime=a;var o=null;if((o=t.changedTouches?t.changedTouches[0]:t.mp.changedTouches[0])&&!0===this.opts.enableScroll){var r;r=v(o,this.opts,t).x-this.scrollOption.startTouchX;var n=this.scrollOption.currentOffset,s=l(this,n+r,this.opts.chartData,this.config,this.opts);this.scrollOption.distance=r=s-n;var h=i({},this.opts,{_scrollDistance_:n+r,animation:!1});return this.opts=h,zt.call(this,h.type,h,this.config,this.context),n+r}}},Rt.prototype.scrollEnd=function(t){if(!0===this.opts.enableScroll){var e=this.scrollOption,a=e.currentOffset,i=e.distance;this.scrollOption.currentOffset=a+i,this.scrollOption.distance=0,this.scrollOption.moveCount=0}};exports.default=Rt;
},{isPage:false,isComponent:false,currentFile:'package2/pages/vehicle-owner-price/component/line-canvas/charts/u-charts.min.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package2/tools/maintain-detail/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.defaultList=exports.defaultHeader=void 0;exports.defaultHeader=["保养手册","发动机机油","机油滤清器","变速箱油","火花塞","空调滤清器","空气滤清器","燃油滤清器","制动液","工时费(总计)","配件费(总计)","合计"],exports.defaultList=[[{name:"5000公里\n6个月"},{name:"10000公里\n12个月"},{name:"20000公里\n18个月"},{name:"30000公里\n24个月"},{name:"40000公里\n30个月"},{name:"50000公里\n36个月"},{name:"60000公里\n42个月"},{name:"70000公里\n48个月"},{name:"80000公里\n54个月"},{name:"90000公里\n60个月"}],[{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1}],[{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1},{name:1}],[{name:""},{name:""},{name:""},{name:""},{name:""},{name:""},{name:1},{name:""},{name:""},{name:""}],[{name:""},{name:""},{name:""},{name:1},{name:""},{name:""},{name:1},{name:""},{name:""},{name:1}],[{name:""},{name:""},{name:1},{name:""},{name:1},{name:""},{name:1},{name:""},{name:1},{name:""}],[{name:""},{name:""},{name:1},{name:""},{name:1},{name:""},{name:1},{name:""},{name:1},{name:""}],[{name:""},{name:""},{name:""},{name:""},{name:""},{name:""},{name:1},{name:""},{name:""},{name:""}],[{name:""},{name:""},{name:""},{name:""},{name:""},{name:1},{name:""},{name:""},{name:""},{name:""}],[{name:"￥60"},{name:"￥60"},{name:"￥100"},{name:"￥140"},{name:"￥100"},{name:"￥200"},{name:"￥300"},{name:"￥60"},{name:"￥100"},{name:"￥140"}],[{name:"￥290"},{name:"￥290"},{name:"￥435"},{name:"￥594"},{name:"￥435"},{name:"￥444"},{name:"￥2024"},{name:"￥290"},{name:"￥435"},{name:"￥594"}],[{name:"￥350"},{name:"￥350"},{name:"￥535"},{name:"￥734"},{name:"￥535"},{name:"￥644"},{name:"￥2324"},{name:"￥350"},{name:"￥535"},{name:"￥734"}]];
},{isPage:false,isComponent:false,currentFile:'package2/tools/maintain-detail/data.js'});$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./package2/components/dealerCardNew/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/dealerCardNew/index.wxml'] = [$gwx6_XC_0, './package2/components/dealerCardNew/index.wxml'];else __wxAppCode__['package2/components/dealerCardNew/index.wxml'] = $gwx6_XC_0( './package2/components/dealerCardNew/index.wxml' );
	;__wxRoute = "package2/components/dealerCardNew/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/dealerCardNew/index.js";define("package2/components/dealerCardNew/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="xs_wxapp_9999999999_WXQCZJXCXSYTJGCJSQCCJJJJYMXJAN_0000_UgxrJ995";Component({properties:{index:Number,cardObj:{type:Object,observer:function(e,t){if(e){e.priceoff=(e.originalprice-e.price).toFixed(2),this.setData({cardObj:e})}}}},data:{cardObj:{}},lifetimes:{attached:function(){var t=this;this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:-10,bottom:-10}).observe(".inquiry-box",(function(i){if(0!=i.intersectionRatio){var a=t.data,r=a.index,s=a.cardObj,n=s.seriesid,c=s.specid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:r,linkid:e,seriesid:n,specid:c})}}))},detached:function(){this.__observerCard&&this.__observerCard.disconnect()}},methods:{call4S:function(e){if(getApp().globalIsPc())wx.showToast({icon:"none",title:"请在移动端使用该功能"});else{try{getApp().ah_stat().Event.stat("evt","click","chachengjiaojia_jieguoy_400_click","成交价结果页400点击")}catch(e){console.warn(e)}var t=e.currentTarget.dataset.phone;wx.makePhoneCall({phoneNumber:t})}},toInquiry:function(t){var i=this.data,a=i.index,r=i.cardObj,s=r.seriesid,n=r.specid,c=r.company,o=r.dealerid,d=r.address;getApp().inquiry({seriesid:s,specid:n,dealerid:o,dealername:c,dealeraddress:d,linkid:e});try{getApp().ah_stat().Event.stat("evt","click","chachengjiaojia_jieguoy_xunjia_click","成交价结果页询价按钮点击")}catch(e){console.warn(e)}getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:e,position:a,seriesid:s,specid:n})}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/dealerCardNew/index.js'});require("package2/components/dealerCardNew/index.js");$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./package2/components/guessCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/guessCard/index.wxml'] = [$gwx6_XC_1, './package2/components/guessCard/index.wxml'];else __wxAppCode__['package2/components/guessCard/index.wxml'] = $gwx6_XC_1( './package2/components/guessCard/index.wxml' );
	;__wxRoute = "package2/components/guessCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/guessCard/index.js";define("package2/components/guessCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{cardObj:{type:Object,observer:function(e,t){e&&(e.pricess=e.min_price+"-"+e.max_price,this.setData({cardObj:e}))}}},data:{},methods:{toInquiry:function(e){try{getApp().ah_stat().Event.stat("evt","click","xuanche_cnxhye_click","猜你喜欢列表")}catch(e){console.warn(e)}var t=e.currentTarget.dataset.seriesid;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t,"&linkid=").concat("xs_wxapp_9999999999_XCPDCNXHXJ_0000_0Svowy1l")})}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/guessCard/index.js'});require("package2/components/guessCard/index.js");$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOne']])
Z([[2,'!'],[[7],[3,'isOne']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./package2/components/newCarCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/newCarCard/index.wxml'] = [$gwx6_XC_2, './package2/components/newCarCard/index.wxml'];else __wxAppCode__['package2/components/newCarCard/index.wxml'] = $gwx6_XC_2( './package2/components/newCarCard/index.wxml' );
	;__wxRoute = "package2/components/newCarCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/newCarCard/index.js";define("package2/components/newCarCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../service/subscribe.js");Component({properties:{isOne:Boolean,cardObj:{type:Object,observer:function(e,i){0!=e.serieslist.length&&(e.serieslist.forEach((function(e){e.minprice==e.maxprice&&"暂无报价"!=e.price&&(e.price=(e.minprice/1e4).toFixed(2).toString()+"万")})),this.setData({cardObj:e}),this.observeriInquiry())}}},data:{},methods:{xundijia:function(e){var i="xs_iOS_9999999999_XCXXCYXCSS_0000_THmPB7KY",t=e.currentTarget.dataset.item,r=t.seriesid,s=t.position;getApp().inquiry({linkid:i,seriesid:r,position:s}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i,seriesid:r,position:s})},seriesTap:function(e){var i=e.currentTarget.dataset.seriesid;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i)})},toConfig:function(e){var i=e.currentTarget.dataset.seriesid;wx.navigateTo({url:"/view/series/config?seriesid=".concat(i)})},toReview:function(){},toImages:function(e){var i=e.currentTarget.dataset,t=i.seriesid,r=i.seriesname;wx.navigateTo({url:"/car-package/pages/pic/list/index?seriesid=".concat(t,"&seriesname=").concat(r)})},toWhere:function(e){var i=e.currentTarget.dataset.newsid;wx.navigateTo({url:"/detailpackage/pages/original-article/index?objectid=".concat(i)})},observeriInquiry:function(e){var i=this;this.setData({list:e},(function(){i.__observerCard=wx.createIntersectionObserver(i,{observeAll:!0}),i.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".xundijia-ren",(function(e){if(0!=e.intersectionRatio){var i=e.dataset.item,t=i.seriesid,r=i.position;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:"xs_iOS_9999999999_XCXXCYXCSS_0000_THmPB7KY",position:r,seriesid:t})}}))}))},subscribe:function(i){getApp().AH_STAT.Event.stat("evt","show","autowx_newcar_order_click");var t=i.currentTarget.dataset.id;e.newSeriesInfoMinpro.subscribeProcessing({templateid:"1tJQRyrozia8QjoKw-G47NIj_Ty5hYIM_IJ0PSBhU5k",objectId:t,cityId:0,sourceid:14},(function(){}))}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/newCarCard/index.js'});require("package2/components/newCarCard/index.js");$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'offCard'])
Z([[2,'>'],[[6],[[7],[3,'cardObj']],[3,'diffdate']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'otheranddealer']],[1,0]],[[6],[[7],[3,'cardObj']],[3,'orderAdress']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./package2/components/offCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/offCard/index.wxml'] = [$gwx6_XC_3, './package2/components/offCard/index.wxml'];else __wxAppCode__['package2/components/offCard/index.wxml'] = $gwx6_XC_3( './package2/components/offCard/index.wxml' );
	;__wxRoute = "package2/components/offCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/offCard/index.js";define("package2/components/offCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../utils/dayjs.js"))&&e.__esModule?e:{default:e};var t="xs_wxapp_9999999999_WXQCZJXCXSYTJGCJSQCCJJJJYMXJAN_0000_UgxrJ995";Component({properties:{index:Number,otheranddealer:Number,cardName:String,cardObj:{type:Object,observer:function(e,t){if(e){e.priceoff=(e.originalprice-e.price).toFixed(2),e.phone=e.appsellphone.replace(/(.{3}(?!$))/,"$1-").replace(/(.{7}(?!$))/,"$1-");var i=(0,r.default)(e.today),a=(0,r.default)(e.enddate);e.diffdate=a.diff(i,"day")+1,e.orderAdress=function(e){switch(e){case 0:return"售全国";case 1:return"售本省";case 2:return"售本市";case 3:return"售多地";default:return""}}(e.orderrange),this.setData({cardObj:e})}}}},data:{},lifetimes:{attached:function(){var e=this;this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:-10,bottom:-10}).observe(".inquiry-box",(function(r){if(0!=r.intersectionRatio){var i=e.data,a=i.index,s=i.cardObj,d=s.seriesid,n=s.specid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:a,linkid:t,seriesid:d,specid:n})}}))},detached:function(){this.__observerCard&&this.__observerCard.disconnect()}},methods:{call4S:function(e){if(getApp().globalIsPc())wx.showToast({icon:"none",title:"请在移动端使用该功能"});else{var r=e.currentTarget.dataset.phone;wx.makePhoneCall({phoneNumber:r})}},toInquiry:function(e){var r=this.data,i=r.index,a=r.cardObj,s=a.seriesid,d=a.specid,n=a.dealerid,o=a.companysimple,c=a.address;getApp().inquiry({linkid:t,seriesid:s,specid:d,dealerid:n,dealername:o,dealeraddress:c}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:t,position:i,seriesid:s,specid:d})}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/offCard/index.js'});require("package2/components/offCard/index.js");$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cardTap'])
Z([3,'cardss'])
Z([[6],[[7],[3,'data']],[3,'seriesid']])
Z([[7],[3,'index']])
Z([[7],[3,'data']])
Z([3,'cardss__message__info__ top_slot_box'])
Z([3,'top'])
Z([3,'bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./package2/components/rankings/brandSortCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var lK=_mz(z,'view',['bindtap',0,'class',1,'data-id',1,'data-index',2,'data-item',3],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',5,e,s,gg)
var tM=_n('slot')
_rz(z,tM,'name',6,e,s,gg)
_(aL,tM)
var eN=_n('slot')
_rz(z,eN,'name',7,e,s,gg)
_(aL,eN)
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/brandSortCard/index.wxml'] = [$gwx6_XC_4, './package2/components/rankings/brandSortCard/index.wxml'];else __wxAppCode__['package2/components/rankings/brandSortCard/index.wxml'] = $gwx6_XC_4( './package2/components/rankings/brandSortCard/index.wxml' );
	;__wxRoute = "package2/components/rankings/brandSortCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/brandSortCard/index.js";define("package2/components/rankings/brandSortCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e;(e=require("../../../../requests/request"))&&e.__esModule;Component({options:{multipleSlots:!0},properties:{index:Number,data:{type:Object},clickId:String},data:{isIos:getApp().globalData.isIos},lifetimes:{attached:function(){}},methods:{cardTap:function(e){var t=e.currentTarget.dataset,a=t.id,i=t.item;getApp().AH_STAT.Event.stat("evt","click","auto_mini_rank_brand_enter_click",{brandid:a}),wx.navigateTo({url:"/car-package/pages/brand/index?id=".concat(a,"&name=").concat(i.seriesname)})}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/brandSortCard/index.js'});require("package2/components/rankings/brandSortCard/index.js");$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'articleinfo']],[3,'title']],[[6],[[7],[3,'item']],[3,'seriesimage']]])
Z([3,'science-recommended-box'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[6],[[7],[3,'item']],[3,'articleinfo']])
Z([[7],[3,'show']])
Z([3,'science_scroll__view'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'popupNetworkAwait']]],[[2,'!'],[[7],[3,'popupNetworkFailed']]]])
Z([3,'onScrollToLower'])
Z([3,'popup-cnt-scroll'])
Z([3,'popup-scroll-cnt'])
Z([[7],[3,'expandBtnShow']])
Z([[7],[3,'detailList']])
Z(z[1])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'isBusiness']],[1,1]])
Z([3,'popupItemTap'])
Z([3,'popup-recommended'])
Z([[7],[3,'item']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'seriesState']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'seriesState']],[1,2]])
Z([3,'popupReload'])
Z([[7],[3,'popupNetworkAwait']])
Z([[7],[3,'popupNetworkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./package2/components/rankings/carScienceSort/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
var oP=_v()
_(r,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,2,fS,oR,gg)){oV.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',3,fS,oR,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,4,fS,oR,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,5,fS,oR,gg)){lY.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
_(oV,cW)
}
oV.wxXCkey=1
return cT
}
oP.wxXCkey=2
_2z(z,0,xQ,e,s,gg,oP,'item','index','index')
var aZ=_n('pop-up')
_rz(z,aZ,'show',6,e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',7,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,8,e,s,gg)){e2.wxVkey=1
var b3=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',9,'class',1],[],e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',11,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,12,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_v()
_(o0,oBB)
if(_oz(z,15,h9,c8,gg)){oBB.wxVkey=1
var lCB=_mz(z,'view',['bindtap',16,'class',1,'data-item',2],[],h9,c8,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,19,h9,c8,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,20,h9,c8,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(oBB,lCB)
}
else{oBB.wxVkey=2
}
oBB.wxXCkey=1
return o0
}
o6.wxXCkey=2
_2z(z,13,f7,e,s,gg,o6,'item','index','index')
x5.wxXCkey=1
_(b3,o4)
_(e2,b3)
}
var eFB=_mz(z,'page-loading',['bind:reload',21,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(t1,eFB)
e2.wxXCkey=1
_(aZ,t1)
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/carScienceSort/index.wxml'] = [$gwx6_XC_5, './package2/components/rankings/carScienceSort/index.wxml'];else __wxAppCode__['package2/components/rankings/carScienceSort/index.wxml'] = $gwx6_XC_5( './package2/components/rankings/carScienceSort/index.wxml' );
	;__wxRoute = "package2/components/rankings/carScienceSort/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/carScienceSort/index.js";define("package2/components/rankings/carScienceSort/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../requests/request")),t=i(require("../../../../utils/util.js"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{list:{type:Array,observer:function(){}}},data:{emptyShow:!1,isLoading:!1,dataContent:"数据源于之家大数据统计，每周一更新",show:!1,pageindex:1,popupTitle:"",id:"",detailList:[],expand:!1,expandBtnShow:!1,popupNetworkAwait:!0,popupNetworkFailed:!1},lifetimes:{attached:function(){getApp().AH_STAT.Event.stat("evt","show","auto_mini_ranking_show")}},methods:{questionTap:function(){this.setData({show:!0,expand:!1})},closeTap:function(){this.setData({show:!1,expand:!1})},seriesTap:function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","auto_mini_associated_series_series_main_click",{index5Id:t.technologyinfo.technologyid,indexShow:t.technologyinfo.title,isBusiness:t.articleinfo.title?1:0,seriesName:t.seriesname}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesid)})},recommendedTitleTap:function(e){var i=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","auto_mini_ranking_url_click",{showTitle:i.articleinfo.title,index5Id:i.technologyinfo.technologyid,indexShow:i.technologyinfo.title,showUrl:i.articleinfo.linkurl});var a=t.default.getUrlParams(i.articleinfo.linkurl);a=t.default.getUrlParams(decodeURIComponent(a.url)),console.log("1",a);var n=t.default.setQueryParam({articleId:a.articleId,seriesid:a.seriesId,siteId:6,eid:"4|118|1780|0|205768|304969",auto_open_from:"bd_wc_vgc",from:"WX_".concat(a.seriesId).concat(a.articleId)});wx.navigateTo({url:"/detailpackage/pages/vgc/detail/index".concat(n)})},itemTap:function(e){var t=e.currentTarget.dataset.item;this.setData({show:!0,popupTitle:t.technologyinfo.title}),this.data.id=t.technologyinfo.technologyid,this.data.detailList=[],this.data.pageindex=1,this.setData({popupNetworkAwait:!0,popupNetworkFailed:!1}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_ranking_index_click",{index5Id:t.technologyinfo.technologyid,indexShow:t.technologyinfo.title,isBusiness:t.articleinfo.title?1:0}),this.getDetail()},getDetail:function(){var t=this;e.default.getSmartRankDetail({data:{id:this.data.id,pageindex:this.data.pageindex,pagesize:20}}).then((function(e){if(0==e.returncode){var i=e.result,a=i.seriesInfos||[];a.map((function(e){return{seriesId:e.seriesId,seriesName:e.seriesName,img:e.img,top3:e.top3,brandName:e.brandName,levelName:e.levelName,isBusiness:e.isBusiness,index5Id:e.index5Id}}));var n=t.data.detailList.concat(a);t.setData({seriesNum:i.seriesNum,loudIndex:i.loudIndex,indexDesc:i.indexDesc,detailList:n,popupNetworkAwait:!1,popupNetworkFailed:!1},(function(){try{t.createSelectorQuery().select("#expandView").boundingClientRect((function(e){t.createSelectorQuery().select("#expandViewBox").boundingClientRect((function(i){i.height>e.height?t.setData({expandBtnShow:!0}):t.setData({expandBtnShow:!1})})).exec()})).exec()}catch(e){}}))}else t.setData({popupNetworkAwait:!1,popupNetworkFailed:!0})})).catch((function(){t.setData({popupNetworkAwait:!1,popupNetworkFailed:!0})}))},expandTap:function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_associated_series_introduce_click",{index5Id:this.data.id,indexShow:this.data.popupTitle}),this.setData({expand:!this.data.expand})},popupItemTap:function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","auto_mini_associated_series_series_main_click",{seriesId:t.seriesId,index5Id:this.data.id,seriesName:t.seriesName,indexShow:this.data.popupTitle}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesId)})},popupReload:function(){this.setData({popupNetworkAwait:!0,popupNetworkFailed:!1}),this.data.pageindex=1,this.data.detailList=[],this.getDetail()},onScrollToLower:function(){this.data.pageindex=this.data.pageindex+1,this.getDetail()}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/carScienceSort/index.js'});require("package2/components/rankings/carScienceSort/index.js");$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'text']])
Z([[7],[3,'showQuestion']])
Z([3,'bottom'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./package2/components/rankings/dataOrigin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
var xIB=_v()
_(oHB,xIB)
if(_oz(z,1,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
}
var oJB=_mz(z,'pop-up',['position',2,'show',1],[],e,s,gg)
_(r,oJB)
oHB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/dataOrigin/index.wxml'] = [$gwx6_XC_6, './package2/components/rankings/dataOrigin/index.wxml'];else __wxAppCode__['package2/components/rankings/dataOrigin/index.wxml'] = $gwx6_XC_6( './package2/components/rankings/dataOrigin/index.wxml' );
	;__wxRoute = "package2/components/rankings/dataOrigin/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/dataOrigin/index.js";define("package2/components/rankings/dataOrigin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../requests/request.js"))&&t.__esModule?t:{default:t};Component({properties:{text:{type:String,value:""},typeid:{type:String,value:""},showQuestion:{type:Boolean,value:!1},issale:{type:Number,value:1},showsalebtn:{type:Number}},data:{show:!1,list:[]},methods:{questionTap:function(){this.getList()},closeTap:function(){this.setData({show:!1})},getList:function(){var t=this;e.default.getRankTipcontent({data:{typeid:this.data.typeid,model:1,pm:1,pluginversion:"11.58.5"}}).then((function(e){0==e.returncode&&t.setData({show:!0,list:e.result.list})}))},getSmartRankRule:function(){var t=this;e.default.getSmartRankRule().then((function(e){0==e.returncode&&t.setData({list:e.result})}))},checkItemChange:function(){this.triggerEvent("switchChange")}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/dataOrigin/index.js'});require("package2/components/rankings/dataOrigin/index.js");$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'fixTop']])
Z([3,'touchMoveReturn'])
Z([3,'filterLayer-box'])
Z([a,[3,'top: '],z[0]])
Z([[7],[3,'isPrice']])
Z([3,'priceChange'])
Z([1,100])
Z([[7],[3,'sliderValue']])
Z([3,'black'])
Z([[7],[3,'renderValues']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./package2/components/rankings/filterLayer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var cLB=_v()
_(r,cLB)
if(_oz(z,0,e,s,gg)){cLB.wxVkey=1
var hMB=_mz(z,'view',['catchtouchmove',1,'class',1,'style',2],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,4,e,s,gg)){oNB.wxVkey=1
var cOB=_mz(z,'price-slider',['bind:change',5,'maxprice',1,'ranges',2,'theme',3,'values',4],[],e,s,gg)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
_(cLB,hMB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/filterLayer/index.wxml'] = [$gwx6_XC_7, './package2/components/rankings/filterLayer/index.wxml'];else __wxAppCode__['package2/components/rankings/filterLayer/index.wxml'] = $gwx6_XC_7( './package2/components/rankings/filterLayer/index.wxml' );
	;__wxRoute = "package2/components/rankings/filterLayer/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/filterLayer/index.js";define("package2/components/rankings/filterLayer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{filterdata:{type:Array},name:{type:String},styledata:{type:String},topValue:{type:Number},isPrice:{type:Boolean},priceSelectName:{type:String,observer:"handlePriceSelectName"},priceSelectValue:{type:Object,observer:"handlePriceSelectValue"}},data:{navigationBarHeight:getApp().globalData.navigationBarHeight,fixTop:"0px",sliderValue:[0,101],temporarySliderValue:[0,101],sliderShowPrice:"不限",temporarySliderShowPrice:"不限",renderValues:[0,5,10,15,20,25,40,60,80,100,101]},methods:{closeLayer:function(){this.triggerEvent("filterlayerclose")},filterLayerItemTap:function(e){var t=e.currentTarget.dataset.index,a=this.data.filterdata;this.data.isPrice?this.triggerEvent("filterlayertap",{value:a[t].value,text:a[t].name,priceSelectName:a[t].name}):this.triggerEvent("filterlayertap",{selindex:t})},touchMoveReturn:function(){},priceChange:function(e){var t=this;e.detail[0]<=1&&101==e.detail[1]?this.data.temporarySliderShowPrice="不限":e.detail[0]>1&&101==e.detail[1]?this.data.temporarySliderShowPrice=e.detail[0]+"万以上":e.detail[0]>1&&e.detail[1]<101?this.data.temporarySliderShowPrice=e.detail[0]+"-"+e.detail[1]+"万":e.detail[0]<=1&&e.detail[1]<101&&(this.data.temporarySliderShowPrice=e.detail[1]+"万以内");var a=this.data.filterdata.map((function(e){return e.selected=e.name==t.data.temporarySliderShowPrice?1:0,e}));this.setData({filterdata:a,temporarySliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderValue:e.detail})},priceBtnClick:function(){var e=this.data,t=e.temporarySliderShowPrice,a=e.temporarySliderValue,r=a[0],i=a[1],l={priceSelectName:t,minprice:r,maxprice:i};l.value="不限"==t?"0-9000":i>100?"".concat(r,"-9000"):"".concat(r,"-").concat(i),l.text=t,this.triggerEvent("filterlayertap",l)},handlePriceSelectName:function(){this.setData({temporarySliderShowPrice:this.data.priceSelectName})},handlePriceSelectValue:function(){if(this.data.priceSelectValue){var e=[this.data.priceSelectValue.minprice,this.data.priceSelectValue.maxprice];this.setData({temporarySliderValue:e,sliderValue:e})}}},attached:function(){var e=this;this.createSelectorQuery().select(".filterLayer").boundingClientRect((function(t){t&&e.setData({fixTop:"".concat(t.top,"px")})})).exec()}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/filterLayer/index.js'});require("package2/components/rankings/filterLayer/index.js");$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./package2/components/rankings/nodata/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
var lQB=_n('slot')
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/nodata/index.wxml'] = [$gwx6_XC_8, './package2/components/rankings/nodata/index.wxml'];else __wxAppCode__['package2/components/rankings/nodata/index.wxml'] = $gwx6_XC_8( './package2/components/rankings/nodata/index.wxml' );
	;__wxRoute = "package2/components/rankings/nodata/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/nodata/index.js";define("package2/components/rankings/nodata/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},lifetimes:{attached:function(){var t=this;try{wx.createSelectorQuery().in(this).select(".nodata").boundingClientRect((function(e){t.setData({height:"".concat(getApp().globalData.windowHeight-e.top-50,"px")})})).exec()}catch(t){}},detached:function(){}},data:{height:"auto"},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/nodata/index.js'});require("package2/components/rankings/nodata/index.js");$gwx6_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
function gz$gwx6_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cardTap'])
Z([a,[3,'cardss '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'data']],[3,'rcmdesc']],[[2,'&&'],[[6],[[7],[3,'data']],[3,'saferesultlist']],[[6],[[6],[[7],[3,'data']],[3,'saferesultlist']],[3,'length']]]],[1,'cardss-rcmdesc'],[1,'']]])
Z([[6],[[7],[3,'data']],[3,'seriesid']])
Z([[7],[3,'index']])
Z([[7],[3,'data']])
Z([[2,'=='],[[6],[[7],[3,'data']],[3,'showrankchange']],[1,1]])
Z([3,'cardss__message'])
Z([[2,'=='],[[6],[[7],[3,'data']],[3,'showenergyicon']],[1,1]])
Z([[6],[[7],[3,'data']],[3,'isshowscorevalue']])
Z([3,'cardss__message__info__ top_slot_box'])
Z([3,'top'])
Z([3,'bottom'])
Z([[6],[[7],[3,'data']],[3,'rcmdesc']])
Z([3,'rcmdescTap'])
Z([3,'rcmdesc'])
Z([[6],[[7],[3,'data']],[3,'rcmlinkurl']])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'saferesultlist']],[[6],[[6],[[7],[3,'data']],[3,'saferesultlist']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_9=true;
var x=['./package2/components/rankings/sortCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_9_1()
var tSB=_mz(z,'view',['bindtap',0,'class',1,'data-id',1,'data-index',2,'data-item',3],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,5,e,s,gg)){eTB.wxVkey=1
}
var xWB=_n('view')
_rz(z,xWB,'class',6,e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,7,e,s,gg)){oXB.wxVkey=1
}
var fYB=_v()
_(xWB,fYB)
if(_oz(z,8,e,s,gg)){fYB.wxVkey=1
}
var cZB=_n('view')
_rz(z,cZB,'class',9,e,s,gg)
var h1B=_n('slot')
_rz(z,h1B,'name',10,e,s,gg)
_(cZB,h1B)
var o2B=_n('slot')
_rz(z,o2B,'name',11,e,s,gg)
_(cZB,o2B)
_(xWB,cZB)
oXB.wxXCkey=1
fYB.wxXCkey=1
_(tSB,xWB)
var bUB=_v()
_(tSB,bUB)
if(_oz(z,12,e,s,gg)){bUB.wxVkey=1
var c3B=_mz(z,'view',['catch:tap',13,'class',1],[],e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,15,e,s,gg)){o4B.wxVkey=1
}
o4B.wxXCkey=1
_(bUB,c3B)
}
var oVB=_v()
_(tSB,oVB)
if(_oz(z,16,e,s,gg)){oVB.wxVkey=1
}
eTB.wxXCkey=1
bUB.wxXCkey=1
oVB.wxXCkey=1
_(r,tSB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/sortCard/index.wxml'] = [$gwx6_XC_9, './package2/components/rankings/sortCard/index.wxml'];else __wxAppCode__['package2/components/rankings/sortCard/index.wxml'] = $gwx6_XC_9( './package2/components/rankings/sortCard/index.wxml' );
	;__wxRoute = "package2/components/rankings/sortCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/sortCard/index.js";define("package2/components/rankings/sortCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=r(require("../../../../requests/request")),a=r(require("../../../../utils/util.js"));function r(e){return e&&e.__esModule?e:{default:e}}Component({options:{multipleSlots:!0},properties:{index:Number,data:{type:Object},pageType:String,clickId:String,typeid:Number,clickEvt:String,eid:String},data:{isIos:getApp().globalData.isIos,saferesultObj:{G:"优秀",A:"良好",M:"一般",P:"较差"},saferesultKey:{0:"耐撞性",1:"乘员安全",2:"行人安全",3:"辅助安全"}},lifetimes:{attached:function(){this.observeriInquiry()}},methods:{observeriInquiry:function(e){var t=this;this.setData({list:e||[]},(function(){t.__observerCard=wx.createIntersectionObserver(t,{observeAll:!0}),t.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".cardss",(function(e){if(0!=e.intersectionRatio){var i=e.dataset,a=i.index,r=i.item,s=r.seriesid,n=r.specId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:t.data.eid,position:a,seriesid:s,specid:n})}}))}))},cardTap:function(){var e=this.data.data.seriesid;this.data.clickEvt&&getApp().AH_STAT.Event.stat("evt","click",this.data.clickEvt,{seriesid:e}),10!=this.data.typeid?wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(e)}):wx.navigateTo({url:"/car-package/pages/moto-series/index?seriesid=".concat(e,"&moto=1")})},rcmdescTap:function(){var e=this.data.data;if(3==this.data.typeid||9==this.data.typeid){var t=a.default.getUrlParams(e.rcmlinkurl);return getApp().AH_STAT.Event.stat("evt","click","auto_mini_rank_spec_enter_click",{seriesid:e.seriesid,specid:t.specid}),void wx.navigateTo({url:"/car-package/pages/spec/index?seriesid=".concat(e.seriesid,"&specid=").concat(t.specid)})}this.cardTap()},xundijia:function(a){var r=this;return t(e().mark((function t(){var s,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=a.currentTarget.dataset.id,10!=r.data.typeid){e.next=13;break}return e.prev=2,e.next=5,i.default.getMotoSeriesinfo({data:{seriesId:s}});case 5:n=e.sent,getApp().inquiry({seriesid:s,linkid:r.data.eid,type:"moto",brandid:n.result.brandid,from:"moto"}),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(2);case 11:e.next=14;break;case 13:getApp().inquiry({windowType:2,seriesid:s,linkid:r.data.eid});case 14:r.data.clickId&&getApp().ah_stat().Event.stat("evt","click",r.data.clickId,{module:2,seriesid:s,objectid:r.data.objid}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:r.data.eid,seriesid:s});case 16:case"end":return e.stop()}}),t,null,[[2,9]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/sortCard/index.js'});require("package2/components/rankings/sortCard/index.js");$gwx6_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_10 || [];
function gz$gwx6_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'subtabs'])
Z([[7],[3,'items']])
Z([3,'index'])
Z([3,'navClick'])
Z([a,[3,'tabs__item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'selected']],[1,1]],[1,'tabs__item--active'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'selected']],[1,1]],[[7],[3,'filterlayer']]],[1,'tabs__item--active-jt'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([a,[3,'subtab'],[[6],[[7],[3,'item']],[3,'typeid']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'list']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'filterlayer']])
Z([3,'filterlayerclose'])
Z([3,'filterlayertap'])
Z([[7],[3,'filterlayerData']])
Z([[7],[3,'filterlayername']])
Z([[7],[3,'columncount']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_10=true;
var x=['./package2/components/rankings/subtabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_10_1()
var a6B=_n('view')
_rz(z,a6B,'class',0,e,s,gg)
var e8B=_v()
_(a6B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-obj',3,'id',4],[],xAC,o0B,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,8,xAC,o0B,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=2
_2z(z,1,b9B,e,s,gg,e8B,'item','index','index')
var t7B=_v()
_(a6B,t7B)
if(_oz(z,9,e,s,gg)){t7B.wxVkey=1
var oFC=_mz(z,'filterlayer',['bind:filterlayerclose',10,'bind:filterlayertap',1,'filterdata',2,'name',3,'styledata',4],[],e,s,gg)
_(t7B,oFC)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
_(r,a6B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/subtabs/index.wxml'] = [$gwx6_XC_10, './package2/components/rankings/subtabs/index.wxml'];else __wxAppCode__['package2/components/rankings/subtabs/index.wxml'] = $gwx6_XC_10( './package2/components/rankings/subtabs/index.wxml' );
	;__wxRoute = "package2/components/rankings/subtabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/subtabs/index.js";define("package2/components/rankings/subtabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var r={};Component({options:{addGlobalClass:!0},properties:{golbalClassName:String,current:{type:String},items:{type:Array},scrollCurrent:String,scrollInit:{type:Number,observer:function(){this.setData({scrollLeft:0})}}},data:{filterlayer:!1,filterlayerData:[],filterlayername:"",scrollLeft:0},methods:{navClick:(0,e.default)((function(t){var e=this,l=t.currentTarget.dataset,a=l.obj,i=l.obj,s=i.value,n=i.clickEvent,c=l.index,o=t.currentTarget.offsetLeft;r=JSON.parse(JSON.stringify(a)),1==a.selected&&a.list&&a.list.length>0?(a.list.find((function(t){return t.selected}))||(a.list[0].selected=1),this.setData({filterlayer:!0,filterlayerData:JSON.parse(JSON.stringify(a.list)),columncount:a.columncount||4})):this.triggerEvent("nav",a);try{var f=o,u=getApp().globalData.windowWidth;wx.createSelectorQuery().in(this).selectAll(".tabs__item").boundingClientRect((function(t){if(t.length){var r=t[c],l=f-(u-r.width)/2;l<0&&(l=0),e.setData({scrollLeft:l})}})).exec()}catch(t){console.error(t)}n&&getApp().ah_stat().Event.stat("evt","click",n,s)}),300),filterlayerclose:function(t){this.setData({filterlayer:!1})},filterlayertap:function(t){var e=t.detail.selindex;r.list=r.list.map((function(t,r){return t.selected=r==e?1:0,t})),this.triggerEvent("nav",r),this.setData({filterlayer:!1})}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/subtabs/index.js'});require("package2/components/rankings/subtabs/index.js");$gwx6_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_11 || [];
function gz$gwx6_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tf-wraper'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extdata']],[[6],[[7],[3,'extdata']],[3,'list']]],[[6],[[6],[[7],[3,'extdata']],[3,'list']],[3,'length']]])
Z([[7],[3,'filterlayer']])
Z([3,'filterlayerclose'])
Z([3,'filterlayertap'])
Z([[7],[3,'filterlayerData']])
Z([[7],[3,'isPrice']])
Z([[7],[3,'filterlayername']])
Z([[7],[3,'priceSelectName']])
Z([[7],[3,'priceSelectValue']])
Z([[7],[3,'styledata']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_11=true;
var x=['./package2/components/rankings/topFilter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_11_1()
var oHC=_n('view')
_rz(z,oHC,'class',0,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,1,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,2,e,s,gg)){aJC.wxVkey=1
var tKC=_mz(z,'filterlayer',['bind:filterlayerclose',3,'bind:filterlayertap',1,'filterdata',2,'isPrice',3,'name',4,'priceSelectName',5,'priceSelectValue',6,'styledata',7],[],e,s,gg)
_(aJC,tKC)
}
lIC.wxXCkey=1
aJC.wxXCkey=1
aJC.wxXCkey=3
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/topFilter/index.wxml'] = [$gwx6_XC_11, './package2/components/rankings/topFilter/index.wxml'];else __wxAppCode__['package2/components/rankings/topFilter/index.wxml'] = $gwx6_XC_11( './package2/components/rankings/topFilter/index.wxml' );
	;__wxRoute = "package2/components/rankings/topFilter/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/topFilter/index.js";define("package2/components/rankings/topFilter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{city:{type:String},brand:{type:String},topfilter:{type:Array},extdata:{type:Object},scrollInit:{type:Number,observer:function(){this.setData({scrollLeft:0})}}},data:{type:"",openIndex:-1,isPrice:!1,priceSelectValue:{minprice:0,maxprice:101},scrollLeft:0},methods:{itemTap:function(e){var t=this,a=e.currentTarget.dataset,i=a.type,r=a.styledata,l=a.index,c=e.currentTarget.offsetLeft;if("cityid"!=i)if("provinceid"!=i)if("brandid"!=i){var n=this.data.topfilter[l].list,s=this.data.topfilter[l].name;try{this.createSelectorQuery().select(".topfilter").boundingClientRect((function(e){t.setData({filterlayerTop:e.top+41})})).exec()}catch(e){}var o={},f="";if("price"==i){var p=this.data.topfilter[l].value.split("-");o={minprice:p[0],maxprice:p[1]>101?101:p[1]},"价格"==(f=this.data.topfilter[l].selectName)&&(f="不限")}this.setData({styledata:r||"4",filterlayer:!0,filterlayerData:n,filterlayername:s,openIndex:l,isPrice:"price"==i,priceSelectValue:o,priceSelectName:f});try{var d=c,u=getApp().globalData.windowWidth;wx.createSelectorQuery().in(this).selectAll(".topfilter-item").boundingClientRect((function(e){if(e.length){var a=e[l],i=d-(u-a.width)/2;i<0&&(i=0),t.setData({scrollLeft:i})}})).exec()}catch(e){console.error(e)}}else wx.navigateTo({url:"/view/select/brand?selectBrand=1&showAll=1"});else wx.navigateTo({url:"/publicPackage/pages/selectProvince/index?selectProvince=1"});else wx.navigateTo({url:"/view/city/index"})},filterlayerclose:function(e){this.setData({filterlayer:!1})},filterlayertap:function(e){console.log("e",e);var t=e.detail,a=t.selindex,i=t.value,r=t.text;this.data.isPrice&&"不限"==r&&(r="价格");var l=this.data.openIndex,c=JSON.parse(JSON.stringify(this.data.topfilter)),n=c[l];"salecounttype"==n.parameter&&0==a&&c.find((function(e){return"cityid"==e.parameter&&e.selectValue}))?wx.showToast({icon:"none",title:"仅支持全国销量查询"}):(i?(n.list.forEach((function(e,t){e.value==i?e.selected=1:e.selected=0})),n.selectName=r,n.value=i,n.selectValue=i):n.list.forEach((function(e,t){t==a?(e.selected=1,n.selectName=e.name,n.value=e.value,n.selectValue=e.value):e.selected=0})),this.triggerEvent("topfiltertap",c),this.setData({filterlayer:!1,openIndex:-1}))},tagsClick:function(e){var t=this,a=e.currentTarget.dataset.index,i=e.currentTarget.offsetLeft,r=JSON.parse(JSON.stringify(this.data.extdata));r.list.forEach((function(e,t){e.selected=a==t?1:0})),this.triggerEvent("topexttap",r);try{var l=i,c=getApp().globalData.windowWidth;wx.createSelectorQuery().in(this).selectAll(".tags-item").boundingClientRect((function(e){if(e.length){var i=e[a],r=l-(c-i.width)/2;r<0&&(r=0),t.setData({scrollLeft:r})}})).exec()}catch(e){console.error(e)}}},attached:function(){}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/topFilter/index.js'});require("package2/components/rankings/topFilter/index.js");$gwx6_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_12 || [];
function gz$gwx6_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]]])
Z([[7],[3,'bannerList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_12=true;
var x=['./package2/components/rotation-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_12_1()
var bMC=_v()
_(r,bMC)
if(_oz(z,0,e,s,gg)){bMC.wxVkey=1
var oNC=_v()
_(bMC,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_v()
_(cRC,oTC)
if(_oz(z,3,fQC,oPC,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
return cRC
}
oNC.wxXCkey=2
_2z(z,1,xOC,e,s,gg,oNC,'item','index','index')
}
bMC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rotation-banner/index.wxml'] = [$gwx6_XC_12, './package2/components/rotation-banner/index.wxml'];else __wxAppCode__['package2/components/rotation-banner/index.wxml'] = $gwx6_XC_12( './package2/components/rotation-banner/index.wxml' );
	;__wxRoute = "package2/components/rotation-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rotation-banner/index.js";define("package2/components/rotation-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{list:{observer:function(t){t&&t.length>0&&this.setData({bannerList:t})}}},data:{bannerList:[]},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rotation-banner/index.js'});require("package2/components/rotation-banner/index.js");$gwx6_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_13 || [];
function gz$gwx6_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_13=true;
var x=['./package2/components/select-car/select-car.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/select-car/select-car.wxml'] = [$gwx6_XC_13, './package2/components/select-car/select-car.wxml'];else __wxAppCode__['package2/components/select-car/select-car.wxml'] = $gwx6_XC_13( './package2/components/select-car/select-car.wxml' );
	;__wxRoute = "package2/components/select-car/select-car";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/select-car/select-car.js";define("package2/components/select-car/select-car.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({properties:{list:{type:Array,value:[]}},data:{},attached:function(){},detached:function(){},methods:{changeSelect:(0,e.default)((function(t){var e=this,a=t.currentTarget.dataset,i=a.item,s=a.index,c=this.data.list;c[s].checked=!i.checked,this.setData({list:c},(function(){e.triggerEvent("select",e.data.list)}))}),300)}});
},{isPage:false,isComponent:true,currentFile:'package2/components/select-car/select-car.js'});require("package2/components/select-car/select-car.js");$gwx6_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_14 || [];
function gz$gwx6_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_14=true;
var x=['./package2/components/welfareCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/welfareCard/index.wxml'] = [$gwx6_XC_14, './package2/components/welfareCard/index.wxml'];else __wxAppCode__['package2/components/welfareCard/index.wxml'] = $gwx6_XC_14( './package2/components/welfareCard/index.wxml' );
	;__wxRoute = "package2/components/welfareCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/welfareCard/index.js";define("package2/components/welfareCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};function a(t){var e=parseInt(t/1e3),a=0,i=0,c=0;return e>60&&(a=parseInt(e/60),e=parseInt(e%60),a>60&&(i=parseInt(a/60),a=parseInt(a%60),i>24&&(c=parseInt(i/24),i=parseInt(i%24)))),"".concat(c>0?c+"天 ":"").concat(n(i),"：").concat(n(a),"：").concat(n(e))}function n(t){return t<10?"0"+t:t}Component({properties:{cardObj:{type:Object,observer:function(t,e){var n=this;if(t&&t.endTime){t.minPrice=(t.minPrice/1e4).toFixed(2),t.maxPrice=(t.maxPrice/1e4).toFixed(2);var i=function(t){var e=t.indexOf("T"),a=(t.indexOf("Z"),t.substr(0,e)),n=t.substr(e+1,8),i=a+" "+n;i=i.replace(/-/g,"/");var c=28800+(c=(c=(c=new Date(Date.parse(i))).getTime())/1e3);return 1e3*c}(t.today),c=t.endTime.replace(/-/g,"/"),o=(c=parseInt(Date.parse(c)))-i;n.setData({cardObj:t,oldTimeout:o,countdown:a(o)}),n.data.timername||setTimeout((function(){n.countdownFuc()}),500)}}}},data:{countdown:"00:00:00",timername:"",hidden:!1},lifetimes:{attached:function(){},detached:function(){clearTimeout(this.data.timername)}},pageLifetimes:{show:function(){},hide:function(){},resize:function(t){}},methods:{toNext:(0,e.default)((function(t){var e=t.currentTarget.dataset.obj;try{var a={topicId:e.topicId,topicName:e.topicName};a=JSON.stringify(a),getApp().ah_stat().Event.stat("evt","click","auto_selection_brandlist_special_activitylist_click",a)}catch(t){console.warn(t)}var n=e.topicUrl,i=(new Date).getTime();n=n.indexOf("?")>-1?"".concat(n,"&platform=3&insideLinkidId=xs_wxapp_9999999999_WXZJXCXXCPPLBHDRK_0000_h18uQiVp&timer=").concat(i):"".concat(n,"?platform=3&insideLinkidId=xs_wxapp_9999999999_WXZJXCXXCPPLBHDRK_0000_h18uQiVp&timer=").concat(i),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(n))})}),500),countdownFuc:function(){var t=this,e=this;e.data.timername=setTimeout((function(){try{var n=e.data.oldTimeout-1e3;n<=999?(clearTimeout(e.data.timername),e.data.timername="",e.setData({hidden:!0})):e.setData({hidden:!1}),e.setData({oldTimeout:n,countdown:a(n)}),t.countdownFuc()}catch(t){}}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/welfareCard/index.js'});require("package2/components/welfareCard/index.js");$gwx6_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_15 || [];
function gz$gwx6_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([[7],[3,'navTextColor']])
Z(z[0])
Z([[7],[3,'textOpacity']])
Z([[7],[3,'appTitile']])
Z([3,'cnt'])
Z([[2,'>'],[[6],[[7],[3,'subranklist']],[3,'length']],[1,0]])
Z([3,'subTabClick'])
Z([[7],[3,'subranklist']])
Z([[7],[3,'subtabScrollCurrent']])
Z([[7],[3,'subtabsScrollInit']])
Z([[2,'>'],[[6],[[7],[3,'bottomlist']],[3,'length']],[1,0]])
Z([3,'bottomListItemClick'])
Z([[7],[3,'bottomlist']])
Z(z[11])
Z([[2,'>'],[[6],[[7],[3,'toplist']],[3,'length']],[1,0]])
Z([3,'topExtTap'])
Z([3,'topFilterTap'])
Z([[6],[[7],[3,'selBrand']],[3,'name']])
Z([[6],[[7],[3,'city']],[3,'name']])
Z([[7],[3,'extdata']])
Z(z[11])
Z([[7],[3,'toplist']])
Z([3,'rankcontent'])
Z([3,'rank__content'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'emptyShow']]],[[7],[3,'saleranktip']]])
Z([3,'saleSwitchChange'])
Z([[7],[3,'issale']])
Z([[7],[3,'showQuestion']])
Z([[7],[3,'showsalebtn']])
Z([[7],[3,'saleranktip']])
Z([[7],[3,'typeid']])
Z([[7],[3,'emptyShow']])
Z([3,'暂无数据'])
Z([3,'sortList'])
Z([[2,'!='],[[7],[3,'typeid']],[1,16]])
Z([3,'index'])
Z([[7],[3,'listData']])
Z([3,'seriesid'])
Z([a,[3,'sortList__card '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'scaleAnimationIndex']]],[1,'sortList__card--scale'],[1,'']]])
Z([a,[3,'rank__item__'],[[7],[3,'index']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'cardtype']],[1,9]])
Z([[7],[3,'item']])
Z(z[41][2])
Z([[7],[3,'listClickEvt']])
Z(z[43])
Z([[7],[3,'eid']])
Z(z[41][2])
Z([3,'sales'])
Z(z[32])
Z([3,'scienceSort'])
Z(z[38])
Z([[2,'!'],[[7],[3,'emptyShow']]])
Z([[7],[3,'pageEnd']])
Z([1,false])
Z([3,'privacySetting'])
Z([3,'6'])
Z([1,500])
Z([[6],[[7],[3,'city']],[3,'cityid']])
Z(z[20])
Z([3,'appInquiry'])
Z([3,'wx_official_f,wx_official_m,wx_official_n,wx_official_o,wx_channels_a,wx_private_d,wx_private_e'])
Z([3,'car'])
Z([3,'motoInquiry'])
Z([[7],[3,'pageType']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_15=true;
var x=['./package2/pages/carRanking/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_15_1()
var aXC=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'textOpacity',3,'title',4],[],e,s,gg)
_(r,aXC)
var tYC=_n('view')
_rz(z,tYC,'class',6,e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,7,e,s,gg)){eZC.wxVkey=1
var x3C=_mz(z,'subtabs',['bind:nav',8,'items',1,'scrollCurrent',2,'scrollInit',3],[],e,s,gg)
_(eZC,x3C)
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,12,e,s,gg)){b1C.wxVkey=1
var o4C=_mz(z,'subtabs',['bind:nav',13,'items',1,'scrollInit',2],[],e,s,gg)
_(b1C,o4C)
}
var o2C=_v()
_(tYC,o2C)
if(_oz(z,16,e,s,gg)){o2C.wxVkey=1
var f5C=_mz(z,'topfilter',['bind:topexttap',17,'bind:topfiltertap',1,'brand',2,'city',3,'extdata',4,'scrollInit',5,'topfilter',6],[],e,s,gg)
_(o2C,f5C)
}
var c6C=_mz(z,'view',['class',24,'id',1],[],e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,26,e,s,gg)){h7C.wxVkey=1
var c9C=_mz(z,'dataOrigin',['bind:switchChange',27,'issale',1,'showQuestion',2,'showsalebtn',3,'text',4,'typeid',5],[],e,s,gg)
_(h7C,c9C)
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,33,e,s,gg)){o8C.wxVkey=1
var o0C=_n('nodata')
var lAD=_n('page-nodata')
_rz(z,lAD,'text',34,e,s,gg)
_(o0C,lAD)
_(o8C,o0C)
}
var aBD=_n('view')
_rz(z,aBD,'class',35,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,36,e,s,gg)){tCD.wxVkey=1
var bED=_v()
_(tCD,bED)
var oFD=function(oHD,xGD,fID,gg){
var hKD=_mz(z,'view',['class',40,'id',1],[],oHD,xGD,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,42,oHD,xGD,gg)){oLD.wxVkey=1
var cMD=_mz(z,'brandSortCard',['data',43,'index',1],[],oHD,xGD,gg)
_(oLD,cMD)
}
else{oLD.wxVkey=2
var oND=_mz(z,'sortcard',['clickEvt',45,'data',1,'eid',2,'index',3,'pageType',4,'typeid',5],[],oHD,xGD,gg)
_(oLD,oND)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
oLD.wxXCkey=3
_(fID,hKD)
return fID
}
bED.wxXCkey=4
_2z(z,38,oFD,e,s,gg,bED,'item','index','seriesid')
}
else{tCD.wxVkey=2
var lOD=_mz(z,'carScienceSort',['id',51,'list',1],[],e,s,gg)
_(tCD,lOD)
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,53,e,s,gg)){eDD.wxVkey=1
var aPD=_mz(z,'app-load-more',['isEnd',54,'showLoadGif',1],[],e,s,gg)
_(eDD,aPD)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
tCD.wxXCkey=3
eDD.wxXCkey=1
eDD.wxXCkey=3
_(c6C,aBD)
h7C.wxXCkey=1
h7C.wxXCkey=3
o8C.wxXCkey=1
o8C.wxXCkey=3
_(tYC,c6C)
eZC.wxXCkey=1
eZC.wxXCkey=3
b1C.wxXCkey=1
b1C.wxXCkey=3
o2C.wxXCkey=1
o2C.wxXCkey=3
_(r,tYC)
var tQD=_n('app-privacy-setting')
_rz(z,tQD,'id',56,e,s,gg)
_(r,tQD)
var eRD=_n('app-guide-addrule')
_(r,eRD)
var bSD=_mz(z,'activity-open-float',['taskType',57,'zIndex',1],[],e,s,gg)
_(r,bSD)
var oTD=_mz(z,'app-inquiry',['cityId',59,'cityName',1,'id',2],[],e,s,gg)
_(r,oTD)
var xUD=_n('app-inquiry-popup')
_rz(z,xUD,'sceneNames',62,e,s,gg)
_(r,xUD)
var oVD=_mz(z,'moto-inquiry',['currentKey',63,'id',1,'pageType',2],[],e,s,gg)
_(r,oVD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/carRanking/index.wxml'] = [$gwx6_XC_15, './package2/pages/carRanking/index.wxml'];else __wxAppCode__['package2/pages/carRanking/index.wxml'] = $gwx6_XC_15( './package2/pages/carRanking/index.wxml' );
	;__wxRoute = "package2/pages/carRanking/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/carRanking/index.js";define("package2/pages/carRanking/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/slicedToArray");require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=r(require("../../../utils/util.js")),n=r(require("../../../service/location.js")),s=r(require("../../../requests/request"));function r(t){return t&&t.__esModule?t:{default:t}}var l=0,c=[],o=[{name:"销量榜",key:"carSalesSort",typeid:1,pv:"auto_mini_tools_sales_ranking_pv",clickEvt:"auto_mini_tools_sales_ranking_series_click",eid:"xs_iOS_9999999999_XCXXCYXLPX_0000_hCNmsQmt"},{name:"新能源榜",key:"enduranceSort",typeid:9,pv:"auto_mini_energy_ranking_pv",clickEvt:"auto_mini_energy_ranking_series_click",eid:"4|127|1837|0|206271|305797"},{name:"保值榜",key:"carHedgingSort",typeid:6,pv:"auto_mini_hedging_ranking_pv",clickEvt:"auto_mini_hedging_ranking_series_click",eid:"4|127|1837|0|205837|305069"},{name:"关注榜",key:"carFollowSort",typeid:2,pv:"auto_mini_tools_follow_ranking_pv",clickEvt:"auto_mini_tools_follow_ranking_series_click",eid:"xs_iOS_9999999999_XCXXCYGZPX_0000_M0stj7jW"},{name:"降价榜",key:"carPriceOffSort",typeid:3,pv:"auto_mini_tools_cutprice_ranking_pv",clickEvt:"auto_mini_tools_cutprice_ranking_series_click",eid:"xs_iOS_9999999999_XCXXCYJJPX_0000_qaDttJPC"},{name:"口碑榜",key:"carWordSort",typeid:4,pv:"auto_mini_tools_koubei_ranking_pv",clickEvt:"auto_mini_tools_koubei_ranking_series_click",eid:"xs_iOS_9999999999_XCXXCYKBPX_0000_Fvf8qyne"},{name:"安全榜",key:"carSecureSort",typeid:5,pv:"auto_mini_safe_ranking_pv",clickEvt:"auto_mini_safe_ranking_series_click",eid:"4|127|1837|0|205839|305070"},{name:"智能科技榜",key:"scienceSort",typeid:16,pv:"auto_mini_science_ranking_pv"},{name:"实测榜",key:"testSort",typeid:8,pv:"auto_mini_test_ranking_pv",clickEvt:"auto_mini_test_ranking_series_click",eid:"4|127|1837|0|205838|305070"},{name:"摩托车榜",key:"motoSort",typeid:10,pv:"auto_mini_motor_ranking_pv",clickEvt:"auto_mini_motor_ranking_series_click",eid:"4|127|1837|0|205826|305052"},{name:"车家号榜",key:"chejiahaoSort",typeid:12},{name:"内容榜",key:"carContentSort",typeid:13},{name:"自驾游榜",key:"carTravelSort",typeid:15},{name:"玩车榜",key:"carRefitSort",typeid:14,pv:"auto_mini_play_ranking_pv",clickEvt:"auto_mini_play_ranking_series_click",eid:"4|127|1837|0|205840|305070"}],d={},p={};Page({data:{navigationBarHeight:getApp().globalData.navigationBarHeight,navBackground:"rgba(248,249,252,0)",navTextColor:"#111E36",appTitile:"汽车之家排行榜",textOpacity:0,fixed:!1,__itemindex:0,scaleAnimationIndex:-1,navData:[],city:{},isnewenergy:0,pageShow:!1,selBrand:"",rankTopTitleText:"汽车之家排行榜",authorityDataText:"权威数据",pageType:"ranking",scrollInfoView:"",month:"",typeid:1,subranklist:[],bottomlist:[],toplist:[],saleranktip:"",extdata:{},listData:[],pageindex:1,pagesize:20,listClickEvt:"",eid:"",isFirstInit:!0,issale:1,subtabScrollCurrent:"",showsalebtn:!1,showQuestion:!0,subtabsScrollInit:0,scrollLeft:0},onLoad:function(t){var i=this;return a(e().mark((function a(){var s,r,l,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i.options=t,s=t.itemindex?parseInt(t.itemindex):0,r=t.isnewenergy?parseInt(t.isnewenergy):0,i.data.__itemindex=s,i.data.typeid=t.typeid||1,e.next=7,n.default.getArea();case 7:l=e.sent;try{(c=wx.getStorageSync("selectProvince"))&&(i.data.provinceData=c)}catch(t){}return i.data.city=l,e.next=12,i.getTabList();case 12:i.data.selectValue=t.value||t.levelid||"",i.setData({scrollInfoView:["3","4","5","16","8","10","14"].includes(i.data.typeid)?"rknav-".concat(i.data.typeid):"",isnewenergy:r,typeid:i.data.typeid,selectValue:i.data.selectValue}),setTimeout((function(){i.getBoxHeight()}),200);case 15:case"end":return e.stop()}}),a)})))()},onReady:function(){this.setData({navigationBarHeight:getApp().globalData.navigationBarHeight})},onShow:function(){var t=this;if(this.data.selcity){var e=this.data.toplist;e&&e.length&&(e=e.map((function(e){return"cityid"==e.parameter&&(e.value=t.data.selcity.id,e.selectName=t.data.selcity.name,e.selectValue=t.data.selcity.id),"salecounttype"==e.parameter&&e.list&&e.list.length?(e.list=e.list.map((function(t){return t.selected=2==t.value?1:0,2==t.value&&(e.selectName=t.name,e.selectValue=t.value),t})),e):e}))),this.data.toplist=e,this.setData({city:{cityname:this.data.selcity.name,cityid:this.data.selcity.id},toplist:e,selcity:""},(function(){t.data.selcity="",t.data.pageindex=1,t.getListData()}))}if(this.data.selectProvince){this.data.provinceData=JSON.parse(JSON.stringify(this.data.selectProvince));var a=this.data.toplist;a&&a.length&&(a=a.map((function(e){return"provinceid"==e.parameter&&(e.value=t.data.selectProvince.provinceid,e.selectName=t.data.selectProvince.provincename,e.selectValue=t.data.selectProvince.provinceid),e})));try{wx.setStorage({key:"selectProvince",data:this.data.selectProvince}),this.data.selectProvince=null}catch(t){}this.data.toplist=a,this.setData({toplist:a},(function(){t.data.pageindex=1,t.getListData()}))}if(this.data.selBrand){var i=this.data.toplist;i=i.map((function(e){return"brandid"==e.parameter&&(e.selectValue=t.data.selBrand.id,e.selectName=t.data.selBrand.name),e})),this.data.selBrand="",this.setData({toplist:i},(function(){t.data.pageindex=1,t.getListData()}))}},onPageScroll:function(t){var e=0;try{e=t.scrollTop}catch(t){console.error(t)}if(l){if(!(e>l&&1===this.data.textOpacity)){var a=e>=l?1:e/l;this.setData({navBackground:"rgba(248,249,252,".concat(a,")"),textOpacity:a})}if(e>=l){if(this.data.fixed)return;this.setData({fixed:!0})}else{if(!this.data.fixed)return;this.setData({fixed:!1})}}},onReachBottom:function(){this.data.pageindex=this.data.pageindex+1,this.data.pageEnd||this.data.emptyShow||this.getListData()},onShareTimeline:function(){var t=JSON.parse(JSON.stringify(this.options));return t.typeid=this.data.typeid,{title:"汽车榜单-汽车销量榜、降价榜、续航榜、关注榜、口碑榜、新车上市等",query:i.default.setQueryParam(t).replace("?",""),imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/timeline/0412rankingTimelineShare.jpeg"}},onShareAppMessage:function(){var t=JSON.parse(JSON.stringify(this.options));t.typeid=this.data.typeid;var e=i.default.setQueryParam(t);return getApp().globalShareAction({title:"汽车榜单-汽车销量榜、降价榜、续航榜、关注榜、口碑榜、新车上市等",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/0412rankingShare.jpeg",path:"/package2/pages/carRanking/index".concat(e)})},itemTap:function(t){var e=this,a=t.currentTarget.dataset,i=a.typeid,n=a.index,s=t.currentTarget.offsetLeft;if(i!=this.data.typeid){this.options={};var r=0;try{var l=s,c=getApp().globalData.windowWidth;wx.createSelectorQuery().in(this).selectAll(".rankingnav-item").boundingClientRect((function(t){if(t.length){var a=t[n];console.log("currentInfo",a),r=l-(c-a.width)/2,console.log("scrollLeft",r),r<0&&(r=0),e.setData({scrollLeft:r}),setTimeout((function(){e.setData({subtabsScrollInit:e.data.subtabsScrollInit+1})}),300)}})).exec()}catch(t){console.error(t)}this.setData({scrollInfoView:""},(function(){e.data.typeid=i,e.setData({selectValue:"",selBrand:"",typeid:i}),e.handleData()}))}},getBoxHeight:function(){var t=this;this.createSelectorQuery().select("#headView").boundingClientRect((function(e){e&&(l=e.height-t.data.navigationBarHeight)})).exec()},topFilterTap:function(t){var e=this,a=t.detail;5==this.data.typeid&&a.map((function(t){"datatype"==t.parameter&&t.list.map((function(a){a.selected&&3==t.value?(p=JSON.parse(JSON.stringify(e.data.extdata)),e.data.extdata={},e.setData({extdata:{}})):e.data.extdata&&0!=Object.keys(e.data.extdata).length||(e.data.extdata=p,e.setData({extdata:p}))}))})),this.setData({toplist:a},(function(){e.data.pageindex=1,e.getListData()}))},getRankTopTitle:function(){try{var t=this.data,e=t.typeid,a=t.bottomlist,i=t.toplist,n=d.name.substr(0,d.name.length-1),s="",r="";return a&&a.length&&a.map((function(t,e){t.selected&&0!=e&&(s=t.selectName||t.name)})),i&&i.length&&i.map((function(t){"price"==t.parameter&&t.selectName&&"价格"!=t.selectName&&"不限"!=t.selectName&&(r=t.selectName)})),16==e?d.name:"".concat(r).concat(s||"全车型").concat(n).concat(r||s?"":"总","榜")}catch(t){}},getTabList:function(){var t=this;return a(e().mark((function a(){var i,n,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,s.default.getRankingTab({data:{pm:2,pluginversion:"11.58.0",model:1,channel:1,from:10}});case 3:0==(i=e.sent).returncode&&(c=i.result.tablist,n=JSON.parse(JSON.stringify(c)).map((function(t){return{name:t.name,typeid:t.typeid}})),t.options.page&&(r=o.find((function(e){return t.options.page==e.key})))&&(t.data.typeid=r.typeid,t.setData({typeid:r.typeid})),n=n.filter((function(t){return 12!=t.typeid&&13!=t.typeid&&15!=t.typeid})),t.setData({navData:n}),t.handleData()),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}}),a,null,[[0,7]])})))()},handleData:function(){var t=this,e=JSON.parse(JSON.stringify(c));d=e.find((function(e){return e.typeid==t.data.typeid}))||{};var a=o.find((function(e){return t.data.typeid==e.typeid})),i="",n="";a&&(i=a.clickEvt,n=a.eid,a.pv&&getApp().AH_STAT.Event.stat("evt","pv",a.pv));var s=d.subranklist||[];s=s.map((function(t){return{name:t.name,typeid:t.typeid,selected:t.selected}})),this.data.isFirstInit&&"enduranceSort"==this.options.page?s=s.map((function(e){return e.selected="续航榜"==e.name?1:0,e.selected&&t.setData({subtabScrollCurrent:"subtab".concat(e.typeid)}),e})):this.setData({subtabScrollCurrent:""}),this.data.subranklist=s,this.setData({issale:1,subranklist:s,listClickEvt:i,eid:n}),this.getFilerData()},subTabClick:function(t){var e=t.detail,a=e.selected,i=e.typeid;if(1!=a){var n=this.data.subranklist,s="";n=n.map((function(t){return t.selected=i==t.typeid?1:0,i==t.typeid&&(s=t.typeid),t})),this.data.subranklist=n,this.data.subranktypeid=s,this.data.issale=1,this.setData({subranklist:n,issale:1}),this.getFilerData()}},bottomListItemClick:function(t){var e=t.detail,a=e.typeid,i=e.list;console.log("11",t.detail);var n=this.data.bottomlist;n=n.map((function(t){return t.selected=a==t.typeid?1:0,a==t.typeid?i&&i.length&&(t.list=JSON.parse(JSON.stringify(i)),t.list.map((function(e,a){e.selected&&(t.selectName=0!=a?e.name:t.name)}))):(t.list&&t.list.length&&(t.list=t.list.map((function(t){return t.selected=0,t.selectName="",t}))),t.selectName=""),t})),this.data.bottomlist=n,this.setData({bottomlist:n}),this.data.pageindex=1,this.getListData()},getFilerData:function(){var t=this,e=this.data,a=e.subranklist,i=e.city,n={},s="";if(a&&a.length){var r=a.find((function(t){return 1==t.selected}));if(r){var l=d.subranklist.find((function(t){return t.typeid==r.typeid}));n=l=JSON.parse(JSON.stringify(l)),s=l.typeid}}else n=JSON.parse(JSON.stringify(d));if(n.bottomlist||(n.bottomlist=[]),this.data.isFirstInit){var c=this.options.value||this.options.levelid||0;c&&n.bottomlist&&n.bottomlist.length&&(n.bottomlist=n.bottomlist.map((function(t){return t.selected=c==t.value,t.selected&&(t.selectName=t.name),t.list&&t.list.length&&(t.list=t.list.map((function(e,a){return e.selected=c==e.value,e.selected&&(t.selected=1,t.selectName=a?e.name:t.name),e}))),t})))}this.data.bottomlist=n.bottomlist,n.toplist&&n.toplist.length?n.toplist=n.toplist.map((function(e){return e.selectName=e.name,e.list.map((function(a){"date"!=e.parameter&&"week"!=e.parameter&&"datatype"!=e.parameter||1==a.selected&&(e.selectName=a.name),t.data.isFirstInit&&(t.options.date&&"date"==e.parameter&&(a.selected=a.value==t.options.date,a.selected&&(e.selectName=a.name)),t.options.price&&"price"==e.parameter&&(a.selected=a.value==t.options.price,a.selected&&(e.selectName=a.name))),1==a.selected&&(e.value=a.value,e.selectValue=a.value)})),"cityid"==e.parameter&&1==e.uselocation&&(e.value=i.cityid,e.selectName=i.cityname,e.selectValue=i.cityid),"cityid"==e.parameter&&1==t.data.typeid&&3==t.data.subranktypeid&&(e.selectName="全国"),"provinceid"==e.parameter&&(t.data.provinceData&&t.data.provinceData.provinceid?(e.value=t.data.provinceData.provinceid,e.selectName=t.data.provinceData.provincename,e.selectValue=t.data.provinceData.provinceid):(e.value="110000",e.selectName="北京",e.selectValue="110000")),e})):n.toplist=[],this.data.toplist=n.toplist,this.data.subranktypeid=s,this.data.isFirstInit=!1,this.setData({bottomlist:n.bottomlist,saleranktip:n.saleranktip,toplist:n.toplist,extdata:n.extdata||{},showsalebtn:n.showsalebtn},(function(){t.data.pageindex=1,t.getListData()}))},topExtTap:function(t){var e=this,a=t.detail;this.setData({extdata:a},(function(){e.data.pageindex=1,e.getListData()}))},getListData:function(){var t=this;return a(e().mark((function a(){var i,n,r,l,c,o,d,p,u,m,g,h,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data,n=i.typeid,r=i.subranklist,l=i.bottomlist,c=i.toplist,o=i.pagesize,d=i.pageindex,p=i.extdata,u=i.issale,1==d&&wx.pageScrollTo({duration:0,scrollTop:0}),e.prev=2,m={pm:2,pluginversion:"11.58.0",issale:u,model:1,channel:0,from:10,pageindex:d,pagesize:o,typeid:n},r&&r.length&&r.map((function(t){t.selected&&(m.subranktypeid=t.typeid)})),l&&l.length&&l.map((function(t){if(t.selected)if(t.list&&t.list.length){var e=!1;t.list.map((function(a){a.selected&&(e=!0,m[t.parameter]=a.value)})),e||(m[t.parameter]=t.list[0].value)}else m[t.parameter]=t.value})),g="",c&&c.length&&c.map((function(t){t.selectValue&&(m[t.parameter]=t.selectValue,"近半年"==t.selectName&&(g=t.selectName))})),p&&p.list&&p.list.length&&p.list.map((function(t){t.selected&&(m[p.parameter]=t.value)})),e.next=11,s.default.getRankingList({data:m});case 11:0==(h=e.sent).returncode&&(h.result.list.forEach((function(t){t.seriesimage&&(t.seriesimage=t.seriesimage.replace("http://","https://"),t.seriesimage=t.seriesimage.replace(".png.webp",".png")),t.rankchangeVal=Math.abs(t.rankchange);try{t.scorevalue&&"暂无"!=t.scorevalue&&(t.score=t.scorevalue,t.scorePercent=Math.round(parseFloat(t.scorevalue)/5*1e4)/100)}catch(t){}})),v=h.result.list,1!=d&&(v=t.data.listData.concat(h.result.list)),t.setData({showQuestion:!(1==m.typeid&&(2==m.subranktypeid||5==m.subranktypeid)),authorityDataText:"".concat(g||h.result.scenesubtitle,"权威数据"),rankTopTitleText:h.result.scenetitle||t.getRankTopTitle(),pageEnd:t.data.pageindex>=h.result.pagecount,emptyShow:0==v.length&&1==t.data.pageindex,listData:v,subranktypeid:t.data.subranktypeid},(function(){t.renderListSuccess()}))),e.next=17;break;case 15:e.prev=15,e.t0=e.catch(2);case 17:case"end":return e.stop()}}),a,null,[[2,15]])})))()},saleSwitchChange:function(){var t=this;this.setData({issale:this.data.issale?0:1},(function(){t.data.pageindex=1,t.getListData()}))},renderListSuccess:function(){var e=this,a=this.data.__itemindex;if(this.data.__itemindex=0,a>20)console.error("获取不了 20 条以上的数据");else{var i=a-1,n=wx.createSelectorQuery();n.select("#headView").boundingClientRect(),n.select("#rank__content").boundingClientRect(),n.select("#rank__item__".concat(i)).boundingClientRect(),n.exec((function(a){if(a&&a.length&&a[0]){var n=t(a,3),s=n[0],r=n[1],l=n[2];if(l&&l.top){var c=s.height-e.data.navigationBarHeight+(l.top-r.top);wx.pageScrollTo({scrollTop:c,duration:300});var o=setTimeout((function(){clearTimeout(o),e.setData({scaleAnimationIndex:i},(function(){var t=setTimeout((function(){clearTimeout(t),e.setData({scaleAnimationIndex:-1})}),300)}))}),300)}}}))}}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/carRanking/index.js'});require("package2/pages/carRanking/index.js");$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'items']])
Z([3,''])
Z([3,'getAgain'])
Z([[7],[3,'item']])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./package2/pages/grabWelfare/index.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
var cXD=e_[x[0]].i
var hYD=_v()
_(r,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_mz(z,'welfareCard',['bind:myevent',2,'cardObj',1],[],o2D,c1D,gg)
_(l3D,t5D)
return l3D
}
hYD.wxXCkey=4
_2z(z,0,oZD,e,s,gg,hYD,'item','index','')
_ai(cXD,x[1],e_,x[0],9,2)
var e6D=_v()
_(r,e6D)
var b7D=_oz(z,5,e,s,gg)
var o8D=_gd(x[0],b7D,e_,d_)
if(o8D){
var x9D=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
e6D.wxXCkey=3
o8D(x9D,x9D,e6D,gg)
gg.f=cur_globalf
}
else _w(b7D,x[0],10,14)
var o0D=_n('app-privacy-setting')
_rz(z,o0D,'id',6,e,s,gg)
_(r,o0D)
cXD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/grabWelfare/index.wxml'] = [$gwx6_XC_16, './package2/pages/grabWelfare/index.wxml'];else __wxAppCode__['package2/pages/grabWelfare/index.wxml'] = $gwx6_XC_16( './package2/pages/grabWelfare/index.wxml' );
	;__wxRoute = "package2/pages/grabWelfare/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/grabWelfare/index.js";define("package2/pages/grabWelfare/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../requests/request.js")),e=i(require("../../../utils/debounce.js"));function i(t){return t&&t.__esModule?t:{default:t}}function a(t,e,i){"begin"==t?getApp().ah_stat().pvBegin(e):"end"==t&&getApp().ah_stat().pvEnd(e,i)}Page({data:{networkAwait:!0,networkFailed:!1,brandid:0,city:{cityid:110100,name:"北京"}},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_welfare_pv",t);this.data.brandid=t.brandid,this.getSomething(t.brandid)},getAgain:function(){this.setData({networkAwait:!0,networkFailed:!1}),this.getSomething()},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),this.getSomething())},onReady:function(){},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight}),a("begin","auto_selection_brandlist_special_activitylist_pv");var t=getCurrentPages(),e=t[t.length-1];e.data.selcity&&(this.setData({"city.cityid":e.data.selcity.id,"city.name":e.data.selcity.name}),e.data.selcity="")},onHide:function(){a("end","auto_selection_brandlist_special_activitylist_pv",{seriesid:this.data.pvSeriesIds})},onUnload:function(){a("end","auto_selection_brandlist_special_activitylist_pv",{seriesid:this.data.pvSeriesIds})},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction(this)},getSomething:function(e){var i=this;(function(e){return new Promise((function(i,a){t.default.getSpecialByBrandid(e).then((function(t){0!=t.returncode?a():i(t)})).catch((function(t){a()}))}))})({data:{brandId:e||i.data.brandid}}).then((function(t){var e=t.result&&t.result.list?t.result.list:[];if(e.length>0){i.data.pvSeriesIds=e.map((function(t){return t.seriesId})).join(",");try{var a={brandid:i.data.brandid};getApp().ah_stat().Event.stat("evt","show","auto_selection_brandlist_special_activitylist_show",a)}catch(t){console.warn(t)}}e.forEach((function(e){e.today=t.result.currentTime})),i.setData({items:e},(function(){setTimeout((function(){i.setData({networkAwait:!1,networkFailed:!1})}),500)}))})).catch((function(t){console.warn(t),i.setData({items:[],networkAwait:!1,networkFailed:!0})}))},selectCity:(0,e.default)((function(){wx.navigateTo({url:"/view/city/index"})}),500)});
},{isPage:true,isComponent:true,currentFile:'package2/pages/grabWelfare/index.js'});require("package2/pages/grabWelfare/index.js");$gwx6_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_17 || [];
function gz$gwx6_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'猜你喜欢'])
Z([[7],[3,'carss']])
Z([3,''])
Z([[7],[3,'item']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_17=true;
var x=['./package2/pages/guessYouLiked/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_17_1()
var cBE=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,cBE)
var hCE=_v()
_(r,hCE)
var oDE=function(oFE,cEE,lGE,gg){
var tIE=_n('guesscard')
_rz(z,tIE,'cardObj',3,oFE,cEE,gg)
_(lGE,tIE)
return lGE
}
hCE.wxXCkey=4
_2z(z,1,oDE,e,s,gg,hCE,'item','index','')
var eJE=_n('app-privacy-setting')
_rz(z,eJE,'id',4,e,s,gg)
_(r,eJE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/guessYouLiked/index.wxml'] = [$gwx6_XC_17, './package2/pages/guessYouLiked/index.wxml'];else __wxAppCode__['package2/pages/guessYouLiked/index.wxml'] = $gwx6_XC_17( './package2/pages/guessYouLiked/index.wxml' );
	;__wxRoute = "package2/pages/guessYouLiked/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/guessYouLiked/index.js";define("package2/pages/guessYouLiked/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../requests/request.js")),t=n(require("../../../utils/cache/cacheutil.js"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{},onLoad:function(e){var n=this;t.default.get("cachekey.GuessYouLike").then((function(e){n.setData({carss:e})})).catch((function(e){console.warn(e),n.setData({carss:[]}),n.getLikes()}))},getLikes:function(){var t=this,n={data:{sessionid:getApp().globalData.openid||0,number:20,version:1,source:"m"}};e.default.getGuessLike(n).then((function(e){if(0==e.returncode){var n=e.result.list[0].car_list;n.forEach((function(e){e.min_price=e.min_price.slice(0,e.min_price.length-1),e.pricess=e.min_price+"-"+e.max_price})),t.setData({carss:n})}}))},onReady:function(){},onShow:function(){try{getApp().ah_stat().pvBegin("xuanche_cnxhgdye_pv")}catch(e){console.log(e)}},onHide:function(){try{getApp().ah_stat().pvEnd("xuanche_cnxhgdye_pv","猜你喜欢")}catch(e){console.log(e)}},onUnload:function(){try{getApp().ah_stat().pvEnd("xuanche_cnxhgdye_pv","猜你喜欢")}catch(e){console.log(e)}}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/guessYouLiked/index.js'});require("package2/pages/guessYouLiked/index.js");$gwx6_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_18 || [];
function gz$gwx6_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_18=true;
var x=['./package2/pages/guide-follow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_18_1()
var oLE=_mz(z,'app-navigation',['back',-1,'home',-1,'background',0],[],e,s,gg)
_(r,oLE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/guide-follow/index.wxml'] = [$gwx6_XC_18, './package2/pages/guide-follow/index.wxml'];else __wxAppCode__['package2/pages/guide-follow/index.wxml'] = $gwx6_XC_18( './package2/pages/guide-follow/index.wxml' );
	;__wxRoute = "package2/pages/guide-follow/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/guide-follow/index.js";define("package2/pages/guide-follow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/ah_stat.min.js"))&&t.__esModule?t:{default:t};Page({data:{},onLoad:function(t){e.default.Event.stat("evt","show","xs_xfc_xqy_show",{})},imageLongpress:function(){e.default.Event.stat("evt","click","xs_xfc_xqy_click",{})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/guide-follow/index.js'});require("package2/pages/guide-follow/index.js");$gwx6_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_19 || [];
function gz$gwx6_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'recommandList']],[3,'length']])
Z([3,'appInquiry'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_19=true;
var x=['./package2/pages/inquiry-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_19_1()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
}
var fOE=_mz(z,'app-inquiry',['isContinue',-1,'id',1],[],e,s,gg)
_(r,fOE)
var cPE=_n('app-user-login')
_rz(z,cPE,'id',2,e,s,gg)
_(r,cPE)
var hQE=_n('app-privacy-setting')
_rz(z,hQE,'id',3,e,s,gg)
_(r,hQE)
oNE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry-result/index.wxml'] = [$gwx6_XC_19, './package2/pages/inquiry-result/index.wxml'];else __wxAppCode__['package2/pages/inquiry-result/index.wxml'] = $gwx6_XC_19( './package2/pages/inquiry-result/index.wxml' );
	;__wxRoute = "package2/pages/inquiry-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry-result/index.js";define("package2/pages/inquiry-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/cache/cacheutil.js")),a=u(require("../../../requests/request.js")),n=u(require("../../../utils/debounce.js")),s=u(require("../../../service/user.js")),c=u(require("../../../utils/util.js"));function u(e){return e&&e.__esModule?e:{default:e}}Page({data:{paymentItems:["分期","全款","都可以"],paymentIndex:-1,exchangeItems:["需要","不需要"],exchangeIndex:-1,seriesid:0,specid:0,specprice:0,cityid:0,linkid:"",dealerids:"",submitName:"",submitPhone:"",recommandList:[],isSubmit:!1,lotteryUserList:[]},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_result_pv",e),this.data.seriesid=e.seriesid,this.data.specid=e.specid,this.data.cityid=e.cityid,this.setData({seriesid:e.seriesid,specid:e.specid,specprice:e.specprice,cityid:e.cityid,linkid:e.linkid,dealerids:e.dealerids,from:e.from,groupInfo:{seriesid:e.seriesid,cityid:e.cityid}}),r.default.get("cachekey.InquName").then((function(e){t.setData({submitName:e})})),r.default.get("cachekey.InquPhone").then((function(e){t.setData({submitPhone:e},(function(){t.getPublicOrderSuccRecommand(e)}))}))},toPageInquiryClick:(0,n.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_mini_success_xj_enter_click");var t=s.default.getUser();!t||t&&!t.userid?s.default.appLogin({statArgv:{source:0},nativeUrl:"/tool-package/pages/i-inquiry/index"}):wx.navigateTo({url:"/tool-package/pages/i-inquiry/index"})}),300),selectPayment:(0,n.default)((function(e){var t=this.data,i=t.isSubmit,r=t.paymentIndex;if(!i){var a=e.currentTarget.dataset.index;this.setData({paymentIndex:r===a?-1:a})}})),selectExchange:(0,n.default)((function(e){var t=this.data,i=t.isSubmit,r=t.exchangeIndex;if(!i){var a=e.currentTarget.dataset.index;this.setData({exchangeIndex:r===a?-1:a})}})),inquiryClick:(0,n.default)((function(e){var t=e.currentTarget.dataset,i=t.index,r=t.item;getApp().inquiry({seriesid:r.SeriesId,seriesname:r.SeriesName,specid:r.SpecId,specname:r.SpecName,linkid:r.__linkid}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{position:i,seriesid:r.SeriesId,specid:r.SpecId,linkid:r.__linkid})})),inquiryContinue:(0,n.default)((function(){wx.navigateBack()})),goLotteryContact:(0,n.default)((function(){wx.navigateTo({url:"/activity-package/business/contact-officer/index"}),getApp().AH_STAT.Event.stat("evt","click","wx_lo_activ_xj_enter_click")})),submitClick:(0,n.default)(i(t().mark((function e(){var i,r,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,r=i.paymentIndex,a=i.exchangeIndex,!([0,2].indexOf(r)>=0)){e.next=5;break}return console.log("提交金融线索"),e.next=5,this.inquiryFinanceLoad();case 5:if(0!==a){e.next=9;break}return console.log("提交置换线索"),e.next=9,this.inquiryExchange();case 9:this.setData({isSubmit:!0});case 10:case"end":return e.stop()}}),e,this)})))),inquiryFinanceLoad:function(){var e=this;return i(t().mark((function i(){var r,n,u,d,o,p,l,g,y,f,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.seriesid,u=r.specid,d=r.cityid,o=r.submitName,p=r.submitPhone,l="xs_wxapp_9999999999_WXQCZJXCXJRXJCXY_0000_6LzAHZdM",g=getApp().inquiryKeyExt7({appName:getApp().globalData.isQB?"QB-汽车之家":"微信-汽车之家小程序"}),getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:n,specid:u,linkid:l}),t.prev=4,y={data:{seriesid:n,specid:u,cityid:d,linkid:l,keyext:g,userName:o,phoneNum:c.default.encode64(p),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:s.default.getUser()?s.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0,keyExt4:getApp().inquiryKeyExt4(),keyExt1:3846599,keyReleaseId:3846599,keyTypeId:5}},(f=getApp().inquiryPhoneEncrypted(p))&&(y.data.mobilePhoneEncrypted=f),t.next=10,a.default.selinquiryBySpecId(y);case 10:if(0!==(h=t.sent).returncode){t.next=13;break}return t.abrupt("return");case 13:throw h;case 16:t.prev=16,t.t0=t.catch(4),console.error("提交金融线索",t.t0);case 19:case"end":return t.stop()}}),i,null,[[4,16]])})))()},inquiryExchange:function(){var e=this;return i(t().mark((function i(){var r,n,u,d,o,p,l,g,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.seriesid,u=r.specid,d=r.cityid,o=r.linkid,p=r.dealerids,l=r.submitName,g=r.submitPhone,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:n,specid:u,linkid:o}),y={data:{seriesid:n,specid:u,cityid:d,linkid:o,keyext:getApp().inquiryKeyExt7(),dealerId:p,userName:l,phoneNum:c.default.encode64(g),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:s.default.getUser()?s.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:1}},t.prev=3,t.next=6,a.default.selinquiryBySpecId(y);case 6:if(0!==t.sent.returncode){t.next=9;break}return t.abrupt("return");case 9:t.next=13;break;case 11:t.prev=11,t.t0=t.catch(3);case 13:case"end":return t.stop()}}),i,null,[[3,11]])})))()},getPublicOrderSuccRecommand:function(r){var n=this;return i(t().mark((function i(){var s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getPublicOrderSuccRecommand({data:{cityid:n.data.cityid,specid:n.data.specid,phone:r}});case 3:s=t.sent,c=(c=s.result.list||[]).map((function(t,i){return e(e({},t),{},{price:"".concat((t.MinPrice/1e4).toFixed(2),"万"),originalPrice:"".concat((t.MinOriginalPrice/1e4).toFixed(2),"万"),__linkid:"xs_wxapp_9999999999_WXQCZJJSBDDDDCGYLB_0000_kQWMIkKP"})})),n.setData({recommandList:c},(function(){n.observerInquiry()})),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),i,null,[[0,9]])})))()},getLotteryList:function(){var e=this;return i(t().mark((function i(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r={data:{autoId:0,pageSize:10,endport:1}},t.next=4,a.default.getLotteryList(r);case 4:0==(n=t.sent).returncode&&n.result.items&&n.result.items.length>0&&e.getPrizeData(n.result.items[0].id),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.log(t.t0);case 11:case"end":return t.stop()}}),i,null,[[0,8]])})))()},getPrizeData:function(e){var r=this;return i(t().mark((function i(){var n,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getLotteryDetails({data:{lotteryId:e,autoId:0}});case 3:if(0===(n=t.sent).returncode&&n.result){t.next=6;break}throw n;case 6:s=n.result.alipaySpeedLotteryTwoLogList,r.setData({lotteryUserList:s}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0),console.error("获取抽奖列表",t.t0);case 13:case"end":return t.stop()}}),i,null,[[0,10]])})))()},observerInquiry:function(){0!==this.data.recommandList.length&&(this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-10,bottom:-100}).observe(".inquiry-box",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,i=t.index,r=t.item,a=r.SeriesId,n=r.SpecId,s=r.__linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:i,linkid:s,seriesid:a,specid:n})}})))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry-result/index.js'});require("package2/pages/inquiry-result/index.js");$gwx6_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_20 || [];
function gz$gwx6_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'商业保险'])
Z([[7],[3,'datalist']])
Z([3,'index'])
Z([3,'list-item'])
Z([3,'itemSelTap'])
Z([3,'list-leftbox'])
Z([[7],[3,'index']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'sel']]])
Z([[6],[[7],[3,'item']],[3,'sel']])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([3,'itemRightTap'])
Z([3,'list-rightbox'])
Z([[6],[[7],[3,'item']],[3,'type']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_20=true;
var x=['./package2/pages/inquiry/commercial/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_20_1()
var cSE=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,cSE)
var oTE=_v()
_(r,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_n('view')
_rz(z,oZE,'class',3,tWE,aVE,gg)
var x1E=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],tWE,aVE,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,7,tWE,aVE,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,8,tWE,aVE,gg)){f3E.wxVkey=1
}
var c4E=_v()
_(x1E,c4E)
if(_oz(z,9,tWE,aVE,gg)){c4E.wxVkey=1
}
o2E.wxXCkey=1
f3E.wxXCkey=1
c4E.wxXCkey=1
_(oZE,x1E)
var h5E=_mz(z,'view',['bindtap',10,'class',1,'data-type',2],[],tWE,aVE,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,13,tWE,aVE,gg)){o6E.wxVkey=1
}
o6E.wxXCkey=1
_(oZE,h5E)
_(eXE,oZE)
return eXE
}
oTE.wxXCkey=2
_2z(z,1,lUE,e,s,gg,oTE,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry/commercial/index.wxml'] = [$gwx6_XC_20, './package2/pages/inquiry/commercial/index.wxml'];else __wxAppCode__['package2/pages/inquiry/commercial/index.wxml'] = $gwx6_XC_20( './package2/pages/inquiry/commercial/index.wxml' );
	;__wxRoute = "package2/pages/inquiry/commercial/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry/commercial/index.js";define("package2/pages/inquiry/commercial/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a,e=(a=require("../../../../utils/debounce.js"))&&a.__esModule?a:{default:a};var n=require("../../../../requests/request"),t=require("../../../../utils/util.js"),s=["5万","10万","20万","50万","100万"],r=["国产","进口"],c=["2千","5千","1万","2万"];Page({data:{noSelList:[]},onLoad:function(a){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_buycar_ins_pv",a);var e=a.params;e&&(e=JSON.parse(e)),this.setData({params:e,noSelList:a.noselCommercial||[]}),this.buyCalculator()},onReady:function(){getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{pvareaid:"6847530"})},onShow:function(){try{getApp().ah_stat().pvBegin("package2/pages/inquiry/commercial/index")}catch(a){}var a=this.data.params,e=getCurrentPages(),n=e[e.length-1];n.data.thirdInsuranceType&&n.data.thirdInsuranceType!=a.data.thirdInsuranceType&&(this.data.params.data.thirdInsuranceType=n.data.thirdInsuranceType,this.buyCalculator(),this.data.thirdInsuranceType=""),n.data.glassInsuranceType&&n.data.glassInsuranceType!=a.data.glassInsuranceType&&(this.data.params.data.glassInsuranceType=n.data.glassInsuranceType,this.buyCalculator(),this.data.glassInsuranceType=""),n.data.scratchInsuranceType&&n.data.scratchInsuranceType!=a.data.scratchInsuranceType&&(this.data.params.data.scratchInsuranceType=n.data.scratchInsuranceType,this.buyCalculator(),this.data.scratchInsuranceType="")},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/commercial/index",{seriesid:this.data.seriesid})}catch(a){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/commercial/index",{seriesid:this.data.seriesid})}catch(a){}},toChexian:(0,e.default)((function(){wx.navigateTo({url:"/package/tools/chexian/index?pvareaid=6847530"}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{pvareaid:"6847530"})}),300),buyCalculator:function(){var a=this,e=this.data.params,u=parseInt(e.data.thirdInsuranceType),i=parseInt(e.data.glassInsuranceType),l=parseInt(e.data.scratchInsuranceType),o=this.data.noSelList;n.buyCalculator(e).then((function(n){console.log(n);var d=n.data,p=[];p.push({name:"第三者责任险",type:"thirdInsurance",value:t.outputdollars(d.commercialInsurance.thirdInsurance),val:d.commercialInsurance.thirdInsurance,sel:-1==o.indexOf("thirdInsurance"),text:s[u-1]}),p.push({name:"车辆损失险",type:"damageInsurance",value:t.outputdollars(d.commercialInsurance.damageInsurance),val:d.commercialInsurance.damageInsurance,sel:-1==o.indexOf("damageInsurance")}),p.push({name:"全车盗抢险",type:"stolenInsurance",value:t.outputdollars(d.commercialInsurance.stolenInsurance),val:d.commercialInsurance.stolenInsurance,sel:-1==o.indexOf("stolenInsurance")}),p.push({name:"玻璃单独破碎险",type:"glassInsurance",value:t.outputdollars(d.commercialInsurance.glassInsurance),val:d.commercialInsurance.glassInsurance,sel:-1==o.indexOf("glassInsurance"),text:r[i-1]}),p.push({name:"自燃损失险",type:"combustionInsurance",value:t.outputdollars(d.commercialInsurance.combustionInsurance),val:d.commercialInsurance.combustionInsurance,sel:-1==o.indexOf("combustionInsurance")}),p.push({name:"不计免赔特约险",type:"noDeductibleInsurance",value:t.outputdollars(d.commercialInsurance.noDeductibleInsurance),val:d.commercialInsurance.noDeductibleInsurance,sel:-1==o.indexOf("noDeductibleInsurance")}),p.push({name:"无过责任险",type:"noLiabilityInsurance",value:t.outputdollars(d.commercialInsurance.noLiabilityInsurance),val:d.commercialInsurance.noLiabilityInsurance,sel:-1==o.indexOf("noLiabilityInsurance")}),p.push({name:"车上人员责任险",type:"passengerInsurance",value:t.outputdollars(d.commercialInsurance.passengerInsurance),val:d.commercialInsurance.passengerInsurance,sel:-1==o.indexOf("passengerInsurance")}),p.push({name:"车身划痕险",type:"scratchInsurance",value:t.outputdollars(d.commercialInsurance.scratchInsurance),val:d.commercialInsurance.scratchInsurance,sel:-1==o.indexOf("scratchInsurance"),text:c[l-1]}),p.push({name:"涉水险",type:"waterInsurance",value:t.outputdollars(d.commercialInsurance.waterInsurance),val:d.commercialInsurance.waterInsurance,sel:-1==o.indexOf("waterInsurance")});var I=p.filter((function(a){return!a.sel})),m=getCurrentPages();m[m.length-2].setData({paramsReturn:e,commercialNoSelList:I}),a.setData({datalist:p})})).catch((function(a){wx.hideToast()}))},itemTap:function(a){console.log(a);var e=a.currentTarget.dataset.type,n="",t=[],s=0,r=this.data.params,c=parseInt(r.data.displacementType),u=parseInt(r.data.seatType),i="";"usageTax"==e?(n="车船使用税",t=displacementTypeData,s=c-1,i="displacementType"):"glassInsurance"==e&&(n="玻璃单独破碎险",t=seatTypeData,s=u-1,i="seatType"),t=t.join(","),wx.navigateTo({url:"/package2/pages/inquiry/select/index?seriesid=".concat(this.data.seriesid,"&selindex=").concat(s,"&pagename=").concat(n,"&listdata=").concat(t,"&typename=").concat(i)})},itemSelTap:function(a){var e=a.currentTarget.dataset.index;this.data.datalist[e].sel=!this.data.datalist[e].sel;var n=[];this.data.datalist.map((function(a){a.sel||n.push(a.type)}));var t=this.data.datalist.filter((function(a){return!a.sel})),s=getCurrentPages();s[s.length-2].setData({commercialNoSelList:t}),this.setData({datalist:this.data.datalist,noSelList:n})},itemRightTap:function(a){var e=a.currentTarget.dataset.type,n="",t=[],u=0,i=this.data.params,l=parseInt(i.data.thirdInsuranceType),o=parseInt(i.data.glassInsuranceType),d=parseInt(i.data.scratchInsuranceType),p="";if("thirdInsurance"==e)n="第三者责任险",t=s,u=l-1,p="thirdInsuranceType";else if("glassInsurance"==e)n="交通事故责任强制保险",t=r,u=o-1,p="glassInsuranceType";else{if("scratchInsurance"!=e)return;n="交通事故责任强制保险",t=c,u=d-1,p="scratchInsuranceType"}t=t.join(","),wx.navigateTo({url:"/package2/pages/inquiry/select/index?seriesid=".concat(this.data.seriesid,"&selindex=").concat(u,"&pagename=").concat(n,"&listdata=").concat(t,"&typename=").concat(p)})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry/commercial/index.js'});require("package2/pages/inquiry/commercial/index.js");$gwx6_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_21 || [];
function gz$gwx6_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_21=true;
var x=['./package2/pages/inquiry/essential/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry/essential/index.wxml'] = [$gwx6_XC_21, './package2/pages/inquiry/essential/index.wxml'];else __wxAppCode__['package2/pages/inquiry/essential/index.wxml'] = $gwx6_XC_21( './package2/pages/inquiry/essential/index.wxml' );
	;__wxRoute = "package2/pages/inquiry/essential/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry/essential/index.js";define("package2/pages/inquiry/essential/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../requests/request"),t=require("../../../../utils/util.js"),e=["1.0L（含）以下","1.0~1.6L（含）","1.6~2.0L（含）","2.0~2.5L（含）","2.5~3.0L（含）","3.0~4.0L（含）","4.0以上"],s=["家用6座以下","家用6座及以上"];Page({data:{},onLoad:function(a){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_buycar_ess_pv",a);var t=a.params;t&&(t=JSON.parse(t)),this.setData({params:t}),this.buyCalculator()},onShow:function(){try{getApp().ah_stat().pvBegin("package2/pages/inquiry/essential/index")}catch(a){}var a=this.data.params,t=getCurrentPages(),e=t[t.length-1];e.data.displacementType&&e.data.displacementType!=a.data.displacementType&&(this.data.params.data.displacementType=e.data.displacementType,this.buyCalculator(),this.data.displacementType=""),e.data.seatType&&e.data.seatType!=a.data.seatType&&(this.data.params.data.seatType=e.data.seatType,this.buyCalculator(),this.data.seatType="")},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/essential/index",{seriesid:this.data.seriesid})}catch(a){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/essential/index",{seriesid:this.data.seriesid})}catch(a){}},buyCalculator:function(){var n=this,i=this.data.params,p=parseInt(i.data.displacementType),r=parseInt(i.data.seatType);this.setData({displacementTypeLabel:e[p-1],seatTypeLabel:s[r-1]});var d=getCurrentPages();d[d.length-2].setData({paramsReturn:i}),a.buyCalculator(i).then((function(a){console.log(a);var e=a.data;n.setData({purchaseTax:t.outputdollars(e.needCost.purchaseTax),consumptionTax:t.outputdollars(e.needCost.consumptionTax),licenseTax:t.outputdollars(e.needCost.licenseTax),usageTax:t.outputdollars(e.needCost.usageTax),trafficInsurance:t.outputdollars(e.needCost.trafficInsurance)})})).catch((function(a){wx.hideToast()}))},itemTap:function(a){console.log(a);var t=a.currentTarget.dataset.type,n="",i=[],p=0,r=this.data.params,d=parseInt(r.data.displacementType),c=parseInt(r.data.seatType),u="";"usageTax"==t?(n="车船使用税",i=e,p=d-1,u="displacementType"):"trafficInsurance"==t&&(n="交通事故责任强制保险",i=s,p=c-1,u="seatType"),i=i.join(","),wx.navigateTo({url:"/package2/pages/inquiry/select/index?seriesid=".concat(this.data.seriesid,"&selindex=").concat(p,"&pagename=").concat(n,"&listdata=").concat(i,"&typename=").concat(u)})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry/essential/index.js'});require("package2/pages/inquiry/essential/index.js");$gwx6_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_22 || [];
function gz$gwx6_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'询底价'])
Z([3,'cnt'])
Z([[2,'&&'],[[7],[3,'lastMonthDealPrice']],[[7],[3,'priceGeted']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'lastMonthDealPrice']]],[[7],[3,'priceGeted']]])
Z([a,[3,'predict-box '],[[2,'?:'],[[2,'=='],[[7],[3,'navType']],[1,1]],[1,'predict-border'],[1,'']]])
Z([[7],[3,'lastMonthDealPrice']])
Z([[2,'=='],[[7],[3,'navType']],[1,2]])
Z(z[6])
Z([[2,'=='],[[7],[3,'navType']],[1,2]])
Z([3,'view-box view-bordertop'])
Z(z[8])
Z(z[8])
Z([[2,'>'],[[6],[[7],[3,'activityList']],[3,'length']],[1,0]])
Z([[7],[3,'activityList']])
Z([3,'1'])
Z([[6],[[7],[3,'recommandList']],[3,'length']])
Z([[6],[[7],[3,'cps']],[3,'show']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_22=true;
var x=['./package2/pages/inquiry/inquiry.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_22_1()
var a0E=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,a0E)
var tAF=_n('view')
_rz(z,tAF,'class',1,e,s,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,2,e,s,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(tAF,bCF)
if(_oz(z,3,e,s,gg)){bCF.wxVkey=1
}
var fGF=_n('view')
_rz(z,fGF,'class',4,e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,5,e,s,gg)){cHF.wxVkey=1
var hIF=_v()
_(cHF,hIF)
if(_oz(z,6,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
}
else{cHF.wxVkey=2
var oJF=_v()
_(cHF,oJF)
if(_oz(z,7,e,s,gg)){oJF.wxVkey=1
}
oJF.wxXCkey=1
}
cHF.wxXCkey=1
_(tAF,fGF)
var oDF=_v()
_(tAF,oDF)
if(_oz(z,8,e,s,gg)){oDF.wxVkey=1
}
var cKF=_n('view')
_rz(z,cKF,'class',9,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,10,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,11,e,s,gg)){lMF.wxVkey=1
}
oLF.wxXCkey=1
lMF.wxXCkey=1
_(tAF,cKF)
var xEF=_v()
_(tAF,xEF)
if(_oz(z,12,e,s,gg)){xEF.wxVkey=1
var aNF=_mz(z,'dealerActList',['activityList',13,'listLength',1],[],e,s,gg)
_(xEF,aNF)
}
var oFF=_v()
_(tAF,oFF)
if(_oz(z,15,e,s,gg)){oFF.wxVkey=1
}
eBF.wxXCkey=1
bCF.wxXCkey=1
oDF.wxXCkey=1
xEF.wxXCkey=1
xEF.wxXCkey=3
oFF.wxXCkey=1
_(r,tAF)
var l9E=_v()
_(r,l9E)
if(_oz(z,16,e,s,gg)){l9E.wxVkey=1
}
var tOF=_n('app-privacy-setting')
_rz(z,tOF,'id',17,e,s,gg)
_(r,tOF)
l9E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry/inquiry.wxml'] = [$gwx6_XC_22, './package2/pages/inquiry/inquiry.wxml'];else __wxAppCode__['package2/pages/inquiry/inquiry.wxml'] = $gwx6_XC_22( './package2/pages/inquiry/inquiry.wxml' );
	;__wxRoute = "package2/pages/inquiry/inquiry";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry/inquiry.js";define("package2/pages/inquiry/inquiry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/objectSpread2"),e=i(require("../../../utils/debounce.js")),t=i(require("../../../utils/dayjs.js"));function i(a){return a&&a.__esModule?a:{default:a}}var s=require("../../../requests/request"),n=(require("../../../service/user.js"),require("../../../utils/util.js")),r=require("../../../service/location.js"),c=require("../../../utils/cache/cacheutil.js"),o="xs_wxapp_9999999999_XCCXYJJXDJ_0000_K6ZXUXmI",p="xs_wxapp_9999999999_QCZJXCX（UC）CXJJTZ_0000_TMELMNiY",l=(getApp(),["30%","40%","50%","60%"]),d=["1年","2年","3年","4年","5年"],u=[{min:0,max:1},{min:1,max:1.6},{min:1.6,max:2},{min:2,max:2.5},{min:2.5,max:3},{min:3,max:4},{min:4,max:100}];Page({data:{recommandList:[],navType:1,params:{displacementType:2,seatType:1,thirdInsuranceType:2,glassInsuranceType:1,scratchInsuranceType:2,allPay:2,prepaymentType:1,loanTypeForYear:3},prepaymentData:l,loanTypeForYearData:d,priceGeted:!1},onShareTimeline:function(){var a=this.options;return{imageUrl:this.data.series.logo,title:"汽车之家- 快速询底价,轻松购好车",query:n.setQueryParam(a).replace("?","")}},initData:function(){this.setData({params:{displacementType:2,seatType:1,thirdInsuranceType:2,glassInsuranceType:1,scratchInsuranceType:2,allPay:2,prepaymentType:1,loanTypeForYear:3},noSelCommercialNum:0,noselCommercial:""})},onLoad:function(a){var e=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_result_pv",a),this.data.seriesid=a.seriesid,this.data.specid=a.specid,r.getArea().then((function(a){var t,i,n,r;e.setData({city:{cityname:a.cityname||"北京",cityid:a.cityid}}),e.getData(),t=e,i=e.data.seriesid,n=a.cityid,r={data:{cityId:n,positionId:49,seriesId:i}},new Promise((function(a,e){s.getCPSProduct(r).then((function(t){0==t.returncode&&t.result?a(t.result):e("没有内容")})).catch((function(a){e(a)}))})).then((function(a){try{getApp().ah_stat().Event.stat("evt","show",a.showaction,a.extvalue),getApp().ah_stat().Event.stat("evt","show","xunjiachenggongye_show",{seriesid:i})}catch(a){}t.setData({cps:{show:!0,imageUrl:a.imageUrl,jumpUrl:a.jumpUrl,click:a.clickaction,clickExt:a.extvalue}})})).catch((function(a){t.setData({cps:{show:!1}})}))}))},onReady:function(){var a=this.options,e=a.seriesid,t=a.specid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:o,seriesid:e,specid:t}),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:p,seriesid:e,specid:t}),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{pvareaid:"6847454"})},onShow:function(a){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{getApp().ah_stat().pvBegin("package2/pages/inquiry/inquiry")}catch(a){}var e=getCurrentPages(),t=e[e.length-1];if(t.data.selcity&&(this.setData({"city.cityid":t.data.selcity.id,"city.cityname":t.data.selcity.name}),this.getData()),t.data.paramsReturn){var i=Object.assign(this.data.params,t.data.paramsReturn.data);this.setData({params:i}),this.data.paramsReturn="",this.buyCalculator()}if(t.data.selspec&&(this.data.specid=t.data.selspec.specid,this.getData()),t.data.commercialNoSelList){var s=[],n=0;t.data.commercialNoSelList.map((function(a){s.push(a.type),n+=a.val})),this.data.noSelCommercialNum=n,this.data.noselCommercial=s,this.data.commercialNoSelList=""}t.data.prepaymentType&&t.data.prepaymentType!=this.data.params.prepaymentType&&(this.setData({"params.prepaymentType":t.data.prepaymentType}),this.buyCalculator(),this.data.prepaymentType=""),t.data.loanTypeForYear&&t.data.loanTypeForYear!=this.data.params.loanTypeForYear&&(this.setData({"params.loanTypeForYear":t.data.loanTypeForYear}),this.buyCalculator(),this.data.loanTypeForYear="")},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/inquiry",{seriesid:this.data.seriesid})}catch(a){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/inquiry",{seriesid:this.data.seriesid})}catch(a){}},getData:function(){this.initData(),this.getSpecData(),this.getActivityList(),this.getPublicOrderSuccRecommand()},getSpecParamByspeclist:function(){var a=this,e={data:{speclist:this.data.specid}};s.getSpecParamByspeclist(e).then((function(e){try{var t=e.result;t.paramtypeitems&&t.paramtypeitems.length>0&&t.paramtypeitems.map((function(e){"车身"!=e.name&&"发动机"!=e.name||(e.paramitems||[]).map((function(e){if("座位数(个)"==e.name){var t=e.valueitems[0].value||0;a.data.params.seatType=parseInt(t)>=6?2:1}else if("排量(L)"==e.name){var i=parseFloat(e.valueitems[0].value)||0;u.map((function(e,t){e.min<i&&e.max>=i&&(a.data.params.displacementType=t+1)}))}}))}))}catch(a){}a.buyCalculator()})).catch((function(a){this.buyCalculator()}))},getSpecData:function(){var a=this,e={data:{specId:this.data.specid}};s.getSpecInfoquick(e).then((function(e){a.setData({"series.seriesname":e.result.seriesname,"series.logo":e.result.speclog,"series.current":e.result.specname,price:e.result.spceprice,seriesid:e.result.seriesinfo.id}),a.getPriceRefer()})).catch((function(a){n.error(a),wx.hideToast()}))},getPriceRefer:function(){var a=this,e=this,t={data:{cityId:e.data.city.cityid,specId:e.data.specid}};s.getPriceRefer(t).then((function(t){1==t.status&&e.setData({lastMonthDealPrice:t.data.lastMonthDealPrice?(t.data.lastMonthDealPrice/1e4).toFixed(2):0}),e.setData({priceGeted:!0}),a.getSpecParamByspeclist()})).catch((function(t){e.setData({priceGeted:!0}),a.getSpecParamByspeclist()}))},selCityTap:function(){wx.navigateTo({url:"/view/city/index"})},selSpecTap:function(){wx.navigateTo({url:"/view/selectSpec/index?seriesid=".concat(this.data.seriesid,"&specid=").concat(this.data.specid,"&cityid=").concat(this.data.city.cityid)})},getPublicOrderSuccRecommand:function(){var e=this,t=this;c.get("cachekey.InquPhone").then((function(i){var n={data:{cityid:t.data.city.cityid,specid:t.data.specid,phone:i}};s.getPublicOrderSuccRecommand(n).then((function(t){var i=t.result.list||[];i=i.map((function(e,t){return a(a({},e),{},{price:"".concat((e.MinPrice/1e4).toFixed(2),"万"),originalPrice:"".concat((e.MinOriginalPrice/1e4).toFixed(2),"万"),__linkid:"xs_wxapp_9999999999_DDDDCGYLB_0000_7Nl1nU3t"})})),e.setData({recommandList:i},(function(){e.observerInquiry()})),wx.hideToast()})).catch((function(a){wx.hideToast()}))}))},xunjTap:function(a){var e=a.target.dataset,t=e.index,i=e.seriesid,s=e.specid,n=e.linkid;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{position:t,seriesid:i,linkid:n,specid:s});var r=getCurrentPages();1!==r.length&&(r[r.length-2].setData({likeIsBack:!0,linkPrams:"seriesid=".concat(i,"&specid=").concat(s,"&siteid=").concat(n)}),wx.navigateBack())},typeNavTap:function(a){var e=a.currentTarget.dataset.type;this.setData({navType:e}),this.buyCalculator()},buyCalculator:function(){var a=this,e=this.data.lastMonthDealPrice||this.data.price;e&&"暂无报价"!=e&&(e=e.replace("万",""),e=1e4*parseFloat(e));var t={data:{carPrice:e,displacementType:this.data.params.displacementType,seatType:this.data.params.seatType,thirdInsuranceType:this.data.params.thirdInsuranceType,glassInsuranceType:this.data.params.glassInsuranceType,scratchInsuranceType:this.data.params.scratchInsuranceType,allPay:1==this.data.navType?2:1}};2==this.data.navType&&(t.data.prepaymentType=this.data.params.prepaymentType,t.data.loanTypeForYear=this.data.params.loanTypeForYear),this.data.paramsData=t,s.buyCalculator(t).then((function(e){var t=e.data,i=a.data.noSelCommercialNum||0,s=t.commercialInsurance.allCommercialInsurance-i,r=n.outputdollars(s),c=t.needCost.allNeedCost,o=n.outputdollars(c);if(a.setData({spanTotalTop:t.spanTotalTop-i,needCost:c,needCostVal:o,commercialInsurance:s,commercialInsuranceVal:r}),2==a.data.navType){var p=0;if(t.loan.allLoanCost)p=t.loan.allLoanCost-c-s-t.carPrice;a.setData({prepayment:t.loan.prepayment,monthPay:t.loan.monthPay,spanTotalTop:t.loan.allLoanCost-i,moreexpend:p})}wx.hideToast()})).catch((function(a){wx.hideToast()}))},expenditurePage:function(){var a=JSON.stringify(this.data.paramsData);wx.navigateTo({url:"/package2/pages/inquiry/essential/index?params=".concat(a)})},insurancePage:function(){var a=JSON.stringify(this.data.paramsData);wx.navigateTo({url:"/package2/pages/inquiry/commercial/index?params=".concat(a,"&noselCommercial=").concat(this.data.noselCommercial||"")})},selectTap:function(a){var e=a.currentTarget.dataset.type,t="",i=[],s=0,n=this.data.params,r=parseInt(n.prepaymentType),c=parseInt(n.loanTypeForYear),o="";"prepaymentType"==e?(t="选择首付额度",i=l,s=r-1,o="prepaymentType"):"loanTypeForYear"==e&&(t="选择还款年限",i=d,s=c-1,o="loanTypeForYear"),wx.navigateTo({url:"/package2/pages/inquiry/select/index?selindex=".concat(s,"&pagename=").concat(t,"&listdata=").concat(i,"&typename=").concat(o)})},xjAgain:function(){var a=this.options,e=a.seriesid,t=a.specid;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:o,seriesid:e,specid:t});var i=getCurrentPages();1!==i.length&&(i[i.length-2].setData({isback:!0}),wx.navigateBack())},tapToCps:function(a){var e=a.currentTarget.dataset.obj;try{getApp().ah_stat().Event.stat("evt","click",e.click,e.clickExt),getApp().ah_stat().Event.stat("evt","click","xunjiachenggongye_clck",{seriesid:this.data.seriesid})}catch(a){}wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(e.jumpUrl))}),this.tapCloseCps()},tapCloseCps:function(){this.setData({"cps.show":!1})},getActivityList:function(){var e=this,i=e.data,n=i.seriesid;(function(a){return new Promise((function(e,t){s.getDealerActivityRranking(a).then((function(a){0==a.returncode?e(a.result):t()})).catch((function(a){t()}))}))})({data:{sourceFromType:"wxapp",showmin:1,cityid:i.city.cityid,seriesid:n,pageindex:1,pagesize:5}}).then((function(i){var s=i.items;(s=s||[]).length>0&&getApp().ah_stat().Event.stat("evt","show","auto_inquirerye_event_show"),s=s.map((function(e){var i=(0,t.default)(e.startTimeVal).format("YYYY.MM.DD"),s=(0,t.default)(e.endTimeVal).format("YYYY.MM.DD");return a({sendtype:"inquiry",activityDate:"".concat(i,"-").concat(s),eventid:"auto_inquirerye_event_click",linkid:"xs_wxapp_9999999999_WXXCXXJCGYHDBM_0000_NNJQJse6"},e)})),e.setData({activityList:s})})).catch((function(a){e.setData({activityList:[]})}))},toFinance:(0,e.default)((function(){var a=this.data,e=a.seriesid,t=a.specid;wx.navigateTo({url:"/package2/tools/finance-loan/index?seriesid=".concat(e,"&specid=").concat(t,"&linkid=").concat(p)}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:p,seriesid:e,specid:t})}),300),toChexian:(0,e.default)((function(){wx.navigateTo({url:"/package/tools/chexian/index?pvareaid=6847454"}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{pvareaid:"6847454"})}),300),observerInquiry:function(){0!==this.data.recommandList.length&&(this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-10,bottom:-100}).observe(".inquiry-box",(function(a){if(0!=a.intersectionRatio){var e=a.dataset,t=e.index,i=e.item,s=i.SeriesId,n=i.SpecId,r=i.__linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:t,linkid:r,seriesid:s,specid:n})}})))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry/inquiry.js'});require("package2/pages/inquiry/inquiry.js");$gwx6_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_23 || [];
function gz$gwx6_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'barTitle']])
Z([[7],[3,'listdata']])
Z([3,'index'])
Z([3,'itemTap'])
Z([3,'list-item'])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'selindex']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_23=true;
var x=['./package2/pages/inquiry/select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_23_1()
var bQF=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,bQF)
var oRF=_v()
_(r,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],fUF,oTF,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,6,fUF,oTF,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
_(cVF,oXF)
return cVF
}
oRF.wxXCkey=2
_2z(z,1,xSF,e,s,gg,oRF,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry/select/index.wxml'] = [$gwx6_XC_23, './package2/pages/inquiry/select/index.wxml'];else __wxAppCode__['package2/pages/inquiry/select/index.wxml'] = $gwx6_XC_23( './package2/pages/inquiry/select/index.wxml' );
	;__wxRoute = "package2/pages/inquiry/select/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry/select/index.js";define("package2/pages/inquiry/select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty");Page({data:{},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_buycar_select_pv",e),this.data.seriesid=e.seriesid,this.setData({barTitle:e.pagename||"",selindex:e.selindex,listdata:e.listdata.split(","),typename:e.typename})},onShow:function(){try{getApp().ah_stat().pvBegin("package2/pages/inquiry/select/index")}catch(e){}},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/select/index",{seriesid:this.data.seriesid})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/select/index",{seriesid:this.data.seriesid})}catch(e){}},itemTap:function(t){var a=t.currentTarget.dataset.index;this.setData({selindex:a});var i=getCurrentPages();i[i.length-2].setData(e({},"".concat(this.data.typename),a+1))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry/select/index.js'});require("package2/pages/inquiry/select/index.js");$gwx6_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_24 || [];
function gz$gwx6_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'查看最低成交价'])
Z([3,'final__header'])
Z([3,'selectSpec'])
Z([3,'final__header__row1 color0'])
Z([[2,'&&'],[[7],[3,'specInfo']],[[6],[[7],[3,'specInfo']],[3,'minNewsPrice']]])
Z([[2,'&&'],[[7],[3,'cityInfo']],[[6],[[7],[3,'cityInfo']],[3,'cityName']]])
Z([[2,'&&'],[[7],[3,'specInfo']],[[7],[3,'lastMonthDealPrice']]])
Z([[7],[3,'ownerPrice']])
Z([3,'final__cutprice__header'])
Z([[7],[3,'dealerTotal']])
Z([[2,'>'],[[7],[3,'dealerTotal']],[1,3]])
Z([[7],[3,'dealerList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'dealerLoad']],[[2,'==='],[[6],[[7],[3,'dealerList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityId']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityName']])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_24=true;
var x=['./package2/pages/lookMinimumPrice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_24_1()
var a2F=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,a2F)
var t3F=_n('view')
_rz(z,t3F,'class',3,e,s,gg)
var b5F=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,6,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,7,e,s,gg)){x7F.wxVkey=1
}
o6F.wxXCkey=1
x7F.wxXCkey=1
_(t3F,b5F)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,8,e,s,gg)){e4F.wxVkey=1
var o8F=_v()
_(e4F,o8F)
if(_oz(z,9,e,s,gg)){o8F.wxVkey=1
}
o8F.wxXCkey=1
}
e4F.wxXCkey=1
_(r,t3F)
var f9F=_n('view')
_rz(z,f9F,'class',10,e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,11,e,s,gg)){c0F.wxVkey=1
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,12,e,s,gg)){hAG.wxVkey=1
}
c0F.wxXCkey=1
hAG.wxXCkey=1
_(r,f9F)
var oBG=_v()
_(r,oBG)
var cCG=function(lEG,oDG,aFG,gg){
var eHG=_n('dealercard')
_rz(z,eHG,'cardObj',15,lEG,oDG,gg)
_(aFG,eHG)
return aFG
}
oBG.wxXCkey=4
_2z(z,13,cCG,e,s,gg,oBG,'item','index','index')
var l1F=_v()
_(r,l1F)
if(_oz(z,16,e,s,gg)){l1F.wxVkey=1
var bIG=_n('list-nodata')
_(l1F,bIG)
}
var oJG=_mz(z,'app-inquiry',['scrollPage',-1,'cityId',17,'cityName',1,'id',2],[],e,s,gg)
_(r,oJG)
var xKG=_n('app-privacy-setting')
_rz(z,xKG,'id',20,e,s,gg)
_(r,xKG)
l1F.wxXCkey=1
l1F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/lookMinimumPrice/index.wxml'] = [$gwx6_XC_24, './package2/pages/lookMinimumPrice/index.wxml'];else __wxAppCode__['package2/pages/lookMinimumPrice/index.wxml'] = $gwx6_XC_24( './package2/pages/lookMinimumPrice/index.wxml' );
	;__wxRoute = "package2/pages/lookMinimumPrice/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/lookMinimumPrice/index.js";define("package2/pages/lookMinimumPrice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=c(require("../../../requests/request.js")),i=c(require("../../../service/location.js")),n=c(require("../../../utils/util.js"));function c(e){return e&&e.__esModule?e:{default:e}}Page({data:{cityInfo:null,seriesid:0,specid:0,specInfo:null,dealerList:[],dealerTotal:0,dealerLoad:!1,lastMonthDealPrice:"",diffResultPrice:""},onLoad:function(e){var r=this;return a(t().mark((function a(){var i,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_final_price_result_pv",e),r.data.seriesid=e.seriesid?parseInt(e.seriesid):0,r.data.specid=e.specid?parseInt(e.specid):0,!(i=e.cityinfo)){t.next=11;break}n=JSON.parse(i),r.data.cityInfo=n,r.data.orderCity=n,r.setData({cityInfo:n}),t.next=13;break;case 11:return t.next=13,r.getDefaultData();case 13:return t.next=15,r.getSpecInfoBySpecId();case 15:r.getPriceOffSort();case 16:case"end":return t.stop()}}),a)})))()},onReady:function(){},onShow:function(){var r=this;return a(t().mark((function a(){var n,c,s,o,d,u,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:try{getApp().ah_stat().pvBegin("chachengjiaojia_jieguo_pv")}catch(e){console.log(e)}if(n=r.data,c=n.cityInfo,s=n.orderCity,o=n.selcity,d=n.selspec,u=n.specid,d&&(d.specid!==u&&(r.getSpecInfoBySpecId(d.specid),r.getPriceOffSort(d.specid)),r.data.selspec=null),!o){t.next=8;break}parseInt(o.cityid)!==parseInt(c.cityId)&&r.setData({cityInfo:e(e({},c),{},{cityId:parseInt(o.id),cityName:o.name})},(function(){r.getFinalPrice(),r.getSpecInfoBySpecId(),r.getPriceOffSort()})),r.data.selcity=null,t.next=15;break;case 8:if(!c||!c.cityId){t.next=15;break}if(s.cityId!=c.cityId){t.next=11;break}return t.abrupt("return");case 11:return t.next=13,i.default.getArea();case 13:l=t.sent,parseInt(c.cityId)!==parseInt(l.cityid)&&r.setData({cityInfo:e(e({},c),{},{cityId:l.cityid,cityName:l.cityname})},(function(){r.getFinalPrice(),r.getPriceOffSort()}));case 15:case"end":return t.stop()}}),a)})))()},onHide:function(){try{getApp().ah_stat().pvEnd("chachengjiaojia_jieguo_pv","成交价结果")}catch(e){console.log(e)}},onUnload:function(){try{getApp().ah_stat().pvEnd("chachengjiaojia_jieguo_pv","成交价结果");var e=getCurrentPages();e[e.length-2].setData({inquiryContinue:!0})}catch(e){console.log(e)}},onShareAppMessage:function(){var e=this.data,t=e.seriesid,a=e.specid,r=e.specInfo.specImage,i=n.default.setQueryParam({seriesid:t,specid:a});return{title:"汽车之家",imageUrl:r,path:"/package2/pages/minimumPrice/index".concat(i)}},onShareTimeline:function(){var e=this.data,t=e.seriesid,a=e.specid;return{title:"汽车之家-告诉你一个秘密，车主成交底价就在这里",imageUrl:e.specInfo.specImage,query:n.default.setQueryParam({seriesid:t,specid:a}).replace("?","")}},getPriceOffSort:function(){var e=arguments,i=this;return a(t().mark((function a(){var n,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:0,t.prev=1,t.next=4,r.default.getBuyCarPriceList({data:{cityid:i.data.cityInfo.cityId||"110100",mylat:i.data.cityInfo.latitude||0,mylon:i.data.cityInfo.longitude||0,seriesid:i.data.seriesid,specid:n||i.data.specid,orderBy:4,sortOrder:0,pagesize:10,pageindex:1,countyid:0,sortorder:0,_encoding:"utf8"}});case 4:if(!(c=t.sent).returncode&&c.result){t.next=7;break}throw c;case 7:c.result.list.length>3&&(c.result.list=c.result.list.splice(0,3)),i.setData({dealerList:c.result.list,dealerTotal:c.result.rowcount}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(1),console.error(t.t0),i.setData({dealerList:[],dealerTotal:0});case 15:return t.prev=15,i.setData({dealerLoad:!0}),t.finish(15);case 18:case"end":return t.stop()}}),a,null,[[1,11,15,18]])})))()},selectCity:function(){wx.navigateTo({url:"/view/city/index"})},selectSpec:function(){var e=this.data,t=e.cityInfo.cityId,a=e.seriesid,r=e.specid,i=n.default.setQueryParam({cityid:t,seriesid:a,specid:r});wx.navigateTo({url:"/view/selectSpec/index".concat(i)})},toMore4S:function(){var e=this.data,t=e.seriesid,a=e.specid,r=n.default.setQueryParam({seriesid:t,specid:a});wx.navigateTo({url:"/package2/pages/priceoffList/index".concat(r)})},getDefaultData:function(){var e=this;return a(t().mark((function a(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.getArea();case 3:r=t.sent,n={cityId:r.cityid,cityName:r.cityname,latitude:r.latitude,longitude:r.longitude},e.data.cityInfo=n,e.setData({cityInfo:n}),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),console.error(t.t0);case 12:case"end":return t.stop()}}),a,null,[[0,9]])})))()},getSpecInfoBySpecId:function(){var e=arguments,i=this;return a(t().mark((function a(){var n,c,s,o,d,u,l,p,f,y,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:0,c=i.data.cityInfo.cityId,t.prev=2,t.next=5,r.default.getSpecInfoquick({data:{specId:n||i.data.specid,cityid:c}});case 5:if(!(s=t.sent).returncode){t.next=8;break}throw s;case 8:o=s.result,d=o.seriesid,u=o.series,l=o.specid,p=o.specname,f=o.whiteimg,y=o.spceprice,g=o.minNewsPrice,i.setData({seriesid:d,specid:l,specInfo:{seriesId:d,seriesName:u,specId:l,specName:p,specImage:f,specPrice:"暂无报价"===y?"":y.replace("万",""),minNewsPrice:g}},(function(){i.getFinalPrice()})),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(2),console.error("获取车型信息",t.t0);case 15:case"end":return t.stop()}}),a,null,[[2,12]])})))()},getFinalPrice:function(){var e=this;return a(t().mark((function a(){var i,n,c,s,o,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.cityInfo.cityId,c=i.specid,s=i.specInfo.specPrice,t.prev=1,t.next=4,r.default.getPriceRefer({data:{cityId:n||110100,specId:c}});case 4:if(1===(o=t.sent).status){t.next=7;break}throw o;case 7:if(o.data.lastMonthDealPrice){t.next=9;break}throw o;case 9:d=1e5*s/10,e.setData({lastMonthDealPrice:(o.data.lastMonthDealPrice/1e4).toFixed(2),diffResultPrice:((d-o.data.lastMonthDealPrice)/1e4).toFixed(2)}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(1),e.setData({lastMonthDealPrice:"",diffResultPrice:""});case 16:case"end":return t.stop()}}),a,null,[[1,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/lookMinimumPrice/index.js'});require("package2/pages/lookMinimumPrice/index.js");$gwx6_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_25 || [];
function gz$gwx6_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'查看最低成交价'])
Z([3,'final-price'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'specInfo']],[[6],[[7],[3,'specInfo']],[3,'specPrice']]],[[7],[3,'lastMonthDealPriceFormat']]])
Z([[7],[3,'ownerPrice']])
Z([3,'final__form color0'])
Z([3,'final__form__option'])
Z([[7],[3,'submitPhone']])
Z([[7],[3,'noPhoneInitStatus']])
Z([[7],[3,'isCodeBoxShow']])
Z([3,'selectDealer'])
Z(z[7])
Z([3,'checked'])
Z([[6],[[7],[3,'dealerIds']],[3,'length']])
Z([[2,'!=='],[[6],[[7],[3,'similarCar']],[3,'length']],[1,0]])
Z([3,'saveSelectCar'])
Z([3,'selectCar'])
Z([[7],[3,'similarCar']])
Z([[2,'>'],[[7],[3,'similarCarNum']],[1,0]])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_25=true;
var x=['./package2/pages/minimumPrice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_25_1()
var hOG=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,hOG)
var oPG=_n('view')
_rz(z,oPG,'class',3,e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,4,e,s,gg)){cQG.wxVkey=1
var oRG=_v()
_(cQG,oRG)
if(_oz(z,5,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
}
var lSG=_n('view')
_rz(z,lSG,'class',6,e,s,gg)
var tUG=_n('view')
_rz(z,tUG,'class',7,e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,8,e,s,gg)){eVG.wxVkey=1
}
var bWG=_v()
_(tUG,bWG)
if(_oz(z,9,e,s,gg)){bWG.wxVkey=1
}
eVG.wxXCkey=1
bWG.wxXCkey=1
_(lSG,tUG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,10,e,s,gg)){aTG.wxVkey=1
}
var oXG=_mz(z,'view',['bindtap',11,'class',1,'data-type',2],[],e,s,gg)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,14,e,s,gg)){xYG.wxVkey=1
}
xYG.wxXCkey=1
_(lSG,oXG)
aTG.wxXCkey=1
_(oPG,lSG)
cQG.wxXCkey=1
_(r,oPG)
var fMG=_v()
_(r,fMG)
if(_oz(z,15,e,s,gg)){fMG.wxVkey=1
var oZG=_mz(z,'select-car',['bind:select',16,'id',1,'list',2],[],e,s,gg)
_(fMG,oZG)
}
var cNG=_v()
_(r,cNG)
if(_oz(z,19,e,s,gg)){cNG.wxVkey=1
}
var f1G=_mz(z,'app-user-login',['bind:success',20,'id',1],[],e,s,gg)
_(r,f1G)
var c2G=_n('app-privacy-setting')
_rz(z,c2G,'id',22,e,s,gg)
_(r,c2G)
var h3G=_mz(z,'app-privacy-policy',['id',23,'zIndex',1],[],e,s,gg)
_(r,h3G)
fMG.wxXCkey=1
fMG.wxXCkey=3
cNG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/minimumPrice/index.wxml'] = [$gwx6_XC_25, './package2/pages/minimumPrice/index.wxml'];else __wxAppCode__['package2/pages/minimumPrice/index.wxml'] = $gwx6_XC_25( './package2/pages/minimumPrice/index.wxml' );
	;__wxRoute = "package2/pages/minimumPrice/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/minimumPrice/index.js";define("package2/pages/minimumPrice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/typeof"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=y(require("../../../requests/request.js")),s=y(require("../../../utils/debounce.js")),c=y(require("../../../utils/cache/cacheutil.js")),o=y(require("../../../service/location.js")),u=y(require("../../../utils/dayjs.js")),d=y(require("../../../utils/util.js")),l=y(require("../../../service/user.js")),p=require("../../../service/complex/activity-helper.js"),h=require("../../../utils/verify"),f=require("../../../service/getOrderCity");function y(e){return e&&e.__esModule?e:{default:e}}function g(e){wx.showToast({icon:"none",title:e})}function m(e){for(var t="",r=e.split(""),a=e.length,n=0;n<a;n++){var i=r[n];n>2&&n<7&&(i="*"),t+=i}return t}Page({data:{seriesid:0,specid:0,specInfo:null,cityInfo:null,lastMonthDealPriceFormat:"",ownerPrice:null,checkIcsEnd:!1,isCodeBoxShow:!1,isReadPolicyChecked:!1,isShowPhone:!1,submitName:"客户",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,noPhoneInitStatus:!1,similarCar:[],dealerIds:[],similarCarNum:0},onLoad:function(e){var t=this;return n(a().mark((function r(){return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return getApp().ah_stat().Event.stat("evt","pv","auto_mini_tools_final_price_pv",e),t.data.keyExt1=e.keyExt1||"",t.data.linkid=e.linkid||"",t.data.seriesid=e.seriesid?parseInt(e.seriesid):0,t.data.specid=e.specid?parseInt(e.specid):0,r.next=7,t.getDefaultData();case 7:return r.next=9,t.getBaseData();case 9:return r.next=11,t.getSwitchDefaultStatus();case 11:case"end":return r.stop()}}),r)})))()},onReady:function(){},onShow:function(){var e=this;return n(a().mark((function n(){var i,s,c,u,d,l,p,h,f,y,g,m,k,v;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:try{getApp().ah_stat().pvBegin("chachengjiaojia_pv")}catch(e){console.error(e)}if(i=e.data,s=i.cityInfo,c=i.selcity,u=i.selspec,d=i.specid,l=i.inquiryContinue,p=i.selectDealerIds,h=i.similarCar,!l){a.next=5;break}return e.setData({checkIcsEnd:!1},(function(){e.isNeedCheckPhone(),e.data.inquiryContinue=!1})),a.abrupt("return");case 5:if(!u){a.next=9;break}return u.specid!==d&&e.getSpecInfoBySpecId(u.specid),e.data.selspec=null,a.abrupt("return");case 9:if(!c){a.next=14;break}parseInt(c.cityid)!==parseInt(s.cityId)?e.setData({cityInfo:{cityId:parseInt(c.id),cityName:c.name}},(function(){e.getSpecInfoBySpecId(d),e.getOrderCityFn()})):e.getOrderCityFn(),e.data.selcity=null,a.next=19;break;case 14:if(!s||!s.cityId){a.next=19;break}return a.next=17,o.default.getArea();case 17:f=a.sent,parseInt(s.cityId)!==parseInt(f.cityid)&&(e.getSpecInfoBySpecId(d),e.getOrderCityFn());case 19:p&&"object"===r(p)&&p.length>0&&(y={},"checked"===e.data.selectType?y={dealerIds:p}:(g=h.map((function(e){var t=p.find((function(t){return t.specid===e.specid}));return t&&(e.dealerid=t.dealerid),e})),y={similarCar:g}),e.setData(t(t({},y),{},{selectDealerIds:[]})),e.data.selectDealerIds=[]),m=e.data,k=m.pageWaitForLogin,v=m.pageWaitForLoginName,k&&"final-price"===v&&(e.data.pageWaitForLogin=!1,e.data.pageWaitForLoginName="",e.getDefaultData());case 22:case"end":return a.stop()}}),n)})))()},onHide:function(){try{getApp().ah_stat().pvEnd("chachengjiaojia_pv","查成交价页面")}catch(e){console.error(e)}},onUnload:function(){try{getApp().ah_stat().pvEnd("chachengjiaojia_pv","查成交价页面")}catch(e){console.error(e)}},onShareTimeline:function(){var e=this.data.cardObj,t=e.whiteimg,r=e.seriesid,a=e.specid,n=e.linkid;return{imageUrl:t,title:"汽车之家-告诉你一个秘密，车主成交底价就在这里",query:d.default.setQueryParam({seriesid:r,specid:a,linkid:n}).replace("?","")}},onShareAppMessage:function(){var e=this.data,t=e.cardObj,r=t.whiteimg,a=t.specid,n=t.linkid,i=e.seriesid;return{title:"汽车之家",imageUrl:r,path:"/package2/pages/minimumPrice/index?seresid=".concat(i,"&specid=").concat(a,"&linkid=").concat(n)}},selectSpec:(0,s.default)((function(){var e=this.data,t=e.seriesid,r=e.specid,a=e.cityInfo;wx.navigateTo({url:"/view/selectSpec/index?seriesid=".concat(t,"&specid=").concat(r,"&cityid=").concat(a.cityId)})})),selectCity:(0,s.default)((function(){wx.navigateTo({url:"/view/city/index"})})),cinSubmitInfo:function(t){var r=this,a=t.currentTarget.dataset.value,n=t.detail.value,i=n.includes("*")?this.data.submitPhone.toString().substring(0,n.length):n.trim();this.setData(e({},a,i)),"submitPhone"===a&&((0,h.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:m(n.trim())},(function(){11===i.length&&(r.isNeedCheckPhone(),r.getOrderCityFn())})))},focusClick:function(e){"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){"submitPhone"===e.currentTarget.dataset.value&&11===e.detail.value.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},clearSubmitInfo:function(t){var r=t.currentTarget.dataset.value;this.setData(e({},r,"")),"submitPhone"===r&&((0,h.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:"",isShowPhone:!0}))},loginClick:(0,s.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:3}),l.default.appLogin({callFrom:"final-price",statArgv:{source:3}})}),300),loginSuccessClick:function(){this.getDefaultData()},getCodeTap:(0,s.default)((function(){var e=this.data.submitPhone,t=d.default.regExpPhone(e);t?g(t):(0,h.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e})}),300),submitClick:(0,s.default)(n(a().mark((function e(){var r,n,i,s,o,u,p,f,y,m,k,v,x,I,b,w,C,S=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,n=r.isCodeBoxShow,i=r.isReadPolicyChecked,s=r.linkid,o=r.seriesid,u=r.specid,p=r.cityInfo.cityId,f=r.submitName,y=r.submitPhone,m=r.submitCode,k=r.keyExt1,v=r.checkIcsEnd,x=r.similarCar,v){e.next=4;break}return console.warn("风控未结束！！！"),e.abrupt("return");case 4:if(getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:o,specid:u,linkid:s}),!(I=d.default.regExpPhone(y))){e.next=9;break}return g(I),e.abrupt("return");case 9:if(i){e.next=12;break}return getApp().privacyPopup((function(){S.setData({isReadPolicyChecked:!0},(function(){S.submitClick()}))})),e.abrupt("return");case 12:if(!n){e.next=28;break}if(m){e.next=16;break}return g("请先输入验证码"),e.abrupt("return");case 16:return e.prev=16,e.next=19,(0,h.smsValidateCodeV2)(y,m);case 19:if(e.sent){e.next=23;break}return g("验证码不正确"),e.abrupt("return");case 23:e.next=28;break;case 25:e.prev=25,e.t0=e.catch(16),console.error(e.t0);case 28:b=[],0!==x.length&&x.map((function(e){e.checked&&b.push({seriesid:e.seriesid,dealerid:e.dealerid,specid:e.specid})})),c.default.put(c.default.InquName,f,-1),c.default.put(c.default.InquPhone,y,-1),w={seriesid:o,specid:u,cityid:p,linkid:s,keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),userName:f,phoneNum:d.default.encode64(y),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:l.default.getUser()?l.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0,keyExt1:k},b.length&&(w.dealspecs=JSON.stringify(b));try{["xs_wxapp_9999999999_CXDBXJAN_0000_S7Cptibh","xs_wxapp_9999999999_CXZHPXXJAN_0000_YqYnmVYs","xs_wxapp_9999999999_CXZHPXXJAN_0000_YqYnmVYs"].includes(w.linkid)&&(w.keyext=getApp().inquiryKeyExt7(t(t({},JSON.parse(w.keyext)),{},{auto_open_from:"autohome_spec"}))),["xs_wxapp_9999999999_WXXCXZHSSJGYCXKPXJAN_0000_SL2VlVCg","xs_wxapp_9999999999_CXTPJHYCCJJ_0000_NnhOoIqh"].includes(w.linkid)&&(w.keyext=getApp().inquiryKeyExt7(t(t({},JSON.parse(w.keyext)),{},{auto_open_from:"autohome_series"}))),["xs_wxapp_9999999999_WZXQYXDJ_0000_2nVCib0Z"].includes(w.linkid)&&(w.keyext=getApp().inquiryKeyExt7(t(t({},JSON.parse(w.keyext)),{},{auto_open_from:"autohome_news_detail"})))}catch(e){}(C=getApp().inquiryPhoneEncrypted(y))&&(w.mobilePhoneEncrypted=C),this.submitFunc(w,y);case 38:case"end":return e.stop()}}),e,this,[[16,25]])}))),300),submitFunc:function(e){var t=this;return n(a().mark((function r(){var n,s,o,u,l,h,f;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=t.data,s=n.seriesid,o=n.specid,u=n.cityInfo,l=n.dealerIds,r.prev=1,l.length&&(e.dealerId=l.join(",")),r.next=5,i.default.selinquiryBySpecId({data:e});case 5:if(!(h=r.sent).returncode){r.next=8;break}throw h;case 8:if((0,p.completeTaskClick)(t,5),!(0===h.returncode&&h.result.indexOf("pushId")>0&&l.length)){r.next=12;break}return r.next=12,t.submitNewCarInquiryDealer(l);case 12:r.next=17;break;case 14:r.prev=14,r.t0=r.catch(1),console.error("线索上报",r.t0);case 17:return r.prev=17,t.resetIcs(),c.default.put(c.default.LatelyInquirySeriesId,s,-1),f=d.default.setQueryParam({seriesid:s,specid:o,cityinfo:u?JSON.stringify(u):null}),wx.navigateTo({url:"/package2/pages/lookMinimumPrice/index".concat(f)}),r.finish(17);case 23:case"end":return r.stop()}}),r,null,[[1,14,17,23]])})))()},submitNewCarInquiryDealer:function(e){var t=this;return n(a().mark((function r(){var n,s;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=t.data.specid,s={data:{specId:n,dealerIds:e.join(","),openId:getApp().globalData.openid}},r.prev=2,r.next=5,i.default.newCarInquiryDealer(s);case 5:r.next=10;break;case 7:r.prev=7,r.t0=r.catch(2),console.log(r.t0);case 10:case"end":return r.stop()}}),r,null,[[2,7]])})))()},checkSwitchTap:(0,s.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),yinsiTap:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})},shengmingTap:function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})},getDefaultData:function(){var e=this;return n(a().mark((function t(){var r,n,i,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,o.default.getArea();case 3:r=t.sent,e.setData({cityInfo:{cityId:r.cityid,cityName:r.cityname}}),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),console.error(t.t0);case 10:return t.prev=10,t.next=13,c.default.get(c.default.USERINFOKEY);case 13:n=t.sent,e.setData({submitName:n.nickname}),t.next=21;break;case 17:t.prev=17,t.t1=t.catch(10),e.setData({submitName:"客户"}),console.error(t.t1);case 21:return t.prev=21,t.next=24,c.default.get(c.default.InquPhone);case 24:i=t.sent,e.setData({submitPhone:i,hiddenPhone:m(i),isShowPhone:!1,noPhoneInitStatus:!1,checkIcsEnd:!1,submitCode:""},(function(){e.isNeedCheckPhone()})),t.next=41;break;case 28:return t.prev=28,t.t2=t.catch(21),t.prev=30,t.next=33,c.default.get(c.default.USERPHONE);case 33:s=t.sent,e.setData({submitPhone:s,hiddenPhone:m(s),isShowPhone:!1,noPhoneInitStatus:!1,checkIcsEnd:!1},(function(){e.isNeedCheckPhone()})),t.next=41;break;case 37:t.prev=37,t.t3=t.catch(30),e.setData({isShowPhone:!0,noPhoneInitStatus:!0}),getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:3});case 41:return t.next=43,e.getOrderCityFn();case 43:case"end":return t.stop()}}),t,null,[[0,7],[10,17],[21,28],[30,37]])})))()},getOrderCityFn:function(){var e=this;return n(a().mark((function t(){var r,n,i,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.submitPhone,i=r.cityInfo.cityId,t.next=3,(0,f.onGetOrderCity)({submitPhone:n,cityid:i});case 3:if(s=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityInfo:{cityId:s.cityid,cityName:s.cityname}},(function(){e.getSimilarCarData(),e.getInquiryDealers(),i!=s.cityid&&e.getBaseData()}));case 7:case"end":return t.stop()}}),t)})))()},getBaseData:function(){var e=this.data,t=e.seriesid,r=e.specid;r?this.getSpecInfoBySpecId(r):t&&this.getHotSpecBySeriesId(t)},getHotSpecBySeriesId:function(e){var t=this;return n(a().mark((function r(){var n;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,i.default.getAttentionBySeries({data:{seriesId:e}});case 3:if(0!==(n=r.sent).returncode){r.next=8;break}t.getSpecInfoBySpecId(n.result.id),r.next=9;break;case 8:throw n;case 9:r.next=14;break;case 11:r.prev=11,r.t0=r.catch(0),console.error(r.t0);case 14:case"end":return r.stop()}}),r,null,[[0,11]])})))()},getSpecInfoBySpecId:function(){var e=arguments,t=this;return n(a().mark((function r(){var n,s,c,o,u,d,l,p,h,f;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:0,r.prev=1,s=t.data.cityInfo,n||t.data.specid){r.next=5;break}return r.abrupt("return");case 5:return r.next=7,i.default.getSpecInfoquick({data:{specId:n||t.data.specid,cityid:s.cityId}});case 7:if(!(c=r.sent).returncode){r.next=10;break}throw c;case 10:o=c.result,u=o.seriesid,d=o.series,l=o.specid,p=o.specname,h=o.whiteimg,f=o.spceprice,t.setData({seriesid:u,specid:l,specInfo:{seriesId:u,seriesName:d,specId:l,specName:p,specImage:h,specPrice:"暂无报价"===f?"":f.replace("万","")}},(function(){t.getFinalPrice(),t.getCarPrices()})),r.next=17;break;case 14:r.prev=14,r.t0=r.catch(1),console.error("获取车型信息",r.t0);case 17:case"end":return r.stop()}}),r,null,[[1,14]])})))()},getFinalPrice:function(){var e=this;return n(a().mark((function t(){var r,n,s,c,o,u,d,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.cityInfo.cityId,s=r.seriesid,c=r.specid,o="",t.prev=2,t.next=5,i.default.getCitySpec({data:{cityId:n||110100,specIds:c}});case 5:if(0===(u=t.sent).returncode&&u.result.list&&u.result.list.length){t.next=8;break}throw u;case 8:o=u.result.list[0].lastMonthDealPriceFormat.replace("万",""),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(2),console.error(t.t0);case 14:if(o){t.next=29;break}return t.prev=15,t.next=18,i.default.getClubSeriesInfo({data:{seriesId:s,cityId:n,bbsId:s}});case 18:if(!(d=t.sent).returncode&&d.result.dealerInfo){t.next=21;break}throw d;case 21:l=d.result.dealerInfo,o=l.lastMonthDealPriceFormat.replace("万起",""),console.log(l),t.next=29;break;case 26:t.prev=26,t.t1=t.catch(15),console.error(t.t1);case 29:e.setData({lastMonthDealPriceFormat:o});case 30:case"end":return t.stop()}}),t,null,[[2,11],[15,26]])})))()},getCarPrices:function(){var e=this;return n(a().mark((function t(){var r,n,s,c,o;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.cityInfo.cityId,s=r.specid,t.prev=1,t.next=4,i.default.GetJiageListBySpec({data:{cityid:n,specid:s,pageindex:1}});case 4:if(!(c=t.sent).returncode&&c.result.specid){t.next=7;break}throw c;case 7:(o=c.result.list).length&&((0,u.default)().diff((0,u.default)(o[0].CreateTime),"day")<30?e.setData({ownerPrice:{buyTime:(0,u.default)(o[0].shoppingtime).format("MM/DD"),buyPrice:(o[0].nakedPrice/1e4).toFixed(2)}}):e.setData({ownerPrice:null})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(1),console.error(t.t0);case 14:case"end":return t.stop()}}),t,null,[[1,11]])})))()},getInquiryDealers:function(){var e=this;return n(a().mark((function t(){var r,n,s,c,o,u,d,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.dealerIds=[],e.setData({dealerIds:[]}),"",r=e.data,n=r.seriesid,s=r.specid,c=r.cityInfo.cityId,t.prev=4,o={data:{seriesIds:n,specIds:s,cityId:c,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=8,i.default.getDealerListFromCluePlatform(o);case 8:if(1!==(u=t.sent).status||!u.data||!u.data.dealerList){t.next=15;break}if(0!==(d=u.data.dealerList).length){t.next=13;break}throw u;case 13:l=d.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealerIds:l});case 15:t.next=21;break;case 17:t.prev=17,t.t0=t.catch(4),e.setData({dealerIds:[]}),console.error(t.t0);case 21:case"end":return t.stop()}}),t,null,[[4,17]])})))()},saveSelectCar:(0,s.default)((function(e){var t=e.detail,r=t.filter((function(e){return e.checked})).length;this.setData({similarCar:t,similarCarNum:r})}),200),selectDealer:(0,s.default)((function(e){var r=this.data,a=r.seriesid,n=r.specid,i=r.cityInfo,s=r.dealerIds,c=r.similarCar,o=e.currentTarget.dataset.type;this.data.selectType=o;var u=c.filter((function(e){return e.checked})).length;if(("checked"!==o||s.length)&&("radio"!==o||u)){var l={seriesid:a,specid:n,cityid:i.cityId};if("checked"===o)l=t(t({},l),{},{dealerIds:s.join(",")});else{var p=c.filter((function(e){return e.checked})).map((function(e){return{SeriesName:e.seriesname,SpecId:e.specid,SeriesId:e.seriesid,DealerId:e.dealerid}}));l=t(t({},l),{},{seriesInfo:JSON.stringify(p)})}wx.navigateTo({url:"/publicPackage/pages/selectDealer/index?".concat(d.default.queryString(l))})}}),200),getSimilarSelect:function(){return n(a().mark((function e(){var t,r;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=1,e.prev=1,e.next=4,i.default.getOpenConfig({data:{key:"car_select"}});case 4:if(r=e.sent,console.log(r,"---result"),0===r.returncode){e.next=8;break}throw r;case 8:t=r.result||1,e.next=14;break;case 11:e.prev=11,e.t0=e.catch(1),console.error(e.t0);case 14:return e.abrupt("return",t);case 15:case"end":return e.stop()}}),e,null,[[1,11]])})))()},getSimilarCarData:function(){var e=this;return n(a().mark((function t(){var r,n,s,c,o;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.cityInfo.cityId,s=r.seriesid,t.next=3,e.getSimilarSelect();case 3:return c=t.sent,t.prev=4,t.next=7,i.default.getSimilarCarSeriesDealer({data:{cityid:n,seriesid:s}});case 7:if(!(o=t.sent).returncode){t.next=10;break}throw o;case 10:o.result.map((function(e,t){e.checked=t<c})),e.setData({similarCar:o.result,similarCarNum:0}),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(4),e.setData({similarCar:[],similarCarNum:0}),console.log(t.t0);case 18:case"end":return t.stop()}}),t,null,[[4,14]])})))()},getSwitchDefaultStatus:function(){var e=this;return n(a().mark((function t(){var r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return t.prev=3,t.next=6,(0,h.getPrivacyConfig)(e.data.seriesid||0);case 6:r=t.sent,e.setData({isReadPolicyChecked:r}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),console.error(t.t0);case 13:case"end":return t.stop()}}),t,null,[[3,10]])})))()},isNeedCheckPhone:function(){var e=this;return n(a().mark((function t(){var r,n,i,s,c,o,u;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.seriesid,i=r.specid,s=r.cityInfo,c=r.submitName,o=r.submitPhone,t.prev=1,t.next=4,(0,h.smsIcsCode)({source:"smallapp",memberId:l.default.getUser()?l.default.getUser().userid:0,seriesList:"".concat(n),specList:"".concat(i),userName:c,phone:o,cid:s.cityId});case 4:u=t.sent,e.setData({isCodeBoxShow:u,checkIcsEnd:!0}),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(1),console.error("校验",t.t0),e.setData({isCodeBoxShow:!0,checkIcsEnd:!0});case 12:case"end":return t.stop()}}),t,null,[[1,8]])})))()},resetIcs:function(){this.setData({submitCode:"",checkIcsEnd:!1}),this.isNeedCheckPhone(),(0,h.clearCountDown)(this)}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/minimumPrice/index.js'});require("package2/pages/minimumPrice/index.js");$gwx6_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_26 || [];
function gz$gwx6_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'forwardInfo']],[3,'extInfo']])
Z([3,'xcss'])
Z(z[0])
Z([3,'newcar-cnt'])
Z([1,true])
Z(z[4])
Z([3,'新车上市'])
Z([3,'index'])
Z([[7],[3,'switchs']])
Z([3,''])
Z([3,'selectedDate'])
Z([a,[3,'newcar-cnt__switch__item '],[[2,'?:'],[[2,'=='],[[7],[3,'current']],[[7],[3,'index']]],[1,'newcar-cnt__switch__item--active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'month']])
Z([3,'newcar-cnt__switch__item__cont'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'month']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'month']],[1,0]])
Z([3,'newcar-cnt__switch__item__cont__month'])
Z([[2,'=='],[[7],[3,'current']],[[7],[3,'index']]])
Z([[2,'!='],[[7],[3,'current']],[[7],[3,'index']]])
Z([[7],[3,'carss']])
Z(z[7])
Z([[7],[3,'item']])
Z([[2,'!='],[[7],[3,'current']],[1,0]])
Z([[7],[3,'emptyShow']])
Z([[6],[[7],[3,'carss']],[3,'length']])
Z([3,'6'])
Z([3,'900'])
Z([3,'appInquiry'])
Z([3,'wx_official_i,wx_channels_d'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_26=true;
var x=['./package2/pages/newCarListing/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_26_1()
var c5G=_v()
_(r,c5G)
if(_oz(z,0,e,s,gg)){c5G.wxVkey=1
var l7G=_mz(z,'interactive-forward',['bizType',1,'extInfo',1],[],e,s,gg)
_(c5G,l7G)
}
var a8G=_n('view')
_rz(z,a8G,'class',3,e,s,gg)
var e0G=_mz(z,'app-navigation',['back',4,'home',1,'title',2],[],e,s,gg)
_(a8G,e0G)
var bAH=_v()
_(a8G,bAH)
var oBH=function(oDH,xCH,fEH,gg){
var hGH=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-month',3],[],oDH,xCH,gg)
var oHH=_n('view')
_rz(z,oHH,'class',14,oDH,xCH,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,15,oDH,xCH,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(oHH,oJH)
if(_oz(z,16,oDH,xCH,gg)){oJH.wxVkey=1
var lKH=_n('view')
_rz(z,lKH,'class',17,oDH,xCH,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,18,oDH,xCH,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,19,oDH,xCH,gg)){tMH.wxVkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
_(oJH,lKH)
}
cIH.wxXCkey=1
oJH.wxXCkey=1
_(hGH,oHH)
_(fEH,hGH)
return fEH
}
bAH.wxXCkey=2
_2z(z,8,oBH,e,s,gg,bAH,'item','index','')
var eNH=_v()
_(a8G,eNH)
var bOH=function(xQH,oPH,oRH,gg){
var cTH=_mz(z,'card',['cardObj',22,'isOne',1],[],xQH,oPH,gg)
_(oRH,cTH)
return oRH
}
eNH.wxXCkey=4
_2z(z,20,bOH,e,s,gg,eNH,'item','index','index')
var t9G=_v()
_(a8G,t9G)
if(_oz(z,24,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(r,a8G)
var o6G=_v()
_(r,o6G)
if(_oz(z,25,e,s,gg)){o6G.wxVkey=1
var hUH=_n('app-guide-addrule')
_(o6G,hUH)
var oVH=_mz(z,'activity-open-float',['taskType',26,'zIndex',1],[],e,s,gg)
_(o6G,oVH)
var cWH=_n('app-inquiry')
_rz(z,cWH,'id',28,e,s,gg)
_(o6G,cWH)
var oXH=_n('app-inquiry-popup')
_rz(z,oXH,'sceneNames',29,e,s,gg)
_(o6G,oXH)
}
var lYH=_n('app-privacy-setting')
_rz(z,lYH,'id',30,e,s,gg)
_(r,lYH)
c5G.wxXCkey=1
c5G.wxXCkey=3
o6G.wxXCkey=1
o6G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/newCarListing/index.wxml'] = [$gwx6_XC_26, './package2/pages/newCarListing/index.wxml'];else __wxAppCode__['package2/pages/newCarListing/index.wxml'] = $gwx6_XC_26( './package2/pages/newCarListing/index.wxml' );
	;__wxRoute = "package2/pages/newCarListing/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/newCarListing/index.js";define("package2/pages/newCarListing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../requests/request"),i=require("../../../utils/util.js"),s="",n="https://z.autoimg.cn/miniprogram_service/wxapp/share/app/0412newCarShare.jpeg";Page({data:{img:"http://m1.autoimg.cn/cardfs/product/g27/M06/9A/4B/280x210_0_q30_autohomecar__wKgHHls5fLWAN50cAAGGfzqJZU8251.jpg",switchs:[{year:"即将上市",month:0,checked:!1}],current:1,card:{img:"http://m1.autoimg.cn/cardfs/product/g27/M06/9A/4B/280x210_0_q30_autohomecar__wKgHHls5fLWAN50cAAGGfzqJZU8251.jpg",specid:1,date:"5-11",specname:"帕萨特",price:"12.00-18.00万",type:"车待换系"},carss:[],newbrandlist:[],brandList:[],navigationBarHeight:getApp().globalData.navigationBarHeight,sceneNames:"",forwardInfo:{imageUrlResult:n}},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_newcar_list_pv");var a=function(){for(var t=[],e=new Date,a=e.getFullYear(),i=e.getMonth()+1,s=0,n=0,r=0,c=0;c<=5;c++){var o=i,h={year:a,month:o};if(0==c){var p=a;r=p+"-"+(o<10?"0"+o:o),12==o?(p+=1,o=1):o+=1,n=p+"-"+(o=o<10?"0"+o:o)+"-01"}else 5==c&&(s=a+"-"+(o=o<10?"0"+o:o)+"-01");i-1!=0||(i=13,a-=1),i--,t.push(h)}return t[0].checked=!0,{switchs:t,starttime:s,endtime:n,seltime:r}}();this.data.seltime=a.seltime,this.GetNewBrands(),this.GetNewBrandsByTime(a.starttime,a.endtime),this.setData({switchs:[].concat(e(this.data.switchs),e(a.switchs))})},GetNewBrands:function(){var t=this;a.GetNewBrands({data:{}}).then((function(e){if(0==e.returncode){var a=0,i=e.result.newbrandlist;i.forEach((function(t){t.serieslist.forEach((function(t){var e="暂无报价";try{t.minprice&&"暂无报价"!=t.minprice&&(e="".concat((t.minprice/1e4).toFixed(2),"-").concat((t.maxprice/1e4).toFixed(2),"万"))}catch(t){}t.price=e,t.position=a,a+=1}))})),t.data.newbrandlist=i}})).catch((function(t){i.error(t),wx.showToast({title:"加载失败"})}))},GetNewBrandsByTime:function(t,e){var s=this,n={data:{starttime:t,endtime:e}};a.GetNewBrandsByTime(n).then((function(t){console.log(t),0==t.returncode&&(s.data.brandList=t.result,s.handleData())})).catch((function(t){i.error(t),wx.showToast({title:"加载失败"})}))},onShow:function(){this.pvBegin("autowx_newcar_yishangshi_1_pv")},pvBegin:function(t){s=t,getApp().ah_stat().pvBegin(s)},pvEnd:function(){getApp().ah_stat().pvEnd(s)},onHide:function(){this.pvEnd()},onUnload:function(){this.pvEnd()},onShareTimeline:function(){var t=this.data.forwardInfo;return{title:t.title?t.title:"新车上市-本月全新车型已上市，快来看看有你心仪的车吗",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/timeline/0412newCarTimelineShare.jpeg",path:"/package2/pages/newCarListing/index"}},onShareAppMessage:function(){var t=this.data.forwardInfo,e=(getApp().globalIsPc(),t.title?t.title:"新车上市-本月全新车型已上市，快来看看有你心仪的车吗");return getApp().globalShareAction({title:e,imageUrl:n,path:"/package2/pages/newCarListing/index"})},selectedDate:function(t){var a=this,i=this.data.current,s=t.currentTarget.dataset,n=s.index;s.month;if(i!=n){var r=this.data.switchs,c=r[n].year,o=r[n].month;this.pvEnd(),this.setData({seltime:c+"-"+(o<10?"0"+o:o),current:n}),0==n?this.pvBegin("autowx_newcar_jijiangshangshi_pv"):this.pvBegin("autowx_newcar_yishangshi_".concat(n,"_pv")),0==n?this.setData({emptyShow:0==this.data.newbrandlist.length,carss:e(this.data.newbrandlist)},(function(){a.setShareData({switchs:a.data.switchs.map((function(t,e){return t.checked=!1,0==e&&(t.checked=!0),t})),carss:a.data.newbrandlist.length>0?a.data.newbrandlist[0].serieslist[0]:{}})})):this.handleData(),wx.pageScrollTo({scrollTop:0,duration:0})}},handleData:function(){var e=this,a=this.data.brandList,i=[],s=0;a.map((function(a){if(a.serieslist)try{e.data.seltime==a.serieslist[0].ontime.substring(0,7)&&(a.serieslist=a.serieslist.map((function(e){var a="暂无报价";e.minprice&&"暂无报价"!=e.minprice&&(a="".concat((e.minprice/1e4).toFixed(2),"-").concat((e.maxprice/1e4).toFixed(2),"万"));var i=s;return s+=1,t(t({},e),{},{price:a,position:i})})),i.push(a))}catch(t){}})),this.setData({emptyShow:0==i.length,carss:i},(function(){e.setShareData({switchs:e.data.switchs.map((function(t,a){return t.checked=!1,a==e.data.current&&(t.checked=!0),t})),carss:i.length>0?i[0].serieslist[0]:{}})}))},setShareData:function(t){var e=this.data.forwardInfo;e.title="新车上市-本月全新车型已上市，快来看看有你心仪的车吗",e.imageUrlResult=n,e.extInfo||(e.extInfo={}),t.switchs&&(this.data.current>5&&(t.switchs[5]=t.switchs[this.data.current]),e.extInfo.switchs=t.switchs.filter((function(t,e){return e<=5}))),t.carss.pngurl=t.carss.pngurl?t.carss.pngurl:t.carss.serieswhitelogo,t.carss&&(e.extInfo.carss={tagname:t.carss.tagname||"新加车型",seriesname:t.carss.seriesname||"本月新车",price:t.carss.price||"9.99-13.79万",pngurl:t.carss.pngurl||"https://z.autoimg.cn/miniprogram_service/wxapp/share/common/xcss_car_def.jpg"}),this.setData({forwardInfo:e})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/newCarListing/index.js'});require("package2/pages/newCarListing/index.js");$gwx6_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_27 || [];
function gz$gwx6_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navigationHidden']])
Z([3,'汽车之家'])
Z([3,'activityOpenFloat'])
Z([1,true])
Z([3,'9'])
Z([3,'appInquiry'])
Z([3,'userInfoClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_27=true;
var x=['./package2/pages/price/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_27_1()
var t1H=_mz(z,'app-navigation',['back',-1,'home',-1,'navigationHidden',0,'title',1],[],e,s,gg)
_(r,t1H)
var e2H=_mz(z,'activity-open-float',['id',2,'isFixed',1,'taskType',2],[],e,s,gg)
_(r,e2H)
var b3H=_n('app-inquiry')
_rz(z,b3H,'id',5,e,s,gg)
_(r,b3H)
var o4H=_n('app-guide-addrule')
_(r,o4H)
var x5H=_mz(z,'app-user-login',['bind:userinfo',6,'id',1],[],e,s,gg)
_(r,x5H)
var o6H=_n('app-privacy-setting')
_rz(z,o6H,'id',8,e,s,gg)
_(r,o6H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/price/detail.wxml'] = [$gwx6_XC_27, './package2/pages/price/detail.wxml'];else __wxAppCode__['package2/pages/price/detail.wxml'] = $gwx6_XC_27( './package2/pages/price/detail.wxml' );
	;__wxRoute = "package2/pages/price/detail";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/price/detail.js";define("package2/pages/price/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../requests/request"),i=require("../../../utils/util.js"),a=[{into:"A",list:[{id:34e4,name:"安徽",list:[{id:340100,name:"合肥"},{id:340200,name:"芜湖"},{id:340300,name:"蚌埠"},{id:340400,name:"淮南"},{id:340500,name:"马鞍山"},{id:340600,name:"淮北"},{id:340700,name:"铜陵"},{id:340800,name:"安庆"},{id:341e3,name:"黄山"},{id:341100,name:"滁州"},{id:341200,name:"阜阳"},{id:341300,name:"宿州"},{id:341500,name:"六安"},{id:341600,name:"亳州"},{id:341700,name:"池州"},{id:341800,name:"宣城"}]}]},{into:"B",list:[{id:11e4,name:"北京",list:[{id:110100,name:"北京"}]}]},{into:"C",list:[{id:5e5,name:"重庆",list:[{id:500100,name:"重庆"}]}]},{into:"F",list:[{id:35e4,name:"福建",list:[{id:350100,name:"福州"},{id:350200,name:"厦门"},{id:350300,name:"莆田"},{id:350400,name:"三明"},{id:350500,name:"泉州"},{id:350600,name:"漳州"},{id:350700,name:"南平"},{id:350800,name:"龙岩"},{id:350900,name:"宁德"}]}]},{into:"G",list:[{id:44e4,name:"广东",list:[{id:440100,name:"广州"},{id:440200,name:"韶关"},{id:440300,name:"深圳"},{id:440400,name:"珠海"},{id:440500,name:"汕头"},{id:440600,name:"佛山"},{id:440700,name:"江门"},{id:440800,name:"湛江"},{id:440900,name:"茂名"},{id:441200,name:"肇庆"},{id:441300,name:"惠州"},{id:441400,name:"梅州"},{id:441500,name:"汕尾"},{id:441600,name:"河源"},{id:441700,name:"阳江"},{id:441800,name:"清远"},{id:441900,name:"东莞"},{id:442e3,name:"中山"},{id:445100,name:"潮州"},{id:445200,name:"揭阳"},{id:445300,name:"云浮"}]},{id:45e4,name:"广西",list:[{id:450100,name:"南宁"},{id:450200,name:"柳州"},{id:450300,name:"桂林"},{id:450400,name:"梧州"},{id:450500,name:"北海"},{id:450600,name:"防城港"},{id:450700,name:"钦州"},{id:450800,name:"贵港"},{id:450900,name:"玉林"},{id:451e3,name:"百色"},{id:451100,name:"贺州"},{id:451200,name:"河池"},{id:451300,name:"来宾"},{id:451400,name:"崇左"}]},{id:52e4,name:"贵州",list:[{id:520100,name:"贵阳"},{id:520200,name:"六盘水"},{id:520300,name:"遵义"},{id:520400,name:"安顺"},{id:522300,name:"黔西南"},{id:522600,name:"黔东南"},{id:522700,name:"黔南"}]},{id:62e4,name:"甘肃",list:[{id:620100,name:"兰州"},{id:620200,name:"嘉峪关"},{id:620300,name:"金昌"},{id:620400,name:"白银"},{id:620500,name:"天水"},{id:620600,name:"武威"},{id:620700,name:"张掖"},{id:620800,name:"平凉"},{id:620900,name:"酒泉"},{id:621e3,name:"庆阳"},{id:621100,name:"定西"},{id:621200,name:"陇南"},{id:622900,name:"临夏"}]}]},{into:"H",list:[{id:46e4,name:"海南",list:[{id:460100,name:"海口"},{id:460200,name:"三亚"}]},{id:41e4,name:"河南",list:[{id:410100,name:"郑州"},{id:410200,name:"开封"},{id:410300,name:"洛阳"},{id:410400,name:"平顶山"},{id:410500,name:"安阳"},{id:410600,name:"鹤壁"},{id:410700,name:"新乡"},{id:410800,name:"焦作"},{id:410900,name:"濮阳"},{id:411e3,name:"许昌"},{id:411100,name:"漯河"},{id:411200,name:"三门峡"},{id:411300,name:"南阳"},{id:411400,name:"商丘"},{id:411500,name:"信阳"},{id:411600,name:"周口"},{id:411700,name:"驻马店"}]},{id:42e4,name:"湖北",list:[{id:420100,name:"武汉"},{id:420200,name:"黄石"},{id:420300,name:"十堰"},{id:420500,name:"宜昌"},{id:420600,name:"襄阳"},{id:420700,name:"鄂州"},{id:420800,name:"荆门"},{id:420900,name:"孝感"},{id:421e3,name:"荆州"},{id:421100,name:"黄冈"},{id:421200,name:"咸宁"},{id:421300,name:"随州"},{id:422800,name:"恩施"}]},{id:43e4,name:"湖南",list:[{id:430100,name:"长沙"},{id:430200,name:"株洲"},{id:430300,name:"湘潭"},{id:430400,name:"衡阳"},{id:430500,name:"邵阳"},{id:430600,name:"岳阳"},{id:430700,name:"常德"},{id:430800,name:"张家界"},{id:430900,name:"益阳"},{id:431e3,name:"郴州"},{id:431100,name:"永州"},{id:431200,name:"怀化"},{id:431300,name:"娄底"},{id:433100,name:"湘西"}]},{id:13e4,name:"河北",list:[{id:130100,name:"石家庄"},{id:130200,name:"唐山"},{id:130300,name:"秦皇岛"},{id:130400,name:"邯郸"},{id:130500,name:"邢台"},{id:130600,name:"保定"},{id:130700,name:"张家口"},{id:130800,name:"承德"},{id:130900,name:"沧州"},{id:131e3,name:"廊坊"},{id:131100,name:"衡水"}]},{id:23e4,name:"黑龙江",list:[{id:230100,name:"哈尔滨"},{id:230200,name:"齐齐哈尔"},{id:230300,name:"鸡西"},{id:230400,name:"鹤岗"},{id:230500,name:"双鸭山"},{id:230600,name:"大庆"},{id:230700,name:"伊春"},{id:230800,name:"佳木斯"},{id:230900,name:"七台河"},{id:231e3,name:"牡丹江"},{id:231100,name:"黑河"},{id:231200,name:"绥化"},{id:232700,name:"大兴安岭"}]}]},{into:"J",list:[{id:32e4,name:"江苏",list:[{id:320100,name:"南京"},{id:320200,name:"无锡"},{id:320300,name:"徐州"},{id:320400,name:"常州"},{id:320500,name:"苏州"},{id:320600,name:"南通"},{id:320700,name:"连云港"},{id:320800,name:"淮安"},{id:320900,name:"盐城"},{id:321e3,name:"扬州"},{id:321100,name:"镇江"},{id:321200,name:"泰州"},{id:321300,name:"宿迁"}]},{id:36e4,name:"江西",list:[{id:360100,name:"南昌"},{id:360200,name:"景德镇"},{id:360300,name:"萍乡"},{id:360400,name:"九江"},{id:360500,name:"新余"},{id:360600,name:"鹰潭"},{id:360700,name:"赣州"},{id:360800,name:"吉安"},{id:360900,name:"宜春"},{id:361e3,name:"抚州"},{id:361100,name:"上饶"}]},{id:22e4,name:"吉林",list:[{id:220100,name:"长春"},{id:220200,name:"吉林"},{id:220300,name:"四平"},{id:220400,name:"辽源"},{id:220500,name:"通化"},{id:220600,name:"白山"},{id:220700,name:"松原"},{id:220800,name:"白城"},{id:222400,name:"延边"}]}]},{into:"L",list:[{id:21e4,name:"辽宁",list:[{id:210100,name:"沈阳"},{id:210200,name:"大连"},{id:210300,name:"鞍山"},{id:210400,name:"抚顺"},{id:210500,name:"本溪"},{id:210600,name:"丹东"},{id:210700,name:"锦州"},{id:210800,name:"营口"},{id:210900,name:"阜新"},{id:211e3,name:"辽阳"},{id:211100,name:"盘锦"},{id:211200,name:"铁岭"},{id:211300,name:"朝阳"},{id:211400,name:"葫芦岛"}]}]},{into:"N",list:[{id:64e4,name:"宁夏",list:[{id:640100,name:"银川"},{id:640200,name:"石嘴山"},{id:640300,name:"吴忠"},{id:640400,name:"固原"}]},{id:15e4,name:"内蒙古",list:[{id:150100,name:"呼和浩特"},{id:150200,name:"包头"},{id:150300,name:"乌海"},{id:150400,name:"赤峰"},{id:150500,name:"通辽"},{id:150600,name:"鄂尔多斯"},{id:150700,name:"呼伦贝尔"},{id:150800,name:"巴彦淖尔"},{id:150900,name:"乌兰察布"},{id:152200,name:"兴安盟"},{id:152500,name:"锡林郭勒盟"}]}]},{into:"Q",list:[{id:63e4,name:"青海",list:[{id:630100,name:"西宁"},{id:632800,name:"海西"}]}]},{into:"S",list:[{id:61e4,name:"陕西",list:[{id:610100,name:"西安"},{id:610200,name:"铜川"},{id:610300,name:"宝鸡"},{id:610400,name:"咸阳"},{id:610500,name:"渭南"},{id:610600,name:"延安"},{id:610700,name:"汉中"},{id:610800,name:"榆林"},{id:610900,name:"安康"},{id:611e3,name:"商洛"}]},{id:51e4,name:"四川",list:[{id:510100,name:"成都"},{id:510300,name:"自贡"},{id:510400,name:"攀枝花"},{id:510500,name:"泸州"},{id:510600,name:"德阳"},{id:510700,name:"绵阳"},{id:510800,name:"广元"},{id:510900,name:"遂宁"},{id:511e3,name:"内江"},{id:511100,name:"乐山"},{id:511300,name:"南充"},{id:511400,name:"眉山"},{id:511500,name:"宜宾"},{id:511600,name:"广安"},{id:511700,name:"达州"},{id:511800,name:"雅安"},{id:511900,name:"巴中"},{id:512e3,name:"资阳"},{id:513400,name:"凉山"}]},{id:31e4,name:"上海",list:[{id:310100,name:"上海"}]},{id:14e4,name:"山西",list:[{id:140100,name:"太原"},{id:140200,name:"大同"},{id:140300,name:"阳泉"},{id:140400,name:"长治"},{id:140500,name:"晋城"},{id:140600,name:"朔州"},{id:140700,name:"晋中"},{id:140800,name:"运城"},{id:140900,name:"忻州"},{id:141e3,name:"临汾"},{id:141100,name:"吕梁"}]},{id:37e4,name:"山东",list:[{id:370100,name:"济南"},{id:370200,name:"青岛"},{id:370300,name:"淄博"},{id:370400,name:"枣庄"},{id:370500,name:"东营"},{id:370600,name:"烟台"},{id:370700,name:"潍坊"},{id:370800,name:"济宁"},{id:370900,name:"泰安"},{id:371e3,name:"威海"},{id:371100,name:"日照"},{id:371200,name:"莱芜"},{id:371300,name:"临沂"},{id:371400,name:"德州"},{id:371500,name:"聊城"},{id:371600,name:"滨州"},{id:371700,name:"菏泽"}]}]},{into:"T",list:[{id:12e4,name:"天津",list:[{id:120100,name:"天津"}]},{id:54e4,name:"西藏",list:[{id:540100,name:"拉萨"}]}]},{into:"X",list:[{id:65e4,name:"新疆",list:[{id:650100,name:"乌鲁木齐"},{id:650200,name:"克拉玛依"},{id:652300,name:"昌吉"},{id:652800,name:"巴音郭楞"},{id:652900,name:"阿克苏"},{id:653100,name:"喀什"},{id:653200,name:"和田"},{id:654e3,name:"伊犁"},{id:654300,name:"阿勒泰"}]}]},{into:"Y",list:[{id:53e4,name:"云南",list:[{id:530100,name:"昆明"},{id:530300,name:"曲靖"},{id:530400,name:"玉溪"},{id:530500,name:"保山"},{id:530600,name:"昭通"},{id:530700,name:"丽江"},{id:530800,name:"普洱"},{id:530900,name:"临沧"},{id:532300,name:"楚雄"},{id:532500,name:"红河"},{id:532600,name:"文山"},{id:532800,name:"西双版纳"},{id:532900,name:"大理"},{id:533100,name:"德宏"},{id:533300,name:"怒江"}]}]},{into:"Z",list:[{id:33e4,name:"浙江",list:[{id:330100,name:"杭州"},{id:330200,name:"宁波"},{id:330300,name:"温州"},{id:330400,name:"嘉兴"},{id:330500,name:"湖州"},{id:330600,name:"绍兴"},{id:330700,name:"金华"},{id:330800,name:"衢州"},{id:330900,name:"舟山"},{id:331e3,name:"台州"},{id:331100,name:"丽水"}]}]}],n={};Page({data:{isIphoneX:getApp().globalData.isIphoneX,articleEndTop:0,articleError:"",articleOver:!1,logo:""},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_owner_price_pv",e),a.forEach((function(e){(e.list||[]).forEach((function(e){n[e.id]=e.name,(e.list||[]).forEach((function(e){n[e.id]=e.name}))}))})),getApp().ah_stat().Event.stat("evt","show","autowx_selection_brand_series_ownerprice_liebiao_detali_show"),this.data.id=e.id,this.data.linkid=e.linkid||"xs_wxapp_9999999999_CZJGXQYXJ_0000_3gBxOOcy";try{this.data.overobj=e.overobj?JSON.parse(e.overobj):""}catch(e){}this.getData()},onShow:function(e){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{getApp().ah_stat().pvBegin("package2/pages/price/detail")}catch(e){}},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/price/detail",{seriesid:this.data.seriesid})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/price/detail",{seriesid:this.data.seriesid})}catch(e){}},getSeriesInfo:function(){var i=this;if(this.data.seriesid){var a={data:{seriesid:this.data.seriesid}};e.getSeriesInfoById(a).then((function(e){console.log(e),0==e.returncode&&i.setData({logo:e.result.logo})}))}},getData:function(){var a=this,d={data:{priceid:this.data.id}};e.GetJiageDeitle(d).then((function(e){if(0===e.returncode&&e.result){a.data.seriesid=e.result.seriesid,e.result.nakedprice=(e.result.nakedprice/1e4).toFixed(2),e.result.fullprice=(e.result.fullprice/1e4).toFixed(2);e.result.feellevel&&(e.result.feellevelValue={1:"好评",2:"中评",3:"差评"}[e.result.feellevel]),e.result.provinceid&&(e.result.province=n[e.result.provinceid]),e.result.cityid&&(e.result.city=n[e.result.cityid]),a.setData({title:e.result.seriesName,data:e.result},(function(){a.observerInquiry()})),setTimeout((function(){!function(e,i){if(!e.data.articleOver&&e.data.overobj)try{getApp().ah_stat().Event.stat("evt","click","recm_end_read_click",e.data.overobj),e.data.articleOver=!0}catch(e){}}(a)}),500),a.getSeriesInfo()}else a.setData({articleError:"该案例已被删除"})})).catch((function(e){i.error(e),wx.showToast({icon:"none",title:"加载失败"})}))},onShareTimeline:function(){var e=this.options;return{imageUrl:this.data.logo,title:"汽车之家-告诉你一个秘密，车主成交底价就在这里",query:i.setQueryParam(e).replace("?","")}},onShareAppMessage:function(e){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",path:"/package2/pages/price/detail?id=".concat(this.data.id)})},xunjiaTap:function(e){var i=e.currentTarget.dataset,a=i.seriesid,n=i.specid,d=i.specstate;if(20==d||30==d){var m=this.data.linkid;getApp().inquiry({seriesid:a,specid:n,linkid:m}),getApp().ah_stat().Event.stat("evt","click","autowx_selection_brand_series_ownerprice_liebiao_detali_price_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:m,seriesid:a,specid:n})}},observerInquiry:function(){var e=this.data,i=e.linkid,a=e.data,n=a.specstate,d=a.seriesid,m=a.specid;20!=n&&30!=n||getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:i,seriesid:d,specid:m})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/price/detail.js'});require("package2/pages/price/detail.js");$gwx6_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_28 || [];
function gz$gwx6_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'title']])
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneXcnt'],[1,'']]])
Z([[6],[[7],[3,'cpsInfo']],[3,'length']])
Z([[2,'!'],[[7],[3,'showEmpty']]])
Z(z[5])
Z([[7],[3,'showEmpty']])
Z([[6],[[7],[3,'series']],[3,'list']])
Z([3,'id'])
Z([3,'selectSeries'])
Z([a,[3,'series__item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'series_item_selected'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[7],[3,'autoOpenFrom']])
Z([1,false])
Z([3,'qb_channel_e'])
Z([1,9000])
Z([[2,'||'],[[7],[3,'cityid']],[1,0]])
Z([[7],[3,'cityname']])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_28=true;
var x=['./package2/pages/price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_28_1()
var h9H=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,h9H)
var o0H=_n('view')
_rz(z,o0H,'class',3,e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,4,e,s,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,5,e,s,gg)){oBI.wxVkey=1
}
var lCI=_v()
_(o0H,lCI)
if(_oz(z,6,e,s,gg)){lCI.wxVkey=1
}
var aDI=_v()
_(o0H,aDI)
if(_oz(z,7,e,s,gg)){aDI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
lCI.wxXCkey=1
aDI.wxXCkey=1
_(r,o0H)
var tEI=_v()
_(r,tEI)
var eFI=function(oHI,bGI,xII,gg){
var fKI=_mz(z,'view',['bindtap',10,'class',1,'data-id',2,'data-name',3,'data-price',4],[],oHI,bGI,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,15,oHI,bGI,gg)){cLI.wxVkey=1
}
cLI.wxXCkey=1
_(xII,fKI)
return xII
}
tEI.wxXCkey=2
_2z(z,8,eFI,e,s,gg,tEI,'item','index','id')
var c8H=_v()
_(r,c8H)
if(_oz(z,16,e,s,gg)){c8H.wxVkey=1
var hMI=_mz(z,'app-inquiry-popup',['safeArea',17,'sceneNames',1,'zIndex',2],[],e,s,gg)
_(c8H,hMI)
}
var oNI=_mz(z,'app-inquiry',['customSelSpec',-1,'cityId',20,'cityName',1,'id',2],[],e,s,gg)
_(r,oNI)
var cOI=_n('app-privacy-setting')
_rz(z,cOI,'id',23,e,s,gg)
_(r,cOI)
c8H.wxXCkey=1
c8H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/price/index.wxml'] = [$gwx6_XC_28, './package2/pages/price/index.wxml'];else __wxAppCode__['package2/pages/price/index.wxml'] = $gwx6_XC_28( './package2/pages/price/index.wxml' );
	;__wxRoute = "package2/pages/price/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/price/index.js";define("package2/pages/price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../requests/request"),n=require("../../../utils/util.js"),d=require("../../../service/location.js"),s=[{into:"A",list:[{id:34e4,name:"安徽",list:[{id:340100,name:"合肥"},{id:340200,name:"芜湖"},{id:340300,name:"蚌埠"},{id:340400,name:"淮南"},{id:340500,name:"马鞍山"},{id:340600,name:"淮北"},{id:340700,name:"铜陵"},{id:340800,name:"安庆"},{id:341e3,name:"黄山"},{id:341100,name:"滁州"},{id:341200,name:"阜阳"},{id:341300,name:"宿州"},{id:341500,name:"六安"},{id:341600,name:"亳州"},{id:341700,name:"池州"},{id:341800,name:"宣城"}]}]},{into:"B",list:[{id:11e4,name:"北京",list:[{id:110100,name:"北京"}]}]},{into:"C",list:[{id:5e5,name:"重庆",list:[{id:500100,name:"重庆"}]}]},{into:"F",list:[{id:35e4,name:"福建",list:[{id:350100,name:"福州"},{id:350200,name:"厦门"},{id:350300,name:"莆田"},{id:350400,name:"三明"},{id:350500,name:"泉州"},{id:350600,name:"漳州"},{id:350700,name:"南平"},{id:350800,name:"龙岩"},{id:350900,name:"宁德"}]}]},{into:"G",list:[{id:44e4,name:"广东",list:[{id:440100,name:"广州"},{id:440200,name:"韶关"},{id:440300,name:"深圳"},{id:440400,name:"珠海"},{id:440500,name:"汕头"},{id:440600,name:"佛山"},{id:440700,name:"江门"},{id:440800,name:"湛江"},{id:440900,name:"茂名"},{id:441200,name:"肇庆"},{id:441300,name:"惠州"},{id:441400,name:"梅州"},{id:441500,name:"汕尾"},{id:441600,name:"河源"},{id:441700,name:"阳江"},{id:441800,name:"清远"},{id:441900,name:"东莞"},{id:442e3,name:"中山"},{id:445100,name:"潮州"},{id:445200,name:"揭阳"},{id:445300,name:"云浮"}]},{id:45e4,name:"广西",list:[{id:450100,name:"南宁"},{id:450200,name:"柳州"},{id:450300,name:"桂林"},{id:450400,name:"梧州"},{id:450500,name:"北海"},{id:450600,name:"防城港"},{id:450700,name:"钦州"},{id:450800,name:"贵港"},{id:450900,name:"玉林"},{id:451e3,name:"百色"},{id:451100,name:"贺州"},{id:451200,name:"河池"},{id:451300,name:"来宾"},{id:451400,name:"崇左"}]},{id:52e4,name:"贵州",list:[{id:520100,name:"贵阳"},{id:520200,name:"六盘水"},{id:520300,name:"遵义"},{id:520400,name:"安顺"},{id:522300,name:"黔西南"},{id:522600,name:"黔东南"},{id:522700,name:"黔南"}]},{id:62e4,name:"甘肃",list:[{id:620100,name:"兰州"},{id:620200,name:"嘉峪关"},{id:620300,name:"金昌"},{id:620400,name:"白银"},{id:620500,name:"天水"},{id:620600,name:"武威"},{id:620700,name:"张掖"},{id:620800,name:"平凉"},{id:620900,name:"酒泉"},{id:621e3,name:"庆阳"},{id:621100,name:"定西"},{id:621200,name:"陇南"},{id:622900,name:"临夏"}]}]},{into:"H",list:[{id:46e4,name:"海南",list:[{id:460100,name:"海口"},{id:460200,name:"三亚"}]},{id:41e4,name:"河南",list:[{id:410100,name:"郑州"},{id:410200,name:"开封"},{id:410300,name:"洛阳"},{id:410400,name:"平顶山"},{id:410500,name:"安阳"},{id:410600,name:"鹤壁"},{id:410700,name:"新乡"},{id:410800,name:"焦作"},{id:410900,name:"濮阳"},{id:411e3,name:"许昌"},{id:411100,name:"漯河"},{id:411200,name:"三门峡"},{id:411300,name:"南阳"},{id:411400,name:"商丘"},{id:411500,name:"信阳"},{id:411600,name:"周口"},{id:411700,name:"驻马店"}]},{id:42e4,name:"湖北",list:[{id:420100,name:"武汉"},{id:420200,name:"黄石"},{id:420300,name:"十堰"},{id:420500,name:"宜昌"},{id:420600,name:"襄阳"},{id:420700,name:"鄂州"},{id:420800,name:"荆门"},{id:420900,name:"孝感"},{id:421e3,name:"荆州"},{id:421100,name:"黄冈"},{id:421200,name:"咸宁"},{id:421300,name:"随州"},{id:422800,name:"恩施"}]},{id:43e4,name:"湖南",list:[{id:430100,name:"长沙"},{id:430200,name:"株洲"},{id:430300,name:"湘潭"},{id:430400,name:"衡阳"},{id:430500,name:"邵阳"},{id:430600,name:"岳阳"},{id:430700,name:"常德"},{id:430800,name:"张家界"},{id:430900,name:"益阳"},{id:431e3,name:"郴州"},{id:431100,name:"永州"},{id:431200,name:"怀化"},{id:431300,name:"娄底"},{id:433100,name:"湘西"}]},{id:13e4,name:"河北",list:[{id:130100,name:"石家庄"},{id:130200,name:"唐山"},{id:130300,name:"秦皇岛"},{id:130400,name:"邯郸"},{id:130500,name:"邢台"},{id:130600,name:"保定"},{id:130700,name:"张家口"},{id:130800,name:"承德"},{id:130900,name:"沧州"},{id:131e3,name:"廊坊"},{id:131100,name:"衡水"}]},{id:23e4,name:"黑龙江",list:[{id:230100,name:"哈尔滨"},{id:230200,name:"齐齐哈尔"},{id:230300,name:"鸡西"},{id:230400,name:"鹤岗"},{id:230500,name:"双鸭山"},{id:230600,name:"大庆"},{id:230700,name:"伊春"},{id:230800,name:"佳木斯"},{id:230900,name:"七台河"},{id:231e3,name:"牡丹江"},{id:231100,name:"黑河"},{id:231200,name:"绥化"},{id:232700,name:"大兴安岭"}]}]},{into:"J",list:[{id:32e4,name:"江苏",list:[{id:320100,name:"南京"},{id:320200,name:"无锡"},{id:320300,name:"徐州"},{id:320400,name:"常州"},{id:320500,name:"苏州"},{id:320600,name:"南通"},{id:320700,name:"连云港"},{id:320800,name:"淮安"},{id:320900,name:"盐城"},{id:321e3,name:"扬州"},{id:321100,name:"镇江"},{id:321200,name:"泰州"},{id:321300,name:"宿迁"}]},{id:36e4,name:"江西",list:[{id:360100,name:"南昌"},{id:360200,name:"景德镇"},{id:360300,name:"萍乡"},{id:360400,name:"九江"},{id:360500,name:"新余"},{id:360600,name:"鹰潭"},{id:360700,name:"赣州"},{id:360800,name:"吉安"},{id:360900,name:"宜春"},{id:361e3,name:"抚州"},{id:361100,name:"上饶"}]},{id:22e4,name:"吉林",list:[{id:220100,name:"长春"},{id:220200,name:"吉林"},{id:220300,name:"四平"},{id:220400,name:"辽源"},{id:220500,name:"通化"},{id:220600,name:"白山"},{id:220700,name:"松原"},{id:220800,name:"白城"},{id:222400,name:"延边"}]}]},{into:"L",list:[{id:21e4,name:"辽宁",list:[{id:210100,name:"沈阳"},{id:210200,name:"大连"},{id:210300,name:"鞍山"},{id:210400,name:"抚顺"},{id:210500,name:"本溪"},{id:210600,name:"丹东"},{id:210700,name:"锦州"},{id:210800,name:"营口"},{id:210900,name:"阜新"},{id:211e3,name:"辽阳"},{id:211100,name:"盘锦"},{id:211200,name:"铁岭"},{id:211300,name:"朝阳"},{id:211400,name:"葫芦岛"}]}]},{into:"N",list:[{id:64e4,name:"宁夏",list:[{id:640100,name:"银川"},{id:640200,name:"石嘴山"},{id:640300,name:"吴忠"},{id:640400,name:"固原"}]},{id:15e4,name:"内蒙古",list:[{id:150100,name:"呼和浩特"},{id:150200,name:"包头"},{id:150300,name:"乌海"},{id:150400,name:"赤峰"},{id:150500,name:"通辽"},{id:150600,name:"鄂尔多斯"},{id:150700,name:"呼伦贝尔"},{id:150800,name:"巴彦淖尔"},{id:150900,name:"乌兰察布"},{id:152200,name:"兴安盟"},{id:152500,name:"锡林郭勒盟"}]}]},{into:"Q",list:[{id:63e4,name:"青海",list:[{id:630100,name:"西宁"},{id:632800,name:"海西"}]}]},{into:"S",list:[{id:61e4,name:"陕西",list:[{id:610100,name:"西安"},{id:610200,name:"铜川"},{id:610300,name:"宝鸡"},{id:610400,name:"咸阳"},{id:610500,name:"渭南"},{id:610600,name:"延安"},{id:610700,name:"汉中"},{id:610800,name:"榆林"},{id:610900,name:"安康"},{id:611e3,name:"商洛"}]},{id:51e4,name:"四川",list:[{id:510100,name:"成都"},{id:510300,name:"自贡"},{id:510400,name:"攀枝花"},{id:510500,name:"泸州"},{id:510600,name:"德阳"},{id:510700,name:"绵阳"},{id:510800,name:"广元"},{id:510900,name:"遂宁"},{id:511e3,name:"内江"},{id:511100,name:"乐山"},{id:511300,name:"南充"},{id:511400,name:"眉山"},{id:511500,name:"宜宾"},{id:511600,name:"广安"},{id:511700,name:"达州"},{id:511800,name:"雅安"},{id:511900,name:"巴中"},{id:512e3,name:"资阳"},{id:513400,name:"凉山"}]},{id:31e4,name:"上海",list:[{id:310100,name:"上海"}]},{id:14e4,name:"山西",list:[{id:140100,name:"太原"},{id:140200,name:"大同"},{id:140300,name:"阳泉"},{id:140400,name:"长治"},{id:140500,name:"晋城"},{id:140600,name:"朔州"},{id:140700,name:"晋中"},{id:140800,name:"运城"},{id:140900,name:"忻州"},{id:141e3,name:"临汾"},{id:141100,name:"吕梁"}]},{id:37e4,name:"山东",list:[{id:370100,name:"济南"},{id:370200,name:"青岛"},{id:370300,name:"淄博"},{id:370400,name:"枣庄"},{id:370500,name:"东营"},{id:370600,name:"烟台"},{id:370700,name:"潍坊"},{id:370800,name:"济宁"},{id:370900,name:"泰安"},{id:371e3,name:"威海"},{id:371100,name:"日照"},{id:371200,name:"莱芜"},{id:371300,name:"临沂"},{id:371400,name:"德州"},{id:371500,name:"聊城"},{id:371600,name:"滨州"},{id:371700,name:"菏泽"}]}]},{into:"T",list:[{id:12e4,name:"天津",list:[{id:120100,name:"天津"}]},{id:54e4,name:"西藏",list:[{id:540100,name:"拉萨"}]}]},{into:"X",list:[{id:65e4,name:"新疆",list:[{id:650100,name:"乌鲁木齐"},{id:650200,name:"克拉玛依"},{id:652300,name:"昌吉"},{id:652800,name:"巴音郭楞"},{id:652900,name:"阿克苏"},{id:653100,name:"喀什"},{id:653200,name:"和田"},{id:654e3,name:"伊犁"},{id:654300,name:"阿勒泰"}]}]},{into:"Y",list:[{id:53e4,name:"云南",list:[{id:530100,name:"昆明"},{id:530300,name:"曲靖"},{id:530400,name:"玉溪"},{id:530500,name:"保山"},{id:530600,name:"昭通"},{id:530700,name:"丽江"},{id:530800,name:"普洱"},{id:530900,name:"临沧"},{id:532300,name:"楚雄"},{id:532500,name:"红河"},{id:532600,name:"文山"},{id:532800,name:"西双版纳"},{id:532900,name:"大理"},{id:533100,name:"德宏"},{id:533300,name:"怒江"}]}]},{into:"Z",list:[{id:33e4,name:"浙江",list:[{id:330100,name:"杭州"},{id:330200,name:"宁波"},{id:330300,name:"温州"},{id:330400,name:"嘉兴"},{id:330500,name:"湖州"},{id:330600,name:"绍兴"},{id:330700,name:"金华"},{id:330800,name:"衢州"},{id:330900,name:"舟山"},{id:331e3,name:"台州"},{id:331100,name:"丽水"}]}]}],m={};Page({data:{autoOpenFrom:"",series:{name:"",logo:"",minprice:"",maxprice:"",current:"",show:!1,list:[]},pageindex:1,list:[],isIphoneX:getApp().globalData.isIphoneX,cityname:"全国",specname:"全部车型",logo:"",navigationBarHeight:getApp().globalData.navigationBarHeight},onLoad:function(e){s.forEach((function(e){(e.list||[]).forEach((function(e){m[e.id]=e.name,(e.list||[]).forEach((function(e){m[e.id]=e.name}))}))})),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_ownerprice_list_pv",e),getApp().ah_stat().Event.stat("evt","show","autowx_selection_brand_series_ownerprice_liebiao_show"),this.data.linkids=function(e){if(getApp().globalData.isQB)switch(e){case"车系综述":return["xs_wxapp_9999999999_CXCZJGLBXJAN_0000_sRNuNCis","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_nxrN29QL"];case"车型综述":return["xs_wxapp_9999999999_CXCZJGLBXJAN_0000_DvNLxg6T","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_6mqSXsON"];case"sitemap":return["xs_iOS_9999999999_QBXCXZRSSCZJGLB_0000_8FwkVm2m","xs_iOS_9999999999_QBXCXZRSSCZJGXQ_0000_FYQvlljm"];default:return["xs_wxapp_9999999999_CZJGXQYXJ_0000_3gBxOOcy","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_XaE4BWt6"]}else switch(e){case"车系综述":return["xs_wxapp_9999999999_CZJGXQYXJ_0000_3gBxOOcy","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_XaE4BWt6"];case"车型综述":return["xs_wxapp_9999999999_CZJGLBYXJ_0000_fwGncUEC","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_Ds8D000l"];case"sitemap":return["xs_iOS_9999999999_QBXCXZRSSCZJGLB_0000_8FwkVm2m","xs_iOS_9999999999_QBXCXZRSSCZJGXQ_0000_FYQvlljm"];default:return["xs_wxapp_9999999999_CZJGXQYXJ_0000_3gBxOOcy","xs_wxapp_9999999999_CXCZJGXQXJAN_0000_XaE4BWt6"]}}(e.wherefrom),this.data.seriesid=parseInt(e.seriesid||0),this.data.specid=parseInt(e.specid||0),e.specname&&this.setData({specname:e.specname}),this.setData({autoOpenFrom:e.auto_open_from||"",state:e.state||0});e.cityid&&this.setData({cityid:e.cityid,cityname:e.cityname}),this.getLocation(),this.getSeriesInfo()},onShow:function(e){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{getApp().ah_stat().pvBegin("package2/pages/price/index")}catch(e){}var i=getCurrentPages(),a=i[i.length-1];a.data.selcity&&(this.setData({cityid:a.data.selcity.id,cityname:a.data.selcity.name}),this.data.selcity="",this.data.pageindex=1,wx.pageScrollTo({scrollTop:0,duration:0}),this.getData()),a.data.selSpec&&(this.setData({specid:a.data.selSpec.specId,specname:a.data.selSpec.specName}),this.data.selSpec="",this.data.pageindex=1,wx.pageScrollTo({scrollTop:0,duration:0}),this.getData())},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/price/index",{seriesid:this.data.seriesid})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/price/index",{seriesid:this.data.seriesid})}catch(e){}},onReady:function(){},getLocation:function(){var e=this;d.getArea().then((function(i){e.setData({cityid:i.cityid,cityname:i.cityname}),e.getData(),e.data.seriesid&&e.getSpecDetail()}))},getSpecDetail:function(){var e=this.data,i=e.seriesid,a=e.cityid,d=this;t.specDetailBySeriesid({data:{cityId:a,seriesid:i}}).then((function(e){if(e&&e.result.length>=1){var i=[];e.result[0].specgroup.forEach((function(e){e.specitems.forEach((function(e){d.data.specid&&(e.checked=e.id==d.data.specid),i.push(e)}))})),d.setData({"series.list":i})}})).catch((function(e){n.error(e)}))},getSeriesInfo:function(){var e=this;if(this.data.seriesid){var i={data:{seriesid:this.data.seriesid}};t.getSeriesInfoById(i).then((function(i){0==i.returncode&&e.setData({logo:i.result.logo})}))}},onReachBottom:function(e){this.data.lowerbusy?console.log("加载正忙…"):(this.setData({lowerbusy:!0}),this.data.pageindex=this.data.pageindex+1,this.getData())},priceItemTap:function(e){var i=this.data.seriesid,a=e.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","autowx_selection_brand_series_ownerprice_click");var t=this.data.linkids[1];wx.navigateTo({url:"/package2/pages/price/detail?seriesid=".concat(i||0,"&id=").concat(a,"&linkid=").concat(t)})},getData:function(){this.data.specid?this.GetJiageListBySpec():this.GetJiageList(),this.getGouCheYouHui()},GetJiageList:function(){var e=this,d={data:{seriesid:this.data.seriesid,pageindex:this.data.pageindex}};if(this.data.cityid&&(d.data.cityid=this.data.cityid),t.GetJiageList(d).then(function(){var t=a(i().mark((function a(t){var n;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(t.result){i.next=3;break}return e.setData({showEmpty:!0}),i.abrupt("return");case 3:t.result.list.forEach((function(e){e.nakedPrice=(e.nakedPrice/1e4).toFixed(2),e.fullPrice=(e.fullPrice/1e4).toFixed(2),e.cityname=m[e.cityId],e.CreateTime=e.CreateTime.split(" ")[0]})),n=[],1==e.data.pageindex?(n=t.result.list||[],e.setData({showEmpty:0==n.length})):n=e.data.list.concat(t.result.list),e.setData({title:t.result.seriesname,list:n,lowerbusy:!1,seriesid:t.result.seriesid,loadingPageEnd:t.result.list.length<10});case 7:case"end":return i.stop()}}),a)})));return function(e){return t.apply(this,arguments)}}()).catch((function(e){n.error(e),wx.showToast({icon:"none",title:"加载失败"})})),this.data.seriesid){var s={data:{seriesid:this.data.seriesid}};t.getSeriesInfoById(s).then((function(i){var a=i.result;e.setData({state:a.state},(function(){e.observerInquiry(a.state)}))}))}},GetJiageListBySpec:function(){var e=this,d={data:{specid:this.data.specid,pageindex:this.data.pageindex}};this.data.cityid&&(d.data.cityid=this.data.cityid),t.GetJiageListBySpec(d).then(function(){var t=a(i().mark((function a(t){var n;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(t.result||1!=e.data.pageindex||e.setData({showEmpty:!0}),t.result){i.next=3;break}return i.abrupt("return");case 3:(t.result.list||[]).forEach((function(e){e.nakedPrice=(e.nakedPrice/1e4).toFixed(2),e.fullPrice=(e.fullPrice/1e4).toFixed(2),e.ShoppingTime=e.shoppingtime,e.cityname=m[e.cityId],e.CreateTime=e.CreateTime.split(" ")[0]})),n=[],1==e.data.pageindex?(n=t.result.list||[],e.setData({showEmpty:0==n.length})):n=e.data.list.concat(t.result.list),e.setData({list:n,lowerbusy:!1,loadingPageEnd:t.result.list.length<10}),t.result.specname&&e.setData({specname:t.result.specname||"全部车型"}),t.result.seriesname&&(e.setData({title:t.result.seriesname}),wx.setNavigationBarTitle({title:t.result.seriesname}));case 9:case"end":return i.stop()}}),a)})));return function(e){return t.apply(this,arguments)}}()).catch((function(e){n.error(e),wx.showToast({icon:"none",title:"加载失败"})}));var s={data:{specId:this.data.specid}};console.log(s),t.getSpecInfoquick(s).then((function(i){var a=i.result;e.setData({state:a.state},(function(){e.observerInquiry(a.state)}))}))},getGouCheYouHui:function(e){var n=this;return a(i().mark((function e(){var a,d,s,m,r,c;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data,d=a.cityid,s=a.seriesid,m={data:{showWhere:0,excludeFree:0,cityId:d||110100,seriesIds:s}},e.prev=2,e.next=5,t.getFacSkuListByShowWhere(m);case 5:r=e.sent,c=r.result,n.setData({cpsInfo:c}),getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_show",{flbnb:6848420,sku_id:"5454",city_id:d||0,series_id:s||0,ext_jump_series:s||0,ext_entry_series:s||0}),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(2),console.log(e.t0);case 14:case"end":return e.stop()}}),e,null,[[2,11]])})))()},itemtap:function(e){var i=e.currentTarget.dataset.id;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i)})},cityTap:function(){var e=this.data.cityid||0;wx.navigateTo({url:"/view/city/index?cityid=".concat(e,"&nationwide=1")})},selectSeries:function(i){console.log(i);var a=i.target.dataset.id;this.data.specid=a,this.data.pageindex=1;var t=this.data.series.list;t=t.map((function(i){return e(e({},i),{},{checked:i.id==a})})),this.setData({"series.list":t,"series.show":!1}),this.getData()},onShareTimeline:function(){var e=this.options;return{imageUrl:this.data.logo,title:"汽车之家-告诉你一个秘密，车主成交底价就在这里",query:n.setQueryParam(e).replace("?","")}},onShareAppMessage:function(e){this.setData({navigationHidden:!0,navigationBarHeight:0});var i="";return i=this.data.cityid?"/package2/pages/price/index?seriesid=".concat(this.data.seriesid,"&specid=").concat(this.data.specid,"&cityid=").concat(this.data.cityid,"&cityname=").concat(this.data.cityname,"&state=").concat(this.data.state):"/package2/pages/price/index?seriesid=".concat(this.data.seriesid,"&specid=").concat(this.data.specid,"&state=").concat(this.data.state),getApp().globalShareAction({title:"汽车之家",path:i})},xunjiaTap:function(e){var i=this.data.seriesid,a=this.data.specid;if(20==this.data.state||30==this.data.state){getApp().ah_stat().Event.stat("evt","click","autowx_selection_brand_series_ownerprice_liebiao_price_click");var t=this.data.linkids[0];getApp().inquiry({seriesid:this.data.seriesid,specid:this.data.specid||0,linkid:t}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:t,seriesid:i,specid:a})}},specSelTap:function(){var e=this.data.seriesid||0,i=this.data.specid||0;wx.navigateTo({url:"/package2/pages/select/spec?seriesid=".concat(e,"&specid=").concat(i)})},observerInquiry:function(e){if(20==e||30==e){var i=this.data,a=i.seriesid,t=i.linkids;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:t[0],seriesid:a})}},onClickGetDiscount:function(e){var i=wx.getStorageSync("cachekey.userinfo");if(i&&i.data&&i.data.userid){var a=e.currentTarget.dataset,t=a.seriesid,n=a.url,d=this.data,s=d.cityid,m=d.seriesid,r=getApp().globalData.inquiryAppKeyId,c="".concat(n,"&seriesId=").concat(t,"&pmo-business-id=").concat(r,"&pmo-task-id=376&pmo-link-id=xs_iOS_9999999999_XCXCPSGGLCZJGY_0000_ZjuVskq0"),o=encodeURIComponent(c);wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(o)}),getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_click",{flbnb:6848420,sku_id:"5454",city_id:s||0,series_id:m||0,ext_jump_series:m||0,ext_entry_series:m||0})}else wx.navigateTo({url:"/view/login/authorize/index"})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/price/index.js'});require("package2/pages/price/index.js");$gwx6_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_29 || [];
function gz$gwx6_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'降价通知'])
Z([[2,'?:'],[[7],[3,'isIphoneX']],[1,'isX'],[1,'notX']])
Z([3,'private-info'])
Z([[7],[3,'submit_name']])
Z([[7],[3,'submit_phone']])
Z([[2,'!='],[[6],[[7],[3,'listDealer']],[3,'length']],[1,0]])
Z([3,'select-dealer'])
Z([[9],[[9],[[8],'dataList',[[7],[3,'category']]],[[8],'classPrefix',[1,'switch-sort']]],[[8],'bindtap',[1,'tapCategory']]])
Z([3,'list-switch'])
Z([[7],[3,'listDealer']])
Z([3,'id'])
Z([3,'checkDealers'])
Z([3,'select-dealer__item'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'starLevel']],[1,0]])
Z([[6],[[6],[[7],[3,'category']],[1,1]],[3,'checked']])
Z([[10],[[7],[3,'prompt']]])
Z([3,'prompt'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_29=true;
var x=['./package2/pages/priceoff/notice.wxml','/tmpl/list-view.wxml','/tmpl/prompt/prompt.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_29_1()
var lQI=e_[x[0]].i
_ai(lQI,x[1],e_,x[0],1,1)
var aRI=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,aRI)
var tSI=_n('view')
_rz(z,tSI,'class',1,e,s,gg)
var bUI=_n('view')
_rz(z,bUI,'class',2,e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,3,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,4,e,s,gg)){xWI.wxVkey=1
}
oVI.wxXCkey=1
xWI.wxXCkey=1
_(tSI,bUI)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,5,e,s,gg)){eTI.wxVkey=1
var oXI=_n('view')
_rz(z,oXI,'class',6,e,s,gg)
var fYI=_v()
_(oXI,fYI)
var cZI=_oz(z,8,e,s,gg)
var h1I=_gd(x[0],cZI,e_,d_)
if(h1I){
var o2I=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
fYI.wxXCkey=3
h1I(o2I,o2I,fYI,gg)
gg.f=cur_globalf
}
else _w(cZI,x[0],3,1848)
var c3I=_v()
_(oXI,c3I)
var o4I=function(a6I,l5I,t7I,gg){
var b9I=_mz(z,'view',['bindtap',11,'class',1,'data-checked',2,'data-dealerid',3,'data-index',4],[],a6I,l5I,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,16,a6I,l5I,gg)){o0I.wxVkey=1
}
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,17,a6I,l5I,gg)){xAJ.wxVkey=1
}
o0I.wxXCkey=1
xAJ.wxXCkey=1
_(t7I,b9I)
return t7I
}
c3I.wxXCkey=2
_2z(z,9,o4I,e,s,gg,c3I,'item','index','id')
_(eTI,oXI)
}
eTI.wxXCkey=1
_(r,tSI)
_ai(lQI,x[2],e_,x[0],9,2)
var oBJ=_v()
_(r,oBJ)
var fCJ=_oz(z,19,e,s,gg)
var cDJ=_gd(x[0],fCJ,e_,d_)
if(cDJ){
var hEJ=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oBJ.wxXCkey=3
cDJ(hEJ,hEJ,oBJ,gg)
gg.f=cur_globalf
}
else _w(fCJ,x[0],10,14)
var oFJ=_n('app-privacy-setting')
_rz(z,oFJ,'id',20,e,s,gg)
_(r,oFJ)
lQI.pop()
lQI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/priceoff/notice.wxml'] = [$gwx6_XC_29, './package2/pages/priceoff/notice.wxml'];else __wxAppCode__['package2/pages/priceoff/notice.wxml'] = $gwx6_XC_29( './package2/pages/priceoff/notice.wxml' );
	;__wxRoute = "package2/pages/priceoff/notice";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/priceoff/notice.js";define("package2/pages/priceoff/notice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=r(require("../../../tmpl/prompt/prompt.js")),a=r(require("../../../requests/request.js")),i=r(require("../../../utils/cache/cacheutil.js")),n=r(require("../../../utils/debounce.js")),c=r(require("../../../utils/util.js")),s=r(require("../../../service/location.js")),d=r(require("../../../service/user.js")),o=r(require("../../../utils/getLocationAuth.js"));function r(t){return t&&t.__esModule?t:{default:t}}function u(t,e){"begin"==t?getApp().ah_stat().pvBegin(e):"end"==t&&getApp().ah_stat().pvEnd(e)}Page({data:{isIphoneX:getApp().globalData.isIphoneX,submit_name:"",submit_phone:"",city:{cityid:110100,name:"北京"},category:[{value:"0",text:"智能排序",checked:!0},{value:"1",text:"距离最近",checked:!1}],current:0},onLoad:function(t){getApp().ah_stat().Page.init();var e=this,i=t.seriesid,n=t.specid,c=t.linkid;if(e.data.seriesid=i||0,e.data.specid=n,e.data.linkid=c||"xs_wxapp_9999999999_CXJJTZ_0000_x0f1TPPs",n&&!isNaN(n))e.getCardObj(n),e.locagetArea(n);else{var s={data:{seriesId:i}};a.default.getAttentionBySeries(s).then((function(t){e.data.specid=t.result.id,e.getCardObj(t.result.id),e.locagetArea(t.result.id)})).catch((function(t){console.warn(t)}))}e.getSubmitInfo()},onReady:function(){var t=this;(0,o.default)().then((function(e){t.__locationAuth=e}))},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});var t=!1,e=getCurrentPages(),a=e[e.length-1];if(a.data.selspec){if(this.data.specid==a.data.selspec.specid)return;this.data.specid=a.data.selspec.specid,this.data.linkid=a.data.selspec.linkid||this.data.linkid,this.getCardObj(a.data.selspec.specid),t=!0,a.data.selspec=""}a.data.selcity&&(this.setData({"city.cityid":a.data.selcity.id,"city.name":a.data.selcity.name}),t=!0,a.data.selcity=""),t&&(this.getDealers(),t=!1);try{u("begin","jiangjiatongzhipv_pv")}catch(t){console.warn(t)}},onHide:function(){try{u("end","jiangjiatongzhipv_pv")}catch(t){console.warn(t)}},onUnload:function(){try{u("end","jiangjiatongzhipv_pv")}catch(t){console.warn(t)}},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){this.setData({navigationHidden:!0,navigationBarHeight:0});var t=this.data,e=t.seriesid,a=t.specid,i=t.linkid;return getApp().globalShareAction({title:"汽车之家",path:"/package2/pages/priceoff/notice?seriesid=".concat(e,"&specid=").concat(a,"&linkid=").concat(i)})},selectSpec:(0,n.default)((function(){var t=this.data,e=t.seriesid,a=t.specid,i=t.city;wx.navigateTo({url:"/view/selectSpec/index?specid=".concat(a,"&cityid=").concat(i.cityid,"&seriesid=").concat(e)})}),300),cinSubmitInfo:function(e){var a=e.currentTarget.dataset.value.trim(),i=e.detail.value;this.setData(t({},a,i))},clearSubmitInfo:function(e){var a=e.currentTarget.dataset.value;this.setData(t({},a,"")),"submit_phone"==a&&this.setData({show_pwd:!0,hidden_phone:""})},selectCity:(0,n.default)((function(){wx.navigateTo({url:"/view/city/index"})}),300),tapCategory:(0,n.default)((function(e){var a=this,i=a.data.current,n=e.target.dataset,c=n.itemindex;n.value;i!=c&&(a.data.current=c,a.data.category.some((function(e,i){return e.checked&&a.setData(t(t({},"category[".concat(i,"]checked"),!1),"category[".concat(c,"]checked"),!0)),e.checked})),a.getDealers())}),300),checkDealers:(0,n.default)((function(e){var a=this.data.listDealer,i=e.currentTarget.dataset,n=i.index;i.dealerid;if(i.checked){var c="listDealer[".concat(n,"].checked");this.setData(t({},c,!1))}else{if(3==a.filter((function(t){return t.checked})).length)return void this.showInfo("最多选择3个");var s="listDealer[".concat(n,"].checked");this.setData(t({},s,!0))}}),300),submitSiteInfo:(0,n.default)((function(){var t=this.data,e=t.seriesid,n=t.specid,s=t.city,o=t.linkid,r=t.submit_name,u=t.submit_phone,l=t.listDealer;r=r.trim(),u=u.trim();var h=(l||[]).filter((function(t){return t.checked})).map((function(t){return t.id})).join(","),p=c.default.regExpName(r);if(p)this.showInfo(p);else{var f=c.default.regExpPhone(u);if(f)this.showInfo(f);else if(l.length>0&&!h.length)this.showInfo("请至少选择1个经销商哦!");else{i.default.put(i.default.InquName,this.data.submit_name,-1),i.default.put(i.default.InquPhone,this.data.submit_phone,-1);var g=getApp().inquiryKeyExt7({appName:getApp().globalData.isQB?"QB-汽车之家":"微信-汽车之家小程序",__locationAuth:this.__locationAuth||0,__unAuthorized:this.__unAuthorized||0,latitude:this.data.latitude||0,longitude:this.data.longitude||0}),y={data:{seriesid:e||0,specid:n||this.data.specid,cityid:s.cityid||this.data.city.cityid,dealerId:h,phoneNum:c.default.encode64(u.toString()),userName:r,linkid:o,keyext:g,checkzh:0,siteId:getApp().globalData.isQB?357:356,type:getApp().globalData.isQB?0:1,appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:d.default.getUser()?d.default.getUser().userid:0}};a.default.selinquiryBySpecId(y).then((function(t){0==t.returncode&&wx.navigateTo({url:"/package2/pages/priceoff/result/result?specid=".concat(n,"&cityid=").concat(s.cityid,"&phone=").concat(u)})})).catch((function(t){console.warn(t)}))}}}),500),getCardObj:function(t){var e=this,i={data:{specId:t||e.data.specid}};a.default.getSpecInfoquick(i).then((function(t){0==t.returncode&&e.setData({cardObj:t.result})})).catch((function(t){console.warn(t)}))},getSubmitInfo:function(){var t=this;i.default.get("cachekey.InquName").then((function(e){t.setData({submit_name:e})})).catch((function(e){t.setData({submit_name:""})})),i.default.get("cachekey.InquPhone").then((function(e){t.setData({submit_phone:e})})).catch((function(e){i.default.get("cachekey.userphone").then((function(e){t.setData({submit_phone:e})})).catch((function(e){t.setData({show_pwd:!0,submit_phone:""})}))}))},locagetArea:function(t){var e=this,a=this;s.default.getArea().then((function(i){e.__unAuthorized=i.unauthorized,a.setData({latitude:i.latitude,longitude:i.longitude,"city.cityid":i.cityid,"city.name":i.cityname},(function(){a.getDealers(t,i.cityid,i.latitude,i.longitude)}))})).catch((function(t){console.warn(t)}))},getDealers:function(t,e,i,n){var c=this;(function(t){return new Promise((function(e,i){a.default.getDealersBySpecId(t).then((function(t){0==t.returncode?e(t.result):i("接口请求失败")})).catch((function(t){i(t)}))}))})({data:{specId:t||c.data.specid,cityid:e||c.data.city.cityid,latitude:i||c.data.latitude,longitude:n||c.data.longitude,orderType:c.data.current}}).then((function(t){var e=t.items;e.forEach((function(t,e){t.price=t.price.replace("万起",""),t.checked=e<3,"undefined"==t.distance?t.distance="":parseInt(t.distance)>999?t.distance="距离999+公里":t.distance="距您"+t.distance+"km"})),c.data.dealerList=e.filter((function(t){return t.checked})).map((function(t){return t.id})),c.setData({listDealer:e,totalcount:t.totalcount})})).catch((function(t){console.warn(t)}))},showInfo:function(t,e,a){e=e||1e3,this.prompt({text:t,duration:e,level:a})},prompt:e.default});
},{isPage:true,isComponent:true,currentFile:'package2/pages/priceoff/notice.js'});require("package2/pages/priceoff/notice.js");$gwx6_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_30 || [];
function gz$gwx6_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'降价通知'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_30=true;
var x=['./package2/pages/priceoff/result/result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_30_1()
var oHJ=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,oHJ)
var lIJ=_n('app-privacy-setting')
_rz(z,lIJ,'id',1,e,s,gg)
_(r,lIJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/priceoff/result/result.wxml'] = [$gwx6_XC_30, './package2/pages/priceoff/result/result.wxml'];else __wxAppCode__['package2/pages/priceoff/result/result.wxml'] = $gwx6_XC_30( './package2/pages/priceoff/result/result.wxml' );
	;__wxRoute = "package2/pages/priceoff/result/result";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/priceoff/result/result.js";define("package2/pages/priceoff/result/result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=a(require("../../../../requests/request.js")),n=(a(require("../../../../utils/cache/cacheutil.js")),a(require("../../../../service/location.js")),a(require("../../../../utils/debounce.js")));function a(e){return e&&e.__esModule?e:{default:e}}function i(e,t){try{"begin"==e?getApp().ah_stat().pvBegin(t):"end"==e&&getApp().ah_stat().pvEnd(t)}catch(e){console.warn(e)}}Page({data:{isIphoneX:getApp().globalData.isIphoneX},onLoad:function(e){var t=e.specid,n=e.cityid,a=e.phone;this.setData({specid:t}),this.data.specid=t,this.data.cityid=n,this.data.phone=a,this.getGuessLike(n,t,a)},onReady:function(){},onShow:function(){i("begin","jiangjiatongzhichenggongye_pv")},onHide:function(){i("end","jiangjiatongzhichenggongye_pv")},onUnload:function(){i("end","jiangjiatongzhichenggongye_pv")},xunjTap:(0,n.default)((function(e){var t=e.target.dataset,n=t.status,a=t.specid,i=t.specname;if(!n){var c=getCurrentPages();c[c.length-2].setData({selspec:{specid:a,specname:i,linkid:"xs_wxapp_9999999999_WZJXYDXJTX_0000_1XadfS9l"}})}try{getApp().ah_stat().Event.stat("evt","click","jiangjiatongzhichenggongyexunjia_click","specname")}catch(e){console.warn(e)}wx.navigateBack()}),500),getGuessLike:function(n,a,i){var c=this,s={data:{cityid:n||c.data.cityid,specid:a||c.data.specid,phone:i||c.data.phone}};t.default.getPublicOrderSuccRecommand(s).then((function(t){var n=t.result.list||[];n=n.map((function(t,n){return e(e({},t),{},{price:"".concat(t.MinPrice/1e4,"万"),originalPrice:"".concat(t.MinOriginalPrice/1e4,"万")})})),c.setData({list:n})})).catch((function(e){console.warn(e)}))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/priceoff/result/result.js'});require("package2/pages/priceoff/result/result.js");$gwx6_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_31 || [];
function gz$gwx6_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'降价排行'])
Z([[7],[3,'dealers']])
Z([3,'index'])
Z([a,[[6],[[7],[3,'cardObj']],[3,'seriesname']],[3,' '],[[6],[[7],[3,'cardObj']],[3,'specname']]])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[7],[3,'otheranddealer']])
Z([[6],[[7],[3,'city']],[3,'cityid']])
Z([[6],[[7],[3,'city']],[3,'name']])
Z([3,'appInquiry'])
Z([[6],[[7],[3,'cardObj']],[3,'specid']])
Z([[6],[[7],[3,'cardObj']],[3,'whiteimg']])
Z(z[3][3])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_31=true;
var x=['./package2/pages/priceoffList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_31_1()
var tKJ=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,tKJ)
var eLJ=_v()
_(r,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_mz(z,'offCard',['cardName',3,'cardObj',1,'index',2,'otheranddealer',3],[],xOJ,oNJ,gg)
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=4
_2z(z,1,bMJ,e,s,gg,eLJ,'item','index','index')
var hSJ=_mz(z,'app-inquiry',['cityId',7,'cityName',1,'id',2,'specId',3,'specImage',4,'specName',5],[],e,s,gg)
_(r,hSJ)
var oTJ=_n('app-privacy-setting')
_rz(z,oTJ,'id',13,e,s,gg)
_(r,oTJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/priceoffList/index.wxml'] = [$gwx6_XC_31, './package2/pages/priceoffList/index.wxml'];else __wxAppCode__['package2/pages/priceoffList/index.wxml'] = $gwx6_XC_31( './package2/pages/priceoffList/index.wxml' );
	;__wxRoute = "package2/pages/priceoffList/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/priceoffList/index.js";define("package2/pages/priceoffList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=i(require("../../../requests/request.js")),a=(i(require("../../../utils/cache/cacheutil.js")),i(require("../../../service/location.js")));function i(e){return e&&e.__esModule?e:{default:e}}Page({data:{current:0,city:{cityid:110100,name:"北京"},pageinfo:{orderby:4,pageindex:1,pagesize:10,isEnd:!1,isGeting:!1},dealers:[]},onLoad:function(e){getApp().ah_stat().Event.stat("evt","pv","auto_mini_tools_final_price_cutprice_pv",e);this.data.seriesid=e.seriesid,this.data.specid=e.specid,this.getCardObj(),this.locagetArea()},onReady:function(){},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{getApp().ah_stat().pvBegin("chengjiaojia_jieguoy_jjph_pv")}catch(e){console.log(e)}var e=!1,t=getCurrentPages(),a=t[t.length-1];a.data.selcity&&(this.setData({"city.cityid":a.data.selcity.id,"city.name":a.data.selcity.name}),e=!0),a.data.selspec&&(this.data.specid=a.data.selspec.specid,this.getCardObj(a.data.selspec.specid),e=!0),e&&(this.setData({pageinfo:{orderby:0==this.data.current?4:7,pageindex:1,pagesize:10,isEnd:!1,isGeting:!1},dealers:[]}),this.getDealerSort(),e=!1)},onHide:function(){try{getApp().ah_stat().pvEnd("chengjiaojia_jieguoy_jjph_pv","降价排行")}catch(e){console.log(e)}},onUnload:function(){try{getApp().ah_stat().pvEnd("chengjiaojia_jieguoy_jjph_pv","降价排行")}catch(e){console.log(e)}},onShareAppMessage:function(){this.setData({navigationHidden:!0,navigationBarHeight:0});var e=this.data,t=e.seriesid,a=e.specid;return getApp().globalShareAction({title:"汽车之家",path:"/package2/pages/minimumPrice/index?seriesid=".concat(t,"&specid=").concat(a)})},onReachBottom:function(){var e=this.data.pageinfo;e.isEnd||e.isGeting||this.getDealerSort()},getCardObj:function(e){var a=this,i={data:{specId:e||a.data.specid}};t.default.getSpecInfoquick(i).then((function(e){0==e.returncode&&a.setData({cardObj:e.result})})).catch((function(e){console.warn(e)}))},locagetArea:function(){var e=this;a.default.getArea().then((function(t){e.setData({"city.cityid":t.cityid,"city.name":t.cityname,latitude:t.latitude,longitude:t.longitude},(function(){e.getDealerSort()}))}))},selectSpec:function(){var e=this.data,t=e.seriesid,a=e.city,i=e.specid;wx.navigateTo({url:"/view/selectSpec/index?seriesid=".concat(t,"&specid=").concat(i,"&cityid=").concat(a.cityid)})},selectCity:function(){wx.navigateTo({url:"/view/city/index"})},switchMenus:function(e){var t=this,a=e.currentTarget.dataset.current;a!=t.data.current&&t.setData({current:a,pageinfo:{orderby:0==a?4:7,pageindex:1,pagesize:10,isEnd:!1,isGeting:!1},dealers:[]},(function(){t.getDealerSort()}))},getDealerSort:function(a){var i=this,n=i.data.pageinfo;i.data.pageinfo.isGeting=!0;var s={data:{cityid:i.data.city.cityid||"110100",seriesid:i.data.seriesid,specid:i.data.specid,orderBy:n.orderby,pagesize:n.pagesize,pageindex:n.pageindex,countyid:0,sortOrder:0,sortorder:0,mylat:i.data.latitude||0,mylon:i.data.longitude||0,_encoding:"utf8"}};t.default.getBuyCarPriceList(s).then((function(t){if(0!=t.returncode)return(t.result.list||[]).forEach((function(e){e.today=t.result.currentdate}));i.setData({otheranddealer:t.result.otheranddealer,"pageinfo.isEnd":t.result.list.length!=n.pagesize,"pageinfo.pageindex":t.result.list.length==n.pagesize?n.pageindex+1:n.pageindex,dealers:[].concat(e(i.data.dealers),e(t.result.list)),"pageinfo.isGeting":!1})})).catch((function(e){console.warn(e)}))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/priceoffList/index.js'});require("package2/pages/priceoffList/index.js");$gwx6_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_32 || [];
function gz$gwx6_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[8],'dataList',[[7],[3,'tabNav']]],[[8],'classPrefix',[1,'switch-scroll']]],[[8],'bindtap',[1,'bindTabNav']]])
Z([3,'list-switch'])
Z([[10],[[7],[3,'toast']]])
Z([3,'backhome'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_32=true;
var x=['./package2/pages/ranking/index.wxml','/tmpl/list-view.wxml','/tmpl/backhome/backhome.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_32_1()
var oVJ=e_[x[0]].i
_ai(oVJ,x[1],e_,x[0],1,1)
var lWJ=_v()
_(r,lWJ)
var aXJ=_oz(z,1,e,s,gg)
var tYJ=_gd(x[0],aXJ,e_,d_)
if(tYJ){
var eZJ=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
lWJ.wxXCkey=3
tYJ(eZJ,eZJ,lWJ,gg)
gg.f=cur_globalf
}
else _w(aXJ,x[0],2,282)
_ai(oVJ,x[2],e_,x[0],4,2)
var b1J=_v()
_(r,b1J)
var o2J=_oz(z,3,e,s,gg)
var x3J=_gd(x[0],o2J,e_,d_)
if(x3J){
var o4J=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
b1J.wxXCkey=3
x3J(o4J,o4J,b1J,gg)
gg.f=cur_globalf
}
else _w(o2J,x[0],5,14)
var f5J=_n('app-privacy-setting')
_rz(z,f5J,'id',4,e,s,gg)
_(r,f5J)
oVJ.pop()
oVJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/ranking/index.wxml'] = [$gwx6_XC_32, './package2/pages/ranking/index.wxml'];else __wxAppCode__['package2/pages/ranking/index.wxml'] = $gwx6_XC_32( './package2/pages/ranking/index.wxml' );
	;__wxRoute = "package2/pages/ranking/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/ranking/index.js";define("package2/pages/ranking/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../requests/request"),t=require("../../../utils/util.js"),a=require("../../../service/location.js"),i=require("../../../tmpl/backhome/backhome.js");Page({data:{tabNav:[{value:0,text:"热门",checked:!0},{value:3,text:"紧凑型车",checked:!1},{value:4,text:"中型车",checked:!1},{value:5,text:"中大型车",checked:!1},{value:2,text:"小型车",checked:!1},{value:"07",text:"跑车",checked:!1},{value:"6",text:"大型车",checked:!1},{value:"1",text:"微型车",checked:!1},{value:"16",text:"小型SUV",checked:!1},{value:"17",text:"紧凑型SUV",checked:!1},{value:"18",text:"中型SUV",checked:!1},{value:"19",text:"中大型SUV",checked:!1},{value:"20",text:"大型SUV",checked:!1},{value:"08",text:"MPV",checked:!1}],cityid:100110,level:0},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),a.getArea().then((function(e){t.setData({cityid:e.cityid,cityname:e.cityname}),t.getSeriesHotRank()}))},onShow:function(e){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});var t=getCurrentPages(),a=t[t.length-1];a.data.selcity&&(this.setData({cityid:a.data.selcity.id,cityname:a.data.selcity.name}),this.data.selcity="",this.getSeriesHotRank())},getSeriesHotRank:function(){var a=this,i={data:{cityid:this.data.cityid,level:this.data.level}};e.GetSeriesHotRank(i).then((function(e){console.log(e),e.result.forEach((function(e,t){e.price=e.price.replace("万","")})),a.setData({hotlist:e.result})})).catch((function(e){t.error(e),wx.showToast({title:"加载失败"})}))},bindTabNav:function(e){var t=e.currentTarget.dataset,a=t.value,i=t.itemindex;this.data.tabNav.forEach((function(e,t){e.checked=t==i})),this.setData({level:a,tabNav:this.data.tabNav}),this.getSeriesHotRank()},itemtap:function(e){var t=e.currentTarget.dataset.id;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})},selcity:function(){wx.navigateTo({url:"/view/city/selProvince"})},onShareAppMessage:function(e){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",path:"/package2/pages/ranking/index"})},backHome:i});
},{isPage:true,isComponent:true,currentFile:'package2/pages/ranking/index.js'});require("package2/pages/ranking/index.js");$gwx6_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_33 || [];
function gz$gwx6_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'选择车型'])
Z([[2,'!'],[[7],[3,'showEmpty']]])
Z([[6],[[7],[3,'list1']],[3,'specgroup']])
Z([3,'name'])
Z([[6],[[7],[3,'item']],[3,'specitems']])
Z([3,'item.isshow \x3d\x3d 1'])
Z([[6],[[7],[3,'list2']],[3,'specgroup']])
Z(z[5])
Z(z[6])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_33=true;
var x=['./package2/pages/select/spec.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_33_1()
var o8J=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o8J)
var h7J=_v()
_(r,h7J)
if(_oz(z,3,e,s,gg)){h7J.wxVkey=1
var c9J=_v()
_(h7J,c9J)
var o0J=function(aBK,lAK,tCK,gg){
var bEK=_v()
_(tCK,bEK)
var oFK=function(oHK,xGK,fIK,gg){
var hKK=_v()
_(fIK,hKK)
if(_oz(z,7,oHK,xGK,gg)){hKK.wxVkey=1
}
hKK.wxXCkey=1
return fIK
}
bEK.wxXCkey=2
_2z(z,6,oFK,aBK,lAK,gg,bEK,'item','index','')
return tCK
}
c9J.wxXCkey=2
_2z(z,4,o0J,e,s,gg,c9J,'item','index','name')
var oLK=_v()
_(h7J,oLK)
var cMK=function(lOK,oNK,aPK,gg){
var eRK=_v()
_(aPK,eRK)
var bSK=function(xUK,oTK,oVK,gg){
var cXK=_v()
_(oVK,cXK)
if(_oz(z,11,xUK,oTK,gg)){cXK.wxVkey=1
}
cXK.wxXCkey=1
return oVK
}
eRK.wxXCkey=2
_2z(z,10,bSK,lOK,oNK,gg,eRK,'item','index','')
return aPK
}
oLK.wxXCkey=2
_2z(z,8,cMK,e,s,gg,oLK,'item','index','name')
}
else{h7J.wxVkey=2
}
h7J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/select/spec.wxml'] = [$gwx6_XC_33, './package2/pages/select/spec.wxml'];else __wxAppCode__['package2/pages/select/spec.wxml'] = $gwx6_XC_33( './package2/pages/select/spec.wxml' );
	;__wxRoute = "package2/pages/select/spec";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/select/spec.js";define("package2/pages/select/spec.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../requests/request"),t=require("../../../utils/util.js"),a=require("../../../service/location.js");Page({data:{series:[],list1:[],list2:[]},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{try{getApp().ah_stat().pvBegin("package2/pages/select/spec")}catch(e){}}catch(e){}},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/select/spec",{seriesid:this.data.seriesid})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/select/spec",{seriesid:this.data.seriesid})}catch(e){}},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction()},onLoad:function(e){this.data.seriesName=e.name,e.type&&this.setData({type:e.type}),this.setData({seriesid:e.seriesid||0,specid:e.specid||0,tier:e.tier||1}),this.GetBrandList()},tapSpec:function(e){var t=e.currentTarget.dataset.item;t.name=t.name;var a=getCurrentPages();a[a.length-(this.data.tier+1)].setData({selSpec:{specName:t.name,specId:t.id}}),wx.navigateBack({delta:this.data.tier})},allTap:function(e){var t=getCurrentPages();t[t.length-(this.data.tier+1)].setData({selSpec:{specName:"全部车型",specId:0}}),wx.navigateBack({delta:this.data.tier})},GetBrandList:function(){var i=this;a.getArea().then((function(t){return e.specDetailBySeriesid({data:{seriesid:i.data.seriesid,cityId:t.cityid}})})).then((function(e){i.data.specid&&e.result.forEach((function(e){e.specgroup.forEach((function(e){e.specitems.forEach((function(e){e.id==i.data.specid&&(e.checked=!0)}))}))})),i.setData({list1:e.result&&e.result[0]?e.result[0]:{},list2:e.result&&e.result[1]?e.result[1]:{}})})).catch((function(e){t.error(e),wx.hideToast()}))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/select/spec.js'});require("package2/pages/select/spec.js");$gwx6_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_34 || [];
function gz$gwx6_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'black'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([a,[[7],[3,'title']],[3,' 视频说明书']])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([3,'video-cnt'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'videoList']])
Z([3,'item.categoryid'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'video']],[1,null]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'bufferShow']]],[[2,'==='],[[7],[3,'playIndex']],[[7],[3,'index']]]],[[7],[3,'playConfirm']]])
Z([[2,'>='],[[6],[[7],[3,'videoList']],[3,'length']],[1,3]])
Z([3,'xs_iOS_9999999999_XCXSPSMSCCJJ_0000_70vn6mId'])
Z([[7],[3,'seriesid']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_34=true;
var x=['./package2/pages/specification/play/video.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_34_1()
var oZK=e_[x[0]].i
var c1K=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,c1K)
_ai(oZK,x[1],e_,x[0],2,2)
var o2K=_v()
_(r,o2K)
var l3K=_oz(z,7,e,s,gg)
var a4K=_gd(x[0],l3K,e_,d_)
if(a4K){
var t5K=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
o2K.wxXCkey=3
a4K(t5K,t5K,o2K,gg)
gg.f=cur_globalf
}
else _w(l3K,x[0],3,14)
var e6K=_mz(z,'view',['class',8,'hidden',1],[],e,s,gg)
var o8K=_v()
_(e6K,o8K)
var x9K=function(fAL,o0K,cBL,gg){
var oDL=_v()
_(cBL,oDL)
if(_oz(z,12,fAL,o0K,gg)){oDL.wxVkey=1
var cEL=_v()
_(oDL,cEL)
if(_oz(z,13,fAL,o0K,gg)){cEL.wxVkey=1
}
cEL.wxXCkey=1
}
oDL.wxXCkey=1
return cBL
}
o8K.wxXCkey=2
_2z(z,10,x9K,e,s,gg,o8K,'item','index','item.categoryid')
var b7K=_v()
_(e6K,b7K)
if(_oz(z,14,e,s,gg)){b7K.wxVkey=1
}
var oFL=_mz(z,'final-price',['linkId',15,'seriesid',1],[],e,s,gg)
_(e6K,oFL)
b7K.wxXCkey=1
_(r,e6K)
var lGL=_n('app-guide-addrule')
_(r,lGL)
oZK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/specification/play/video.wxml'] = [$gwx6_XC_34, './package2/pages/specification/play/video.wxml'];else __wxAppCode__['package2/pages/specification/play/video.wxml'] = $gwx6_XC_34( './package2/pages/specification/play/video.wxml' );
	;__wxRoute = "package2/pages/specification/play/video";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/specification/play/video.js";define("package2/pages/specification/play/video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,i,a=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../utils/util"),o=require("../../../../requests/request"),r=getApp(),d=null,c=0;function s(e,t){"begin"==e?getApp().ah_stat().pvBegin(t):"end"==e&&getApp().ah_stat().pvEnd(t)}Page({data:{networkAwait:!0,networkFailed:!1,videoList:[],videoSrc:[],playingId:"",playIndex:0,playConfirm:!1,isPause:!1,itemsTop:[],tabShow:!0,title:"车系视频",isIphoneX:r.globalData.isIphoneX},loadCarGuideVideo:function(e,t,i){var a=d.data.playingId,n={data:{infoId:t,returnAll:!1,enabled:!0,seriesId:e,videoType:i}};o.getCarGuideVideo(n).then((function(e){var t=d.data.videoList;if(0===e.returncode){e.result.map((function(e){e.videos.map((function(e){if(null!==e.video)return t.push(e),t}))}));var i=!1;t=t.map((function(e){return a==e.video.carguidevideoid&&(i=!0),!!i&&e})).filter((function(e){return e})),d.setData({videoList:t},(function(){d.getVideoSrc()}))}})).catch((function(e){d.setData({networkAwait:!1,networkFailed:!0})}))},getVideoSrc:function(){var e=[];if(d.data.videoList.map((function(t){if(null!==t.video)return e.push(t.video.videoid),e})),0!==e.length){var t={data:{mid:e.join(",")}};o.getVideoSrc(t).then((function(t){var i=[];e.map((function(e){var n=t.mediainfos.filter((function(t){return t.mid==e})).map((function(e){return e.copies[e.copies.length-1].playurl}));i=[].concat(a(i),a(n))})),d.setData({videoSrc:i,networkAwait:!1,networkFailed:!1},(function(){d.getNetworkType()})),setTimeout((function(){d.getAllVideoItem()}),200)})).catch((function(e){d.setData({networkAwait:!1,networkFailed:!0})}))}},tapPlayerClick:function(e){var t=e.currentTarget.dataset,i=t.playindex,a=t.id;console.log("点击",i,a),d.setData({playIndex:i,playingId:a},(function(){d.getNetworkType()}))},handlePause:function(e){var t=e.currentTarget.dataset.index,i=wx.createVideoContext("video_".concat(t));d.data.isPause?(i.play(),d.setData({isPause:!1})):(i.pause(),d.setData({isPause:!0}))},playing:function(t){t==d.data.playIndex&&d.data.playConfirm||(d.setData({playIndex:t,playingId:d.data.videoList[t].video.carguidevideoid,bufferShow:!0,playConfirm:!1},(function(){d.getNetworkType()})),clearTimeout(e),e=setTimeout((function(){d.setData({bufferShow:!1})}),300))},getAllVideoItem:function(){wx.createSelectorQuery().selectAll(".video-item").boundingClientRect((function(e){var t=[];e.forEach((function(e,i){t.push({top:e.top+c,index:i})})),d.data.itemsTop=t})).exec()},fullscreenchange:function(e){wx.getSystemInfo({success:function(t){t.system.indexOf("iOS")>-1&&("vertical"==e.detail.direction?d.setData({tabShow:!0}):"horizontal"==e.detail.direction&&d.setData({tabShow:!1}))}})},bindended:function(){d.data.videoList.length>d.data.playIndex+1&&(wx.createSelectorQuery().selectAll(".video-item").boundingClientRect((function(e){var t=0;e.forEach((function(e,i){i==d.data.playIndex&&wx.pageScrollTo({scrollTop:t||e.height,duration:0}),t+=e.height}))})).exec(),d.setData({playIndex:d.data.playIndex+=1},(function(){d.playing(d.data.playIndex)})))},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_series_video_instructions_play_pv",e),c=0,d=this,this.data._options=e;var t=e.current,i=e.id,a=e.seriesid,n=e.infoid,o=e.title,r=e.videoType,s=e.videoInfo;this.data.current=t,d.setData({videoInfo:JSON.parse(s),playingId:i,seriesid:a,title:o||"汽车之家"},(function(){d.loadCarGuideVideo(a,n,r)}))},reloadData:function(){var e=this.data._options,t=e.id,i=e.seriesid,a=e.infoid,n=e.title,o=e.videoType,r=e.videoInfo;this.data.current=current,d.setData({networkAwait:!0,networkFailed:!1,videoInfo:JSON.parse(r),playingId:t,playIndex:current,title:n||"汽车之家"},(function(){d.loadCarGuideVideo(i,a,o)}))},onShow:function(){this.data.navigationBarHeight=getApp().globalData.navigationBarHeight,s("begin","selection_brand_series_videobook_chenjin_pv")},onHide:function(){s("end","selection_brand_series_videobook_chenjin_pv")},onUnload:function(){s("end","selection_brand_series_videobook_chenjin_pv")},onPageScroll:function(e){if(d.data.tabShow){c=e.scrollTop;this.data.navigationBarHeight;(i=this.data.itemsTop.filter((function(e,t){return e.top>=c}))).length>0&&d.data.playIndex!=i[0].index&&(clearTimeout(t),t=setTimeout((function(){d.playing(i[0].index),d.data.playIndex=i[0].index}),200))}},onShareTimeline:function(){var e=this.options,t=this.data.videoList,i="";return t.length>0&&(i=t[0].video.img),{imageUrl:i,title:"汽车之家-视频说明书，一看就会，真6！",query:n.setQueryParam(e).replace("?","")}},onShareAppMessage:function(){var e=d.data,t=e.playIndex,i=e._options,a=i.id,n=i.title,o=i.seriesid,r=i.infoid,c=i.videoType,s=i.videoInfo;return getApp().globalShareAction({title:"".concat(n,"视频说明书"),path:"/package2/pages/specification/play/video?current=".concat(t,"&id=").concat(a,"&title=").concat(n,"&seriesid=").concat(o,"&infoid=").concat(r,"&videoType=").concat(c,"&videoInfo=").concat(s)})},getNetworkType:function(){try{var e=wx.getStorageSync("SmallVideoCheckWifi");e&&1!==e?d.setData({playConfirm:!0}):wx.getNetworkType({success:function(e){var t=e.networkType;"wifi"!==t&&"none"!==t?wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){d.setData({isNotWifi:!0}),wx.setStorage({key:"SmallVideoCheckWifi",data:e.confirm?2:1}),e.confirm?d.setData({playConfirm:!0}):d.setData({playConfirm:!1})}}):d.setData({playConfirm:!0})},fail:function(){d.setData({playConfirm:!0})}})}catch(e){d.setData({playConfirm:!0})}}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/specification/play/video.js'});require("package2/pages/specification/play/video.js");$gwx6_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_35 || [];
function gz$gwx6_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([[7],[3,'title']])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[7],[3,'networkAwait']])
Z([3,'2'])
Z([[7],[3,'seriesid']])
Z(z[5])
Z([[2,'!'],[[7],[3,'listEmpty']]])
Z([[7],[3,'listEmpty']])
Z([3,'xs_iOS_9999999999_XCXSPSMSCCJJ_0000_70vn6mId'])
Z(z[10])
Z([3,'privacySetting'])
Z([3,'appInquiry'])
Z([1,false])
Z([3,'6000'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_35=true;
var x=['./package2/pages/specification/video.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_35_1()
var tIL=e_[x[0]].i
var oLL=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,oLL)
_ai(tIL,x[1],e_,x[0],2,2)
var xML=_v()
_(r,xML)
var oNL=_oz(z,7,e,s,gg)
var fOL=_gd(x[0],oNL,e_,d_)
if(fOL){
var cPL=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
xML.wxXCkey=3
fOL(cPL,cPL,xML,gg)
gg.f=cur_globalf
}
else _w(oNL,x[0],3,14)
var hQL=_mz(z,'switchtap',['hidden',8,'menucurrent',1,'seriesid',2,'seriesname',3],[],e,s,gg)
_(r,hQL)
var eJL=_v()
_(r,eJL)
if(_oz(z,12,e,s,gg)){eJL.wxVkey=1
var oRL=_n('activity-open-float')
_(eJL,oRL)
}
var bKL=_v()
_(r,bKL)
if(_oz(z,13,e,s,gg)){bKL.wxVkey=1
}
var cSL=_mz(z,'final-price',['linkId',14,'seriesid',1],[],e,s,gg)
_(r,cSL)
var oTL=_n('app-guide-addrule')
_(r,oTL)
var lUL=_n('app-privacy-setting')
_rz(z,lUL,'id',16,e,s,gg)
_(r,lUL)
var aVL=_mz(z,'app-inquiry',['scrollPage',-1,'id',17,'safeArea',1,'zIndex',2],[],e,s,gg)
_(r,aVL)
eJL.wxXCkey=1
eJL.wxXCkey=3
bKL.wxXCkey=1
tIL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/specification/video.wxml'] = [$gwx6_XC_35, './package2/pages/specification/video.wxml'];else __wxAppCode__['package2/pages/specification/video.wxml'] = $gwx6_XC_35( './package2/pages/specification/video.wxml' );
	;__wxRoute = "package2/pages/specification/video";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/specification/video.js";define("package2/pages/specification/video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),i=(e=require("../../../utils/util.js"))&&e.__esModule?e:{default:e};var a=require("../../../requests/request"),n=getApp(),o=null;function s(e,t){"begin"==e?getApp().ah_stat().pvBegin(t):"end"==e&&getApp().ah_stat().pvEnd(t)}Page({data:{networkAwait:!0,networkFailed:!1,videoType:0,seriesid:0,specid:0,title:"",list:[],listEmpty:!0},loadCarGuide:function(){var e=o.data,t=e.seriesid,i=e.videoType,n={data:{seriesId:0!==o.data.specid?0:t,specId:o.data.specid,videoType:i}};a.getCarGuide(n).then((function(e){null!==e.result?0===e.returncode&&o.setData({title:e.result.seriesname,infoid:e.result.infoid,videoType:e.result.videotype,listEmpty:!1,videoInfo:{avatar:e.result.author.avatar,author:e.result.author.nickname,title:e.result.title}},(function(){o.loadCarGuideVideo()})):o.setData({networkAwait:!1,listEmpty:!0})})).catch((function(e){console.log(e),o.setData({networkAwait:!1,networkFailed:!0})}))},loadCarGuideVideo:function(){var e=o.data,i={data:{infoId:e.infoid,returnAll:!1,enabled:!0,seriesId:e.seriesid,videoType:e.videoType}};console.log(i),a.getCarGuideVideo(i).then((function(e){if(0===e.returncode){var i=e.result.map((function(e){var i=e.videos.filter((function(e){return e.video}));return t(t({},e),{},{videos:i})}));i=i.filter((function(e){return e.videos.length>0})),o.setData({list:i,networkAwait:!1,networkFailed:!1})}})).catch((function(e){o.setData({networkAwait:!1,networkFailed:!0})}))},handlePlay:function(e){var t=e.currentTarget.dataset,i=t.id,a=t.index,n=o.data,s=n.title,d=n.seriesid,r=n.infoid,c=n.videoType,l=n.videoInfo;l=JSON.stringify(l),wx.navigateTo({url:"/package2/pages/specification/play/video?current=".concat(a,"&id=").concat(i,"&title=").concat(s,"&seriesid=").concat(d,"&infoid=").concat(r,"&videoType=").concat(c,"&videoInfo=").concat(l)})},handleSelectSpec:function(){var e="/view/selectSpec/index?pagefrom=book&seriesid=".concat(o.data.seriesid);o.data.specid&&(e="".concat(e,"&specid=").concat(o.data.specid));try{getApp().ah_stat().Event.stat("evt","click","selection_brand_series_videobook_changecar_click")}catch(e){}wx.navigateTo({url:e})},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_series_video_instructions_list_pv",e),o=this,e=i.default.handleParameters(e),this.data.seriesid=e.seriesid,this.setData({seriesid:e.seriesid}),e.specid&&(this.data.specid=e.specid);var t=n.globalData.locateArea?n.globalData.locateArea.cityid:110100;this.setData({cityId:t}),o.loadCarGuide()},reloadData:function(){o.setData({networkAwait:!0,networkFailed:!1}),o.loadCarGuide()},onReady:function(){},onShow:function(){o.data.selspec&&(this.data.specid=o.data.selspec.specid,o.loadCarGuide(),o.data.selspec=""),s("begin","selection_brand_series_chenjin_videobook_pv")},onHide:function(){s("end","selection_brand_series_chenjin_videobook_pv")},onUnload:function(){s("end","selection_brand_series_chenjin_videobook_pv")},onPullDownRefresh:function(){},onReachBottom:function(){},onShareTimeline:function(){var e=this.options,t=this.data.list,a="";return t.length>0&&t[0].videos.length>0&&(a=t[0].videos[0].video.img),{imageUrl:a,title:"汽车之家-视频说明书，一看就会，真6！",query:i.default.setQueryParam(e).replace("?","")}},onShareAppMessage:function(){var e="/package2/pages/specification/video?seriesid=".concat(this.data.seriesid);return this.data.specid&&(e="".concat(e,"&specid=").concat(this.data.specid)),getApp().globalShareAction({path:e})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/specification/video.js'});require("package2/pages/specification/video.js");$gwx6_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_36 || [];
function gz$gwx6_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_36=true;
var x=['./package2/pages/travel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/travel/index.wxml'] = [$gwx6_XC_36, './package2/pages/travel/index.wxml'];else __wxAppCode__['package2/pages/travel/index.wxml'] = $gwx6_XC_36( './package2/pages/travel/index.wxml' );
	;__wxRoute = "package2/pages/travel/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/travel/index.js";define("package2/pages/travel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../@babel/runtime/helpers/objectSpread2"),r=(e=require("../../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){var t=r.default.setQueryParam(a(a({},e),{},{type:25}));wx.redirectTo({url:"/detailpackage/pages/travel-detail/index".concat(t)})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/travel/index.js'});require("package2/pages/travel/index.js");$gwx6_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_37 || [];
function gz$gwx6_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_37=true;
var x=['./package2/pages/travel/strategy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/travel/strategy/index.wxml'] = [$gwx6_XC_37, './package2/pages/travel/strategy/index.wxml'];else __wxAppCode__['package2/pages/travel/strategy/index.wxml'] = $gwx6_XC_37( './package2/pages/travel/strategy/index.wxml' );
	;__wxRoute = "package2/pages/travel/strategy/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/travel/strategy/index.js";define("package2/pages/travel/strategy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../../@babel/runtime/helpers/objectSpread2"),r=(e=require("../../../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){var t=r.default.setQueryParam(a(a({},e),{},{type:212}));wx.redirectTo({url:"/detailpackage/pages/travel-detail/index".concat(t)})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/travel/strategy/index.js'});require("package2/pages/travel/strategy/index.js");$gwx6_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_38 || [];
function gz$gwx6_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'change'])
Z([1,true])
Z([3,'public-tab-list'])
Z([[7],[3,'cityPriceList']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'&&'],[[6],[[7],[3,'specPriceList']],[3,'length']],[[2,'!'],[[7],[3,'networkAwait']]]])
Z([[7],[3,'specPriceList']])
Z([3,'index'])
Z([3,'viewSpecDeatil'])
Z([3,'item__card'])
Z([[6],[[7],[3,'item']],[3,'invoicecounttip']])
Z([[6],[[7],[3,'item']],[3,'specid']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'avginvoiceprice']],[1,'--']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'specPriceList']],[3,'length']]],[[2,'!'],[[7],[3,'networkAwait']]]],[[2,'!'],[[7],[3,'networkFailed']]]])
Z([3,'暂无数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_38=true;
var x=['./package2/pages/vehicle-owner-price/component/all-spec-swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_38_1()
var oZL=_n('view')
_rz(z,oZL,'class',0,e,s,gg)
var f3L=_mz(z,'public-tab-list',['bind:change',1,'city',1,'id',2,'valuelist',3],[],e,s,gg)
_(oZL,f3L)
var c4L=_mz(z,'app-loading',['bind:reload',5,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(oZL,c4L)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,8,e,s,gg)){x1L.wxVkey=1
var h5L=_v()
_(x1L,h5L)
var o6L=function(o8L,c7L,l9L,gg){
var tAM=_mz(z,'view',['bindtap',11,'class',1,'data-invoicecounttip',2,'data-specid',3],[],o8L,c7L,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,15,o8L,c7L,gg)){eBM.wxVkey=1
}
eBM.wxXCkey=1
_(l9L,tAM)
return l9L
}
h5L.wxXCkey=2
_2z(z,9,o6L,e,s,gg,h5L,'item','index','index')
}
var o2L=_v()
_(oZL,o2L)
if(_oz(z,16,e,s,gg)){o2L.wxVkey=1
var bCM=_n('app-nodata')
_rz(z,bCM,'text',17,e,s,gg)
_(o2L,bCM)
}
x1L.wxXCkey=1
o2L.wxXCkey=1
o2L.wxXCkey=3
_(r,oZL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/component/all-spec-swiper/index.wxml'] = [$gwx6_XC_38, './package2/pages/vehicle-owner-price/component/all-spec-swiper/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/component/all-spec-swiper/index.wxml'] = $gwx6_XC_38( './package2/pages/vehicle-owner-price/component/all-spec-swiper/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/component/all-spec-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/component/all-spec-swiper/index.js";define("package2/pages/vehicle-owner-price/component/all-spec-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../../utils/debounce.js")),t=i(require("../../../../../utils/util.js"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{cityPriceList:Array,specPriceList:Array,specid:Number,seriesid:Number,changeCityid:Number,cityid:{type:Number,observer:"observerCityId"},networkAwait:{type:Boolean,value:!0},networkFailed:{type:Boolean,value:!1}},data:{Tabs:[{key:"0",value:"车系价格",show:!0}],currentKey:0,currentId:0},methods:{activeClick:(0,e.default)((function(e){var t=this.data.currentId,i=e.currentTarget.dataset.id;i!==t&&this.setData({currentId:i})})),viewSpecDeatil:(0,e.default)((function(e){var i=e.currentTarget.dataset,r=i.specid;if("暂无提车价"!==i.invoicecounttip){var a=this.data,c=a.seriesid,n=a.cityid,s=a.changeCityid,d=t.default.setQueryParam({seriesid:c,specid:r,cityid:n,changeCityid:s});wx.navigateTo({url:"/package2/pages/vehicle-owner-price/price-list/index".concat(d)}),getApp().ah_stat().Event.stat("evt","click","autowx_series_price_card_detail_click")}})),change:function(e){var t=e.detail.cityid;this.triggerEvent("change",{cityid:t})},onReload:function(){this.triggerEvent("onReload")},observerCityId:function(e,t){var i=this;e&&0!==parseInt(t)&&setTimeout((function(){var t=i.selectComponent("#public-tab-list");e&&t.upDateSelectCity(e,i.data.cityPriceList)}),800)}}});
},{isPage:false,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/component/all-spec-swiper/index.js'});require("package2/pages/vehicle-owner-price/component/all-spec-swiper/index.js");$gwx6_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_39 || [];
function gz$gwx6_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_39=true;
var x=['./package2/pages/vehicle-owner-price/component/final-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/component/final-price/index.wxml'] = [$gwx6_XC_39, './package2/pages/vehicle-owner-price/component/final-price/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/component/final-price/index.wxml'] = $gwx6_XC_39( './package2/pages/vehicle-owner-price/component/final-price/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/component/final-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/component/final-price/index.js";define("package2/pages/vehicle-owner-price/component/final-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=(e=require("../../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{seriesid:Number,specid:Number,linkid:String},data:{},methods:{tofinalPricePage:(0,i.default)((function(){var e=this.data,i=e.seriesid,t=e.specid,s=e.linkid;switch(getApp().inquiry({windowType:-1,seriesid:i,specid:t,linkid:s}),s){case"4|127|1837|0|206232|305710":getApp().ah_stat().Event.stat("evt","click","autowx_series_price_bottom_ask_click",{linkid:s});break;case"4|127|1837|0|206234|305711":getApp().ah_stat().Event.stat("evt","click","autowx_series_spec_price_bottom_ask_click",{linkid:s});break;case"4|127|1837|0|206235|305713":getApp().ah_stat().Event.stat("evt","click","autowx_series_spec_price_detail_bottom_ask_click",{linkid:s})}}))}});
},{isPage:false,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/component/final-price/index.js'});require("package2/pages/vehicle-owner-price/component/final-price/index.js");$gwx6_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_40 || [];
function gz$gwx6_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_40=true;
var x=['./package2/pages/vehicle-owner-price/component/line-canvas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_40_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/component/line-canvas/index.wxml'] = [$gwx6_XC_40, './package2/pages/vehicle-owner-price/component/line-canvas/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/component/line-canvas/index.wxml'] = $gwx6_XC_40( './package2/pages/vehicle-owner-price/component/line-canvas/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/component/line-canvas/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/component/line-canvas/index.js";define("package2/pages/vehicle-owner-price/component/line-canvas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=o(require("./charts/u-charts.min.js")),e=o(require("../../../../../utils/debounce"));function o(t){return t&&t.__esModule?t:{default:t}}var i={};Component({properties:{charts:{type:Object,observer:"drawLineChart"}},data:{cWidth:750,cHeight:450,pixelRatio:2,environment:""},methods:{drawLineChart:function(t){var e=this,o=t,i=1*wx.getSystemInfoSync().windowWidth,a=.6*wx.getSystemInfoSync().windowWidth,r=wx.getSystemInfoSync().pixelRatio,n=wx.getSystemInfoSync().platform;this.setData({cWidth:i,cHeight:a,pixelRatio:r,environment:n},(function(){e.getServerData(o,n)}))},getServerData:function(t,e){try{var o={categories:t.yearMonth,series:[{data:t.discount}]};"devtools"===e?this.drawCharts("TNXzMyBdorvZXjxejryLrTiGxPVqPKES",o):this.draw2DCharts("TNXzMyBdorvZXjxejryLrTiGxPVqPKES",o)}catch(t){console.log(t)}},draw2DCharts:function(e,o){var a=this;this.createSelectorQuery().in(this).select("#"+e).fields({node:!0,size:!0}).exec((function(r){if(r[0]){var n=r[0].node,l=n.getContext("2d");n.width=r[0].width*a.data.pixelRatio,n.height=r[0].height*a.data.pixelRatio,i[e]=new t.default({type:"area",context:l,width:a.data.cWidth*a.data.pixelRatio,height:a.data.cHeight*a.data.pixelRatio,categories:o.categories,series:o.series,canvas2d:!0,pixelRatio:a.data.pixelRatio,animation:!0,timing:"easeOut",duration:1e3,rotate:!1,rotateLock:!1,background:"#FFFFFF",color:["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],padding:[24,23,24,23],fontSize:13,fontColor:"#666666",dataLabel:!1,dataPointShape:!0,dataPointShapeType:"hollow",touchMoveLimit:60,enableScroll:!1,enableMarkLine:!1,legend:{show:!1,position:"bottom",float:"center",padding:50,margin:5,backgroundColor:"rgba(0,0,0,0)",borderColor:"rgba(0,0,0,0)",borderWidth:0,fontSize:13,fontColor:"#666666",lineHeight:11,hiddenColor:"#CECECE",itemGap:10},xAxis:{disableGrid:!0,disabled:!1,axisLine:!1,axisLineColor:"#CCCCCC",calibration:!1,fontColor:"#666666",fontSize:13,lineHeight:20,marginTop:0,rotateLabel:!1,rotateAngle:45,itemCount:5,boundaryGap:"justify",splitNumber:5,gridColor:"#CCCCCC",gridType:"dash",dashLength:4,gridEval:1,scrollShow:!1,scrollAlign:"left",scrollColor:"#A6A6A6",scrollBackgroundColor:"#EFEBEF",title:"",titleFontSize:13,titleOffsetY:0,titleOffsetX:0,titleFontColor:"#111E36"},yAxis:{gridType:"dash",dashLength:2,disabled:!1,disableGrid:!1,splitNumber:6,gridColor:"#E6E9F0",padding:40,showTitle:!0,data:[{type:"value",position:"left",disabled:!1,axisLine:!1,axisLineColor:"#CCCCCC",calibration:!1,fontColor:"#666666",fontSize:13,textAlign:"left",title:"",titleFontSize:11,titleOffsetY:-10,titleOffsetX:25,titleFontColor:"#111E36",max:null,tofix:null,unit:"%",formatter:""}]},extra:{area:{type:"straight",opacity:.2,addLine:!0,width:2,gradient:!1,activeType:"solid"},tooltip:{showBox:!0,showArrow:!0,showCategory:!1,borderWidth:0,borderRadius:0,borderColor:"#F0F3F8",borderOpacity:.7,bgColor:"#F0F3F8",bgOpacity:9,gridType:"dash",dashLength:4,gridColor:"#CCCCCC",boxPadding:3,fontSize:9,lineHeight:20,fontColor:"#111E36",legendShow:!1,legendShape:"auto",splitLine:!0,horizentalLine:!1,xAxisLabel:!1,yAxisLabel:!1,labelBgColor:"#FFFFFF",labelBgOpacity:.7,labelFontColor:"#666666"},markLine:{type:"solid",dashLength:4,data:[]}}}),setTimeout((function(){a.showDefaultTooltip()}),300)}else console.error("未获取到 context")}))},drawCharts:function(e,o){var a=this,r=wx.createCanvasContext(e,this);i[e]=new t.default({type:"area",context:r,width:this.data.cWidth,height:this.data.cHeight,categories:o.categories,series:o.series,animation:!0,timing:"easeOut",duration:1e3,rotate:!1,rotateLock:!1,background:"#FFFFFF",color:["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],padding:[24,23,24,23],fontSize:13,fontColor:"#666666",dataLabel:!1,dataPointShape:!0,dataPointShapeType:"hollow",touchMoveLimit:60,enableScroll:!1,enableMarkLine:!1,legend:{show:!1,position:"bottom",float:"center",padding:50,margin:5,backgroundColor:"rgba(0,0,0,0)",borderColor:"rgba(0,0,0,0)",borderWidth:0,fontSize:13,fontColor:"#666666",lineHeight:11,hiddenColor:"#CECECE",itemGap:10},xAxis:{disableGrid:!0,disabled:!1,axisLine:!1,axisLineColor:"#CCCCCC",calibration:!1,fontColor:"#666666",fontSize:13,lineHeight:20,marginTop:0,rotateLabel:!1,rotateAngle:45,itemCount:5,boundaryGap:"justify",splitNumber:5,gridColor:"#CCCCCC",gridType:"dash",dashLength:4,gridEval:1,scrollShow:!1,scrollAlign:"left",scrollColor:"#A6A6A6",scrollBackgroundColor:"#EFEBEF",title:"",titleFontSize:13,titleOffsetY:0,titleOffsetX:0,titleFontColor:"#111E36"},yAxis:{gridType:"dash",dashLength:2,disabled:!1,disableGrid:!1,splitNumber:6,gridColor:"#E6E9F0",padding:40,showTitle:!0,data:[{type:"value",position:"left",disabled:!1,axisLine:!1,axisLineColor:"#CCCCCC",calibration:!1,fontColor:"#666666",fontSize:13,textAlign:"left",title:"",titleFontSize:11,titleOffsetY:-10,titleOffsetX:25,titleFontColor:"#111E36",max:null,tofix:null,unit:"%",formatter:""}]},extra:{area:{type:"straight",opacity:.2,addLine:!0,width:2,gradient:!1,activeType:"solid"},tooltip:{showBox:!0,showArrow:!0,showCategory:!1,borderWidth:0,borderRadius:0,borderColor:"#F0F3F8",borderOpacity:.7,bgColor:"#F0F3F8",bgOpacity:9,gridType:"dash",dashLength:4,gridColor:"#CCCCCC",boxPadding:3,fontSize:9,lineHeight:20,fontColor:"#111E36",legendShow:!1,legendShape:"auto",splitLine:!0,horizentalLine:!1,xAxisLabel:!1,yAxisLabel:!1,labelBgColor:"#FFFFFF",labelBgOpacity:.7,labelFontColor:"#666666"},markLine:{type:"solid",dashLength:4,data:[]}}}),setTimeout((function(){a.showDefaultTooltip()}),300)},tap2DLineChart:(0,e.default)((function(t){try{t.changedTouches=[],t.changedTouches.unshift({x:t.detail.x-t.currentTarget.offsetLeft,y:t.detail.y-t.currentTarget.offsetTop}),i[t.target.id].getCurrentDataIndex(t),i[t.target.id].getLegendDataIndex(t),i[t.target.id].touchLegend(t),this._showTooltip(t)}catch(t){console.log(t)}})),_showTooltip:function(t){var e=this,o=this.cid,a=i[t.target.id].tooltipCustom;if(a&&null!=a){var r=void 0;a.x>=0&&a.y>=0&&(r={x:a.x,y:a.y+10}),i[t.target.id].showToolTip(t,{index:a.index,offset:r,textList:a.textList,formatter:function(t,i,a,r){return"string"==typeof _configUcharts.default.option[o].tooltipFormat&&_configUcharts.default.formatter[_configUcharts.default.option[o].tooltipFormat]?_configUcharts.default.formatter[_configUcharts.default.option[o].tooltipFormat](t,i,a,r):e._tooltipDefault(t,i,a,r)}})}else i[t.target.id].showToolTip(t,{formatter:function(e,a,r,n){if("string"==typeof i[t.target.id].tooltipFormat&&_configUcharts.default.formatter[_configUcharts.default.option[o].tooltipFormat])return _configUcharts.default.formatter[_configUcharts.default.option[o].tooltipFormat](e,a,r,n);this.textList=[{text:"降价幅度 : "+e.data+"%"},{text:"提车时间 : "+a}]}})},showDefaultTooltip:function(t){var e=this.data.charts,o=[{text:"降价幅度 : "+e.discount[e.discount.length-1]+"%"},{text:"提车时间 : "+e.yearMonth[e.yearMonth.length-1]}];i.TNXzMyBdorvZXjxejryLrTiGxPVqPKES.showToolTip({changedTouches:[{x:0,y:42}]},{index:e.discount.length-1,textList:o})}}});
},{isPage:false,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/component/line-canvas/index.js'});require("package2/pages/vehicle-owner-price/component/line-canvas/index.js");$gwx6_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_41 || [];
function gz$gwx6_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'page-loading'])
Z([a,[3,'background: '],[[7],[3,'background']],[3,';']])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_41=true;
var x=['./package2/pages/vehicle-owner-price/component/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_41_1()
var fGM=_v()
_(r,fGM)
if(_oz(z,0,e,s,gg)){fGM.wxVkey=1
var cHM=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,3,e,s,gg)){hIM.wxVkey=1
}
var oJM=_v()
_(cHM,oJM)
if(_oz(z,4,e,s,gg)){oJM.wxVkey=1
}
hIM.wxXCkey=1
oJM.wxXCkey=1
_(fGM,cHM)
}
fGM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/component/loading/index.wxml'] = [$gwx6_XC_41, './package2/pages/vehicle-owner-price/component/loading/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/component/loading/index.wxml'] = $gwx6_XC_41( './package2/pages/vehicle-owner-price/component/loading/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/component/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/component/loading/index.js";define("package2/pages/vehicle-owner-price/component/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{color:{type:String,value:""},background:{type:String,value:""},networkAwait:Boolean,networkFailed:Boolean},data:{},methods:{reloadData:function(){this.triggerEvent("reload",{})}}});
},{isPage:false,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/component/loading/index.js'});require("package2/pages/vehicle-owner-price/component/loading/index.js");$gwx6_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_42 || [];
function gz$gwx6_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'valuelist']],[3,'length']])
Z([[7],[3,'valuelist']])
Z([3,'index'])
Z([[7],[3,'spec']])
Z([[7],[3,'city']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_42=true;
var x=['./package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_42_1()
var oLM=_v()
_(r,oLM)
if(_oz(z,0,e,s,gg)){oLM.wxVkey=1
var lMM=_v()
_(oLM,lMM)
var aNM=function(ePM,tOM,bQM,gg){
var xSM=_v()
_(bQM,xSM)
if(_oz(z,3,ePM,tOM,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(bQM,oTM)
if(_oz(z,4,ePM,tOM,gg)){oTM.wxVkey=1
}
xSM.wxXCkey=1
oTM.wxXCkey=1
return bQM
}
lMM.wxXCkey=2
_2z(z,1,aNM,e,s,gg,lMM,'item','index','index')
}
oLM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'] = [$gwx6_XC_42, './package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml'] = $gwx6_XC_42( './package2/pages/vehicle-owner-price/component/public-tab-list/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/component/public-tab-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/component/public-tab-list/index.js";define("package2/pages/vehicle-owner-price/component/public-tab-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({properties:{valuelist:Array,spec:{type:Boolean,value:!1},city:{type:Boolean,value:!1}},data:{currentId:0},methods:{activeClick:(0,e.default)((function(t){var e=this,i=t.currentTarget.dataset,a=i.id,r=i.cityid,n=this.data.currentId;n!==a&&this.setData({currentId:-2===r?n:a},(function(){e.triggerEvent("change",{cityid:r,currentId:a})}))})),upDateSelectCity:function(t,e){var i=this,a=this.data.city;((t=Number(t))||0===t)&&a&&e.length?e.map((function(e,a){t===e.cityid&&i.setData({currentId:a})})):this.setData({currentId:0},(function(){i.triggerEvent("change",{cityid:t})}))}}});
},{isPage:false,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/component/public-tab-list/index.js'});require("package2/pages/vehicle-owner-price/component/public-tab-list/index.js");$gwx6_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_43 || [];
function gz$gwx6_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z(z[0])
Z(z[0])
Z([3,'app-navigation'])
Z([3,'提车价'])
Z([[7],[3,'networkAwaitPage']])
Z([3,'onReload'])
Z(z[6])
Z([1,false])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'specPriceList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'cityPriceList']],[3,'length']]]],[[2,'!'],[[7],[3,'networkAwaitPage']]]],[[2,'!'],[[7],[3,'networkFailedPage']]]])
Z([3,'暂无数据'])
Z([3,'container'])
Z([[7],[3,'seriesPriceInfo']])
Z([3,'header'])
Z(z[13])
Z([[7],[3,'cityname']])
Z(z[13])
Z([3,'main'])
Z([3,'extraction__carname'])
Z([[6],[[7],[3,'seriesPriceInfo']],[3,'extractioncarname']])
Z([[6],[[7],[3,'seriesPriceInfo']],[3,'lastFifteenUpdateNum']])
Z([3,'changeIndex'])
Z(z[0])
Z([[7],[3,'specPriceList']])
Z([[6],[[7],[3,'specPriceList']],[3,'length']])
Z([[2,'&&'],[[6],[[7],[3,'charts']],[3,'discount']],[[6],[[7],[3,'charts']],[3,'yearMonth']]])
Z([[7],[3,'charts']])
Z(z[22])
Z(z[7])
Z([[7],[3,'chosecityid']])
Z([[7],[3,'cityPriceList']])
Z([[7],[3,'cityid']])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'seriesid']])
Z(z[24])
Z([[7],[3,'specid']])
Z([3,'4|127|1837|0|206232|305710'])
Z(z[35])
Z(z[37])
Z(z[32])
Z(z[16])
Z([3,'appInquiry'])
Z([3,'series'])
Z([3,'9999'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_43=true;
var x=['./package2/pages/vehicle-owner-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_43_1()
var oXM=_mz(z,'app-navigation',['back',0,'background',1,'canBack',1,'home',2,'id',3,'title',4],[],e,s,gg)
_(r,oXM)
var cVM=_v()
_(r,cVM)
if(_oz(z,6,e,s,gg)){cVM.wxVkey=1
var cYM=_mz(z,'app-loading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(cVM,cYM)
}
var hWM=_v()
_(r,hWM)
if(_oz(z,10,e,s,gg)){hWM.wxVkey=1
var oZM=_n('app-nodata')
_rz(z,oZM,'text',11,e,s,gg)
_(hWM,oZM)
}
else{hWM.wxVkey=2
var l1M=_n('view')
_rz(z,l1M,'class',12,e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,13,e,s,gg)){a2M.wxVkey=1
var e4M=_n('view')
_rz(z,e4M,'class',14,e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,15,e,s,gg)){b5M.wxVkey=1
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,16,e,s,gg)){o6M.wxVkey=1
}
b5M.wxXCkey=1
o6M.wxXCkey=1
_(a2M,e4M)
}
var t3M=_v()
_(l1M,t3M)
if(_oz(z,17,e,s,gg)){t3M.wxVkey=1
var x7M=_n('view')
_rz(z,x7M,'class',18,e,s,gg)
var c0M=_n('view')
_rz(z,c0M,'class',19,e,s,gg)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,20,e,s,gg)){hAN.wxVkey=1
}
var oBN=_v()
_(c0M,oBN)
if(_oz(z,21,e,s,gg)){oBN.wxVkey=1
}
hAN.wxXCkey=1
oBN.wxXCkey=1
_(x7M,c0M)
var cCN=_mz(z,'public-tab-list',['bind:change',22,'spec',1,'valuelist',2],[],e,s,gg)
_(x7M,cCN)
var o8M=_v()
_(x7M,o8M)
if(_oz(z,25,e,s,gg)){o8M.wxVkey=1
}
var f9M=_v()
_(x7M,f9M)
if(_oz(z,26,e,s,gg)){f9M.wxVkey=1
var oDN=_n('line-canvas')
_rz(z,oDN,'charts',27,e,s,gg)
_(f9M,oDN)
}
o8M.wxXCkey=1
f9M.wxXCkey=1
f9M.wxXCkey=3
_(t3M,x7M)
}
var lEN=_mz(z,'all-spec-swiper',['bind:change',28,'bind:onReload',1,'changeCityid',2,'cityPriceList',3,'cityid',4,'networkAwait',5,'networkFailed',6,'seriesid',7,'specPriceList',8,'specid',9],[],e,s,gg)
_(l1M,lEN)
var aFN=_mz(z,'final-price',['linkid',38,'seriesid',1,'specid',2],[],e,s,gg)
_(l1M,aFN)
a2M.wxXCkey=1
t3M.wxXCkey=1
t3M.wxXCkey=3
_(hWM,l1M)
}
var tGN=_mz(z,'app-inquiry',['scrollPage',-1,'cityId',41,'cityName',1,'id',2,'page',3,'zIndex',4],[],e,s,gg)
_(r,tGN)
cVM.wxXCkey=1
cVM.wxXCkey=3
hWM.wxXCkey=1
hWM.wxXCkey=3
hWM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/index.wxml'] = [$gwx6_XC_43, './package2/pages/vehicle-owner-price/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/index.wxml'] = $gwx6_XC_43( './package2/pages/vehicle-owner-price/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/index.js";define("package2/pages/vehicle-owner-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=o(require("../../../requests/request")),a=o(require("../../../utils/debounce")),n=o(require("../../../service/location")),c=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var i={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var c=a?Object.getOwnPropertyDescriptor(e,n):null;c&&(c.get||c.set)?Object.defineProperty(i,n,c):i[n]=e[n]}i.default=e,r&&r.set(e,i);return i}(require("../../../utils/util"));function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}function o(e){return e&&e.__esModule?e:{default:e}}var u=getApp().globalData.navigationBarHeight;Page({data:{background:"transparent",seriesPriceInfo:null,cityPriceList:[],specPriceList:[],chosecityid:0,currentId:0,networkAwait:!0,networkFailed:!1,networkAwaitPage:!0,networkFailedPage:!1,charts:null},onLoad:function(e){var i=this;return r(t().mark((function r(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(getApp().ah_stat().Event.stat("evt","pv","autowx_series_price_pv"),!e){t.next=6;break}return a=e.seriesid,i.setData({seriesid:a}),t.next=6,i.getLocationInfo();case 6:return t.next=8,i.loadPageData();case 8:case"end":return t.stop()}}),r)})))()},onReady:function(){},onShow:function(){var e=this,t=this.data,r=t.selcity,i=t.cityid;if(r){if(r.id===i)return;this.setData({cityid:r.id,cityname:r.name,chosecityid:r.id,networkFailed:!1,networkAwait:!0,specPriceList:[],cityPriceList:[]},(function(){e.loadPageData()}))}},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=this.data.seriesPriceInfo,r=c.setQueryParam(e({},this.options));return getApp().globalShareAction({title:"汽车生活由此开始",imageUrl:t.carimage,path:"/package2/pages/vehicle-owner-price/index".concat(r)})},onPageScroll:function(e){e.scrollTop<=u?this.setData({background:"transparent"}):this.setData({background:"#FFFFFF"})},getLocationInfo:function(){var e=this;return r(t().mark((function r(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.default.getArea();case 2:i=t.sent,e.data.cityid=i.cityid,e.data.cityname=i.cityname,e.data.chosecityid=i.cityid,e.setData({cityid:i.cityid,cityname:i.cityname,chosecityid:i.cityid});case 7:case"end":return t.stop()}}),r)})))()},loadPageData:function(){this.getSeriesOwnerPriceInfo()},getSeriesOwnerPriceInfo:function(){var e=arguments,a=this;return r(t().mark((function r(){var n,c,s,o,u,d,l,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=!(e.length>0&&void 0!==e[0])||e[0],t.prev=1,c=a.data,s=c.seriesid,o=c.cityid,u=c.chosecityid,t.next=5,i.default.getSeriesOwnerPriceInfo({data:{seriesid:s,cityid:o,chosecityid:u}});case 5:if(0===(d=t.sent).returncode){t.next=8;break}throw d;case 8:l=d.result,f={seriesname:l.seriesname,price:l.price,carimage:l.carimage,extractioncarname:l.extractioncarname,lastFifteenUpdateNum:l.lastFifteenUpdateNum,extractioncarprice:l.extractioncarprice,discountStr:l.discountStr},a.setData({seriesPriceInfo:f},(function(){n&&a.getChartsInfoList(),a.getSpecOwnerPriceList()})),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(1),console.log(t.t0);case 16:case"end":return t.stop()}}),r,null,[[1,13]])})))()},getSpecOwnerPriceList:function(){var e=this;return r(t().mark((function r(){var a,n,c,s,o,u,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=e.data,n=a.seriesid,c=a.cityid,s=a.chosecityid,t.next=4,i.default.getSpecOwnerPrice({data:{seriesid:n,cityid:c,chosecityid:s}});case 4:if(0===(o=t.sent).returncode){t.next=7;break}throw o;case 7:u=o.result,d=u.cityinfo.clist,l=u.specinfo.slist,e.setData({cityPriceList:d,specPriceList:l,networkAwait:!1,networkAwaitPage:!1}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(0),e.setData({networkFailed:!0,networkAwait:!1,networkAwaitPage:!1,networkFailedPage:!0,specPriceList:[],cityPriceList:[]}),console.log(t.t0);case 15:case"end":return t.stop()}}),r,null,[[0,11]])})))()},getChartsInfoList:function(){var e=this;return r(t().mark((function r(){var a,n,c,s,o,u,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,n=a.seriesid,c=a.cityid,t.next=3,i.default.getChartsPriceInfo({data:{seriesid:n,cityid:c}});case 3:if(0===(s=t.sent).returncode&&s.result.trendChartInfo.chart.length){t.next=6;break}throw s;case 6:o=s.result,u=o.trendChartInfo.chart,d=[],l=[],u.map((function(e){d.push(Number(e.discount.replace("%",""))),l.push(e.month)})),e.setData({charts:{discount:d,yearMonth:l}});case 12:case"end":return t.stop()}}),r)})))()},changeIndex:function(e){var t=this,r=e.detail,i=r.currentId,a=r.cityid;-2===a?(this.selectCity(a),getApp().ah_stat().Event.stat("evt","click","autowx_series_price_list_city_click")):a||0===a?(this.setData({chosecityid:a,networkAwait:!0},(function(){t.getSeriesOwnerPriceInfo(!1)})),getApp().ah_stat().Event.stat("evt","click","autowx_series_price_list_city_click")):(this.setData({currentId:i}),getApp().ah_stat().Event.stat("evt","click","autowx_series_price_spec_click"))},selectCity:(0,a.default)((function(e){wx.navigateTo({url:"/view/city/index"}),-2!==e&&getApp().ah_stat().Event.stat("evt","click","autowx_series_price_city_click")}),300),onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){e.getSeriesOwnerPriceInfo()}))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/index.js'});require("package2/pages/vehicle-owner-price/index.js");$gwx6_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_44 || [];
function gz$gwx6_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'list__box'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'裸车价:']])
Z(z[4])
Z([3,'4|127|1837|0|206235|305713'])
Z([[7],[3,'seriesid']])
Z([[7],[3,'specid']])
Z([3,'appInquiry'])
Z([3,'9999'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_44=true;
var x=['./package2/pages/vehicle-owner-price/price-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_44_1()
var bIN=_n('view')
_rz(z,bIN,'class',0,e,s,gg)
var oJN=_v()
_(bIN,oJN)
var xKN=function(fMN,oLN,cNN,gg){
var oPN=_n('view')
_rz(z,oPN,'class',3,fMN,oLN,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,4,fMN,oLN,gg)){cQN.wxVkey=1
}
var oRN=_v()
_(oPN,oRN)
if(_oz(z,5,fMN,oLN,gg)){oRN.wxVkey=1
}
cQN.wxXCkey=1
oRN.wxXCkey=1
_(cNN,oPN)
return cNN
}
oJN.wxXCkey=2
_2z(z,1,xKN,e,s,gg,oJN,'item','index','index')
var lSN=_mz(z,'final-price',['linkid',6,'seriesid',1,'specid',2],[],e,s,gg)
_(bIN,lSN)
_(r,bIN)
var aTN=_mz(z,'app-inquiry',['scrollPage',-1,'id',9,'zIndex',1],[],e,s,gg)
_(r,aTN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/price-detail/index.wxml'] = [$gwx6_XC_44, './package2/pages/vehicle-owner-price/price-detail/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/price-detail/index.wxml'] = $gwx6_XC_44( './package2/pages/vehicle-owner-price/price-detail/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/price-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/price-detail/index.js";define("package2/pages/vehicle-owner-price/price-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(e=require("../../../../requests/request"))&&e.__esModule?e:{default:e};Page({data:{priceid:0,cityid:0,list:[],seriesname:"",specname:"",datatime:"",directPrice:""},onLoad:function(e){var t=this;getApp().ah_stat().Event.stat("evt","pv","autowx_series_spec_price_detail_pv"),e&&this.setData(i({},e),(function(){t.carPriceDetail()}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},carPriceDetail:function(){var e=this;return r(t().mark((function r(){var i,n,c,s,o,u,d,l,p,f,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.priceid,c=i.cityid,s={data:{priceid:n,cityid:c,pluginversion:"11.36.0"}},t.prev=2,t.next=5,a.default.getCarPriceDetail(s);case 5:if(0===(o=t.sent).returncode){t.next=8;break}throw o;case 8:u=o.result,d=u.list,l=u.seriesname,p=u.specname,f=u.datatime,m=u.directPrice,e.setData({list:d,seriesname:l,specname:p,datatime:f,directPrice:m}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(2),console.log(t.t0);case 15:case"end":return t.stop()}}),r,null,[[2,12]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/price-detail/index.js'});require("package2/pages/vehicle-owner-price/price-detail/index.js");$gwx6_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_45 || [];
function gz$gwx6_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z(z[0])
Z(z[0])
Z([3,'app-navigation'])
Z([3,'提车价'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'citylist']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'specList']],[3,'length']]]],[[2,'!'],[[7],[3,'networkAwaitPage']]]],[[2,'!'],[[7],[3,'networkFailedPage']]]],[[7],[3,'showAPPNodata']]])
Z([3,'暂无数据'])
Z([[2,'||'],[[7],[3,'networkAwaitPage']],[[7],[3,'networkFailedPage']]])
Z([3,'onReloadPage'])
Z([[7],[3,'networkAwaitPage']])
Z([[7],[3,'networkFailedPage']])
Z([[6],[[7],[3,'citylist']],[3,'length']])
Z([3,'container'])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'citylist']],[3,'length']]],[1,'background-image: none;'],[1,'']])
Z(z[12])
Z([3,'header__box'])
Z([3,'manu__facturer__price'])
Z([[2,'!=='],[[7],[3,'manufacturerprice']],[1,'暂无数据']])
Z([[2,'!=='],[[7],[3,'price']],[1,'暂无数据']])
Z([[2,'!=='],[[7],[3,'discountprice']],[1,'暂无数据']])
Z([[7],[3,'advisorynum']])
Z([3,'updateIndex'])
Z(z[0])
Z([3,'public-tab-list'])
Z([[7],[3,'citylist']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'main'])
Z([[2,'&&'],[[6],[[7],[3,'specList']],[3,'length']],[[2,'!'],[[7],[3,'networkAwait']]]])
Z([[2,'>='],[[6],[[7],[3,'specList']],[3,'length']],[1,10]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'specList']],[3,'length']]],[[2,'!'],[[7],[3,'networkFailed']]]])
Z(z[7])
Z([3,'4|127|1837|0|206234|305711'])
Z([[7],[3,'seriesid']])
Z([[7],[3,'specid']])
Z([3,'appInquiry'])
Z([3,'9999'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_45=true;
var x=['./package2/pages/vehicle-owner-price/price-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_45_1()
var xYN=_mz(z,'app-navigation',['back',0,'background',1,'canBack',1,'home',2,'id',3,'title',4],[],e,s,gg)
_(r,xYN)
var eVN=_v()
_(r,eVN)
if(_oz(z,6,e,s,gg)){eVN.wxVkey=1
var oZN=_n('app-nodata')
_rz(z,oZN,'text',7,e,s,gg)
_(eVN,oZN)
}
var bWN=_v()
_(r,bWN)
if(_oz(z,8,e,s,gg)){bWN.wxVkey=1
var f1N=_mz(z,'app-loading-page',['bind:reload',9,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(bWN,f1N)
}
var oXN=_v()
_(r,oXN)
if(_oz(z,12,e,s,gg)){oXN.wxVkey=1
var c2N=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,15,e,s,gg)){h3N.wxVkey=1
var o4N=_n('view')
_rz(z,o4N,'class',16,e,s,gg)
var o6N=_n('view')
_rz(z,o6N,'class',17,e,s,gg)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,18,e,s,gg)){l7N.wxVkey=1
}
var a8N=_v()
_(o6N,a8N)
if(_oz(z,19,e,s,gg)){a8N.wxVkey=1
}
var t9N=_v()
_(o6N,t9N)
if(_oz(z,20,e,s,gg)){t9N.wxVkey=1
}
l7N.wxXCkey=1
a8N.wxXCkey=1
t9N.wxXCkey=1
_(o4N,o6N)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,21,e,s,gg)){c5N.wxVkey=1
}
c5N.wxXCkey=1
_(h3N,o4N)
}
var e0N=_mz(z,'public-tab-list',['bind:change',22,'city',1,'id',2,'valuelist',3],[],e,s,gg)
_(c2N,e0N)
var bAO=_mz(z,'app-loading',['bind:reload',26,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(c2N,bAO)
var oBO=_n('view')
_rz(z,oBO,'class',29,e,s,gg)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,30,e,s,gg)){xCO.wxVkey=1
var fEO=_v()
_(xCO,fEO)
if(_oz(z,31,e,s,gg)){fEO.wxVkey=1
var cFO=_mz(z,'app-load-more',['endText',32,'loadEnd',1],[],e,s,gg)
_(fEO,cFO)
}
fEO.wxXCkey=1
fEO.wxXCkey=3
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,34,e,s,gg)){oDO.wxVkey=1
var hGO=_n('app-nodata')
_rz(z,hGO,'text',35,e,s,gg)
_(oDO,hGO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
oDO.wxXCkey=1
oDO.wxXCkey=3
_(c2N,oBO)
var oHO=_mz(z,'final-price',['linkid',36,'seriesid',1,'specid',2],[],e,s,gg)
_(c2N,oHO)
h3N.wxXCkey=1
_(oXN,c2N)
}
var cIO=_mz(z,'app-inquiry',['scrollPage',-1,'id',39,'zIndex',1],[],e,s,gg)
_(r,cIO)
eVN.wxXCkey=1
eVN.wxXCkey=3
bWN.wxXCkey=1
bWN.wxXCkey=3
oXN.wxXCkey=1
oXN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/vehicle-owner-price/price-list/index.wxml'] = [$gwx6_XC_45, './package2/pages/vehicle-owner-price/price-list/index.wxml'];else __wxAppCode__['package2/pages/vehicle-owner-price/price-list/index.wxml'] = $gwx6_XC_45( './package2/pages/vehicle-owner-price/price-list/index.wxml' );
	;__wxRoute = "package2/pages/vehicle-owner-price/price-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/vehicle-owner-price/price-list/index.js";define("package2/pages/vehicle-owner-price/price-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),n=r(require("../../../../requests/request")),s=r(require("../../../../utils/debounce")),c=r(require("../../../../utils/util.js"));function r(e){return e&&e.__esModule?e:{default:e}}function o(e){return e&&e.length?(e.map((function(e){e.valuelist.map((function(e){"购车城市:"===e.name&&(e.value=e.value.replace(/, */g,", "))}))})),e):[]}Page({data:{background:"transparent",specList:[],priceInfo:null,seriesid:0,specid:0,cityid:0,chosecityid:0,networkAwait:!0,networkFailed:!1,networkAwaitPage:!0,networkFailedPage:!1,citylist:[],linkid:"4|127|1837|0|206233|305711",pageLoading:!0,pageEnd:!1,pageIndex:2,pageSize:10,order:0,showAPPNodata:!0},onLoad:function(e){var t=this;getApp().ah_stat().Event.stat("evt","pv","autowx_series_spec_pv"),e&&this.setData(a(a({},e),{},{chosecityid:e.changeCityid?e.changeCityid:e.cityid}),(function(){t.getOwnerPriceList("onLoad")}))},onReady:function(){},onShow:function(){var e=this;if(this.data.selectedSpec){var a=this.data,n=a.specid,s=a.selectedSpec.specid;s!==n&&this.setData({specid:s,networkFailed:!1,networkAwait:!0,specList:[]},i(t().mark((function i(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.getOwnerPriceList("onShow");case 1:case"end":return t.stop()}}),i)})))),this.data.selectedSpec=""}},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.data.specList.length&&this.getOwnerPricedetailList()},onShareAppMessage:function(){},onPageScroll:function(e){e.scrollTop>30?this.setData({background:"#FFFFFF"}):this.setData({background:"transparent"})},getOwnerPriceList:function(e){var s=this;return i(t().mark((function i(){var c,r,d,l,p,u,h,g,w,f,k,v,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c=s.data,r=c.seriesid,d=c.specid,l=c.cityid,p=c.chosecityid,u=c.changeCityid,h={data:{seriesid:r,specid:d,cityid:l,chosecityid:p}},t.prev=2,t.next=5,n.default.getOwnerPriceList(h);case 5:if(0===(g=t.sent).returncode){t.next=8;break}throw g;case 8:w=g.result,f=w.owerpriceinfo.olist,k=w.priceinfo,v=w.specbaseinfo,y=o(f),s.setData(a(a(a({specList:y||[]},k),v),{},{networkAwait:!1,networkAwaitPage:!1}),(function(){if("onLoad"===e||"onShow"===e){var t=u;if("onShow"===e&&k&&k.citylist.length&&(t=k.citylist[0].cityid,k.citylist.length=null),k.citylist.length)s.selectComponent("#public-tab-list").upDateSelectCity(t,k.citylist)}})),t.next=17;break;case 13:t.prev=13,t.t0=t.catch(2),"onLoad"===e?s.setData({networkFailedPage:!0,networkAwaitPage:!1}):s.setData({networkFailed:!0,networkAwait:!1,specList:[]}),console.log(t.t0);case 17:case"end":return t.stop()}}),i,null,[[2,13]])})))()},getOwnerPricedetailList:function(){var a=this;return i(t().mark((function i(){var s,c,r,d,l,p,u,h,g,w,f,k,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=a.data,c=s.seriesid,r=s.specid,d=s.cityid,l=s.pageIndex,p=s.pageSize,u=s.specList,h=s.chosecityid,g={data:{seriesid:c,specid:r,pageindex:l,order:0,pagesize:p,chosecityid:h,cityid:d,pm:1,pluginversion:"11.36.0"}},t.next=4,n.default.getOwnerPricedetailInfo(g);case 4:if(0===(w=t.sent).returncode){t.next=7;break}throw w;case 7:f=w.result,k=f.owerpricelist,v=o(k),a.setData({specList:[].concat(e(u),e(v)),pageEnd:!v.length||v.length<p},(function(){a.data.pageIndex++}));case 11:case"end":return t.stop()}}),i)})))()},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){e.getOwnerPriceList()}))},onReloadPage:function(){var e=this;this.setData({networkAwaitPage:!0,networkFailedPage:!1},(function(){e.getOwnerPriceList("onLoad")}))},viewCardDetail:(0,s.default)((function(e){var t=e.currentTarget.dataset.priceid,i=this.data,a=i.cityid,n=i.seriesid,s=i.specid,r=c.default.setQueryParam({priceid:t,cityid:a,seriesid:n,specid:s});wx.navigateTo({url:"/package2/pages/vehicle-owner-price/price-detail/index".concat(r)}),getApp().ah_stat().Event.stat("evt","click","autowx_series_spec_price_card_detail_click")})),selectSpec:(0,s.default)((function(){var e=this.data,t=e.seriesid,i=e.specid;wx.navigateTo({url:"/publicPackage/pages/selectSpec/index?seriesid=".concat(t,"&specid=").concat(i,"&extentName=jijiang")}),getApp().ah_stat().Event.stat("evt","click","autowx_series_spec_change_click")})),tofinalPricePage:(0,s.default)((function(){var e=this.data,t=e.seriesid,i=e.specid,a=e.linkid;getApp().inquiry({windowType:-1,seriesid:t,specid:i,linkid:a}),getApp().ah_stat().Event.stat("evt","click","autowx_series_spec_top_ask_click",{linkid:a})})),updateIndex:function(e){var t=this,i=e.detail.cityid,a=this.data.chosecityid;this.setData({chosecityid:0===i||i?i:a,networkAwait:!0,networkFailed:!1,showAPPNodata:!1},(function(){t.data.pageIndex=2,t.getOwnerPriceList()})),getApp().ah_stat().Event.stat("evt","click","autowx_series_spec_list_city_click")}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/vehicle-owner-price/price-list/index.js'});require("package2/pages/vehicle-owner-price/price-list/index.js");$gwx6_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_46 || [];
function gz$gwx6_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([[7],[3,'title']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[[7],[3,'sharePosterInfo']]])
Z([3,'shareCloseClick'])
Z([3,'shareSuccessClick'])
Z([a,[3,'interactivePoster__'],[[7],[3,'index']]])
Z([[7],[3,'sharePosterInfo']])
Z([3,'1'])
Z([[7],[3,'seriesid']])
Z([[7],[3,'seriesname']])
Z([[2,'!'],[[7],[3,'listEmpty']]])
Z(z[6])
Z([3,'videoitemBox'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[[7],[3,'playConfirm']]])
Z([[7],[3,'isShowCover']])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'controls'])
Z([3,'addZan'])
Z([3,'right-t1'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'islike']]])
Z([[6],[[7],[3,'item']],[3,'islike']])
Z([[6],[[7],[3,'item']],[3,'topictitle']])
Z([[7],[3,'isPause']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[[7],[3,'seriesInfo']]])
Z([[7],[3,'listEmpty']])
Z([3,'appInquiry'])
Z([3,'appLogin'])
Z([1,5004])
Z([1,30])
Z([3,'clickReply'])
Z([3,'renewLike'])
Z([3,'sendCommentCount'])
Z([1,0])
Z([3,'comment-pop'])
Z([[6],[[6],[[7],[3,'list']],[[7],[3,'activeIndex']]],[3,'videoid']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_46=true;
var x=['./package2/pages/xiaoshipin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_46_1()
var tMO=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,tMO)
var eNO=_v()
_(r,eNO)
var bOO=function(xQO,oPO,oRO,gg){
var cTO=_v()
_(oRO,cTO)
if(_oz(z,8,xQO,oPO,gg)){cTO.wxVkey=1
var hUO=_mz(z,'interactive-poster',['bind:close',9,'bind:success',1,'id',2,'sharedata',3],[],xQO,oPO,gg)
_(cTO,hUO)
}
cTO.wxXCkey=1
cTO.wxXCkey=3
return oRO
}
eNO.wxXCkey=4
_2z(z,6,bOO,e,s,gg,eNO,'item','index','index')
var oVO=_mz(z,'switchtap',['menucurrent',13,'seriesid',1,'seriesname',2],[],e,s,gg)
_(r,oVO)
var lKO=_v()
_(r,lKO)
if(_oz(z,16,e,s,gg)){lKO.wxVkey=1
var cWO=_v()
_(lKO,cWO)
var oXO=function(aZO,lYO,t1O,gg){
var b3O=_n('view')
_rz(z,b3O,'class',18,aZO,lYO,gg)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,19,aZO,lYO,gg)){o4O.wxVkey=1
}
var x5O=_v()
_(b3O,x5O)
if(_oz(z,20,aZO,lYO,gg)){x5O.wxVkey=1
var o6O=_mz(z,'view',['bindtouchend',21,'bindtouchstart',1,'class',2],[],aZO,lYO,gg)
var o0O=_mz(z,'view',['catchtap',24,'class',1],[],aZO,lYO,gg)
var cAP=_v()
_(o0O,cAP)
if(_oz(z,26,aZO,lYO,gg)){cAP.wxVkey=1
}
var oBP=_v()
_(o0O,oBP)
if(_oz(z,27,aZO,lYO,gg)){oBP.wxVkey=1
}
cAP.wxXCkey=1
oBP.wxXCkey=1
_(o6O,o0O)
var f7O=_v()
_(o6O,f7O)
if(_oz(z,28,aZO,lYO,gg)){f7O.wxVkey=1
}
var c8O=_v()
_(o6O,c8O)
if(_oz(z,29,aZO,lYO,gg)){c8O.wxVkey=1
}
var h9O=_v()
_(o6O,h9O)
if(_oz(z,30,aZO,lYO,gg)){h9O.wxVkey=1
}
f7O.wxXCkey=1
c8O.wxXCkey=1
h9O.wxXCkey=1
_(x5O,o6O)
}
o4O.wxXCkey=1
x5O.wxXCkey=1
_(t1O,b3O)
return t1O
}
cWO.wxXCkey=2
_2z(z,17,oXO,e,s,gg,cWO,'item','index','')
}
var aLO=_v()
_(r,aLO)
if(_oz(z,31,e,s,gg)){aLO.wxVkey=1
}
var lCP=_n('app-inquiry')
_rz(z,lCP,'id',32,e,s,gg)
_(r,lCP)
var aDP=_n('app-guide-addrule')
_(r,aDP)
var tEP=_mz(z,'app-user-login',['id',33,'zIndex',1],[],e,s,gg)
_(r,tEP)
var eFP=_mz(z,'comment-list-pop',['appid',35,'bind:clickReply',1,'bind:renewLike',2,'bind:sendCommentCount',3,'bizType',4,'id',5,'objectid',6],[],e,s,gg)
_(r,eFP)
var bGP=_n('app-privacy-setting')
_rz(z,bGP,'id',42,e,s,gg)
_(r,bGP)
lKO.wxXCkey=1
aLO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/xiaoshipin/index.wxml'] = [$gwx6_XC_46, './package2/pages/xiaoshipin/index.wxml'];else __wxAppCode__['package2/pages/xiaoshipin/index.wxml'] = $gwx6_XC_46( './package2/pages/xiaoshipin/index.wxml' );
	;__wxRoute = "package2/pages/xiaoshipin/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/xiaoshipin/index.js";define("package2/pages/xiaoshipin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t},s=require("../../../service/getWxCode.js");var n,o,r,l,d=require("../../../requests/request"),c=require("../../../service/user.js"),u=require("../../../utils/util.js"),p="xs_wxapp_9999999999_WXQCZJXCXXSPXQYXDJ_0000_J3m5BWcN",h=0,m=0,g=!1,v=!1;function f(t,e){if(!t.data.loadingReplyList){var a=t.data.order;t.setData({loadingReplyList:!0});void 0===e&&(e=1);var i=0;1==e?i=function(t){return t&&t.length>0?t[t.length-1].replyId:0}(t.data.commentList):-1==e&&(i=function(t){return t&&t.length>0?t[0].replyId:0}(t.data.commentList),a=0==a?1:0),t.setData({loadingPageEnd:!1}),d.replyCommentsShowmore({data:{objId:t.data.list[t.data.activeIndex].videoid,next:i,order:a,appid:30}}).then((function(a){a&&0==a.returncode&&a.result&&a.result.length>0?(a.result.map((function(t){t.replyContent_encoded=encodeURIComponent(t.replyContent)})),10==a.result.length?t.setData({loadingReplyList:!0,loadingPageEnd:!1}):t.setData({loadingReplyList:!1,loadingPageEnd:!0}),t.setData({replyLoading:!1}),function(t,e,a){console.log("bindReplyList"),e&&0!=e.length||(e=[]);var i=t.data.replyLikeList;e.forEach((function(t){var e=void 0!==t.likeCount?t.likeCount:t.replyUpCount;i[t.replyId]={count:e,like:!1}})),t.setData({replyLikeList:i});var s=[];if(1==a)s=t.data.commentList.concat(e);else if(-1==a)e.reverse(),s=e.concat(t.data.commentList);else{if(0!=a)return;s=e}console.log(456),t.setData({commentList:s,loadingReplyList:!1})}(t,a.result,e)):(0==i&&t.setData({commentList:[]}),t.setData({loadingPageEnd:!0}),setTimeout((function(){t.setData({loadingReplyList:!1})}),1e3))}))}}Page({data:{activeIndex:0,isPause:!1,list:[],commentList:[],replyLikeList:{},replyLayerShow:!1,isplay:!0,isShowCover:!0,playConfirm:!1,navigationBarHeight:getApp().globalData.navigationBarHeight,seriesCardTranslateY:200,showPoster:!1,sharedata:null,commentCount:0},onLoad:function(t){for(var e in getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_series_littlevideo_pv",t),this.data.series_id=t.seriesid,console.log(t),this.setData({title:t.seriesname||"小视频",seriesid:t.seriesid,seriesname:t.seriesname}),"/"+this.__route__+"?",t)"".concat(e,"=").concat(t[e],"&");h=0,m=0,g=!1,v=!1,this.getData(),this.getNetworkType()},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{getApp().ah_stat().pvBegin("autowx_selection_brand_series_quickvideo_pv")}catch(t){console.log(t)}},onHide:function(){try{var t={seriesid:this.data.seriesid};getApp().ah_stat().pvEnd("autowx_selection_brand_series_quickvideo_pv",t)}catch(t){console.log(t)}},onUnload:function(){try{var t={seriesid:this.data.seriesid};getApp().ah_stat().pvEnd("autowx_selection_brand_series_quickvideo_pv",t)}catch(t){console.log(t)}clearTimeout(r),clearTimeout(l)},onShareAppMessage:function(t){this.setData({navigationHidden:!0,navigationBarHeight:0});var e=this.data,a=e.activeIndex,i=e.list;return getApp().globalShareAction({title:i[a].videotitle,imageUrl:i[a].videoimg,path:"/package2/pages/xiaoshipin/index?id=".concat(this.data.series_id)})},onShareTimeline:function(){var t=this.options,e=this.data,a=e.list,i=e.activeIndex,s=u.setQueryParam(t).replace("?","");return{imageUrl:a[i].videoimg,title:"汽车之家-人人都是创作者，记录有趣好玩的车生活",query:s}},shareTap:(0,i.default)(a(e().mark((function t(){var a,i,n,o,r,l=this;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=this.data,i=a.activeIndex,n=a.list,o=n[i],t.next=4,(0,s.getWxCode)(11,o.videoid);case 4:r=t.sent,this.setData({sharePosterInfo:{title:o.videotitle,avatar:o.author.portrait||"https://x.autoimg.cn/news/miniprogram/touxiang2.png",author:o.author.nickname,viewcount:u.handelViewCount(o.playcount||0),img:o.videoimg34,codeImg:r}},(function(){l.selectComponent("#interactivePoster__".concat(i)).handlePoster("refresh")}));case 6:case"end":return t.stop()}}),t,this)}))),300),shareCloseClick:function(){this.setData({sharePosterInfo:null})},seriesCardBtnTap:function(){var t=this.data,e=t.list,a=t.activeIndex;if(0!=e.length)try{var i=e[a].seriesIds.split(",")[0];getApp().inquiry({linkid:p,seriesid:i}),getApp().ah_stat().Event.stat("evt","click","autowx_index_xvideo_detail_askprice_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:p,seriesid:i})}catch(t){console.error(t)}},getSeriesInfo:function(){var t=this,e=this.data,a=e.list,i=e.activeIndex,s=e.pageFrom;if(0!=a.length&&"explain"!=s)try{var n=a[i].seriesIds;if(!n)return;if(!n.split(",")[0])return;var o={data:{seriesid:n.split(",")[0]}};d.getSeriesInfoById(o).then((function(e){if(0==e.returncode){var a=e.result;a&&(20==a.state||30==a.state||10==a.state&&"暂无报价"!=a.price)&&(getApp().ah_stat().Event.stat("evt","show","autowx_index_xvideo_detail_price_pv"),t.setData({seriesInfo:a},(function(){t.setData({seriesCardTranslateY:0}),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:p,seriesid:a.id}),l=setTimeout((function(){t.setData({seriesCardTranslateY:200})}),1e4)})))}}))}catch(t){console.error(t)}},getNetworkType:function(){var t=this;try{var e=wx.getStorageSync("SmallVideoCheckWifi");e&&1!==e?t.setData({playConfirm:!0}):wx.getNetworkType({success:function(e){var a=e.networkType;"wifi"!==a&&"none"!==a?wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){wx.setStorage({key:"SmallVideoCheckWifi",data:e.confirm?2:1}),e.confirm?t.setData({playConfirm:!0}):t.setData({playConfirm:!1})}}):t.setData({playConfirm:!0})},fail:function(){t.setData({playConfirm:!0})}})}catch(e){t.setData({playConfirm:!0})}},touchStart:function(t){var e=t.changedTouches[0].pageY;h=e},stopPageScroll:function(){},touchEnd:function(t){var e=this,a=t.changedTouches[0].pageY,i=this.data.activeIndex;this.data.isplay||(clearTimeout(o),clearTimeout(n)),h-a>60&&this.data.list.length!=i+1?(i+=1,this.setData({isPause:!1,isplay:!1,isShowCover:!1},(function(){e.setData({seriesInfo:null,seriesCardTranslateY:200,activeIndex:i}),clearTimeout(r),clearTimeout(l),r=setTimeout((function(){e.getSeriesInfo()}),2e3)})),o=setTimeout((function(){e.setData({isplay:!0})}),500),n=setTimeout((function(){e.setData({isShowCover:!0}),e.data.isPause=!0,e.bindZanting()}),700),this.data.list.length-i<5&&this.getData()):h-a<-60&&0!=i&&(i-=1,this.setData({isPause:!1,isplay:!1,isShowCover:!1},(function(){e.setData({seriesInfo:null,seriesCardTranslateY:200,activeIndex:i}),clearTimeout(r),clearTimeout(l),r=setTimeout((function(){e.getSeriesInfo()}),2e3)})),o=setTimeout((function(){e.setData({isplay:!0})}),500),n=setTimeout((function(){e.setData({isShowCover:!0}),e.data.isPause=!0,e.bindZanting()}),700))},getData:function(){var t=this;if(!g&&!v){v=!0;var e=c.getWxUser();d.GetSmallVideoListByseries({data:{imei:e&&e.openid?e.openid:0,series_id:this.data.series_id,startindex:m,pagesize:30,sort:1}}).then((function(e){console.log(e.result),v=!1;var a=(e.result.videolist||[]).map((function(t){return t.objectFit=t.width>t.height?"contain":"cover",t}));a&&0!=a.length||(g=!0),a=a||[],a=t.data.list.concat(a),0==m&&0==a.length?t.setData({listEmpty:!0}):t.setData({listEmpty:!1}),m=a.length,t.setData({list:a}),r=setTimeout((function(){t.getSeriesInfo()}),2e3)})).catch((function(t){u.error(t)}))}},noWifiPlay:function(t){this.getNetworkType()},bindZanting:function(t){if(this.data.playConfirm){var e;e=t?t.currentTarget.dataset.index:this.data.activeIndex;var a=wx.createVideoContext("video"+e);this.data.isPause?(a.play(),this.setData({isPause:!1})):(a.pause(),this.setData({isPause:!0}))}else this.getNetworkType()},isLogin:function(){var t=c.getUser();return!(!t||2==t.userstate)||(c.authorizelogin(),!1)},replyTap:function(t){var e=this;this.isLogin()&&this.setData({replyId:0,replyContent:"",replierName:"",rPlaceholder:"说点什么吧...",layerShow:!0,replyShow:!0},(function(){e.setData({replyFocus:!0})}))},replyItemTap:function(t){var e=this;if(this.isLogin()){var a=t.currentTarget.dataset,i=a.replycontent,s=a.replyid,n=a.rmembername;this.setData({replyId:s,replyContent:i,replierName:n,rPlaceholder:"回复 ".concat(n),replyShow:!0,layerShow:!0},(function(){e.setData({replyFocus:!0})}))}},closereply:function(){this.closeLayer(),this.setData({replyShow:!1})},closeLayer:function(){this.data.isPause=!0,this.bindZanting(),this.setData({layerShow:!1})},reloadreply:function(t){if(t&&t.detail&&t.detail.result){var e=t.detail.result,a=e.RUserHeaderImage;-1==a.indexOf("http://")&&-1==a.indexOf("https://")&&(a="http:"+a);var i={refReplierName:e.Quote?e.Quote.RMemberName:"",refReplyContent:e.Quote?e.Quote.RContent:"",refReplyTime:e.Quote?e.Quote.replydate:"",replierAvatar:a,replierId:e.RMemberId,replierName:e.RMemberName,replyContent:e.RContent,replyContent_encoded:e.RContent,replyId:e.ReplyId,replyTime:e.replydate,replyUpCount:e.RUp};this.data.commentList.unshift(i),this.data.replyLikeList[e.ReplyId]={count:e.RUp,like:!1},console.log(this.data.commentList),this.data.list[this.data.activeIndex].commentcount=this.data.list[this.data.activeIndex].commentcount+1,this.setData({commentList:this.data.commentList,likeList:this.data.replyLikeList,list:this.data.list})}else this.data.commentList=[],f(this,0),this.data.list[this.data.activeIndex].commentcount=this.data.list[this.data.activeIndex].commentcount+1,this.setData({list:this.data.list})},closeBackAPP:function(){this.setData({showGoToApp:!1})},addZan:function(t){c.getUser()?(console.log(this.data.list[this.data.activeIndex].videoid,t.currentTarget.dataset.replyid),function(t,e,a,i){var s=c.getUser(),n=c.getWxUser();if(a)d.SmallVideoAddUpcomment({data:{replyId:a,userId:s.userid,appid:30}}).then((function(e){if(0==e.returncode){var i=t.data.replyLikeList,s=i[a];s.like=!0,s.count=s.count+1,t.setData({replyLikeList:i})}else wx.showToast({title:e.message,icon:"none",duration:1e3})}));else{var o={imei:n&&n.openid?n.openid:0,pcpopclub:s&&s.session?s.session:0,video_id:e,type:1==t.data.list[t.data.activeIndex].islike?2:1,netmode:"wifi"};d.SmallVideoAddcollection({data:o}).then((function(e){0==e.returncode&&(1==t.data.list[t.data.activeIndex].islike?(t.data.list[t.data.activeIndex].islike=0,t.data.list[t.data.activeIndex].likecount=t.data.list[t.data.activeIndex].likecount-1):(t.data.list[t.data.activeIndex].islike=1,t.data.list[t.data.activeIndex].likecount=t.data.list[t.data.activeIndex].likecount+1),t.setData({list:t.data.list}))}))}}(this,this.data.list[this.data.activeIndex].videoid,t.currentTarget.dataset.replyid||0)):c.authorizelogin()},reachBottom:function(){console.log("reachBottomVideo"),f(this)},replyShowTap:function(t){this.setData({replyLayerShow:!0}),this.data.commentList=[],f(this,0)},replyLayerClose:function(t){this.data.isPause=!0,this.bindZanting(),this.setData({replyLayerShow:!1})},clickComment:function(t){this.selectComponent("#comment-pop").showPopup()},sendCommentCount:function(t){var e=t.detail;this.setData({commentCount:e})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/xiaoshipin/index.js'});require("package2/pages/xiaoshipin/index.js");$gwx6_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_47 || [];
function gz$gwx6_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'changeSpec'])
Z([3,'car_info'])
Z([[6],[[7],[3,'carInfo']],[3,'seriesname']])
Z([3,'car_bottom'])
Z([[6],[[7],[3,'carInfo']],[3,'specprice1']])
Z([[2,'!'],[[7],[3,'hidechange']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_47=true;
var x=['./package2/tools/final-price/components/car-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_47_1()
var xIP=_mz(z,'div',['bindtap',0,'class',1],[],e,s,gg)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,2,e,s,gg)){oJP.wxVkey=1
var fKP=_n('div')
_rz(z,fKP,'class',3,e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,4,e,s,gg)){cLP.wxVkey=1
}
var hMP=_v()
_(fKP,hMP)
if(_oz(z,5,e,s,gg)){hMP.wxVkey=1
}
cLP.wxXCkey=1
hMP.wxXCkey=1
_(oJP,fKP)
}
else{oJP.wxVkey=2
}
oJP.wxXCkey=1
_(r,xIP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/final-price/components/car-info/index.wxml'] = [$gwx6_XC_47, './package2/tools/final-price/components/car-info/index.wxml'];else __wxAppCode__['package2/tools/final-price/components/car-info/index.wxml'] = $gwx6_XC_47( './package2/tools/final-price/components/car-info/index.wxml' );
	;__wxRoute = "package2/tools/final-price/components/car-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/final-price/components/car-info/index.js";define("package2/tools/final-price/components/car-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{specinfo:{type:Object,value:{},observer:function(e){e&&this.setData({carInfo:e})}},hidechange:{type:Boolean,value:!1}},data:{carInfo:null},methods:{changeSpec:function(){this.data.hidechange||wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?extentName=zaishou"})}}});
},{isPage:false,isComponent:true,currentFile:'package2/tools/final-price/components/car-info/index.js'});require("package2/tools/final-price/components/car-info/index.js");$gwx6_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_48 || [];
function gz$gwx6_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'clickHide'])
Z([3,'background_screen'])
Z(z[0])
Z([3,'clickContent'])
Z([3,'content'])
Z([[6],[[7],[3,'specinfo']],[3,'lastMonthDealPrice']])
Z([1,true])
Z([[7],[3,'specinfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_48=true;
var x=['./package2/tools/final-price/components/inquiry-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_48_1()
var cOP=_v()
_(r,cOP)
if(_oz(z,0,e,s,gg)){cOP.wxVkey=1
var oPP=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,3,e,s,gg)){lQP.wxVkey=1
var aRP=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,6,e,s,gg)){tSP.wxVkey=1
var eTP=_mz(z,'car-info',['hidechange',7,'specinfo',1],[],e,s,gg)
_(tSP,eTP)
}
else{tSP.wxVkey=2
}
tSP.wxXCkey=1
tSP.wxXCkey=3
_(lQP,aRP)
}
lQP.wxXCkey=1
lQP.wxXCkey=3
_(cOP,oPP)
}
cOP.wxXCkey=1
cOP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/final-price/components/inquiry-success/index.wxml'] = [$gwx6_XC_48, './package2/tools/final-price/components/inquiry-success/index.wxml'];else __wxAppCode__['package2/tools/final-price/components/inquiry-success/index.wxml'] = $gwx6_XC_48( './package2/tools/final-price/components/inquiry-success/index.wxml' );
	;__wxRoute = "package2/tools/final-price/components/inquiry-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/final-price/components/inquiry-success/index.js";define("package2/tools/final-price/components/inquiry-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{specinfo:{type:Object}},data:{isShow:!1},methods:{showPopup:function(){this.setData({isShow:!0})},clickHide:function(){this.setData({isShow:!1})},clickContent:function(){console.log("clickContent")},continueInquiry:function(){this.triggerEvent("inquiry"),this.clickHide()}}});
},{isPage:false,isComponent:true,currentFile:'package2/tools/final-price/components/inquiry-success/index.js'});require("package2/tools/final-price/components/inquiry-success/index.js");$gwx6_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_49 || [];
function gz$gwx6_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'免费查成交价'])
Z([3,'container'])
Z([[7],[3,'swipierList']])
Z([[7],[3,'specInfo']])
Z([3,'formbox grayscaleEle'])
Z([3,'i_flex i_flex0 i_flex_col i_flex_jcc'])
Z([[2,'&&'],[[7],[3,'isShowAuthGetPhone']],[[2,'!'],[[6],[[7],[3,'submitPhone']],[3,'length']]]])
Z([[2,'&&'],[[7],[3,'isFormTelFocus']],[[6],[[7],[3,'submitPhone']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'compConfig']],[3,'formIsCodeShow']],[[7],[3,'isCodeBoxShow']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'dealerid']]],[[6],[[7],[3,'compConfig']],[3,'formIsCityShow']]],[[7],[3,'cityInfo']]])
Z([3,'selectDealer'])
Z([3,'form__row i_flex'])
Z([[6],[[7],[3,'dealersIds']],[3,'length']])
Z([3,'formbox footer__block'])
Z([[2,'>'],[[6],[[7],[3,'similarCar']],[3,'length']],[1,0]])
Z([3,'similarCarChange'])
Z([3,'selectCar'])
Z([[7],[3,'similarCar']])
Z([[6],[[7],[3,'currentNum']],[3,'length']])
Z([3,'continueInquriy'])
Z([3,'inquiry_success'])
Z(z[5])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_49=true;
var x=['./package2/tools/final-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_49_1()
var oVP=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oVP)
var xWP=_mz(z,'view',['scrollY',-1,'class',3],[],e,s,gg)
var oXP=_n('rotation-banner')
_rz(z,oXP,'list',4,e,s,gg)
_(xWP,oXP)
var fYP=_n('car-info')
_rz(z,fYP,'specinfo',5,e,s,gg)
_(xWP,fYP)
var cZP=_n('view')
_rz(z,cZP,'class',6,e,s,gg)
var c3P=_n('view')
_rz(z,c3P,'class',7,e,s,gg)
var o4P=_v()
_(c3P,o4P)
if(_oz(z,8,e,s,gg)){o4P.wxVkey=1
}
var l5P=_v()
_(c3P,l5P)
if(_oz(z,9,e,s,gg)){l5P.wxVkey=1
}
o4P.wxXCkey=1
l5P.wxXCkey=1
_(cZP,c3P)
var h1P=_v()
_(cZP,h1P)
if(_oz(z,10,e,s,gg)){h1P.wxVkey=1
}
var o2P=_v()
_(cZP,o2P)
if(_oz(z,11,e,s,gg)){o2P.wxVkey=1
}
var a6P=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var t7P=_v()
_(a6P,t7P)
if(_oz(z,14,e,s,gg)){t7P.wxVkey=1
}
t7P.wxXCkey=1
_(cZP,a6P)
h1P.wxXCkey=1
o2P.wxXCkey=1
_(xWP,cZP)
var e8P=_n('view')
_rz(z,e8P,'class',15,e,s,gg)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,16,e,s,gg)){b9P.wxVkey=1
var xAQ=_mz(z,'select-car',['bind:select',17,'id',1,'list',2],[],e,s,gg)
_(b9P,xAQ)
}
var o0P=_v()
_(e8P,o0P)
if(_oz(z,20,e,s,gg)){o0P.wxVkey=1
}
b9P.wxXCkey=1
b9P.wxXCkey=3
o0P.wxXCkey=1
_(xWP,e8P)
_(r,xWP)
var oBQ=_mz(z,'inquiry-success',['bind:inquiry',21,'id',1,'specinfo',2],[],e,s,gg)
_(r,oBQ)
var fCQ=_n('app-privacy-setting')
_rz(z,fCQ,'id',24,e,s,gg)
_(r,fCQ)
var cDQ=_mz(z,'app-privacy-policy',['id',25,'zIndex',1],[],e,s,gg)
_(r,cDQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/final-price/index.wxml'] = [$gwx6_XC_49, './package2/tools/final-price/index.wxml'];else __wxAppCode__['package2/tools/final-price/index.wxml'] = $gwx6_XC_49( './package2/tools/final-price/index.wxml' );
	;__wxRoute = "package2/tools/final-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/final-price/index.js";define("package2/tools/final-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=l(require("../../../utils/debounce")),n=l(require("../../../requests/request")),i=l(require("../../../utils/cache/cacheutil")),s=l(require("../../../utils/util")),c=l(require("../../../service/user")),o=require("../../../utils/verify"),u=require("../../../service/complex/activity-helper.js"),d=l(require("../../../component/app-inquiry-merge/inquiry"));function l(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[d.default],data:{_isGetCityLoading:!1,_isCodeBoxShowLoading:!1,_isOpenPolicyPopup:!1,_windowType:-2,compConfig:{fromIsLoanShow:!1,formIsCodeShow:!0,formIsCityShow:!0,authPhoneText:"一键获取",getCodeText:"发送验证码"},linkid:"xs_iOS_9999999999_XCXYHTXXJRW_0000_9bY1lyWM",brandid:0,seriesid:0,specid:0,submitPhone:null,encodePhone:null,submitCode:"",submitName:null,codeTimeCount:60,dealersIds:[],lastMonthDealPriceFormat:0,specInfo:null,cityId:0,cityInfo:null,currentNum:[],focusStatusBottom:0,isCodeBoxShow:!1,isReadPolicyChecked:!1,isShowAuthGetPhone:!1,isShowPhone:!1,isFormTelFocus:!1,isSubmitDisabled:!0,showInquirySuccess:!1},onLoad:function(e){var a=this;return r(t().mark((function r(){var n,i,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.seriesid,i=e.specid,s=e.cityid,c=e.linkid,a._page=a,getApp().AH_STAT.Event.stat("evt","pv","auto_mini_outside_final_price_pv",e),getApp().ah_stat().Event.stat("evt","show","auto_final_price_show",e),a.getSwiperData(),s&&(a.data.cityId=s),c&&(a.data.linkid=c),!n&&!i){t.next=18;break}return a.data.seriesid=n,a.data.specid=i,a.getCarInfo(),t.next=13,a.getBaseInfo();case 13:return t.next=15,a.getCarInfo();case 15:return t.next=17,a.getSwitchDefaultStatus();case 17:return t.abrupt("return");case 18:return t.next=20,a.getBaseInfo();case 20:return t.next=22,a.getMainCar();case 22:return t.next=24,a.getSwitchDefaultStatus();case 24:case"end":return t.stop()}}),r)})))()},onReady:function(){},onShow:function(){var a=this;return r(t().mark((function r(){var n,i,s,c,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.compPageShow&&a.compPageShow(),n=a.data,i=n.selectDealerIds,s=n.finalPriceDealerIds,c=n.similarCar,o=n.currentNum,i&&"object"===e(i)&&i.length>0&&(a.setData({dealersIds:i}),a.data.selectDealerIds=[]),s&&"object"===e(s)&&s.length>0&&(console.log("111",s),u=c.map((function(e){var t=s.find((function(t){return t.specid===e.specid}));return t&&(e.dealerid=t.dealerid),e.checked=!!o.find((function(t){return t.specid===e.specid})),e})),a.setData({similarCar:u,currentNum:u.filter((function(e){return e.checked}))}),a.data.finalPriceDealerIds=[]);case 4:case"end":return t.stop()}}),r)})))()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},similarCarChange:function(e){var t=e.detail.filter((function(e){return e.checked}));this.setData({currentNum:t})},getOtherInfoBySpecId:function(){this.getDealerIds(),this.getFinalPrice(),this.getSimilarCarData()},getFinalPrice:function(){var e=this;return r(t().mark((function r(){var a,i,s,c,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.cityInfo.cityid,s=a.specid,c="",o="",t.prev=3,t.next=6,n.default.getCitySpec({data:{cityId:i||110100,specIds:s}});case 6:if(0===(u=t.sent).returncode&&u.result.list&&u.result.list.length){t.next=9;break}throw u;case 9:o=u.result.list[0].lastMonthDealPriceFormat.replace("万",""),c=u.result.list[0].lastMonthDealPrice/1e4,t.next=16;break;case 13:t.prev=13,t.t0=t.catch(3),console.error(t.t0);case 16:e.setData({lastMonthDealPriceFormat:o,"specInfo.lastMonthDealPrice":c});case 17:case"end":return t.stop()}}),r,null,[[3,13]])})))()},getMainCar:function(){var e=arguments,a=this;return r(t().mark((function r(){var i,s,c,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.length>0&&void 0!==e[0]?e[0]:-1,s=a.data.cityInfo,t.prev=2,t.next=5,n.default.getGuessLike({data:{}});case 5:if(!(c=t.sent).returncode){t.next=8;break}throw c;case 8:return o=c.result,u=i,String(i)&&-1!==i||(u=Math.floor(Math.random()*o.length)),t.next=13,a.getSeriesData(o[u].id,s.cityid);case 13:return t.next=15,a.getFinalPrice();case 15:a.getSimilarCarData(),t.next=21;break;case 18:t.prev=18,t.t0=t.catch(2),console.log(t.t0);case 21:case"end":return t.stop()}}),r,null,[[2,18]])})))()},getDealerIds:function(){var e=this;return r(t().mark((function r(){var a,i,s,c,o,u,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.dealersIds=[],e.setData({dealersIds:[]}),a=e.data,i=a.seriesid,s=a.specid,c=a.cityInfo.cityid,t.prev=3,o={data:{seriesIds:i,specIds:s,cityId:c,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=7,n.default.getDealerListFromCluePlatform(o);case 7:if(1!==(u=t.sent).status||!u.data||!u.data.dealerList){t.next=15;break}if(0!==(d=u.data.dealerList).length){t.next=12;break}throw u;case 12:return l=d.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealersIds:l}),t.abrupt("return");case 15:throw u;case 18:t.prev=18,t.t0=t.catch(3),console.log("获取经销商信息",t.t0),e.setData({dealersIds:[]});case 22:case"end":return t.stop()}}),r,null,[[3,18]])})))()},getSimilarCarData:function(){var e=this;return r(t().mark((function r(){var a,i,s,c,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.cityInfo.cityid,s=a.seriesid,t.next=3,e.getSimilarSelect();case 3:return c=t.sent,t.prev=4,t.next=7,n.default.getSimilarCarSeriesDealer({data:{cityid:i,seriesid:s}});case 7:if(!(o=t.sent).returncode){t.next=10;break}throw o;case 10:o.result.map((function(e,t){e.checked=t<c})),e.setData({similarCar:o.result}),t.next=17;break;case 14:t.prev=14,t.t0=t.catch(4),console.log(t.t0);case 17:case"end":return t.stop()}}),r,null,[[4,14]])})))()},getSimilarSelect:function(){return r(t().mark((function e(){var r,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=1,e.prev=1,e.next=4,n.default.getOpenConfig({data:{key:"car_select"}});case 4:if(0===(a=e.sent).returncode){e.next=7;break}throw a;case 7:r=a.result||1,e.next=13;break;case 10:e.prev=10,e.t0=e.catch(1),console.error(e.t0);case 13:return e.abrupt("return",r);case 14:case"end":return e.stop()}}),e,null,[[1,10]])})))()},getSwiperData:function(){var e=this;return r(t().mark((function r(){var a,i,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.LiveInquirySwiperData({data:{count:35,version:1}});case 3:a=t.sent,i=a.result.usermodel,s=i.map((function(e){return e.name.length>=3&&(e.name=e.name.substr(0,3)+"..."),e.cityname.length>3&&(e.cityname=e.cityname.substr(0,3)+"..."),e.text="来自".concat(e.cityname,"的").concat(e.name,"刚刚获取了真实成交价"),e})),e.setData({swipierList:s}),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),console.error(t.t0);case 12:case"end":return t.stop()}}),r,null,[[0,9]])})))()},selectDealer:function(){var e=this.data,t=e.seriesid,r=e.specid,a=e.cityInfo.cityid,n=e.dealersIds;wx.navigateTo({url:"/publicPackage/pages/selectDealer/index?seriesid=".concat(t,"&specid=").concat(r,"&cityid=").concat(a,"&dealerIds=").concat(n.join())})},selectDealerClick:function(e){var t=this.data,r=t.seriesid,a=t.specid,n=t.cityInfo,i=t.currentNum,c=s.default.setQueryParam({renderKey:"finalPriceDealerIds",seriesid:r,specid:a,cityid:n.cityid,seriesInfo:encodeURIComponent(JSON.stringify(i.map((function(e){return{DealerId:e.dealerid,SpecId:e.specid,SeriesId:e.seriesid,SeriesName:e.seriesname}}))))});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(c)})},submitClick:(0,a.default)(r(t().mark((function e(){var r,a,d,l,p,f,h,m,y,g,x,v,w,k,I,b,C,D,S,P,_,q,T,A=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.manualHideKeyboard(),r=this.data,a=r.compConfig,d=r.submitName,l=r.submitPhone,p=r.submitCode,f=r.isReadPolicyChecked,h=r.isCodeBoxShow,m=r.keyExt1,y=r.linkid,g=r.seriesid,x=r.specid,v=r.dealerid,w=r.dealersIds,k=r.dealercid,I=r.cityInfo.cityid,!(b=s.default.regExpPhone(l))){e.next=7;break}return console.error("手机号不正确: ",l),wx.showToast({icon:"none",title:b}),e.abrupt("return");case 7:if(f){e.next=10;break}return getApp().privacyPopup((function(){A.setData({isReadPolicyChecked:!0}),A.submitClick()})),e.abrupt("return");case 10:if(!a.formIsCodeShow||!h){e.next=26;break}if(p&&6===p.split("").length){e.next=14;break}return wx.showToast({icon:"none",title:"请输入正确的验证码"}),e.abrupt("return");case 14:return e.prev=14,e.next=17,(0,o.smsValidateCodeV2)(l,p);case 17:if(e.sent){e.next=21;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 21:e.next=26;break;case 23:e.prev=23,e.t0=e.catch(14),console.error(e.t0);case 26:getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{windowType:this.data.windowType,seriesid:this.data.seriesid,specid:this.data.specid,linkid:this.data.linkid}),i.default.put(i.default.InquPhone,l,-1),C=[];try{this.data.similarCar.length&&(D=this.selectComponent("#selectCar"),D.data.list.map((function(e){e.checked&&C.push({seriesid:e.seriesid,dealerid:e.dealerid,specid:e.specid})})))}catch(e){console.log("----相似车 error---\x3e",e)}if(S={seriesid:g,specid:x,cityid:I,linkid:y,keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),userName:d,phoneNum:s.default.encode64(l),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:c.default.getUser()?c.default.getUser().userid:0,checkzh:0,dealerId:w.length>0?w.join():"",dealspecs:JSON.stringify(C)},(P=getApp().inquiryPhoneEncrypted(l))&&(S.mobilePhoneEncrypted=P),m&&(S.keyExt1=m,S.keyReleaseId=m),!v||!k){e.next=39;break}S.dealerId=v,S.cityid=k,e.next=45;break;case 39:if(!v){e.next=45;break}return S.dealerId=v,e.next=43,this.getDealersCityId(S.cityid,v);case 43:_=e.sent,S.cityid=_;case 45:return e.prev=45,e.next=48,n.default.selinquiryBySpecId({data:S});case 48:if(!(q=e.sent).returncode){e.next=51;break}throw q;case 51:return e.next=53,this.submitNewCarInquiryDealer(S.specid,S.dealerId);case 53:wx.showToast({icon:"success",title:"提交成功",duration:1e3}),(0,u.completeTaskClick)(this,5),T=this.selectComponent("#inquiry_success"),setTimeout((function(){T&&A.selectComponent("#inquiry_success").showPopup()}),1e3),e.next=62;break;case 59:e.prev=59,e.t1=e.catch(45),console.error("线索上报",e.t1);case 62:return e.prev=62,(0,o.clearCountDown)(this),e.finish(62);case 65:case"end":return e.stop()}}),e,this,[[14,23],[45,59,62,65]])})))),continueInquriy:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getMainCar();case 2:e.getOtherInfoBySpecId(),e.isNeedCheckPhone();case 4:case"end":return t.stop()}}),r)})))()}});
},{isPage:true,isComponent:true,currentFile:'package2/tools/final-price/index.js'});require("package2/tools/final-price/index.js");$gwx6_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_50 || [];
function gz$gwx6_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'分期特惠'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_50=true;
var x=['./package2/tools/finance-loan-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_50_1()
var oFQ=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oFQ)
var cGQ=_mz(z,'page-loading',['networkAwait',3,'networkFailed',1],[],e,s,gg)
_(r,cGQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/finance-loan-result/index.wxml'] = [$gwx6_XC_50, './package2/tools/finance-loan-result/index.wxml'];else __wxAppCode__['package2/tools/finance-loan-result/index.wxml'] = $gwx6_XC_50( './package2/tools/finance-loan-result/index.wxml' );
	;__wxRoute = "package2/tools/finance-loan-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/finance-loan-result/index.js";define("package2/tools/finance-loan-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../../requests/request.js")),r=n(require("../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!0,networkFailed:!1},onLoad:function(e){getApp().ah_stat().Event.stat("evt","pv","auto_mini_finance_loan_result_pv",e),this.getBaseData(e)},backClick:function(){wx.navigateBack()},getBaseData:function(n){var u=this;return t(e().mark((function t(){var o,s,i,c,l,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a.default.getFinanceLoanData({data:{isGoldClue:1,cityId:n.cityid,specId:n.specid}});case 3:if(0!==(o=e.sent).returncode){e.next=9;break}s=o.result,i=s.carKeywords,c=s.downpayAmount,l=s.monthPay,d=s.month,u.setData({carKeywords:i,downpayAmountStr:r.default.outputdollars(c),monthPayStr:r.default.outputdollars(l),month:d,networkAwait:!1}),e.next=10;break;case 9:throw o;case 10:e.next=15;break;case 12:e.prev=12,e.t0=e.catch(0),u.setData({networkAwait:!1,networkFailed:!0});case 15:case"end":return e.stop()}}),t,null,[[0,12]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package2/tools/finance-loan-result/index.js'});require("package2/tools/finance-loan-result/index.js");$gwx6_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_51 || [];
function gz$gwx6_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'分期特惠'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'minimum__submit'])
Z([3,'minimum__submit__cin'])
Z([[7],[3,'submitPhone']])
Z([[7],[3,'noPhoneInitStatus']])
Z([[7],[3,'phoneChaned']])
Z(z[0])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_51=true;
var x=['./package2/tools/finance-loan/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_51_1()
var lIQ=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,lIQ)
var aJQ=_mz(z,'page-loading',['networkAwait',3,'networkFailed',1],[],e,s,gg)
_(r,aJQ)
var tKQ=_n('view')
_rz(z,tKQ,'class',5,e,s,gg)
var bMQ=_n('view')
_rz(z,bMQ,'class',6,e,s,gg)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,7,e,s,gg)){oNQ.wxVkey=1
}
var xOQ=_v()
_(bMQ,xOQ)
if(_oz(z,8,e,s,gg)){xOQ.wxVkey=1
}
oNQ.wxXCkey=1
xOQ.wxXCkey=1
_(tKQ,bMQ)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,9,e,s,gg)){eLQ.wxVkey=1
}
eLQ.wxXCkey=1
_(r,tKQ)
var oPQ=_mz(z,'app-privacy-policy',['finance',10,'id',1,'zIndex',2],[],e,s,gg)
_(r,oPQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/finance-loan/index.wxml'] = [$gwx6_XC_51, './package2/tools/finance-loan/index.wxml'];else __wxAppCode__['package2/tools/finance-loan/index.wxml'] = $gwx6_XC_51( './package2/tools/finance-loan/index.wxml' );
	;__wxRoute = "package2/tools/finance-loan/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/finance-loan/index.js";define("package2/tools/finance-loan/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=h(require("../../../utils/util.js")),r=h(require("../../../utils/debounce.js")),i=h(require("../../../requests/request.js")),c=h(require("../../../service/location.js")),s=h(require("../../../utils/cache/cacheutil.js")),o=h(require("../../../service/user.js")),u=require("../../../utils/verify"),d=require("../../../service/getOrderCity"),p=h(require("../../../service/getWxPhone"));function h(e){return e&&e.__esModule?e:{default:e}}function f(e){wx.showToast({title:e,icon:"none",duration:1500})}function l(e){if(e){var t=e.toString();return"??"+t.substring(t.length-2)}return"--"}function m(e){var t=e;t/=1e4;var n={num:0,unit:""};return n.num=t.toFixed(2),n.unit="万元",n}Page({data:{networkAwait:!0,networkFailed:!1,linkid:"",specInfo:{brandId:0,brandName:"",seriesId:0,seriesName:"",specId:0,specName:"",specImg:""},cityInfo:{cityId:110100,cityName:"北京"},decisionFinance:"",focusedNum:0,dealerIds:"",submitName:"客户",submitPhone:"",submitCode:"",isSendCode:!1,contDownNumber:60,phoneChaned:!1,checkzh:0,checkXieyi:!1,selectedSpec:"",selcity:"",noPhoneInitStatus:!1,checkIcsEnd:!1},onLoad:function(e){var t=this;getApp().ah_stat().Event.stat("evt","pv","auto_mini_finance_loan_pv",e),c.default.getArea().then((function(n){t.setData({linkid:e.linkid||"","specInfo.seriesId":parseInt(e.seriesid||0),"specInfo.specId":parseInt(e.specid||0),"cityInfo.cityId":parseInt(n.cityid),"cityInfo.cityName":n.cityname},(function(){t.getBaseData(),t.getHistoryInfo()}))}))},onReady:function(){this.getStatementChecked(),p.default.init()},onShow:function(){var e=this,t=this.data,n=t.selectedSpec,a=t.specInfo,r=t.selcity,i=t.cityInfo;n&&(parseInt(n.specid)!==a.specId&&(a.seriesId=parseInt(n.seriesid),a.seriesName=n.seriesname,a.specId=parseInt(n.specid),a.specName=n.specname,this.setData({specInfo:a},(function(){e.loadSpecMsg(a.specId)}))),this.data.selectedSpec=""),r&&(parseInt(r.id)!==i.cityId?(i.cityId=parseInt(r.id),i.cityName=r.name,this.setData({cityInfo:i},(function(){e.loadSpecMsg(a.specId),e.getOrderCityFn()}))):this.getOrderCityFn(),wx.setStorageSync("cacheselcity",r),this.data.selcity="")},isNeedCheckPhone:function(){var e=arguments,a=this;return n(t().mark((function n(){var r,i,c,s,d,p,h,f,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.length>0&&void 0!==e[0]&&e[0],r=a.data,i=r.specInfo,c=i.seriesId,s=i.specId,d=r.cityInfo,p=r.submitName,h=r.submitPhone,f=!0,l=!0,t.prev=4,t.next=7,(0,u.smsIcsCode)({source:"smallapp",memberId:o.default.getUser()?o.default.getUser().userid:0,seriesList:"".concat(c),specList:"".concat(s),userName:p,phone:h,cid:d.cityId});case 7:l=t.sent,console.log("isNeed",l),a.setData({phoneChaned:l,checkIcsEnd:!0}),f=l,t.next=17;break;case 13:t.prev=13,t.t0=t.catch(4),console.error("校验",t.t0),a.setData({phoneChaned:!0,checkIcsEnd:!0});case 17:return t.abrupt("return",f);case 18:case"end":return t.stop()}}),n,null,[[4,13]])})))()},getPhoneNumberClick:function(e){e.detail.iv&&this.getPhoneNumberAsync(e)},getPhoneNumberAsync:function(e){var a=this;return n(t().mark((function r(){var i;return t().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,p.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:i=r.sent,a.setData({submitPhone:i,noPhoneInitStatus:!1,checkIcsEnd:!1,submitCode:""},n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getOrderCityFn();case 2:return e.next=4,a.isNeedCheckPhone();case 4:if(!e.sent){e.next=7;break}throw"需要校验手机号";case 7:a.setData({phoneChaned:!1},(function(){a.submitSiteInfo()}));case 8:case"end":return e.stop()}}),e)})))),r.next=11;break;case 7:r.prev=7,r.t0=r.catch(0),console.error(r.t0),a.setData({phoneChaned:!1});case 11:return r.prev=11,a.setData({phoneChaned:!1}),r.finish(11);case 14:case"end":return r.stop()}}),r,null,[[0,7,11,14]])})))()},getHistoryInfo:function(){var e=this;s.default.get("cachekey.InquPhone").then((function(t){e.setData({submitPhone:t,noPhoneInitStatus:!1},(function(){}))})).catch((function(t){s.default.get("cachekey.userphone").then((function(t){wx.getStorageSync(s.default.USERINFOKEY);e.setData({submitPhone:t,noPhoneInitStatus:!1},(function(){}))})).catch((function(){e.setData({noPhoneInitStatus:!0})}))})).finally((function(){e.getOrderCityFn(),e.isNeedCheckPhone()}))},getBaseData:function(){var e=this;return n(t().mark((function n(){var a,r,c,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.specInfo,r=a.seriesId,(c=a.specId)?e.loadSpecMsg(c):r?e.loadHotSpecBySeries(r):e.setData({networkAwait:!1}),t.prev=2,t.next=5,i.default.getFocusedNum({data:{}});case 5:0===(s=t.sent).returncode&&e.setData({focusedNum:s.result}),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(2),console.error(t.t0);case 12:case"end":return t.stop()}}),n,null,[[2,9]])})))()},getOrderCityFn:function(){var e=this;return n(t().mark((function n(){var a,r,i,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.submitPhone,i=a.cityInfo.cityId,t.next=3,(0,d.onGetOrderCity)({submitPhone:r,cityid:i});case 3:if(c=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityInfo:{cityId:c.cityid,cityName:c.cityname}});case 7:case"end":return t.stop()}}),n)})))()},loadHotSeries:function(){var e=this;return n(t().mark((function n(){var a,r,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={data:{store:1,state:"0X000C"}},t.prev=1,t.next=4,i.default.getSeriesMenubySearch(a);case 4:0===(r=t.sent).returncode&&(c=r.result.seriesitems,e.loadHotSpecBySeries(c[0].id)),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(1);case 10:case"end":return t.stop()}}),n,null,[[1,8]])})))()},loadHotSpecBySeries:function(e){var a=this;return n(t().mark((function n(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.getAttentionBySeries({data:{seriesId:e}});case 3:0===(r=t.sent).returncode&&a.loadSpecMsg(r.result.id),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),n,null,[[0,7]])})))()},loadSpecMsg:function(e){var a=this;return n(t().mark((function n(){var r,c,s,o,u,d,p,h,f,l,m,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=a.data.specInfo,c={data:{specId:e}},t.prev=2,t.next=5,i.default.getSpecInfoquick(c);case 5:if(0!==(s=t.sent).returncode||!s.result){t.next=21;break}if(o=s.result,u=o.seriesinfo,d=o.seriesid,p=o.seriesname,h=o.specid,f=o.specname,l=o.whiteimg,m=o.spceprice,I=o.specstate,-1!==[20,30].indexOf(I)){t.next=10;break}throw s;case 10:r.brandId=parseInt(u.brandid),r.brandName=u.brandname,r.seriesId=parseInt(d),r.seriesName=p,r.specId=parseInt(h),r.specName=f,r.specImg=l,r.specprice="暂无报价"!=m?1e4*parseFloat(m):0,a.setData({specInfo:r,networkAwait:!1},(function(){a.getLoanInfoByNewcar()})),t.next=22;break;case 21:throw s;case 22:t.next=27;break;case 24:t.prev=24,t.t0=t.catch(2),a.setData({specInfo:{brandId:0,brandName:"",seriesId:0,seriesName:"",specId:0,specName:"",specImg:""},networkAwait:!1});case 27:case"end":return t.stop()}}),n,null,[[2,24]])})))()},getLoanInfoByNewcar:function(){var e=this;return n(t().mark((function n(){var a,r,c,s,o,u,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.specInfo.specId,c=a.cityInfo.cityId,t.prev=1,t.next=4,i.default.getFinanceLoanData({data:{isGoldClue:1,cityId:c,specId:r}});case 4:if(0!==(s=t.sent).returncode){t.next=10;break}o=s.result,u=o.downpayAmount,d=o.monthPay,e.setData({decisionFinance:{downpayAmountStr:m(u).num.split(".")[1],monthPayStr:l(d)}}),t.next=11;break;case 10:throw s;case 11:t.next=15;break;case 13:t.prev=13,t.t0=t.catch(1);case 15:case"end":return t.stop()}}),n,null,[[1,13]])})))()},getDealersByNewcar:function(){var e=this;return n(t().mark((function n(){var a,r,c,s,o,u,d,p,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.dealerIds="",a=e.data,r=a.specInfo,c=r.seriesId,s=r.specId,o=a.cityInfo.cityId,t.prev=2,u={data:{seriesIds:"".concat(c),specIds:"".concat(s),cityId:o,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=6,i.default.getDealerListFromCluePlatform(u);case 6:1===(d=t.sent).status&&(p=d.data.dealerList,h=p||[],e.data.dealerIds=h.filter((function(e,t){return t<3})).map((function(e){return e.id})).join(",")),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(2);case 12:case"end":return t.stop()}}),n,null,[[2,10]])})))()},getStatementChecked:function(){var e=this;return n(t().mark((function n(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,u.getPrivacyConfig)(e.data.specInfo.seriesId||0);case 3:a=t.sent,e.setData({checkXieyi:a}),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),console.error(t.t0);case 10:case"end":return t.stop()}}),n,null,[[0,7]])})))()},selectSpec:(0,r.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?extentName=zaishou"})}),300),selectDealer:(0,r.default)((function(){var e=this.data.specInfo,t=e.seriesId,n=e.specId;wx.navigateTo({url:"/package2/tools/maintain-dealer/index?seriesid=".concat(t,"&specid=").concat(n)})}),300),selectCity:(0,r.default)((function(){wx.navigateTo({url:"/view/city/index"})}),300),cinSubmitInfo:function(t){var n=this,a=t.currentTarget.dataset.value,r=t.detail.value,i=this.data.phoneChaned;this.setData(e({},a,r.trim()),(function(){11===r.trim().length&&(n.getOrderCityFn(),n.isNeedCheckPhone())})),"submitPhone"!=a||i||this.setData({phoneChaned:!0})},clearSubmitInfo:(0,r.default)((function(t){var n=t.currentTarget.dataset.value;this.setData(e(e({},n,""),"checkIcsEnd",!1))}),300),sendCodeClick:function(){var e=this,t=this.data.submitPhone,n=a.default.regExpPhone(t);n?f(n):i.default.sendFinanceCode({data:{mobile:t}}).then((function(t){if(t.returncode)throw t;e.setData({contDownNumber:60,isSendCode:!0}),e.countDownFunc()})).catch((function(e){-1!==e.returncode?wx.showToast({title:"获取验证码失败，请稍后重试",icon:"none"}):wx.showToast({title:"当前获取验证码频繁，请稍后重试",icon:"none"})}))},countDownFunc:function(){var e=this;this.countDownTimer&&clearTimeout(this.countDownTimer),this.countDownTimer=setTimeout((function(){var t=e.data.contDownNumber;if(console.log(t),1==t)return clearTimeout(e.countDownTimer),void e.setData({isSendCode:!1});e.setData({contDownNumber:t-1},(function(){e.countDownFunc()}))}),1e3)},checkzhTap:function(){this.setData({checkzh:0==this.data.checkzh?1:0})},checkXieyi:(0,r.default)((function(){this.setData({checkXieyi:!this.data.checkXieyi})}),300),readXieyi:(0,r.default)((function(){console.log("查看协议"),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/agreed"))})}),300),readShengming:(0,r.default)((function(){console.log("查看声明"),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/announcement"))})}),300),submitSiteInfo:(0,r.default)(n(t().mark((function e(){var n,r,c,u,d,p,h,l,m,I,y,v,g,k,b=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.linkid,c=n.specInfo,u=c.seriesId,d=c.specId,p=n.cityInfo.cityId,h=n.submitName,l=n.submitPhone,m=n.submitCode,I=n.checkXieyi,y=n.phoneChaned,d){e.next=4;break}return f("请您选择车型"),e.abrupt("return");case 4:if(!y||m){e.next=7;break}return f("请输入验证码"),e.abrupt("return");case 7:if(!(v=a.default.regExpPhone(l))){e.next=11;break}return f(v),e.abrupt("return");case 11:if(I){e.next=14;break}return getApp().privacyPopup((function(){b.setData({checkXieyi:!0}),b.submitSiteInfo()})),e.abrupt("return");case 14:getApp().ah_stat().Event.stat("evt","click","auto_link_send_click",{linkid:r,seriesid:u,specid:d}),s.default.put(s.default.InquName,h,-1),s.default.put(s.default.InquPhone,l,-1),g={data:{seriesid:u,specid:d,cityid:p,linkid:r,keyext:getApp().inquiryKeyExt7(),userName:h,phoneNum:a.default.encode64(l),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:o.default.getUser()?o.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0,keyExt4:getApp().inquiryKeyExt4(),keyExt1:3846599,keyReleaseId:3846599,keyTypeId:5}},(k=getApp().inquiryPhoneEncrypted(l))&&(g.data.mobilePhoneEncrypted=k),y?i.default.validateFinanceCode({data:{mobile:l,authCode:m}}).then((function(e){0===e.returncode?b._inquiry(g):f("验证码校验失败，请重试")})).catch((function(e){f("验证码校验失败，请重试")})):(s.default.put(s.default.LatelyInquirySeriesId,u,-1),this._inquiry(g));case 21:case"end":return e.stop()}}),e,this)}))),300),_inquiry:function(e){var a=this;return n(t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"提交中…"}),t.prev=1,t.next=4,i.default.selinquiryBySpecId(e);case 4:0===t.sent.returncode&&(wx.hideLoading(),f("提交成功"),a.resetIcs(),setTimeout((function(){wx.navigateTo({url:"/package2/tools/finance-loan-result/index?cityid=".concat(e.data.cityid,"&seriesid=").concat(e.data.seriesid,"&specid=").concat(e.data.specid)})}),800)),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(1),wx.hideLoading(),console.error(t.t0);case 12:case"end":return t.stop()}}),n,null,[[1,8]])})))()},resetIcs:function(){this.setData({submitCode:"",checkIcsEnd:!1}),this.isNeedCheckPhone()}});
},{isPage:true,isComponent:true,currentFile:'package2/tools/finance-loan/index.js'});require("package2/tools/finance-loan/index.js");$gwx6_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_52 || [];
function gz$gwx6_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_52=true;
var x=['./package2/tools/maintain-dealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/maintain-dealer/index.wxml'] = [$gwx6_XC_52, './package2/tools/maintain-dealer/index.wxml'];else __wxAppCode__['package2/tools/maintain-dealer/index.wxml'] = $gwx6_XC_52( './package2/tools/maintain-dealer/index.wxml' );
	;__wxRoute = "package2/tools/maintain-dealer/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/maintain-dealer/index.js";define("package2/tools/maintain-dealer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Page({data:{selectMaxNum:0,list:[],isDisable:!1},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_baoyang_dealers_pv",e);var t=getCurrentPages(),a=t[t.length-2].data,n=a.selectMaxNum,i=a.dealerIds,r=a.maintainDealers.map((function(e){return i.indexOf(e.dealerid)>=0?e.checked=!0:e.checked=!1,e}));this.setData({selectMaxNum:n,list:r})},checkDealer:(0,t.default)((function(e){var t=e.currentTarget.dataset,a=t.checked,n=t.dealerid,i=this.data,r=i.list,c=i.selectMaxNum,s=r.filter((function(e){return e.checked}));if(a||s.length!==c){var l=r.map((function(e){return e.dealerid===n&&(e.checked=!e.checked),e}));this.setData({list:l,isDisable:0==l.filter((function(e){return e.checked})).length})}else wx.showToast({icon:"none",title:"最多选择".concat(c,"个门店")})}),300),selectDealer:(0,t.default)((function(){var e=this.data,t=e.list;if(!e.isDisable){var a=getCurrentPages();a[a.length-2].setData({dealerIds:t.filter((function(e){return e.checked})).map((function(e){return e.dealerid})).join(",")},(function(){wx.navigateBack()}))}}),300)});
},{isPage:true,isComponent:true,currentFile:'package2/tools/maintain-dealer/index.js'});require("package2/tools/maintain-dealer/index.js");$gwx6_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_53 || [];
function gz$gwx6_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'保养价格'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[6],[[7],[3,'specInfo']],[3,'specName']])
Z([[2,'&&'],[[7],[3,'detailGeted']],[[2,'==='],[[6],[[7],[3,'tableHeader']],[3,'length']],[1,0]]])
Z([[2,'?:'],[[6],[[7],[3,'specInfo']],[3,'specName']],[1,'您可以点击下方参考其他车主的真实保养价格'],[1,'']])
Z([3,'暂无保养手册'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'detailGeted']],[[6],[[7],[3,'tableHeader']],[3,'length']]],[[6],[[7],[3,'tableList']],[3,'length']]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_53=true;
var x=['./package2/tools/maintain-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_53_1()
var hSQ=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,hSQ)
var oTQ=_mz(z,'page-loading',['networkAwait',3,'networkFailed',1],[],e,s,gg)
_(r,oTQ)
var cUQ=_n('view')
_rz(z,cUQ,'hidden',5,e,s,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,6,e,s,gg)){oVQ.wxVkey=1
}
var lWQ=_v()
_(cUQ,lWQ)
if(_oz(z,7,e,s,gg)){lWQ.wxVkey=1
var eZQ=_mz(z,'list-nodata',['subtext',8,'text',1],[],e,s,gg)
_(lWQ,eZQ)
}
var aXQ=_v()
_(cUQ,aXQ)
if(_oz(z,10,e,s,gg)){aXQ.wxVkey=1
}
var tYQ=_v()
_(cUQ,tYQ)
if(_oz(z,11,e,s,gg)){tYQ.wxVkey=1
}
oVQ.wxXCkey=1
lWQ.wxXCkey=1
lWQ.wxXCkey=3
aXQ.wxXCkey=1
tYQ.wxXCkey=1
_(r,cUQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/maintain-detail/index.wxml'] = [$gwx6_XC_53, './package2/tools/maintain-detail/index.wxml'];else __wxAppCode__['package2/tools/maintain-detail/index.wxml'] = $gwx6_XC_53( './package2/tools/maintain-detail/index.wxml' );
	;__wxRoute = "package2/tools/maintain-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/maintain-detail/index.js";define("package2/tools/maintain-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=c(require("../../../utils/util.js")),i=c(require("../../../utils/debounce.js")),r=c(require("../../../requests/request.js")),s=c(require("../../../service/location.js"));require("./data.js");function c(e){return e&&e.__esModule?e:{default:e}}function o(e){return e.reduce((function(e,t){return n=t,i=p(a=e),r=p(n),s=Math.pow(10,Math.max(i,r)),(a*s+n*s)/s;var a,n,i,r,s}))}function p(e){var t=0;try{t=e.toString().split(".")[1].length}catch(e){}return t}Page({data:{isIphoneX:getApp().globalData.isIphoneX,networkAwait:!0,networkFailed:!1,linkId:"xs_wxapp_9999999999_XCXCXYBYSCRKBYJGDBBYXJ_0000_ECfxAzJd",specInfo:{brandId:0,brandName:"",seriesId:0,seriesName:"",specId:0,specName:"",specImg:"",maintainPrice:""},cityInfo:{cityId:110100,cityName:"北京"},uvFormat:"",minMaintainPrice:"",detailGeted:!1,tableHeader:[],tableList:[],selectedSpec:""},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_baoyang_detail_pv",e);var a=e.specId;a&&(this.data.specInfo.specId=parseInt(a)),s.default.getArea().then((function(e){t.setData({"cityInfo.cityId":parseInt(e.cityid),"cityInfo.cityName":e.cityname},(function(){t.getSpecInfo()}))}))},onShow:function(){var e=this;getApp().ah_stat().pvBegin("car_by_details_price_pv");var t=this.data,a=t.selectedSpec,n=t.specInfo;a&&(parseInt(a.specid)!==n.specId&&(n.seriesId=parseInt(a.seriesid),n.seriesName=a.seriesname,n.specId=parseInt(a.specid),n.specName=a.specname,this.setData({specInfo:n},(function(){e.getSpecInfo()}))),this.data.selectedSpec="")},onHide:function(){getApp().ah_stat().pvEnd("car_by_details_price_pv")},onUnload:function(){getApp().ah_stat().pvEnd("car_by_details_price_pv")},onPullDownRefresh:function(){},onReachBottom:function(){},onShareTimeline:function(){var e=this.options;return{imageUrl:this.data.specInfo.specImg,title:"汽车之家-快速了解保养花费，拒绝当小白",query:n.default.setQueryParam(e).replace("?","")}},onShareAppMessage:function(){},selectSpec:(0,i.default)((function(){var e=this.data.specInfo,t=e.seriesId,a=e.specId;wx.navigateTo({url:"/publicPackage/pages/selectSpec/index?seriesid=".concat(t,"&specid=").concat(a)})}),300),getSpecInfo:function(){var n=this;return a(e().mark((function a(){var i,s,c,p,u,d,l,f,m,I,h,v,_,g,k,w,b,y,A,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.data,s=i.specInfo,c=i.specInfo.specId,p={data:{specid:c}},e.prev=2,e.next=5,r.default.getSpecInfoquick(p);case 5:0===(u=e.sent).returncode&&u.result?(d=u.result,l=d.seriesinfo,f=d.seriesid,m=d.seriesname,I=d.specid,h=d.specname,v=d.speclog,s.brandId=parseInt(l.brandid),s.brandName=l.brandname,s.seriesId=parseInt(f),s.seriesName=m,s.specId=parseInt(I),s.specName=h,s.specImg=v,n.setData({specInfo:s},(function(){n.getAssistDatas()}))):n.setData({networkAwait:!1,networkFailed:!1}),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(2);case 11:return e.prev=11,_={data:{specid:c}},e.next=15,r.default.getMaintainDetail(_);case 15:0===(g=e.sent).returncode?(k=[],w=[],b=[],y=[],A=[],x=g.result.map((function(e){var t=[];for(var a in e)a.indexOf("_")>=0&&(-1===k.indexOf(a)&&k.push(a),t.push({name:e[a],itemPrice:e.itemtotalprice,workPrice:e.workprice}));return w.push(t),e.itemname})),k=k.map((function(e){var t=e.split("_");return{name:"".concat(t[0],"公里\n").concat(t[1],"个月"),itemPrice:0,workPrice:0}})),w=w.map((function(e){return e.map((function(e){return e.name?e:{name:"",itemPrice:0,workPrice:0}}))})),w[0].map((function(e,t){return w.map((function(e){return e[t]}))})).map((function(e){var t=o(e.map((function(e){return e.itemPrice}))),a=o(e.map((function(e){return e.workPrice})));b.push({name:"￥".concat(t)}),y.push({name:"￥".concat(a)}),A.push({name:"￥".concat(t+a)})})),n.setData({tableHeader:["保养项目"].concat(t(x),["工时费(总计)","配件费(总计)","合计"]),tableList:[k].concat(t(w),[y,b,A]),detailGeted:!0})):n.setData({detailGeted:!0}),e.next=22;break;case 19:e.prev=19,e.t1=e.catch(11),n.setData({detailGeted:!0});case 22:case"end":return e.stop()}}),a,null,[[2,9],[11,19]])})))()},getAssistDatas:function(){var t=this;return a(e().mark((function a(){var i,s,c,o,p,u,d,l,f,m,I,h,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data,s=i.linkId,c=i.specInfo,o=c.seriesId,p=c.specId,u=i.cityInfo.cityId,d={data:{cityId:u,seriesId:o}},e.prev=2,e.next=5,r.default.getMaintainPrice(d);case 5:0!==(l=e.sent).returncode&&200!==l.returncode||(f=l.result,m=f.jminprice,I=f.minCost,h=f.peoplecount,v=n.default.handelViewCount(I?parseInt(I):""),t.setData({"specInfo.maintainPrice":n.default.handelViewCount(m?parseInt(m):0),minMaintainPrice:v.toString().split("").map((function(e,t){return 0===t?"*":"".concat(e)})).join(""),uvFormat:h}),getApp().ah_stat().Event.stat("evt","show","auto_link_enter_show",{linkid:s,seriesid:o,specid:p})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),console.error(e.t0);case 12:t.setData({networkAwait:!1,networkFailed:!1});case 13:case"end":return e.stop()}}),a,null,[[2,9]])})))()},toMaintain:(0,i.default)((function(){var e=this.data,t=e.linkId,a=e.specInfo,n=a.seriesId,i=a.specId;wx.navigateTo({url:"/package2/tools/maintain/index?seriesid=".concat(n,"&specId=").concat(i,"&linkId=").concat(t)}),getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:t,seriesid:n,specid:i})}))});
},{isPage:true,isComponent:true,currentFile:'package2/tools/maintain-detail/index.js'});require("package2/tools/maintain-detail/index.js");$gwx6_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_54 || [];
function gz$gwx6_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'保养价格'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'minimum'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'uvFormat']])
Z([3,'minimum__submit__cinsth'])
Z([[2,'>'],[[6],[[7],[3,'maintainDealers']],[3,'length']],[1,0]])
Z([[7],[3,'submitName']])
Z([3,'minimum__submit__cin'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'submitPhone']],[3,'length']],[1,11]],[[2,'!'],[[7],[3,'showPhone']]]])
Z([[7],[3,'submitPhone']])
Z([[7],[3,'showCode']])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_54=true;
var x=['./package2/tools/maintain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_54_1()
var o2Q=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o2Q)
var x3Q=_mz(z,'page-loading',['networkAwait',3,'networkFailed',1],[],e,s,gg)
_(r,x3Q)
var o4Q=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var f5Q=_v()
_(o4Q,f5Q)
if(_oz(z,7,e,s,gg)){f5Q.wxVkey=1
}
var c6Q=_n('view')
_rz(z,c6Q,'class',8,e,s,gg)
var h7Q=_v()
_(c6Q,h7Q)
if(_oz(z,9,e,s,gg)){h7Q.wxVkey=1
}
var o8Q=_v()
_(c6Q,o8Q)
if(_oz(z,10,e,s,gg)){o8Q.wxVkey=1
}
var o0Q=_n('view')
_rz(z,o0Q,'class',11,e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,12,e,s,gg)){lAR.wxVkey=1
}
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,13,e,s,gg)){aBR.wxVkey=1
}
lAR.wxXCkey=1
aBR.wxXCkey=1
_(c6Q,o0Q)
var c9Q=_v()
_(c6Q,c9Q)
if(_oz(z,14,e,s,gg)){c9Q.wxVkey=1
}
h7Q.wxXCkey=1
o8Q.wxXCkey=1
c9Q.wxXCkey=1
_(o4Q,c6Q)
f5Q.wxXCkey=1
_(r,o4Q)
var tCR=_mz(z,'app-privacy-policy',['id',15,'zIndex',1],[],e,s,gg)
_(r,tCR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/maintain/index.wxml'] = [$gwx6_XC_54, './package2/tools/maintain/index.wxml'];else __wxAppCode__['package2/tools/maintain/index.wxml'] = $gwx6_XC_54( './package2/tools/maintain/index.wxml' );
	;__wxRoute = "package2/tools/maintain/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/maintain/index.js";define("package2/tools/maintain/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=h(require("../../../utils/util.js")),s=h(require("../../../utils/debounce.js")),i=h(require("../../../requests/request.js")),c=h(require("../../../service/location.js")),o=h(require("../../../utils/cache/cacheutil.js")),d=h(require("../../../service/user.js")),u=require("../../../config.js"),p=require("../../../utils/verify"),l=require("../../../service/getOrderCity");function h(e){return e&&e.__esModule?e:{default:e}}function f(e){for(var t="",a=e.split(""),n=e.length,r=0;r<n;r++){var s=a[r];r>2&&r<7&&(s="*"),t+=s}return t}function m(e){wx.showToast({title:e,icon:"none",duration:1500})}Page({data:{networkAwait:!0,networkFailed:!1,linkId:"xs_wxapp_9999999999_XCXCXYCJJXJ_0000_LnglSR3H",selectMaxNum:3,specInfo:{brandId:0,brandName:"",seriesId:0,seriesName:"",specId:0,specName:"",specImg:"https://car3.autoimg.cn/cardfs/product/g27/M0A/C9/C8/autohomecar__ChsEnV2uZRCAIMoIAAcQmM2ogcg307.jpg",maintainPrice:""},cityInfo:{cityId:110100,cityName:"北京"},minMaintainPrice:"",uvFormat:"",dealerIds:"",maintainDealers:[],selectedSpec:"",selcity:"",submitName:"",submitPhone:"",hiddenPhone:"",showPhone:!0,statementChecked:!1,codeValue:"",codeTime:60,showCode:!1},onLoad:function(e){var t=this;getApp().ah_stat().Page.init({linkid:e.linkId}),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_baoyang_inquiry_pv",e);var a=e.seriesId,n=e.specId,r=e.linkId;if(r)this.data.linkId=r;else{var s=getCurrentPages();getApp().ah_stat().Event.stat("evt","show","auto_link_page_send_show",s[0].route)}a&&(this.data.specInfo.seriesId=parseInt(a)),n&&(this.data.specInfo.specId=parseInt(n)),c.default.getArea().then((function(e){t.setData({"cityInfo.cityId":parseInt(e.cityid),"cityInfo.cityName":e.cityname},(function(){t.loadPageMsg()}))}))},onReady:function(){var e=this;o.default.get("cachekey.InquName").then((function(t){e.setData({submitName:t})})),o.default.get("cachekey.InquPhone").then((function(t){e.setData({showPhone:!1,submitPhone:t,hiddenPhone:f(t)})})).catch((function(){o.default.get("cachekey.userphone").then((function(t){e.setData({showPhone:!1,submitPhone:t,hiddenPhone:f(t)})})).catch((function(){e.setData({showCode:!0})}))})).finally((function(){e.getOrderCityFn()})),this.getStatementChecked()},onShow:function(){var e=this;getApp().ah_stat().pvBegin("car_by_enquiry_pv");var t=this.data,a=t.selectedSpec,n=t.specInfo,r=t.selcity,s=t.cityInfo;a&&(parseInt(a.specid)!==n.specId&&(n.seriesId=parseInt(a.seriesid),n.seriesName=a.seriesname,n.specId=parseInt(a.specid),n.specName=a.specname,this.setData({specInfo:n},(function(){e.loadSpecMsg(n.specId)}))),this.data.selectedSpec=""),r&&(parseInt(r.id)!==s.cityId?(s.cityId=parseInt(r.id),s.cityName=r.name,this.setData({cityInfo:s},(function(){e.loadSpecMsg(n.specId),e.getOrderCityFn()}))):this.getOrderCityFn(),this.data.selcity="")},onHide:function(){getApp().ah_stat().pvEnd("car_by_enquiry_pv",{linkid:this.options.linkId})},onUnload:function(){getApp().ah_stat().pvEnd("car_by_enquiry_pv",{linkid:this.options.linkId})},loadPageMsg:function(){var e=this.data.specInfo,t=e.seriesId,a=e.specId;a?this.loadSpecMsg(a):t?this.loadHotSpecBySeries(t):this.loadHotSeries()},getOrderCityFn:function(){var e=this;return n(a().mark((function t(){var n,r,s,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,r=n.submitPhone,s=n.cityInfo.cityId,t.next=3,(0,l.onGetOrderCity)({submitPhone:r,cityid:s});case 3:if(i=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityInfo:{cityId:i.cityid,cityName:i.cityname}});case 7:case"end":return t.stop()}}),t)})))()},loadHotSeries:function(){var e=this;return n(a().mark((function t(){var n,r,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n={data:{store:1,state:"0X000C"}},t.prev=1,t.next=4,i.default.getSeriesMenubySearch(n);case 4:0===(r=t.sent).returncode&&(s=r.result.seriesitems,e.loadHotSpecBySeries(s[0].id)),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(1);case 10:case"end":return t.stop()}}),t,null,[[1,8]])})))()},loadHotSpecBySeries:function(e){var t=this;return n(a().mark((function n(){var r,s,c,o,d,u,p,l,h,f,m;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return r=t.data.specInfo,s={data:{seriesId:e}},a.prev=2,a.next=5,i.default.getAttentionBySeries(s);case 5:0===(c=a.sent).returncode&&(o=c.result,d=o.brandid,u=o.brandname,p=o.seriesid,l=o.seriesname,h=o.id,f=o.name,m=o.logo,r.brandId=parseInt(d),r.brandName=u,r.seriesId=parseInt(p),r.seriesName=l,r.specId=parseInt(h),r.specName=f,r.specImg=m,t.setData({specInfo:r},(function(){t.getAssistDatas()}))),a.next=11;break;case 9:a.prev=9,a.t0=a.catch(2);case 11:case"end":return a.stop()}}),n,null,[[2,9]])})))()},loadSpecMsg:function(e){var t=this;return n(a().mark((function n(){var r,s,c,o,d,u,p,l,h,f;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return r=t.data.specInfo,s={data:{specId:e}},a.prev=2,a.next=5,i.default.getSpecInfoquick(s);case 5:0===(c=a.sent).returncode&&(o=c.result,d=o.seriesinfo,u=o.seriesid,p=o.seriesname,l=o.specid,h=o.specname,f=o.speclog,r.brandId=parseInt(d.brandid),r.brandName=d.brandname,r.seriesId=parseInt(u),r.seriesName=p,r.specId=parseInt(l),r.specName=h,r.specImg=f,t.setData({specInfo:r},(function(){t.getAssistDatas()}))),a.next=11;break;case 9:a.prev=9,a.t0=a.catch(2);case 11:case"end":return a.stop()}}),n,null,[[2,9]])})))()},getAssistDatas:function(){var e=this;return n(a().mark((function t(){var n,s,c,o,d,u,p,l,h,f,m,I,v,y,g,b;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,s=n.selectMaxNum,c=n.specInfo,o=c.brandId,d=c.seriesId,u=c.specId,p=n.cityInfo.cityId,t.prev=1,l={data:{cityId:p,seriesId:d}},t.next=5,i.default.getMaintainPrice(l);case 5:0!==(h=t.sent).returncode&&200!==h.returncode||(f=h.result,m=f.jminprice,I=f.minCost,v=f.peoplecount,y=r.default.handelViewCount(I?parseInt(I):""),e.setData({"specInfo.maintainPrice":r.default.handelViewCount(m?parseInt(m):0),minMaintainPrice:y.toString().split("").map((function(e,t){return 0===t?"*":"".concat(e)})).join(""),uvFormat:v})),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(1),console.error(t.t0);case 12:return t.prev=12,g={data:{appId:"bu.repair",brandId:o,seriesId:d,specId:u,cityId:p,autoId:0}},t.next=16,i.default.getMaintainDealers(g);case 16:0===(b=t.sent).returncode&&b.result&&b.result.length?(e.data.dealerIds=b.result.filter((function(e,t){return t<s})).map((function(e){return e.dealerid})).join(","),e.setData({maintainDealers:b.result})):e.getDealersByNewcar(),t.next=24;break;case 20:t.prev=20,t.t1=t.catch(12),e.getDealersByNewcar(),console.error(t.t1);case 24:e.setData({networkAwait:!1,networkFailed:!1});case 25:case"end":return t.stop()}}),t,null,[[1,9],[12,20]])})))()},getDealersByNewcar:function(){var e=this;return n(a().mark((function t(){var n,r,s,c,o,d,u,p,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({maintainDealers:[]}),n=e.data,r=n.specInfo,s=r.seriesId,c=r.specId,o=n.cityInfo.cityId,t.prev=2,d={data:{seriesIds:"".concat(s),specIds:"".concat(c),cityId:o,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=6,i.default.getDealerListFromCluePlatform(d);case 6:1===(u=t.sent).status&&(p=u.data.dealerList,l=p||[],e.data.dealerIds=l.filter((function(e,t){return t<3})).map((function(e){return e.id})).join(",")),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(2);case 12:case"end":return t.stop()}}),t,null,[[2,10]])})))()},selectSpec:(0,s.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index"})}),300),selectDealer:(0,s.default)((function(){var e=this.data.specInfo,t=e.seriesId,a=e.specId;wx.navigateTo({url:"/package2/tools/maintain-dealer/index?seriesid=".concat(t,"&specid=").concat(a)})}),300),selectCity:(0,s.default)((function(){wx.navigateTo({url:"/view/city/index"})}),300),cinSubmitInfo:function(e){var a=e.currentTarget.dataset.value,n=e.detail.value;this.setData(t({},a,n.trim())),"submitPhone"==a&&(this.setData({showCode:!0,hiddenPhone:f(n.trim())}),11===n.trim().length&&this.getOrderCityFn())},clearSubmitInfo:(0,s.default)((function(e){var a=e.currentTarget.dataset.value;this.setData(t({},a,"")),"submitPhone"==a&&(this.setData({showPhone:!0,hiddenPhone:""}),(0,p.clearCountDown)(this))}),300),showPhonePlaintext:(0,s.default)((function(){var e=this.data.showPhone;this.setData({showPhone:!e})}),300),submitSiteInfo:(0,s.default)(n(a().mark((function t(){var n,s,i,c,l,h,f,I,v,y,g,b,k,x,w,_=this;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=this.data,s=n.linkId,i=n.specInfo,c=i.seriesId,l=i.specId,h=n.cityInfo.cityId,f=n.submitName,I=n.submitPhone,v=n.dealerIds,!(y=r.default.regExpName(f))){t.next=5;break}return m(y),t.abrupt("return");case 5:if(!(g=r.default.regExpPhone(I))){t.next=9;break}return m(g),t.abrupt("return");case 9:if(this.data.statementChecked){t.next=12;break}return getApp().privacyPopup((function(){_.setData({statementChecked:!0}),_.submitSiteInfo()})),t.abrupt("return");case 12:if(!this.data.showCode){t.next=24;break}return t.prev=13,t.next=16,(0,p.smsValidateCode)(this.data.submitPhone,this.data.codeValue);case 16:if(t.sent){t.next=20;break}return m("验证码不正确"),t.abrupt("return");case 20:t.next=24;break;case 22:t.prev=22,t.t0=t.catch(13);case 24:getApp().ah_stat().Event.stat("evt","click","auto_link_send_click",{linkid:s,seriesid:c,specid:l}),b=r.default.encode64(I),a=f,P=b,C=void 0,D=void 0,N=void 0,S=void 0,q=void 0,A=void 0,M=void 0,T=void 0,j=void 0,B=void 0,E=void 0,C=this.data,D=C.specInfo,N=D.brandId,S=D.brandName,q=D.seriesId,A=D.seriesName,M=D.specId,T=D.specName,j=C.cityInfo,B=j.cityId,E=j.cityName,k={platform:u.APPNAME,created_stime:r.default.timestamp(),user_name_clue:a,user_mobile_clue_encrypt:P,city_id:B,city_name:E,brand_id:N,brand_name:S,series_id:q,series_name:A,spec_id:M,spec_name:T},x=getApp().inquiryKeyExt7(e({},k)),o.default.put(o.default.InquName,f,-1),o.default.put(o.default.InquPhone,I,-1),w={data:{seriesid:c,specid:l,cityid:h,dealerId:v,linkid:s,userName:f,phoneNum:b,keyext:x,openid:getApp().globalData.openid,userid:d.default.getUser()?d.default.getUser().userid:0,appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,keyTypeId:17,siteId:356,checkzh:0,type:1}},this._inquiry(w,I);case 32:case"end":return t.stop()}var a,P,C,D,N,S,q,A,M,T,j,B,E}),t,this,[[13,22]])}))),300),_inquiry:function(e,t){var r=this;return n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.selinquiryBySpecId(e);case 3:0===t.sent.returncode&&(r.setData({showCode:!1}),(0,p.clearCountDown)(r),m("询价成功，稍后会有4S店与您联系")),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),t,null,[[0,7]])})))()},toYinsi:(0,s.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})}),300),toBaohu:(0,s.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})}),300),handlePriClick:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})},statementCheckTap:function(){this.setData({statementChecked:!this.data.statementChecked})},getStatementChecked:function(){var e=this;return n(a().mark((function t(){var n;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.getMaintainConfig();case 3:0===(n=t.sent).returncode&&1===n.result&&e.setData({statementChecked:!0}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),t,null,[[0,7]])})))()},getCodeTap:function(){var e=r.default.regExpPhone(this.data.submitPhone);e?m(e):(0,p.smsSendCode)(this,{keyName:"codeTime",mobile:this.data.submitPhone})}});
},{isPage:true,isComponent:true,currentFile:'package2/tools/maintain/index.js'});require("package2/tools/maintain/index.js");