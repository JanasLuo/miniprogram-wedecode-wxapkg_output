var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/search/components/filter-act/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/filter-bar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/filter-panel/index',{"component":true,"usingComponents":{"address-layer":"/pages/common-components/address-layer/index"},"componentPlaceholder":{"address-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/goods-list/index',{"component":true,"usingComponents":{"item-rank":"../item-rank/index","mid-tags":"../mid-tags/index","mid-banner":"../mid-banner/index","mid-adshop":"../mid-adshop/index","item-supply":"../item-supply/index","mainLayer":"../main-layer/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/hour-ab/index',{"navigationBarTitleText":"附近生活圈","navigationStyle":"custom","backgroundColor":"#FFFFFF","usingComponents":{"yixiaoshida-old":"../hour-reach/index/index","yixiaoshida-new":"/pages/hoursearch/components/hour/index"},"permission":{"scope.userLocation":{"desc":"你的位置信息将用于寻找附近商店"}},"componentPlaceholder":{"yixiaoshida-old":"view","yixiaoshida-new":"view"},"styleIsolation":"apply-shared","__warning__":"invalid page.json [\"permission\"]、page.json [\"componentPlaceholder\"]、page.json [\"styleIsolation\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/hour-reach/index/index',{"component":true,"usingComponents":{"address-layer":"/pages/common-components/address-layer/index","store-list":"../store-list/index"},"componentPlaceholder":{"address-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/hour-reach/store-list/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/item-rank/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/item-supply/index',{"component":true,"usingComponents":{"little-horn":"/pages/common-components/little-horn/little-horn"},"componentPlaceholder":{"little-horn":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/main-layer/index',{"component":true,"usingComponents":{"pendant":"../../../common-components/pendant/components/pendant/index"},"componentPlaceholder":{"pendant":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/mid-adshop/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/mid-banner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/mid-tags/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/pagination/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/search-bar/index',{"component":true,"usingComponents":{"smart-box":"../smart-box/index","smart-list":"../smart-list/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/search-topic/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/sku-switch/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/smart-box/index',{"component":true,"usingComponents":{"little-horn":"/pages/common-components/little-horn/little-horn","search-floor":"/pages/catemarketing/sub-component/searchFloor/index","smart-topic":"../smart-topic/index","search-find":"/pages/gold/operational-components/searchTaro/components/SearchFind/index","SmartBottom":"/pages/gold/operational-components/searchTaro/components/SmartBottom/index"},"componentPlaceholder":{"little-horn":"view","search-floor":"view","smart-topic":"view","search-find":"view","SmartBottom":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/smart-list/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/smart-topic/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/supermarket-bubble/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/top-adshop/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/top-banner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/top-category-new/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/top-portal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/top-shop/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components/top-writer/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/beauty-gift/index',{"component":true,"usingComponents":{"beautyGifts-popup":"../../../components/freebie/pages/index/index"},"componentPlaceholder":{"beautyGifts-popup":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/cart-subtotal/index',{"component":true,"usingComponents":{"gift-panel":"../gift-panel/index","beauty-gift":"../beauty-gift/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/exhibition/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/filter-panel/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/filter-price/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/filter-sort/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/gift-panel/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/good-count/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/header-container/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/components_old/search-bar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/list/list',{"navigationBarTitleText":"搜索","onReachBottomDistance":1800,"navigationStyle":"custom","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar","little-horn":"/pages/common-components/little-horn/little-horn","address-layer":"/pages/common-components/address-layer/index","search-bar":"../components/search-bar/index","top-adshop":"../components/top-adshop/index","top-shop":"../components/top-shop/index","top-writer":"../components/top-writer/index","top-category-new":"../components/top-category-new/index","top-portal":"../components/top-portal/index","top-banner":"../components/top-banner/index","filter-bar":"../components/filter-bar/index","filter-panel":"../components/filter-panel/index","filter-act":"../components/filter-act/index","goods-list":"../components/goods-list/index","pagination":"../components/pagination/index","hour-reach":"../components/hour-ab/index","sku-switch":"../components/sku-switch/index","modal":"../components/modal/index","search-topic":"../components/search-topic/index","launch-app":"/pages/common-components/launch-app/index","supermarket-bubble":"../components/supermarket-bubble/index","privacy-popup":"/components/privacyPopup/privacyPopup"},"componentPlaceholder":{"little-horn":"view","address-layer":"view","launch-app":"view","hour-reach":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/subPackages/address/address',{"navigationBarTitleText":"配送地址","usingComponents":{"address-layer":"/pages/common-components/address-layer/index","privacy-popup":"/components/privacyPopup/privacyPopup"},"componentPlaceholder":{"address-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/search/subPackages/brand/brand',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/subPackages/category/category',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/subPackages/coupon/coupon',{"navigationBarTitleText":"券购搜索","onReachBottomDistance":500,"navigationStyle":"custom","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar","filter-sort":"../../components_old/filter-sort/index","search-bar":"../../components_old/search-bar/index","exhibition":"../../components_old/exhibition/index","good-count":"../../components_old/good-count/index","privacy-popup":"/components/privacyPopup/privacyPopup"}});__wxCodeSpace__.addComponentStaticConfig('pages/search/subPackages/exchange/index',{"navigationBarTitleText":"换购商品","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/search/subPackages/filter/index',{"navigationBarTitleText":"筛选","usingComponents":{"filter-panel":"../../components_old/filter-panel/index","filter-price":"../../components_old/filter-price/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/search/subPackages/sales/sales',{"navigationBarTitleText":"促销搜索","onReachBottomDistance":500,"navigationStyle":"custom","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar","search-bar":"../../components_old/search-bar/index","filter-sort":"../../components_old/filter-sort/index","cart-subtotal":"../../components_old/cart-subtotal/index","gift-panel":"../../components_old/gift-panel/index","header-container":"../../components_old/header-container/index","privacy-popup":"/components/privacyPopup/privacyPopup"}});__wxCodeSpace__.addTemplateDependencies("pages/search/components/top-shop/index",["pages/search/components/top-shop/shop.tpl"]);__wxCodeSpace__.addTemplateDependencies("pages/search/components_old/beauty-gift/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/search/components_old/exhibition/index",["pages/search/components_old/exhibition/template/shop"]);__wxCodeSpace__.addTemplateDependencies("pages/search/components_old/gift-panel/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/search/subPackages/brand/brand",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/search/subPackages/coupon/coupon",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/search/subPackages/exchange/index",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/search/subPackages/filter/index",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/search/subPackages/sales/sales",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29 || [];
function gz$gwx29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_1
__WXML_GLOBAL__.ops_cached.$gwx29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop'])
Z(z[0])
Z([3,'shop-main'])
Z([[6],[[7],[3,'item']],[3,'logo']])
Z([3,'info'])
Z([3,'tag'])
Z([[6],[[7],[3,'item']],[3,'tags']])
Z([3,'name'])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'image']])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([[6],[[7],[3,'item']],[3,'banner']])
Z([3,'text'])
Z([[6],[[7],[3,'item']],[3,'isZy']])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'evaluate']])
Z(z[7])
Z(z[8])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'stars']],[[6],[[7],[3,'tag']],[3,'stars']]],[[6],[[6],[[7],[3,'tag']],[3,'stars']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_1
}
function gz$gwx29_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_2)return __WXML_GLOBAL__.ops_cached.$gwx29_2
__WXML_GLOBAL__.ops_cached.$gwx29_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'base__shop--short'])
Z([3,'gotoShop'])
Z([3,'shop_entrance'])
Z([[7],[3,'id']])
Z([[7],[3,'idx']])
Z([[7],[3,'name']])
Z([[7],[3,'stype']])
Z([[7],[3,'brand']])
Z([[2,'>'],[[6],[[7],[3,'titleTags']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_2);return __WXML_GLOBAL__.ops_cached.$gwx29_2
}
__WXML_GLOBAL__.ops_set.$gwx29=z;
__WXML_GLOBAL__.ops_init.$gwx29=true;
var nv_require=function(){var nnm={"m_./pages/search/components_old/gift-panel/index.wxml:getAdditionalItemStyle":np_0,"m_./pages/search/components_old/gift-panel/index.wxml:getTestArr":np_1,"m_./pages/search/subPackages/filter/index.wxml:getExtendFiledsLastStyle":np_4,"m_./pages/search/subPackages/filter/index.wxml:getSelectedStyle":np_5,"m_./pages/search/subPackages/filter/index.wxml:getTotal":np_3,"p_./pages/search/list_old/templates/utils.wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/search/components_old/gift-panel/index.wxml']={};
f_['./pages/search/components_old/gift-panel/index.wxml']['getAdditionalItemStyle'] =nv_require("m_./pages/search/components_old/gift-panel/index.wxml:getAdditionalItemStyle");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_limited,nv_soldOut,nv_isAchieved){return((nv_limited || nv_soldOut || nv_isAchieved == 0) ? 'forbid':'')});return nv_module.nv_exports;}
f_['./pages/search/components_old/gift-panel/index.wxml']['getTestArr'] =nv_require("m_./pages/search/components_old/gift-panel/index.wxml:getTestArr");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_manGiftSkus){return(nv_manGiftSkus)});return nv_module.nv_exports;}

f_['./pages/search/list_old/templates/utils.wxs'] = nv_require("p_./pages/search/list_old/templates/utils.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_getPriceAffixStyle = (function (nv_name){var nv_objSty = ({'nv_学生价':'stp','nv_专属价':'tpk','nv_山姆价':'sam','nv_PLUS价':'plus','nv_券促销':'coupon','nv_满减详细':'discount','nv_新人价':'new-user','nv_商品限时限量抢购':'sku-limit',});return(nv_objSty[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])});var nv_getPriceAffixType = (function (nv_name,nv_tagArr){var nv_flag = false;var nv_len = nv_tagArr.nv_length;for(var nv_i = 0;nv_i < nv_len;nv_i++){if (nv_tagArr[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] == nv_name){nv_flag = true;break}};return(nv_flag)});var nv_isDisplaySimilarStyle = (function (nv_isDisplaySimilar){return(nv_isDisplaySimilar ? 'goods_item_similarbtn on':'goods_item_similarbtn')});var nv_isStock = (function (nv_stock,nv_type,nv_beltInfoShow,nv_ygInfoShow){return(nv_stock && nv_type != 'ad' && !nv_beltInfoShow && !nv_ygInfoShow)});var nv_visitStyle = (function (nv_id,nv__last_visited,nv_type,nv_loadPage,nv_page,nv_num){var nv_adCls = 'goods_ad_' + nv_loadPage + '_' + nv_page + '_' + nv_num;var nv_cls = nv_id == nv__last_visited ? 'goods_item visited':'goods_item';if (nv_type === 'ad')nv_cls += ' ' + nv_adCls;;return(nv_cls)});var nv_visitColumnStyle = (function (nv_isFullItem,nv_id,nv__last_visited,nv_type,nv_loadPage,nv_page,nv_num){var nv_adCls = 'goods_ad_' + nv_loadPage + '_' + nv_page + '_' + nv_num;var nv_cls = nv_id == nv__last_visited ? 'goods_column_item visited':'goods_column_item';if (nv_type === 'ad')nv_cls += ' ' + nv_adCls;;return(nv_isFullItem ? 'fulled goods_item':nv_cls)});var nv_isDisplayPageMod = (function (nv_list,nv_max_page,nv__loadPage,nv__max_page_screen,nv__isDisplayPage,nv_max_screen){if (nv__loadPage < nv_max_screen){if (nv__isDisplayPage && nv_list.nv_length == nv__max_page_screen)return(true);} else {if (nv__isDisplayPage && nv_max_page > nv__max_page_screen && nv_max_page == (nv__loadPage - 1) * nv__max_page_screen + nv_list.nv_length)return(true);}});var nv_isDisplayLoad = (function (nv_list,nv_max_page,nv__loadPage,nv__max_page_screen){nv_list = nv_list || [];return(!(nv_list.nv_length == nv__max_page_screen || nv_max_page == (nv__loadPage - 1) * nv__max_page_screen + nv_list.nv_length))});var nv_getInitPrice = (function (nv_price){if (nv_price < 0)nv_price = 0;;return((nv_price - 10000) >= 0 ? Math.nv_floor(nv_price):nv_price)});nv_module.nv_exports = ({nv_getPriceAffixStyle:nv_getPriceAffixStyle,nv_getPriceAffixType:nv_getPriceAffixType,nv_isDisplaySimilarStyle:nv_isDisplaySimilarStyle,nv_isStock:nv_isStock,nv_visitStyle:nv_visitStyle,nv_isDisplayPageMod:nv_isDisplayPageMod,nv_isDisplayLoad:nv_isDisplayLoad,nv_getInitPrice:nv_getInitPrice,nv_visitColumnStyle:nv_visitColumnStyle,});return nv_module.nv_exports;}

f_['./pages/search/subPackages/coupon/coupon.wxml']={};
f_['./pages/search/subPackages/coupon/coupon.wxml']['utils'] =f_['./pages/search/list_old/templates/utils.wxs'] || nv_require("p_./pages/search/list_old/templates/utils.wxs");
f_['./pages/search/subPackages/coupon/coupon.wxml']['utils']();

f_['./pages/search/subPackages/filter/index.wxml']={};
f_['./pages/search/subPackages/filter/index.wxml']['getTotal'] =nv_require("m_./pages/search/subPackages/filter/index.wxml:getTotal");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_total){if (!nv_total){return(0)};var nv_totalStr = nv_total.nv_toString();var nv_length = nv_totalStr.nv_length;if (nv_length == 1){return(nv_total)};if (nv_length == 2 || nv_length == 3){return(nv_totalStr[(0)] * Math.nv_pow(10,nv_length - 1) + '+')};if (nv_length == 4){return((nv_totalStr[(0)] + '' + nv_totalStr[(1)]) * Math.nv_pow(10,2) + '+')};if (nv_length == 5){return(nv_totalStr[(0)] + '.' + nv_totalStr[(1)] + '万+')};return(Math.nv_floor(nv_total / 10000) + '万+')});return nv_module.nv_exports;}
f_['./pages/search/subPackages/filter/index.wxml']['getExtendFiledsLastStyle'] =nv_require("m_./pages/search/subPackages/filter/index.wxml:getExtendFiledsLastStyle");
function np_4(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_idx,nv_valueitem){if (nv_valueitem.nv_length - 1 == nv_idx && nv_idx == 8){return('')} else if (nv_idx == 8){return('arrow')} else {return('')}});return nv_module.nv_exports;}
f_['./pages/search/subPackages/filter/index.wxml']['getSelectedStyle'] =nv_require("m_./pages/search/subPackages/filter/index.wxml:getSelectedStyle");
function np_5(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_selectedArr,nv_jitem,nv_idx,nv_sourceCount){if (nv_selectedArr.nv_length == 0)return('');;var nv_active = false;var nv_len = nv_selectedArr.nv_length;for(var nv_i = 0;nv_i < nv_len;nv_i++){if (nv_selectedArr[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_valuename == nv_jitem.nv_valuename){nv_active = true}};if (nv_active && nv_idx == 8 && nv_sourceCount == 9)return('selected');;return(nv_active && nv_idx != 8 ? 'selected':'')});return nv_module.nv_exports;}

f_['./pages/search/subPackages/sales/sales.wxml']={};
f_['./pages/search/subPackages/sales/sales.wxml']['utils'] =f_['./pages/search/list_old/templates/utils.wxs'] || nv_require("p_./pages/search/list_old/templates/utils.wxs");
f_['./pages/search/subPackages/sales/sales.wxml']['utils']();

var x=['./pages/search/components/top-shop/shop.tpl.wxml','./pages/search/components_old/exhibition/template/shop.wxml'];d_[x[0]]={}
d_[x[0]]["shop"]=function(e,s,r,gg){
var z=gz$gwx29_1()
var b=x[0]+':shop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/components/top-shop/shop.tpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
var oH=_v()
_(cF,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,8,lK,oJ,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,6,cI,e,s,gg,oH,'tag','index','name')
var hG=_v()
_(cF,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
_(oD,cF)
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',11,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,12,e,s,gg)){oP.wxVkey=1
}
else{oP.wxVkey=2
var xQ=_v()
_(oP,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_v()
_(hU,cW)
if(_oz(z,16,cT,fS,gg)){cW.wxVkey=1
}
var oX=_v()
_(hU,oX)
if(_oz(z,17,cT,fS,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
return hU
}
xQ.wxXCkey=2
_2z(z,14,oR,e,s,gg,xQ,'tag','index','name')
}
oP.wxXCkey=1
_(xC,bO)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["base__shop--short"]=function(e,s,r,gg){
var z=gz$gwx29_2()
var b=x[1]+':base__shop--short'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/components_old/exhibition/template/shop.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',1,'class',1,'data-id',2,'data-index',3,'data-name',4,'data-stype',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx29_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-shop/shop.tpl.wxml'] = [$gwx29, './pages/search/components/top-shop/shop.tpl.wxml'];else __wxAppCode__['pages/search/components/top-shop/shop.tpl.wxml'] = $gwx29( './pages/search/components/top-shop/shop.tpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/exhibition/template/shop.wxml'] = [$gwx29, './pages/search/components_old/exhibition/template/shop.wxml'];else __wxAppCode__['pages/search/components_old/exhibition/template/shop.wxml'] = $gwx29( './pages/search/components_old/exhibition/template/shop.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/address/CryptoJS.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t,e){var r={},i=r.lib={},n=function(){},s=i.Base={extend:function(t){n.prototype=this;var e=new n;return t&&e.mixIn(t),e.hasOwnProperty("init")||(e.init=function(){e.$super.init.apply(this,arguments)}),e.init.prototype=e,e.$super=this,e},create:function(){var t=this.extend();return t.init.apply(t,arguments),t},init:function(){},mixIn:function(t){for(var e in t)t.hasOwnProperty(e)&&(this[e]=t[e]);t.hasOwnProperty("toString")&&(this.toString=t.toString)},clone:function(){return this.init.prototype.extend(this)}},o=i.WordArray=s.extend({init:function(t,e){t=this.words=t||[],this.sigBytes=void 0!=e?e:4*t.length},toString:function(t){return(t||a).stringify(this)},concat:function(t){var e=this.words,r=t.words,i=this.sigBytes;if(t=t.sigBytes,this.clamp(),i%4)for(var n=0;n<t;n++)e[i+n>>>2]|=(r[n>>>2]>>>24-n%4*8&255)<<24-(i+n)%4*8;else if(65535<r.length)for(n=0;n<t;n+=4)e[i+n>>>2]=r[n>>>2];else e.push.apply(e,r);return this.sigBytes+=t,this},clamp:function(){var e=this.words,r=this.sigBytes;e[r>>>2]&=4294967295<<32-r%4*8,e.length=t.ceil(r/4)},clone:function(){var t=s.clone.call(this);return t.words=this.words.slice(0),t},random:function(e){for(var r=[],i=0;i<e;i+=4)r.push(4294967296*t.random()|0);return new o.init(r,e)}}),c=r.enc={},a=c.Hex={stringify:function(t){var e=t.words;t=t.sigBytes;for(var r=[],i=0;i<t;i++){var n=e[i>>>2]>>>24-i%4*8&255;r.push((n>>>4).toString(16)),r.push((15&n).toString(16))}return r.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i+=2)r[i>>>3]|=parseInt(t.substr(i,2),16)<<24-i%8*4;return new o.init(r,e/2)}},h=c.Latin1={stringify:function(t){var e=t.words;t=t.sigBytes;for(var r=[],i=0;i<t;i++)r.push(String.fromCharCode(e[i>>>2]>>>24-i%4*8&255));return r.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i++)r[i>>>2]|=(255&t.charCodeAt(i))<<24-i%4*8;return new o.init(r,e)}},l=c.Utf8={stringify:function(t){try{return decodeURIComponent(escape(h.stringify(t)))}catch(t){throw Error("Malformed UTF-8 data")}},parse:function(t){return h.parse(unescape(encodeURIComponent(t)))}},f=i.BufferedBlockAlgorithm=s.extend({reset:function(){this._data=new o.init,this._nDataBytes=0},_append:function(t){"string"==typeof t&&(t=l.parse(t)),this._data.concat(t),this._nDataBytes+=t.sigBytes},_process:function(e){var r=this._data,i=r.words,n=r.sigBytes,s=this.blockSize,c=n/(4*s);if(e=(c=e?t.ceil(c):t.max((0|c)-this._minBufferSize,0))*s,n=t.min(4*e,n),e){for(var a=0;a<e;a+=s)this._doProcessBlock(i,a);a=i.splice(0,e),r.sigBytes-=n}return new o.init(a,n)},clone:function(){var t=s.clone.call(this);return t._data=this._data.clone(),t},_minBufferSize:0});i.Hasher=f.extend({cfg:s.extend(),init:function(t){this.cfg=this.cfg.extend(t),this.reset()},reset:function(){f.reset.call(this),this._doReset()},update:function(t){return this._append(t),this._process(),this},finalize:function(t){return t&&this._append(t),this._doFinalize()},blockSize:16,_createHelper:function(t){return function(e,r){return new t.init(r).finalize(e)}},_createHmacHelper:function(t){return function(e,r){return new u.HMAC.init(t,r).finalize(e)}}});var u=r.algo={};return r}(Math);!function(){var e=t,r=e.lib.WordArray;e.enc.Base64={stringify:function(t){var e=t.words,r=t.sigBytes,i=this._map;t.clamp(),t=[];for(var n=0;n<r;n+=3)for(var s=(e[n>>>2]>>>24-n%4*8&255)<<16|(e[n+1>>>2]>>>24-(n+1)%4*8&255)<<8|e[n+2>>>2]>>>24-(n+2)%4*8&255,o=0;4>o&&n+.75*o<r;o++)t.push(i.charAt(s>>>6*(3-o)&63));if(e=i.charAt(64))for(;t.length%4;)t.push(e);return t.join("")},parse:function(t){var e=t.length,i=this._map;(n=i.charAt(64))&&-1!=(n=t.indexOf(n))&&(e=n);for(var n=[],s=0,o=0;o<e;o++)if(o%4){var c=i.indexOf(t.charAt(o-1))<<o%4*2,a=i.indexOf(t.charAt(o))>>>6-o%4*2;n[s>>>2]|=(c|a)<<24-s%4*8,s++}return r.create(n,s)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="}}(),function(e){function r(t,e,r,i,n,s,o){return((t=t+(e&r|~e&i)+n+o)<<s|t>>>32-s)+e}function i(t,e,r,i,n,s,o){return((t=t+(e&i|r&~i)+n+o)<<s|t>>>32-s)+e}function n(t,e,r,i,n,s,o){return((t=t+(e^r^i)+n+o)<<s|t>>>32-s)+e}function s(t,e,r,i,n,s,o){return((t=t+(r^(e|~i))+n+o)<<s|t>>>32-s)+e}for(var o=t,c=(h=o.lib).WordArray,a=h.Hasher,h=o.algo,l=[],f=0;64>f;f++)l[f]=4294967296*e.abs(e.sin(f+1))|0;h=h.MD5=a.extend({_doReset:function(){this._hash=new c.init([1732584193,4023233417,2562383102,271733878])},_doProcessBlock:function(t,e){for(o=0;16>o;o++){a=t[c=e+o];t[c]=16711935&(a<<8|a>>>24)|4278255360&(a<<24|a>>>8)}var o=this._hash.words,c=t[e+0],a=t[e+1],h=t[e+2],f=t[e+3],u=t[e+4],d=t[e+5],p=t[e+6],_=t[e+7],y=t[e+8],v=t[e+9],g=t[e+10],k=t[e+11],B=t[e+12],S=t[e+13],x=t[e+14],m=t[e+15],z=o[0],w=o[1],E=o[2],C=o[3],w=s(w=s(w=s(w=s(w=n(w=n(w=n(w=n(w=i(w=i(w=i(w=i(w=r(w=r(w=r(w=r(w,E=r(E,C=r(C,z=r(z,w,E,C,c,7,l[0]),w,E,a,12,l[1]),z,w,h,17,l[2]),C,z,f,22,l[3]),E=r(E,C=r(C,z=r(z,w,E,C,u,7,l[4]),w,E,d,12,l[5]),z,w,p,17,l[6]),C,z,_,22,l[7]),E=r(E,C=r(C,z=r(z,w,E,C,y,7,l[8]),w,E,v,12,l[9]),z,w,g,17,l[10]),C,z,k,22,l[11]),E=r(E,C=r(C,z=r(z,w,E,C,B,7,l[12]),w,E,S,12,l[13]),z,w,x,17,l[14]),C,z,m,22,l[15]),E=i(E,C=i(C,z=i(z,w,E,C,a,5,l[16]),w,E,p,9,l[17]),z,w,k,14,l[18]),C,z,c,20,l[19]),E=i(E,C=i(C,z=i(z,w,E,C,d,5,l[20]),w,E,g,9,l[21]),z,w,m,14,l[22]),C,z,u,20,l[23]),E=i(E,C=i(C,z=i(z,w,E,C,v,5,l[24]),w,E,x,9,l[25]),z,w,f,14,l[26]),C,z,y,20,l[27]),E=i(E,C=i(C,z=i(z,w,E,C,S,5,l[28]),w,E,h,9,l[29]),z,w,_,14,l[30]),C,z,B,20,l[31]),E=n(E,C=n(C,z=n(z,w,E,C,d,4,l[32]),w,E,y,11,l[33]),z,w,k,16,l[34]),C,z,x,23,l[35]),E=n(E,C=n(C,z=n(z,w,E,C,a,4,l[36]),w,E,u,11,l[37]),z,w,_,16,l[38]),C,z,g,23,l[39]),E=n(E,C=n(C,z=n(z,w,E,C,S,4,l[40]),w,E,c,11,l[41]),z,w,f,16,l[42]),C,z,p,23,l[43]),E=n(E,C=n(C,z=n(z,w,E,C,v,4,l[44]),w,E,B,11,l[45]),z,w,m,16,l[46]),C,z,h,23,l[47]),E=s(E,C=s(C,z=s(z,w,E,C,c,6,l[48]),w,E,_,10,l[49]),z,w,x,15,l[50]),C,z,d,21,l[51]),E=s(E,C=s(C,z=s(z,w,E,C,B,6,l[52]),w,E,f,10,l[53]),z,w,g,15,l[54]),C,z,a,21,l[55]),E=s(E,C=s(C,z=s(z,w,E,C,y,6,l[56]),w,E,m,10,l[57]),z,w,p,15,l[58]),C,z,S,21,l[59]),E=s(E,C=s(C,z=s(z,w,E,C,u,6,l[60]),w,E,k,10,l[61]),z,w,h,15,l[62]),C,z,v,21,l[63]);o[0]=o[0]+z|0,o[1]=o[1]+w|0,o[2]=o[2]+E|0,o[3]=o[3]+C|0},_doFinalize:function(){var t=this._data,r=t.words,i=8*this._nDataBytes,n=8*t.sigBytes;r[n>>>5]|=128<<24-n%32;var s=e.floor(i/4294967296);for(r[15+(n+64>>>9<<4)]=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8),r[14+(n+64>>>9<<4)]=16711935&(i<<8|i>>>24)|4278255360&(i<<24|i>>>8),t.sigBytes=4*(r.length+1),this._process(),r=(t=this._hash).words,i=0;4>i;i++)n=r[i],r[i]=16711935&(n<<8|n>>>24)|4278255360&(n<<24|n>>>8);return t},clone:function(){var t=a.clone.call(this);return t._hash=this._hash.clone(),t}}),o.MD5=a._createHelper(h),o.HmacMD5=a._createHmacHelper(h)}(Math),function(){var e=t,r=e.lib,i=r.Base,n=r.WordArray,s=(r=e.algo).EvpKDF=i.extend({cfg:i.extend({keySize:4,hasher:r.MD5,iterations:1}),init:function(t){this.cfg=this.cfg.extend(t)},compute:function(t,e){for(var r=(c=this.cfg).hasher.create(),i=n.create(),s=i.words,o=c.keySize,c=c.iterations;s.length<o;){a&&r.update(a);var a=r.update(t).finalize(e);r.reset();for(var h=1;h<c;h++)a=r.finalize(a),r.reset();i.concat(a)}return i.sigBytes=4*o,i}});e.EvpKDF=function(t,e,r){return s.create(r).compute(t,e)}}(),t.lib.Cipher||function(e){var r=(p=t).lib,i=r.Base,n=r.WordArray,s=r.BufferedBlockAlgorithm,o=p.enc.Base64,c=p.algo.EvpKDF,a=r.Cipher=s.extend({cfg:i.extend(),createEncryptor:function(t,e){return this.create(this._ENC_XFORM_MODE,t,e)},createDecryptor:function(t,e){return this.create(this._DEC_XFORM_MODE,t,e)},init:function(t,e,r){this.cfg=this.cfg.extend(r),this._xformMode=t,this._key=e,this.reset()},reset:function(){s.reset.call(this),this._doReset()},process:function(t){return this._append(t),this._process()},finalize:function(t){return t&&this._append(t),this._doFinalize()},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(t){return{encrypt:function(e,r,i){return("string"==typeof r?_:d).encrypt(t,e,r,i)},decrypt:function(e,r,i){return("string"==typeof r?_:d).decrypt(t,e,r,i)}}}});r.StreamCipher=a.extend({_doFinalize:function(){return this._process(!0)},blockSize:1});var h=p.mode={},l=function(t,e,r){var i=this._iv;i?this._iv=void 0:i=this._prevBlock;for(var n=0;n<r;n++)t[e+n]^=i[n]},f=(r.BlockCipherMode=i.extend({createEncryptor:function(t,e){return this.Encryptor.create(t,e)},createDecryptor:function(t,e){return this.Decryptor.create(t,e)},init:function(t,e){this._cipher=t,this._iv=e}})).extend();f.Encryptor=f.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize;l.call(this,t,e,i),r.encryptBlock(t,e),this._prevBlock=t.slice(e,e+i)}}),f.Decryptor=f.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,n=t.slice(e,e+i);r.decryptBlock(t,e),l.call(this,t,e,i),this._prevBlock=n}}),h=h.CBC=f,f=(p.pad={}).Pkcs7={pad:function(t,e){for(var r=4*e,i=(r=r-t.sigBytes%r)<<24|r<<16|r<<8|r,s=[],o=0;o<r;o+=4)s.push(i);r=n.create(s,r),t.concat(r)},unpad:function(t){t.sigBytes-=255&t.words[t.sigBytes-1>>>2]}},r.BlockCipher=a.extend({cfg:a.cfg.extend({mode:h,padding:f}),reset:function(){a.reset.call(this);var t=(e=this.cfg).iv,e=e.mode;if(this._xformMode==this._ENC_XFORM_MODE)var r=e.createEncryptor;else r=e.createDecryptor,this._minBufferSize=1;this._mode=r.call(e,this,t&&t.words)},_doProcessBlock:function(t,e){this._mode.processBlock(t,e)},_doFinalize:function(){var t=this.cfg.padding;if(this._xformMode==this._ENC_XFORM_MODE){t.pad(this._data,this.blockSize);var e=this._process(!0)}else e=this._process(!0),t.unpad(e);return e},blockSize:4});var u=r.CipherParams=i.extend({init:function(t){this.mixIn(t)},toString:function(t){return(t||this.formatter).stringify(this)}}),h=(p.format={}).OpenSSL={stringify:function(t){var e=t.ciphertext;return((t=t.salt)?n.create([1398893684,1701076831]).concat(t).concat(e):e).toString(o)},parse:function(t){var e=(t=o.parse(t)).words;if(1398893684==e[0]&&1701076831==e[1]){var r=n.create(e.slice(2,4));e.splice(0,4),t.sigBytes-=16}return u.create({ciphertext:t,salt:r})}},d=r.SerializableCipher=i.extend({cfg:i.extend({format:h}),encrypt:function(t,e,r,i){i=this.cfg.extend(i);var n=t.createEncryptor(r,i);return e=n.finalize(e),n=n.cfg,u.create({ciphertext:e,key:r,iv:n.iv,algorithm:t,mode:n.mode,padding:n.padding,blockSize:t.blockSize,formatter:i.format})},decrypt:function(t,e,r,i){return i=this.cfg.extend(i),e=this._parse(e,i.format),t.createDecryptor(r,i).finalize(e.ciphertext)},_parse:function(t,e){return"string"==typeof t?e.parse(t,this):t}}),p=(p.kdf={}).OpenSSL={execute:function(t,e,r,i){return i||(i=n.random(8)),t=c.create({keySize:e+r}).compute(t,i),r=n.create(t.words.slice(e),4*r),t.sigBytes=4*e,u.create({key:t,iv:r,salt:i})}},_=r.PasswordBasedCipher=d.extend({cfg:d.cfg.extend({kdf:p}),encrypt:function(t,e,r,i){return i=this.cfg.extend(i),r=i.kdf.execute(r,t.keySize,t.ivSize),i.iv=r.iv,(t=d.encrypt.call(this,t,e,r.key,i)).mixIn(r),t},decrypt:function(t,e,r,i){return i=this.cfg.extend(i),e=this._parse(e,i.format),r=i.kdf.execute(r,t.keySize,t.ivSize,e.salt),i.iv=r.iv,d.decrypt.call(this,t,e,r.key,i)}})}(),function(){for(var e=t,r=e.lib.BlockCipher,i=e.algo,n=[],s=[],o=[],c=[],a=[],h=[],l=[],f=[],u=[],d=[],p=[],_=0;256>_;_++)p[_]=128>_?_<<1:_<<1^283;for(var y=0,v=0,_=0;256>_;_++){var g=(g=v^v<<1^v<<2^v<<3^v<<4)>>>8^255&g^99;n[y]=g,s[g]=y;var k=p[y],B=p[k],S=p[B],x=257*p[g]^16843008*g;o[y]=x<<24|x>>>8,c[y]=x<<16|x>>>16,a[y]=x<<8|x>>>24,h[y]=x,x=16843009*S^65537*B^257*k^16843008*y,l[g]=x<<24|x>>>8,f[g]=x<<16|x>>>16,u[g]=x<<8|x>>>24,d[g]=x,y?(y=k^p[p[p[S^k]]],v^=p[p[v]]):y=v=1}var m=[0,1,2,4,8,16,32,64,128,27,54],i=i.AES=r.extend({_doReset:function(){for(var t=(r=this._key).words,e=r.sigBytes/4,r=4*((this._nRounds=e+6)+1),i=this._keySchedule=[],s=0;s<r;s++)if(s<e)i[s]=t[s];else{var o=i[s-1];s%e?6<e&&4==s%e&&(o=n[o>>>24]<<24|n[o>>>16&255]<<16|n[o>>>8&255]<<8|n[255&o]):(o=o<<8|o>>>24,o=n[o>>>24]<<24|n[o>>>16&255]<<16|n[o>>>8&255]<<8|n[255&o],o^=m[s/e|0]<<24),i[s]=i[s-e]^o}for(t=this._invKeySchedule=[],e=0;e<r;e++)s=r-e,o=e%4?i[s]:i[s-4],t[e]=4>e||4>=s?o:l[n[o>>>24]]^f[n[o>>>16&255]]^u[n[o>>>8&255]]^d[n[255&o]]},encryptBlock:function(t,e){this._doCryptBlock(t,e,this._keySchedule,o,c,a,h,n)},decryptBlock:function(t,e){var r=t[e+1];t[e+1]=t[e+3],t[e+3]=r,this._doCryptBlock(t,e,this._invKeySchedule,l,f,u,d,s),r=t[e+1],t[e+1]=t[e+3],t[e+3]=r},_doCryptBlock:function(t,e,r,i,n,s,o,c){for(var a=this._nRounds,h=t[e]^r[0],l=t[e+1]^r[1],f=t[e+2]^r[2],u=t[e+3]^r[3],d=4,p=1;p<a;p++)var _=i[h>>>24]^n[l>>>16&255]^s[f>>>8&255]^o[255&u]^r[d++],y=i[l>>>24]^n[f>>>16&255]^s[u>>>8&255]^o[255&h]^r[d++],v=i[f>>>24]^n[u>>>16&255]^s[h>>>8&255]^o[255&l]^r[d++],u=i[u>>>24]^n[h>>>16&255]^s[l>>>8&255]^o[255&f]^r[d++],h=_,l=y,f=v;_=(c[h>>>24]<<24|c[l>>>16&255]<<16|c[f>>>8&255]<<8|c[255&u])^r[d++],y=(c[l>>>24]<<24|c[f>>>16&255]<<16|c[u>>>8&255]<<8|c[255&h])^r[d++],v=(c[f>>>24]<<24|c[u>>>16&255]<<16|c[h>>>8&255]<<8|c[255&l])^r[d++],u=(c[u>>>24]<<24|c[h>>>16&255]<<16|c[l>>>8&255]<<8|c[255&f])^r[d++],t[e]=_,t[e+1]=y,t[e+2]=v,t[e+3]=u},keySize:8});e.AES=r._createHelper(i)}(),function(){function e(t,e){var r=(this._lBlock>>>t^this._rBlock)&e;this._rBlock^=r,this._lBlock^=r<<t}function r(t,e){var r=(this._rBlock>>>t^this._lBlock)&e;this._lBlock^=r,this._rBlock^=r<<t}var i=t,n=i.lib,s=n.WordArray,o=n.BlockCipher,c=i.algo,a=[57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4],h=[14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32],l=[1,2,4,6,8,10,12,14,15,17,19,21,23,25,27,28],f=[{0:8421888,268435456:32768,536870912:8421378,805306368:2,1073741824:512,1342177280:8421890,1610612736:8389122,1879048192:8388608,2147483648:514,2415919104:8389120,2684354560:33280,2952790016:8421376,3221225472:32770,3489660928:8388610,3758096384:0,4026531840:33282,134217728:0,402653184:8421890,671088640:33282,939524096:32768,1207959552:8421888,1476395008:512,1744830464:8421378,2013265920:2,2281701376:8389120,2550136832:33280,2818572288:8421376,3087007744:8389122,3355443200:8388610,3623878656:32770,3892314112:514,4160749568:8388608,1:32768,268435457:2,536870913:8421888,805306369:8388608,1073741825:8421378,1342177281:33280,1610612737:512,1879048193:8389122,2147483649:8421890,2415919105:8421376,2684354561:8388610,2952790017:33282,3221225473:514,3489660929:8389120,3758096385:32770,4026531841:0,134217729:8421890,402653185:8421376,671088641:8388608,939524097:512,1207959553:32768,1476395009:8388610,1744830465:2,2013265921:33282,2281701377:32770,2550136833:8389122,2818572289:514,3087007745:8421888,3355443201:8389120,3623878657:0,3892314113:33280,4160749569:8421378},{0:1074282512,16777216:16384,33554432:524288,50331648:1074266128,67108864:1073741840,83886080:1074282496,100663296:1073758208,117440512:16,134217728:540672,150994944:1073758224,167772160:1073741824,184549376:540688,201326592:524304,218103808:0,234881024:16400,251658240:1074266112,8388608:1073758208,25165824:540688,41943040:16,58720256:1073758224,75497472:1074282512,92274688:1073741824,109051904:524288,125829120:1074266128,142606336:524304,159383552:0,176160768:16384,192937984:1074266112,209715200:1073741840,226492416:540672,243269632:1074282496,260046848:16400,268435456:0,285212672:1074266128,301989888:1073758224,318767104:1074282496,335544320:1074266112,352321536:16,369098752:540688,385875968:16384,402653184:16400,419430400:524288,436207616:524304,452984832:1073741840,469762048:540672,486539264:1073758208,503316480:1073741824,520093696:1074282512,276824064:540688,293601280:524288,310378496:1074266112,327155712:16384,343932928:1073758208,360710144:1074282512,377487360:16,394264576:1073741824,411041792:1074282496,427819008:1073741840,444596224:1073758224,461373440:524304,478150656:0,494927872:16400,511705088:1074266128,528482304:540672},{0:260,1048576:0,2097152:67109120,3145728:65796,4194304:65540,5242880:67108868,6291456:67174660,7340032:67174400,8388608:67108864,9437184:67174656,10485760:65792,11534336:67174404,12582912:67109124,13631488:65536,14680064:4,15728640:256,524288:67174656,1572864:67174404,2621440:0,3670016:67109120,4718592:67108868,5767168:65536,6815744:65540,7864320:260,8912896:4,9961472:256,11010048:67174400,12058624:65796,13107200:65792,14155776:67109124,15204352:67174660,16252928:67108864,16777216:67174656,17825792:65540,18874368:65536,19922944:67109120,20971520:256,22020096:67174660,23068672:67108868,24117248:0,25165824:67109124,26214400:67108864,27262976:4,28311552:65792,29360128:67174400,30408704:260,31457280:65796,32505856:67174404,17301504:67108864,18350080:260,19398656:67174656,20447232:0,21495808:65540,22544384:67109120,23592960:256,24641536:67174404,25690112:65536,26738688:67174660,27787264:65796,28835840:67108868,29884416:67109124,30932992:67174400,31981568:4,33030144:65792},{0:2151682048,65536:2147487808,131072:4198464,196608:2151677952,262144:0,327680:4198400,393216:2147483712,458752:4194368,524288:2147483648,589824:4194304,655360:64,720896:2147487744,786432:2151678016,851968:4160,917504:4096,983040:2151682112,32768:2147487808,98304:64,163840:2151678016,229376:2147487744,294912:4198400,360448:2151682112,425984:0,491520:2151677952,557056:4096,622592:2151682048,688128:4194304,753664:4160,819200:2147483648,884736:4194368,950272:4198464,1015808:2147483712,1048576:4194368,1114112:4198400,1179648:2147483712,1245184:0,1310720:4160,1376256:2151678016,1441792:2151682048,1507328:2147487808,1572864:2151682112,1638400:2147483648,1703936:2151677952,1769472:4198464,1835008:2147487744,1900544:4194304,1966080:64,2031616:4096,1081344:2151677952,1146880:2151682112,1212416:0,1277952:4198400,1343488:4194368,1409024:2147483648,1474560:2147487808,1540096:64,1605632:2147483712,1671168:4096,1736704:2147487744,1802240:2151678016,1867776:4160,1933312:2151682048,1998848:4194304,2064384:4198464},{0:128,4096:17039360,8192:262144,12288:536870912,16384:537133184,20480:16777344,24576:553648256,28672:262272,32768:16777216,36864:537133056,40960:536871040,45056:553910400,49152:553910272,53248:0,57344:17039488,61440:553648128,2048:17039488,6144:553648256,10240:128,14336:17039360,18432:262144,22528:537133184,26624:553910272,30720:536870912,34816:537133056,38912:0,43008:553910400,47104:16777344,51200:536871040,55296:553648128,59392:16777216,63488:262272,65536:262144,69632:128,73728:536870912,77824:553648256,81920:16777344,86016:553910272,90112:537133184,94208:16777216,98304:553910400,102400:553648128,106496:17039360,110592:537133056,114688:262272,118784:536871040,122880:0,126976:17039488,67584:553648256,71680:16777216,75776:17039360,79872:537133184,83968:536870912,88064:17039488,92160:128,96256:553910272,100352:262272,104448:553910400,108544:0,112640:553648128,116736:16777344,120832:262144,124928:537133056,129024:536871040},{0:268435464,256:8192,512:270532608,768:270540808,1024:268443648,1280:2097152,1536:2097160,1792:268435456,2048:0,2304:268443656,2560:2105344,2816:8,3072:270532616,3328:2105352,3584:8200,3840:270540800,128:270532608,384:270540808,640:8,896:2097152,1152:2105352,1408:268435464,1664:268443648,1920:8200,2176:2097160,2432:8192,2688:268443656,2944:270532616,3200:0,3456:270540800,3712:2105344,3968:268435456,4096:268443648,4352:270532616,4608:270540808,4864:8200,5120:2097152,5376:268435456,5632:268435464,5888:2105344,6144:2105352,6400:0,6656:8,6912:270532608,7168:8192,7424:268443656,7680:270540800,7936:2097160,4224:8,4480:2105344,4736:2097152,4992:268435464,5248:268443648,5504:8200,5760:270540808,6016:270532608,6272:270540800,6528:270532616,6784:8192,7040:2105352,7296:2097160,7552:0,7808:268435456,8064:268443656},{0:1048576,16:33555457,32:1024,48:1049601,64:34604033,80:0,96:1,112:34603009,128:33555456,144:1048577,160:33554433,176:34604032,192:34603008,208:1025,224:1049600,240:33554432,8:34603009,24:0,40:33555457,56:34604032,72:1048576,88:33554433,104:33554432,120:1025,136:1049601,152:33555456,168:34603008,184:1048577,200:1024,216:34604033,232:1,248:1049600,256:33554432,272:1048576,288:33555457,304:34603009,320:1048577,336:33555456,352:34604032,368:1049601,384:1025,400:34604033,416:1049600,432:1,448:0,464:34603008,480:33554433,496:1024,264:1049600,280:33555457,296:34603009,312:1,328:33554432,344:1048576,360:1025,376:34604032,392:33554433,408:34603008,424:0,440:34604033,456:1049601,472:1024,488:33555456,504:1048577},{0:134219808,1:131072,2:134217728,3:32,4:131104,5:134350880,6:134350848,7:2048,8:134348800,9:134219776,10:133120,11:134348832,12:2080,13:0,14:134217760,15:133152,2147483648:2048,2147483649:134350880,2147483650:134219808,2147483651:134217728,2147483652:134348800,2147483653:133120,2147483654:133152,2147483655:32,2147483656:134217760,2147483657:2080,2147483658:131104,2147483659:134350848,2147483660:0,2147483661:134348832,2147483662:134219776,2147483663:131072,16:133152,17:134350848,18:32,19:2048,20:134219776,21:134217760,22:134348832,23:131072,24:0,25:131104,26:134348800,27:134219808,28:134350880,29:133120,30:2080,31:134217728,2147483664:131072,2147483665:2048,2147483666:134348832,2147483667:133152,2147483668:32,2147483669:134348800,2147483670:134217728,2147483671:134219808,2147483672:134350880,2147483673:134217760,2147483674:134219776,2147483675:0,2147483676:133120,2147483677:2080,2147483678:131104,2147483679:134350848}],u=[4160749569,528482304,33030144,2064384,129024,8064,504,2147483679],d=c.DES=o.extend({_doReset:function(){for(var t=this._key.words,e=[],r=0;r<56;r++){var i=a[r]-1;e[r]=t[i>>>5]>>>31-i%32&1}for(var n=this._subKeys=[],s=0;s<16;s++){for(var o=n[s]=[],c=l[s],r=0;r<24;r++)o[r/6|0]|=e[(h[r]-1+c)%28]<<31-r%6,o[4+(r/6|0)]|=e[28+(h[r+24]-1+c)%28]<<31-r%6;o[0]=o[0]<<1|o[0]>>>31;for(r=1;r<7;r++)o[r]=o[r]>>>4*(r-1)+3;o[7]=o[7]<<5|o[7]>>>27}for(var f=this._invSubKeys=[],r=0;r<16;r++)f[r]=n[15-r]},encryptBlock:function(t,e){this._doCryptBlock(t,e,this._subKeys)},decryptBlock:function(t,e){this._doCryptBlock(t,e,this._invSubKeys)},_doCryptBlock:function(t,i,n){this._lBlock=t[i],this._rBlock=t[i+1],e.call(this,4,252645135),e.call(this,16,65535),r.call(this,2,858993459),r.call(this,8,16711935),e.call(this,1,1431655765);for(var s=0;s<16;s++){for(var o=n[s],c=this._lBlock,a=this._rBlock,h=0,l=0;l<8;l++)h|=f[l][((a^o[l])&u[l])>>>0];this._lBlock=a,this._rBlock=c^h}var d=this._lBlock;this._lBlock=this._rBlock,this._rBlock=d,e.call(this,1,1431655765),r.call(this,8,16711935),r.call(this,2,858993459),e.call(this,16,65535),e.call(this,4,252645135),t[i]=this._lBlock,t[i+1]=this._rBlock},keySize:2,ivSize:2,blockSize:2});i.DES=o._createHelper(d);var p=c.TripleDES=o.extend({_doReset:function(){var t=this._key.words;if(2!==t.length&&4!==t.length&&t.length<6)throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");var e=t.slice(0,2),r=t.length<4?t.slice(0,2):t.slice(2,4),i=t.length<6?t.slice(0,2):t.slice(4,6);this._des1=d.createEncryptor(s.create(e)),this._des2=d.createEncryptor(s.create(r)),this._des3=d.createEncryptor(s.create(i))},encryptBlock:function(t,e){this._des1.encryptBlock(t,e),this._des2.decryptBlock(t,e),this._des3.encryptBlock(t,e)},decryptBlock:function(t,e){this._des3.decryptBlock(t,e),this._des2.encryptBlock(t,e),this._des1.decryptBlock(t,e)},keySize:6,ivSize:2,blockSize:2});i.TripleDES=o._createHelper(p)}(),exports.default=t;
},{isPage:false,isComponent:false,currentFile:'pages/search/address/CryptoJS.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/address/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function r(e){return function(){var r=e.apply(this,arguments);return new Promise(function(e,t){function a(n,d){try{var o=r[n](d),i=o.value}catch(e){return void t(e)}if(!o.done)return Promise.resolve(i).then(function(e){a("next",e)},function(e){a("throw",e)});e(i)}return a("next")})}}function t(e){if(Array.isArray(e)){for(var r=0,t=Array(e.length);r<e.length;r++)t[r]=e[r];return t}return Array.from(e)}function a(e){_.latitude=e.latitude||"",_.longitude=e.longitude||"",_.addressId=e.addressId||"",_.addressName=e.addressName||"",_.areaId=e.areaId||"",_.areaName=e.areaName||"",_.coordinate=e.coordinate||""}function n(e){var r=P.default.enc.Utf8.parse(L),t=P.default.enc.Utf8.parse("\0\0\0\0\0\0\0\0");return P.default.TripleDES.decrypt({ciphertext:P.default.enc.Base64.parse(e)},r,{iv:t,mode:P.default.mode.CBC,padding:P.default.pad.Pkcs7}).toString(P.default.enc.Utf8)}function d(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!/[0-9.\-,]/.test(e))return"";var a=e.split(/,/),n=2===a.length?[1].concat(t(a)):a,d=x(n,3),o=d[0],i=void 0===o?1:o,s=d[1],u=void 0===s?"":s,c=d[2],l=void 0===c?"":c;u=u.trim(),l=l.trim(),"undefined"==u&&(u=""),"undefined"==l&&(l="");var p=u&&l;return r?p?i+","+u+","+l:"":p?u+","+l:""}function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=e.split(/_/).map(function(e){return e||0}),t=r.length;return 4-t>0&&(r.length=4,r=r.fill(0,t)),e=r.join("_")}function i(){var e={},r=e.addressId,t=e.areaId,a=e.areaName,n=e.addressName,i=e.coordinate,s=w.get("wq_addr"),u=s?s.split(/\|/):[];if(u.length){var c=x(u,5),l=c[0];r=void 0===l?r:l;var p=c[1];t=void 0===p?t:p;var f=c[2];a=void 0===f?a:f;var m=c[3];n=void 0===m?n:m;var g=c[4];i=void 0===g?i:g}r=Number.isNaN(+r)?0:+r,"0_0_0_0"!==(t=o(t))&&4===t.split("_").length||(r="",t="",a="",i="",n="");var v=d(i),h=v?v.split(","):[],I=x(h,2),N=I[0],y=void 0===N?"":N,b=I[1],A=void 0===b?"":b;return{addressId:r,areaId:t,areaName:a,addressName:n,coordinate:v,coordinateWithType:d(i,!0),longitude:y,latitude:A}}function s(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).slientAuth,r=void 0!==e&&e;return s.promise&&s.longitude&&s.latitude?(s.promise=s.promise||Promise.resolve({longitude:s.longitude,latitude:s.latitude}),s.promise):(s.promise=(r?(0,A.getLbsAuthStatus)():Promise.resolve(1)).then(function(e){if(0==e)throw new Error("用户未授权");if(1==e)return(0,A.getWxLocation)();if(2==e)throw new Error("用户已拒绝授权")}).then(function(e){var r={};return e&&(s.latitude=e.latitude,s.longitude=e.longitude,r.latitude=e.latitude,r.longitude=e.longitude),r}).catch(function(e){var r={};return r.latitude="",r.longitude="",r}),s.promise)}function u(e){var r=e||{},t=r.longitude,a=r.latitude,n=r.storeId,d=r.storeType,o=r.venderId;if(!t&&!a)return Promise.reject(new Error("参数错误"));var i={longitude:t,latitude:a};return n&&o&&d&&Object.assign(i,{storeId:n,venderId:o,storeType:d}),b.get({url:S,data:{functionId:"address_getLocation",appid:"jdmini-wx-search",loginType:11,loginWQBiz:"pjdsyh",uuid:"3953053180",body:JSON.stringify(y({deviceUUID:"3953053180",uuid:"3953053180",appId:10354907,appType:1,source:"wxapp",externalLoginType:1,token:"DUKg4WbQH/WKg8P40P9yht38YnMgR6z1IJyBQSJhVeDuELVdSPRm9ZXKJiwE7Px2"},i))},channel:"http-direct"}).then(function(e){var r=e&&e.body,n=r&&0==r.code,d=r&&r.body||{},o={};if(n){var i=d.addressInfo||{},s=d.resultFlag;return o.addressId=i.addressId||"",o.addressName=f(i,"fullAddress"),o.longitude=f(i,"longitudeString")||t,o.latitude=f(i,"latitudeString")||a,o.areaId=s?m(i):"",o.areaName=s?g(i):"",Promise.resolve(o)}return Promise.reject({addressId:"",areaId:"",areaName:"",addressName:"",longitude:"",latitude:""})}).catch(function(){return Promise.reject({addressId:"",areaId:"",areaName:"",addressName:"",longitude:"",latitude:""})})}function c(){return c.promise&&c.location?(c.promise=c.promise||Promise.resolve(c.location),c.promise):(c.promise=s().then(function(e){var r=e.latitude,t=e.longitude;return r&&t?u({longitude:t,latitude:r}):{}}).then(function(e){var r={};return r.latitude=e.latitude||"",r.longitude=e.longitude||"",r.addressId=e.addressId||"",r.addressName=e.addressName||"",r.areaId=e.areaId||"",r.areaName=e.areaName||"",c.location=r,r}).catch(function(){var e={};return e.latitude="",e.longitude="",e.addressId="",e.addressName="",e.areaId="",e.areaName="",e}),c.promise)}function l(){return l.promise&&l.location?(l.promise=l.promise||Promise.resolve(l.location),l.promise):(l.promise=s().then(function(e){var r=e.latitude,t=e.longitude;return r&&t?p({longitude:t,latitude:r}):{list:[]}}).then(function(e){var r=e&&e.list||[],t={};if(e&&e.rangeFlag){var a=r[0]||{};return t.latitude=a.latitude||"",t.longitude=a.longitude||"",t.addressId=a.addressId||"",t.addressName=a.addressName||"",t.areaId=a.areaId||"",t.areaName=a.areaName||"",t}return l.location=t,{addressId:"",areaId:"",areaName:"",addressName:"",longitude:"",latitude:""}}).catch(function(){var e={};return e.latitude="",e.longitude="",e.addressId="",e.addressName="",e.areaId="",e.areaName="",e}),l.promise)}function p(e){var r=e||{},t=r.addressId,a=r.jdCombineSign,n=r.venderId,d=r.storeId,o=r.serialNumber,i=r.keyId,s=r.longitude,u=r.latitude,c={};return t&&Object.assign(c,{addressId:t}),a&&Object.assign(c,{jdCombineSign:a}),n&&Object.assign(c,{venderId:n}),d&&Object.assign(c,{storeId:d}),o&&Object.assign(c,{serialNumber:o}),i&&Object.assign(c,{keyId:i}),s&&Object.assign(c,{longitude:s}),u&&Object.assign(c,{latitude:u}),new Promise(function(e,r){b.get({url:S,data:{functionId:"address_queryAddress",appid:"jdmini-wx-search",loginType:11,loginWQBiz:"pjdsyh",uuid:"3953053180",body:JSON.stringify(y({deviceUUID:"3953053180",uuid:"3953053180",appId:10354907,appType:1,source:"wxapp",externalLoginType:1,addrAgent:"0000000000",token:"DUKg4WbQH/WKg8P40P9yht38YnMgR6z1IJyBQSJhVeDuELVdSPRm9ZXKJiwE7Px2"},c))},channel:"http-direct"}).then(function(t){var a=t&&t.body,n=a&&0==a.code,d=a&&a.body||{};if(n){var o=[];o=d.addressInfoList&&d.addressInfoList.map(function(e){var r={};return r.addressId=e.addressId||"",r.addressName=f(e,"fullAddress"),r.areaId=m(e),r.areaName=g(e),r.latitude=f(e,"latitudeString"),r.longitude=f(e,"longitudeString"),r.operateTime=e.operateTime||"",r.isDefaultAddress=e.isDefaultAddress,r}),e({rangeFlag:a.body.rangeFlag,list:o})}else r({list:[]})}).catch(function(){r({list:[]})})}).catch(function(){return{list:[]}})}function f(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments[1];return e.encryFlag?e[r]?n(e[r]):"":e[r]||""}function m(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return[e.provinceId||"",e.cityId||"",e.countyId||"",e.townId||""].join("_")}function g(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.encryFlag?[e.provinceName?n(e.provinceName):"",e.cityName?n(e.cityName):"",e.countyName?n(e.countyName):"",e.townName?n(e.townName):""].join("_"):[e.provinceName||"",e.cityName||"",e.countyName||"",e.townName||""].join("_")}function v(){var e=(0,j.getDefaultAddress)(),r=d(e.coordinate),t=r?r.split(","):[],a=x(t,2),n=a[0],o=void 0===n?"":n,i=a[1],s=void 0===i?"":i;return e.longitude=o,e.latitude=s,e}function h(e){return new Promise(function(r,t){var a=e.addressId,n=void 0===a?"":a,d=e.areaId,o=void 0===d?"":d,i=e.areaName,s=void 0===i?"":i,u=e.addressName,c=void 0===u?"":u,l=e.longitude,p=void 0===l?"":l,f=e.latitude,m=void 0===f?"":f,g=e.coordinate;if(!o)return t(new Error("地址格式有误"));if(!g){if(void 0==p||void 0==m)return t(new Error("经纬度为必须值"));g=p+","+m}(0,j.updateAddress)({addressId:n,addressName:c,areaId:o,areaName:s,coordinate:g}),r()}).catch(function(e){throw console.error(e),e})}function I(e){return!(!e||!(e.areaId&&e.areaName||e.addressName&&e.addressId))}function N(e){return N.promise&&N.location?(N.promise=N.promise||Promise.resolve(N.location),N.promise):(N.promise=new Promise(function(r){p({addressId:e.addressId}).then(function(t){var a=t.list;return e=(a||[]).filter(function(e){return e.isDefaultAddress})[0],N.location=e,I(e)?r(e):(e=(a||[]).sort(function(e,r){return new Date(r.operateTime)-new Date(e.operateTime)})[0],I(e)?r(e):void r({addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""}))})}).catch(function(){return{addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""}}),N.promise)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSearchAddress=exports.setWqAddrLocation=exports.getLocationSync=exports.setLocation=exports.setCookieAddress=exports.getDistanceLocation=exports.getBusinessAddress=exports.getCoordinate=exports.getHomeAddress=exports.getDefaultAddress=exports.getLocation=exports.getCookieAddress=exports.getAddressList=exports.getAddressbyLocation=void 0;var y=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e},x=function(){function e(e,r){var t=[],a=!0,n=!1,d=void 0;try{for(var o,i=e[Symbol.iterator]();!(a=(o=i.next()).done)&&(t.push(o.value),!r||t.length!==r);a=!0);}catch(e){n=!0,d=e}finally{try{!a&&i.return&&i.return()}finally{if(n)throw d}}return t}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),b=e(require("../../../common/request/request.js")),w=e(require("@base/cookie")),A=require("../../../common/address_api/address_api_v2"),j=require("../../../common/user_info"),P=function(e){return e&&e.__esModule?e:{default:e}}(require("./CryptoJS")),k=require("../common/js/runtime"),L="np!u5chin@adm!n1aaaaaaa2",S="develop"===getApp().env?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",_={addressId:"",areaId:"",areaName:"",addressName:"",coordinate:"",latitude:"",longitude:""};exports.getAddressbyLocation=u,exports.getAddressList=p,exports.getCookieAddress=i,exports.getLocation=c,exports.getDefaultAddress=v,exports.getHomeAddress=function(){var e=this;return new Promise(function(){var t=r(k.mark(function r(t,n){var d;return k.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return d={addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""},e.next=3,l();case 3:if(d=e.sent,!I(d)){e.next=9;break}return h(d),a(d),t(d),e.abrupt("return",d);case 9:return e.next=11,c();case 11:if(d=e.sent,console.log("detail-2",d),!I(d)){e.next=18;break}return h(d),a(d),t(d),e.abrupt("return",d);case 18:if(d=i(),console.log("cookie-2",d),!I(d)){e.next=24;break}return a(d),t(d),e.abrupt("return",d);case 24:return e.next=26,N(d);case 26:if(d=e.sent,!I(d)){e.next=32;break}return h(d),a(d),t(d),e.abrupt("return",d);case 32:return d=v(),console.log("default-2",d),a(d),t(d),e.abrupt("return",d);case 37:case"end":return e.stop()}},r,e)}));return function(e,r){return t.apply(this,arguments)}}()).catch(function(){var e=v();return a(e),e})},exports.getCoordinate=s,exports.getBusinessAddress=function(){var e=this;return new Promise(function(){var t=r(k.mark(function r(t,a){var n;return k.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(n={addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:""},n=i(),console.log("cookie-1",n),!I(n)){e.next=6;break}return t(n),e.abrupt("return",n);case 6:return e.next=8,N(n);case 8:if(n=e.sent,!I(n)){e.next=13;break}return h(n),t(n),e.abrupt("return",n);case 13:return e.next=15,c();case 15:if(n=e.sent,console.log("detail-1",n),!I(n)){e.next=21;break}return h(n),t(n),e.abrupt("return",n);case 21:return n=v(),console.log("default-1",n),t(n),e.abrupt("return",n);case 25:case"end":return e.stop()}},r,e)}));return function(e,r){return t.apply(this,arguments)}}()).catch(function(){return v()})},exports.getDistanceLocation=l,exports.setCookieAddress=h,exports.setLocation=a,exports.getLocationSync=function(){return _},exports.setWqAddrLocation=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=r.syncAddr,n=void 0!==t&&t,d=r.addrValidate,o=void 0===d||d;return new Promise(function(r,t){if(!e)return t(new Error("wqAddr 未传递"));if(!e.includes("|")||e.includes("%"))try{e=e.includes("%u")?unescape(e):decodeURIComponent(e)}catch(e){return t(new Error("尝试decode失败，wqAddr格式错误"))}var d=e.split(/\|/),i=x(d,5),s=i[0],u=void 0===s?"":s,c=i[1],l=void 0===c?"":c,p=i[2],f=void 0===p?"":p,m=i[3],g=void 0===m?"":m,v=i[4],h=void 0===v?"":v;if(o&&!l)return t(new Error("地址格式有误"));if(o&&!h)return t(new Error("经纬度为必须值"));var I=h.split(","),N=void 0,y=void 0;3==I.length?(y=I[1]||"",N=I[2]||""):(y=I[0]||"",N=I[1]||""),a({latitude:N,longitude:y,addressId:u,addressName:g,areaId:l,areaName:f}),n&&(0,j.updateAddress)({addressId:u,addressName:g,areaId:l,areaName:f,coordinate:h}),r()}).catch(function(e){throw console.error(e),e})},exports.getSearchAddress=function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return new Promise(function(){var n=r(k.mark(function r(n,d){var o;return k.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(o={addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""},o=i(),console.log("cookie-2",o),!I(o)){e.next=7;break}return a(o),n(o),e.abrupt("return",o);case 7:if(!t){e.next=25;break}return e.next=10,l();case 10:if(o=e.sent,!I(o)){e.next=16;break}return h(o),a(o),n(o),e.abrupt("return",o);case 16:return e.next=18,c();case 18:if(o=e.sent,console.log("detail-2",o),!I(o)){e.next=25;break}return h(o),a(o),n(o),e.abrupt("return",o);case 25:return e.next=27,N(o);case 27:if(o=e.sent,!I(o)){e.next=33;break}return h(o),a(o),n(o),e.abrupt("return",o);case 33:return o=v(),console.log("default-2",o),a(o),n(o),e.abrupt("return",o);case 38:case"end":return e.stop()}},r,e)}));return function(e,r){return n.apply(this,arguments)}}()).catch(function(){var e=v();return a(e),e})};
},{isPage:false,isComponent:false,currentFile:'pages/search/address/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/api_old/Ptag_constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.SEARCH_ADVERT_SHOP_CLICK="7562.2.2",exports.SEARCH_ADVERT_PRODUCT_EXPOSE="7562.2.8",exports.SEARCH_ADVERT_SHOP_BIG_CLICK="7429.8.3",exports.SEARCH_ADVERT_SHOP_LINK_CLICK="7429.8.4",exports.SEARCH_SPEEDCHECK_CLICK="7429.4.13",exports.FILTER_PRICE_INPUT_START="7430.5.1",exports.FILTER_PRICE_INPUT_END="7430.5.2",exports.FILTER_PRICE_SALES_INPUT_START="7465.3.8",exports.FILTER_PRICE_SALES_INPUT_END="7465.3.9",exports.FILTER_PRICE_COUPON_INPUT_START="7466.3.8",exports.FILTER_PRICE_COUPON_INPUT_END="7466.3.9",exports.FILTER_PRICE_FIRST_ACTIVE="7430.5.3",exports.FILTER_PRICE_FIRST_INACTIVE="7430.5.4",exports.FILTER_PRICE_SECOND_ACTIVE="7430.5.5",exports.FILTER_PRICE_SECOND_INACTIVE="7430.5.6",exports.FILTER_PRICE_THIRD_ACTIVE="7430.5.7",exports.FILTER_PRICE_THIRD_INACTIVE="7430.5.8",exports.FILTER_SERVICE_DEFAULT_PINGGOU="7430.2.13",exports.EXP_FILTER_SERVICE_DEFAULT_PINGGOU="7562.2.11",exports.FILTER_ART_UNCHECK="7430.2.3",exports.FILTER_USED_UNCHECK="7430.2.15",exports.FILTER_SERVICE_DEFAULT_CONFIRM="7430.1.1",exports.FILTER_SERVICE_DEFAULT_RESET="7430.1.2";
},{isPage:false,isComponent:false,currentFile:'pages/search/api_old/Ptag_constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/grayscale/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="develop"===getApp().env?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",t={};exports.baseApi=e,exports.fixreinforceMap=t;
},{isPage:false,isComponent:false,currentFile:'pages/search/common/grayscale/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/js/base.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}function o(e){return e&&e.__esModule?e:{default:e}}function t(e){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(e){var t=Object.keys(o).map(function(e){return e+"="+o[e]}).join("&");return t&&(e+=(-1==e.indexOf("?")?"?":"&")+t),e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.cookie=exports.observe=exports.meridianReport=exports.ptagReport=exports.request=exports.compareVersion=exports.tokenVersion=exports.xgoto=exports.gotoItem=exports.toHalfProgram=exports.toMiniProgram=exports.pageScrollTo=exports.JD=exports.event=exports.app=void 0;var r=require("./utils.js"),n=o(require("../../../../libs/emitter.js")),i=o(require("../../../../common/wxcontext.js")),p=require("../../../../common/request/request.js"),s=o(require("../../../../api/Ptag/report_manager_wqvue.js")),a=o(require("../../../../api/JDReport/weixinAppReport.js")),u=e(require("../../../../common/navigator.js")),c=e(require("../../../../common/cookie-v2/cookie")),f=exports.app=r.ENV.isXcx&&"function"==typeof getApp&&getApp()||{event:new n.default};exports.event=f.event,exports.JD=i.default.JD||{},exports.pageScrollTo=i.default.pageScrollTo,exports.toMiniProgram=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};r.ENV.isXcx&&"function"==typeof i.default.navigateToMiniProgram&&i.default.navigateToMiniProgram(e)},exports.toHalfProgram=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};r.ENV.isXcx&&(i.default.openEmbeddedMiniProgram&&"function"==typeof i.default.openEmbeddedMiniProgram?i.default.openEmbeddedMiniProgram(e):i.default.showModal({title:"提示",content:e.errorMsg||"当前微信版本过低，无法支持跳转"}))},exports.gotoItem=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(r.ENV.isXcx)u&&"function"==typeof u.gotoItem&&u.gotoItem(e,o);else{var t="//wqitem.jd.com/item/view?sku="+e.sku+"&price="+e.price;t="function"==typeof window.getItemLink?window.getItemLink(t):t;for(var n in e)-1==["sku","price"].indexOf(n)&&(t+="&"+n+"="+e[n]);window.location.href=t}},exports.xgoto=function(e){var o=e.xcx,n=void 0===o?null:o,i=e.h5,p=void 0===i?null:i;if(n="string"==typeof n?{url:n}:n,p="string"==typeof p?{url:p}:p,r.ENV.isXcx){var s="",a={},c="";if(!n&&p&&p.url)s="/pages/h5/index",a={url:t(p.url,p.params)},c=p.method||"";else{if(!n||!n.url)return;s=n.url,a=n.params||{},c=n.method||""}u&&"function"==typeof u.goto&&u.goto(s,a,{method:c})}else{if(!p||!p.url)return;var f=t(p.url,p.params);"redirectTo"===p.method?window.location.replace(f):window.location.href=f}};exports.tokenVersion="8.17.150",exports.compareVersion=function(e,o){e=e.split("."),o=o.split(".");for(var t=Math.max(e.length,o.length);e.length<t;)e.push("0");for(;o.length<t;)o.push("0");for(var r=0;r<t;r++){var n=parseInt(e[r]),i=parseInt(o[r]);if(n>i)return 1;if(n<i)return-1}return 0},exports.request=p.request,exports.ptagReport=s.default,exports.meridianReport=a.default,exports.observe=function(e,o,t){var n=void 0,i=function(){},p=function(){"function"==typeof t&&t(),i()};if(r.ENV.isXcx){n=e.createIntersectionObserver(),i=function(){n&&("function"==typeof n.disconnect&&n.disconnect(),n=null)};try{n.relativeToViewport().observe(o,p)}catch(e){p()}}return{disconnect:i}},exports.cookie=c;
},{isPage:false,isComponent:false,currentFile:'pages/search/common/js/base.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/js/fetchNew.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){var r={};for(var o in e)t.indexOf(o)>=0||Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e};exports.default=function(u){var s=u.functionId,l=void 0===s?"":s,f=u.sourceType,y=void 0===f?"":f,g=u.eidReport,m=void 0!==g&&g,v=u.verifyCode,h=u.data,_=void 0===h?{}:h,b=e(u,["functionId","sourceType","eidReport","verifyCode","data"]),T=JSON.stringify(t({tenantCode:d,loginType:11,appId:getApp().appId,bizModelCode:"5",loginWQBiz:p,token:getApp().__token__,bizModeEntry:c,bizModeFramework:"wx",uuid:(0,n.checkVisitKey)(),bizModeClientType:"WxMiniProgram",externalLoginType:1},_,{refer:(0,a.getRefer)(),sourceType:y||(0,a.getSourceType)()})),x={url:i.baseApi,data:{appid:"jdmini-wx-search",functionId:l,body:T,loginType:11,uuid:(0,n.checkVisitKey)(),xAPIScval2:getApp().appType||"wx"},color:!0,eidReport:m,channel:"http-direct"};return v&&(x.verifyCode=v),_.cthr&&(x.data.cthr=_.cthr),b.ump&&(x.ump=b.ump),b.timeout&&(x.timeout=b.timeout),o.request.get(x).then(function(){return arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}}).catch(function(e){var t=e.code,o=e.message,i=e.detail;return console.warn(l+" 获取失败，code:"+t+"，message:"+o+"，detail:"+i),r.default.reject({code:t,message:o,functionId:l,params:x,detail:i})})};var r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/promise.min")),o=require("../../../../common/request/request"),i=require("../grayscale/const"),n=require("../../../../common/visitkey"),a=require("./refer"),d=getApp().__colaTenantCode__||"jgminise",c=getApp().scene,p="golden-trade";
},{isPage:false,isComponent:false,currentFile:'pages/search/common/js/fetchNew.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/js/helper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.gotoItem=void 0;var e=require("./base.js"),r=require("../../list/stores/filter.store.js"),i=require("../../list/managers/report.manager.js"),s=require("./utils.js");exports.gotoItem=function(o){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(o)if(o.tourl&&(o.isPaimai||o.isEstate||o.isPopLease||o.isQiyeyanji))(0,e.xgoto)({h5:o.tourl});else{var a={sku:t.sku||o.wareid,price:t.price||o.price&&Array.isArray(o.price.value)&&o.price.value.join(".")||"",pos:o.cgind,csid:o.csid};(0,r.getFilter)("col_type")&&(a.dist="jd");var p=(0,i.getReportInfo)()||{};p.mtest&&(a.ss_mtest=p.mtest),o.pps&&(a.pps=o.pps),a.key=o.keyword||"";var c={isPingou:o.isPingou,isJx:o.isJx};if(s.ENV.isXcx){a.cover=t.image||o.Content.imageurl,a.name=o.Content.warename,a.report={as:o.as,csid:o.csid},a.pageId="W_jdgwxcx_searchresult";var n=e.cookie.getCookie("wxapp_version"),d=n?(0,e.compareVersion)(n,e.tokenVersion):1;if((!n||1==d||0==d)&&(a.sourceType="wx-search"),o.bbtf&&(a.bbtf=o.bbtf),o.carInfo&&o.carInfo.car_model_id){var u=Number(o.carInfo.car_model_id);!isNaN(u)&&u>0&&(a.carModelId=u)}if(o.priceInfo){var g=o.priceInfo.gp;a.gp=g||"-1"}else a.gp=""}(0,e.gotoItem)(a,c)}};
},{isPage:false,isComponent:false,currentFile:'pages/search/common/js/helper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/js/index.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};!function(t,r){"object"==("undefined"==typeof exports?"undefined":e(exports))&&"undefined"!=typeof module?module.exports=r():"function"==typeof define&&define.amd?define(r):(t="undefined"!=typeof globalThis?globalThis:t||self).trackLink=r()}(void 0,function(){function e(r,o,n){var a="linkTrack",i="LinkTrackPost";r&&(r.channel&&(a=r.channel),r.actionType&&(i=r.actionType));var c=getCurrentPages();console.log("[track link]get pages",c);var s=null;if(!c.length&&t<1)return s&&clearTimeout(s),void(s=setTimeout(function(){e(r,o,n),t++},3e3));var p=c.length,u=c[p-1],l=c[p-2],f=u&&u.options,g=l&&l.route,d=l&&l.options,_=l&&l.pageParams,y="";[{param_url:"url",wv_paths_reg:/pages\/h5(\/_wv)?/},{param_url:"url",wv_paths_reg:/pages\/pay_new\/pages\/webview\/index/},{param_url:"wbUrl",wv_paths_reg:/pages\/order_taro\/pages\/webview\/index/}].map(function(e){var t=e.param_url;e.wv_paths_reg.test(g)&&(d&&(y=d[t]),!y&&_&&(y=_[t]))});var m=wx.getLaunchOptionsSync(),w=m.referrerInfo,v=m.scene,h="";w&&w.appId&&(h=w.appId);var b=getApp()||{},k=b.systemInfo,x=b.version,T={page_current_path:u&&u.route,page_previous_path:g,page_previous_webview_url:y,page_referrer_appid:h,page_current_options:f,page_previous_options:d,page_preview_webview_params:_,pages_limit_4:c.slice(-4).map(function(e){return e.route}).reverse(),wxapp_scene:v,wxapp_version:x,launchOption:m,systemInfo:k},S=["source"];"[object Array]"===Object.prototype.toString.call(o)&&(S=S.concat(o)),S.forEach(function(e){T[e]=f[e]}),n&&Object.assign(T,n),Object.keys(T).forEach(function(e){var t=T[e];t=JSON.stringify(t),T[e]=t});var O=JSON.stringify({channel:a,actionType:i,sdkVersion:"0.2.4",useragent:navigator&&navigator.userAgent,objJson:JSON.stringify(T)}),j="https://api.m.jd.com/client.action?appid=m_core&functionId=data_reportData_m&t="+Date.now();wx.request({url:j,method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:{body:O},success:function(e){console.log("[track link]request succ.res:",e)},fail:function(e){console.log("[track link]request succ.e: ",e)}})}var t=0;return function(t,r,o){wx.request({url:"https://storage.360buyimg.com/plato-upload-production/linkTrack-wx-switch.txt",method:"GET",header:{"content-type":"application/x-www-form-urlencoded"},success:function(n){if(console.log("[track link]switch request succ.res:",n),n&&n.data)try{e(t,r,o)}catch(e){console.error("[track link]error. error: ",e)}},fail:function(e){console.log("[track link]switch request err.e: ",e)}})}});
},{isPage:false,isComponent:false,currentFile:'pages/search/common/js/index.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/js/refer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRefer=function(){return e},exports.getSourceType=function(){return r||"default"},exports.initReferAndSourceType=function(t){r=t||"";var a=getCurrentPages(),p=a[a.length-2],s=p&&p.route,u=p&&p.options,n=p&&p.pageParams,o="";[{param_url:"url",wv_paths_reg:/pages\/h5(\/_wv)?/},{param_url:"url",wv_paths_reg:/pages\/pay_new\/pages\/webview\/index/},{param_url:"wbUrl",wv_paths_reg:/pages\/order_taro\/pages\/webview\/index/}].map(function(e){var r=e.wv_paths_reg,t=e.param_url;r.test(s)&&(u&&(o=u[t]),!o&&n&&(o=n[t]))});var _=o||s;_&&(e=_.split("?")[0])};var e="",r="";
},{isPage:false,isComponent:false,currentFile:'pages/search/common/js/refer.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/js/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(r){function e(t,r,e,n){var i=r&&r.prototype instanceof o?r:o,a=Object.create(i.prototype),c=new p(n||[]);return a._invoke=f(t,e,c),a}function n(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}function o(){}function i(){}function a(){}function c(t){["next","throw","return"].forEach(function(r){t[r]=function(t){return this._invoke(r,t)}})}function u(r){function e(o,i,a,c){var u=n(r[o],r,i);if("throw"!==u.type){var f=u.arg,h=f.value;return h&&"object"===(void 0===h?"undefined":t(h))&&m.call(h,"__await")?Promise.resolve(h.__await).then(function(t){e("next",t,a,c)},function(t){e("throw",t,a,c)}):Promise.resolve(h).then(function(t){f.value=t,a(f)},function(t){return e("throw",t,a,c)})}c(u.arg)}var o=void 0;this._invoke=function(t,r){function n(){return new Promise(function(n,o){e(t,r,n,o)})}return o=o?o.then(n,n):n()}}function f(t,r,e){var o=E;return function(i,a){if(o===j)throw new Error("Generator is already running");if(o===O){if("throw"===i)throw a;return d()}for(e.method=i,e.arg=a;;){var c=e.delegate;if(c){var u=h(c,e);if(u){if(u===S)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(o===E)throw o=O,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);o=j;var f=n(t,r,e);if("normal"===f.type){if(o=e.done?O:_,f.arg===S)continue;return{value:f.arg,done:e.done}}"throw"===f.type&&(o=O,e.method="throw",e.arg=f.arg)}}}function h(t,r){var e=t.iterator[r.method];if(e===g){if(r.delegate=null,"throw"===r.method){if(t.iterator.return&&(r.method="return",r.arg=g,h(t,r),"throw"===r.method))return S;r.method="throw",r.arg=new TypeError("The iterator does not provide a 'throw' method")}return S}var o=n(e,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,S;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=g),r.delegate=null,S):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,S)}function l(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function s(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function p(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(l,this),this.reset(!0)}function y(t){if(t){var r=t[L];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(m.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=g,r.done=!0,r};return n.next=n}}return{next:d}}function d(){return{value:g,done:!0}}var v=Object.prototype,m=v.hasOwnProperty,g=void 0,w="function"==typeof Symbol?Symbol:{},L=w.iterator||"@@iterator",x=w.asyncIterator||"@@asyncIterator",b=w.toStringTag||"@@toStringTag";r.wrap=e;var E="suspendedStart",_="suspendedYield",j="executing",O="completed",S={},k={};k[L]=function(){return this};var G=Object.getPrototypeOf,N=G&&G(G(y([])));N&&N!==v&&m.call(N,L)&&(k=N);var P=a.prototype=o.prototype=Object.create(k);i.prototype=P.constructor=a,a.constructor=i,a[b]=i.displayName="GeneratorFunction",r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===i||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,a):(t.__proto__=a,b in t||(t[b]="GeneratorFunction")),t.prototype=Object.create(P),t},r.awrap=function(t){return{__await:t}},c(u.prototype),u.prototype[x]=function(){return this},r.AsyncIterator=u,r.async=function(t,n,o,i){var a=new u(e(t,n,o,i));return r.isGeneratorFunction(n)?a:a.next().then(function(t){return t.done?t.value:a.next()})},c(P),P[b]="Generator",P[L]=function(){return this},P.toString=function(){return"[object Generator]"},r.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},r.values=y,p.prototype={constructor:p,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=g,this.done=!1,this.delegate=null,this.method="next",this.arg=g,this.tryEntries.forEach(s),!t)for(var r in this)"t"===r.charAt(0)&&m.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=g)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){function r(r,n){return i.type="throw",i.arg=t,e.next=r,n&&(e.method="next",e.arg=g),!!n}if(this.done)throw t;for(var e=this,n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n],i=o.completion;if("root"===o.tryLoc)return r("end");if(o.tryLoc<=this.prev){var a=m.call(o,"catchLoc"),c=m.call(o,"finallyLoc");if(a&&c){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(a){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return r(o.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&m.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=r&&r<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=r,o?(this.method="next",this.next=o.finallyLoc,S):this.complete(i)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),S},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),s(e),S}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;s(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:y(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=g),S}}}("object"===("undefined"==typeof module?"undefined":t(module))?module.exports:{});
},{isPage:false,isComponent:false,currentFile:'pages/search/common/js/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/common/js/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){try{return decodeURIComponent(e)}catch(t){return e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.systemInfo=exports.ENV=void 0;var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.throttle=function(e,t){var r=0;return function(){var n=Date.now();if(!(n-r<t)){r=n;for(var o=arguments.length,i=Array(o),u=0;u<o;u++)i[u]=arguments[u];return e.apply(this,i)}}},exports.debounce=function(e,t){var r=null;return function(){for(var n=this,o=arguments.length,i=Array(o),u=0;u<o;u++)i[u]=arguments[u];r&&clearTimeout(r),r=setTimeout(function(){r=null,e.apply(n,i)},t)}},exports.decode=e,exports.formatDate=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Date.now(),t=arguments[1],r=new Date;r.setTime(e);var n={"M+":r.getMonth()+1,"d+":r.getDate(),"h+":r.getHours(),"m+":r.getMinutes(),"s+":r.getSeconds(),"q+":Math.floor((r.getMonth()+3)/3),"S+":r.getMilliseconds()};/(y+)/i.test(t)&&(t=t.replace(RegExp.$1,(r.getFullYear()+"").substr(4-RegExp.$1.length)));for(var o in n)new RegExp("("+o+")").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?n[o]:("00"+n[o]).substr((""+n[o]).length)));return t},exports.getImg=function(e,t,n){for(var o,i=arguments.length,u=Array(i>3?i-3:0),s=3;s<i;s++)u[s-3]=arguments[s];return(o=r.default.JD.img).getImgUrl.apply(o,[e,t,n].concat(u)).replace(/^http:/,"https:")},exports.htmlDecode=function(e){var t={"&lt;":"<","&gt;":">","&quot;":'"',"&nbsp;":" ","&#39;":"'","&apos;":"'","&amp;":"&"},r=new RegExp("("+Object.keys(t).join("|")+")","g");return"string"!=typeof e?"":e.replace(r,function(e){return t[e]||e})},exports.htmlEncode=function(e){var t={"<":"&lt;",">":"&gt;"," ":"&nbsp;",'"':"&quot;","'":"&apos;","&":"&amp;"},r=new RegExp("("+Object.keys(t).join("|")+")","g");return"string"!=typeof e?"":e.replace(r,function(e){return t[e]||e})},exports.getProp=function(e,t){if(!e||!t)return e;for(var r=t.split("."),n=e,o="",i=0;i<r.length;i++)if(o=r[i],!(n=n[o]))return;return n},exports.formatPrice=function(e){if(!(e&&parseFloat(e)>0))return[];var t=e.toString().split(".").filter(function(e){return e}),r=parseInt(t[0]);return r>=1e4?t[1]="":r>0&&(t[1]=((t[1]||"")+"00").slice(0,2)),t},exports.formatPrice1=function(e){if(!(e&&parseFloat(e)>0))return"";var t=e.toString().split(".").filter(function(e){return e}),r=parseInt(t[0]),n=t[1];return r<100?(t[1]=n?t[1].slice(0,1):"0",t.join(".")):r>=100?t[0]:void 0},exports.inGray=function(t){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{feature:""};if(!r)return!1;var o=r.feature&&r.feature==t?r:null;if(!o)return!1;var i=(o.white||"").split("|").filter(function(e){return e}),u=parseInt(o.min),s=parseInt(o.max),a=e(n.JD.cookie.get("jdpin")||n.JD.cookie.get("pin")||""),c=parseInt(n.JD.cookie.get("visitkey").slice(-3));return i.indexOf(a)>-1||c>=u&&c<=s},exports.convertToPriceFormat=function(e){var t=Number(e);return Number.isNaN(t)&&(t=parseFloat(e),Number.isNaN(t))?(console.log("error!! 输入的字符"+e+"不是数字!!！"),e):Number(t.toFixed(2))+""},exports.objectTostring=function(e){var r="";if(e&&"object"===(void 0===e?"undefined":t(e))&&!Array.isArray(e)){var n=[];for(var o in e)if(e.hasOwnProperty(o)){var i=e[o];"object"===(void 0===i?"undefined":t(i))?n.push(o+"="+JSON.stringify(i)):n.push(o+"="+i)}r=n.join("&")}return r};var r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../common/wxcontext")),n=require("./base");exports.ENV={isWx:"weixin"==r.default.JD.device.scene,isSq:"qq"==r.default.JD.device.scene,isM:!r.default.isXCX&&"object"==("undefined"==typeof location?"undefined":t(location))&&/(^|[&|?])sceneval=2([&|#]|$)/.test(location.search)||"object"==("undefined"==typeof document?"undefined":t(document))&&-1!=(document.domain||"").indexOf("m.jd.com"),isXcx:r.default.isXCX},exports.systemInfo=r.default.getSystemInfoSync()||{};
},{isPage:false,isComponent:false,currentFile:'pages/search/common/js/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-ab/services.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){var e="https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/Z5luEzAs.json?t="+Date.now();return new o.default(function(o,r){(0,t.request)({url:e,channel:"http-direct"}).then(function(e){var t=e.body;o(t.data)},function(e){r(e)})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAbInfo=e;var t=require("../../../../common/request/request"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/promise.min.js")),r={getAbInfo:e};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-ab/services.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function r(e){return function(){var r=e.apply(this,arguments);return new Promise(function(e,t){function a(n,d){try{var o=r[n](d),i=o.value}catch(e){return void t(e)}if(!o.done)return Promise.resolve(i).then(function(e){a("next",e)},function(e){a("throw",e)});e(i)}return a("next")})}}function t(e){if(Array.isArray(e)){for(var r=0,t=Array(e.length);r<e.length;r++)t[r]=e[r];return t}return Array.from(e)}function a(e){S.latitude=e.latitude||"",S.longitude=e.longitude||"",S.addressId=e.addressId||"",S.addressName=e.addressName||"",S.areaId=e.areaId||"",S.areaName=e.areaName||"",S.coordinate=e.coordinate||""}function n(e){var r=L.default.enc.Utf8.parse(_),t=L.default.enc.Utf8.parse("\0\0\0\0\0\0\0\0");return L.default.TripleDES.decrypt({ciphertext:L.default.enc.Base64.parse(e)},r,{iv:t,mode:L.default.mode.CBC,padding:L.default.pad.Pkcs7}).toString(L.default.enc.Utf8)}function d(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!/[0-9.\-,]/.test(e))return"";var a=e.split(/,/),n=2===a.length?[1].concat(t(a)):a,d=x(n,3),o=d[0],i=void 0===o?1:o,s=d[1],u=void 0===s?"":s,c=d[2],l=void 0===c?"":c;u=u.trim(),l=l.trim(),"undefined"==u&&(u=""),"undefined"==l&&(l="");var p=u&&l;return r?p?i+","+u+","+l:"":p?u+","+l:""}function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=e.split(/_/).map(function(e){return e||0}),t=r.length;return 4-t>0&&(r.length=4,r=r.fill(0,t)),e=r.join("_")}function i(){var e={},r=e.addressId,t=e.areaId,a=e.areaName,n=e.addressName,i=e.coordinate,s=w.get("wq_addr"),u=s?s.split(/\|/):[];if(u.length){var c=x(u,5),l=c[0];r=void 0===l?r:l;var p=c[1];t=void 0===p?t:p;var f=c[2];a=void 0===f?a:f;var m=c[3];n=void 0===m?n:m;var g=c[4];i=void 0===g?i:g}r=Number.isNaN(+r)?0:+r,"0_0_0_0"!==(t=o(t))&&4===t.split("_").length||(r="",t="",a="",i="",n="");var v=d(i),h=v?v.split(","):[],I=x(h,2),N=I[0],y=void 0===N?"":N,b=I[1],A=void 0===b?"":b;return{addressId:r,areaId:t,areaName:a,addressName:n,coordinate:v,coordinateWithType:d(i,!0),longitude:y,latitude:A}}function s(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).slientAuth,r=void 0!==e&&e;return s.promise&&s.longitude&&s.latitude?(s.promise=s.promise||Promise.resolve({longitude:s.longitude,latitude:s.latitude}),s.promise):(s.promise=(r?(0,A.getLbsAuthStatus)():Promise.resolve(1)).then(function(e){if(0==e)throw new Error("用户未授权");if(1==e)return(0,A.getWxLocation)();if(2==e)throw new Error("用户已拒绝授权")}).then(function(e){var r={};return e&&(s.latitude=e.latitude,s.longitude=e.longitude,r.latitude=e.latitude,r.longitude=e.longitude),r}).catch(function(e){var r={};return r.latitude="",r.longitude="",r}),s.promise)}function u(e){var r=e||{},t=r.longitude,a=r.latitude,n=r.storeId,d=r.storeType,o=r.venderId;if(!t&&!a)return Promise.reject(new Error("参数错误"));var i={longitude:t,latitude:a};return n&&o&&d&&Object.assign(i,{storeId:n,venderId:o,storeType:d}),b.get({url:P.baseApi,data:{functionId:"address_getLocation",appid:"jdmini-wx-search",loginType:11,loginWQBiz:"pjdsyh",uuid:"3953053180",body:JSON.stringify(y({deviceUUID:"3953053180",uuid:"3953053180",appId:10354907,appType:1,source:"wxapp",externalLoginType:1,token:"DUKg4WbQH/WKg8P40P9yht38YnMgR6z1IJyBQSJhVeDuELVdSPRm9ZXKJiwE7Px2"},i))},channel:"http-direct"}).then(function(e){var r=e&&e.body,n=r&&0==r.code,d=r&&r.body||{},o={};if(n){var i=d.addressInfo||{},s=d.resultFlag;return o.addressId=i.addressId||"",o.addressName=f(i,"fullAddress"),o.longitude=f(i,"longitudeString")||t,o.latitude=f(i,"latitudeString")||a,o.areaId=s?m(i):"",o.areaName=s?g(i):"",Promise.resolve(o)}return Promise.reject({addressId:"",areaId:"",areaName:"",addressName:"",longitude:"",latitude:""})}).catch(function(){return Promise.reject({addressId:"",areaId:"",areaName:"",addressName:"",longitude:"",latitude:""})})}function c(){return c.promise&&c.location?(c.promise=c.promise||Promise.resolve(c.location),c.promise):(c.promise=s().then(function(e){var r=e.latitude,t=e.longitude;return r&&t?u({longitude:t,latitude:r}):{}}).then(function(e){var r={};return r.latitude=e.latitude||"",r.longitude=e.longitude||"",r.addressId=e.addressId||"",r.addressName=e.addressName||"",r.areaId=e.areaId||"",r.areaName=e.areaName||"",c.location=r,r}).catch(function(){var e={};return e.latitude="",e.longitude="",e.addressId="",e.addressName="",e.areaId="",e.areaName="",e}),c.promise)}function l(){return l.promise&&l.location?(l.promise=l.promise||Promise.resolve(l.location),l.promise):(l.promise=s().then(function(e){var r=e.latitude,t=e.longitude;return r&&t?p({longitude:t,latitude:r}):{list:[]}}).then(function(e){var r=e&&e.list||[],t={};if(e&&e.rangeFlag){var a=r[0]||{};return t.latitude=a.latitude||"",t.longitude=a.longitude||"",t.addressId=a.addressId||"",t.addressName=a.addressName||"",t.areaId=a.areaId||"",t.areaName=a.areaName||"",t}return l.location=t,{addressId:"",areaId:"",areaName:"",addressName:"",longitude:"",latitude:""}}).catch(function(){var e={};return e.latitude="",e.longitude="",e.addressId="",e.addressName="",e.areaId="",e.areaName="",e}),l.promise)}function p(e){var r=e||{},t=r.addressId,a=r.jdCombineSign,n=r.venderId,d=r.storeId,o=r.serialNumber,i=r.keyId,s=r.longitude,u=r.latitude,c={};return t&&Object.assign(c,{addressId:t}),a&&Object.assign(c,{jdCombineSign:a}),n&&Object.assign(c,{venderId:n}),d&&Object.assign(c,{storeId:d}),o&&Object.assign(c,{serialNumber:o}),i&&Object.assign(c,{keyId:i}),s&&Object.assign(c,{longitude:s}),u&&Object.assign(c,{latitude:u}),new Promise(function(e,r){b.get({url:P.baseApi,data:{functionId:"address_queryAddress",appid:"jdmini-wx-search",loginType:11,loginWQBiz:"pjdsyh",uuid:"3953053180",body:JSON.stringify(y({deviceUUID:"3953053180",uuid:"3953053180",appId:10354907,appType:1,source:"wxapp",externalLoginType:1,addrAgent:"0000000000",token:"DUKg4WbQH/WKg8P40P9yht38YnMgR6z1IJyBQSJhVeDuELVdSPRm9ZXKJiwE7Px2"},c))},channel:"http-direct"}).then(function(t){var a=t&&t.body,n=a&&0==a.code,d=a&&a.body||{};if(n){var o=[];o=d.addressInfoList&&d.addressInfoList.map(function(e){var r={};return r.addressId=e.addressId||"",r.addressName=f(e,"fullAddress"),r.areaId=m(e),r.areaName=g(e),r.latitude=f(e,"latitudeString"),r.longitude=f(e,"longitudeString"),r.operateTime=e.operateTime||"",r.isDefaultAddress=e.isDefaultAddress,r}),e({rangeFlag:a.body.rangeFlag,list:o})}else r({list:[]})}).catch(function(){r({list:[]})})}).catch(function(){return{list:[]}})}function f(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments[1];return e.encryFlag?e[r]?n(e[r]):"":e[r]||""}function m(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return[e.provinceId||"",e.cityId||"",e.countyId||"",e.townId||""].join("_")}function g(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.encryFlag?[e.provinceName?n(e.provinceName):"",e.cityName?n(e.cityName):"",e.countyName?n(e.countyName):"",e.townName?n(e.townName):""].join("_"):[e.provinceName||"",e.cityName||"",e.countyName||"",e.townName||""].join("_")}function v(){var e=(0,j.getDefaultAddress)(),r=d(e.coordinate),t=r?r.split(","):[],a=x(t,2),n=a[0],o=void 0===n?"":n,i=a[1],s=void 0===i?"":i;return e.longitude=o,e.latitude=s,e}function h(e){return new Promise(function(r,t){var a=e.addressId,n=void 0===a?"":a,d=e.areaId,o=void 0===d?"":d,i=e.areaName,s=void 0===i?"":i,u=e.addressName,c=void 0===u?"":u,l=e.longitude,p=void 0===l?"":l,f=e.latitude,m=void 0===f?"":f,g=e.coordinate;if(!o)return t(new Error("地址格式有误"));if(!g){if(void 0==p||void 0==m)return t(new Error("经纬度为必须值"));g=p+","+m}(0,j.updateAddress)({addressId:n,addressName:c,areaId:o,areaName:s,coordinate:g}),r()}).catch(function(e){throw console.error(e),e})}function I(e){return!(!e||!(e.areaId&&e.areaName||e.addressName&&e.addressId))}function N(e){return N.promise&&N.location?(N.promise=N.promise||Promise.resolve(N.location),N.promise):(N.promise=new Promise(function(r){p({addressId:e.addressId}).then(function(t){var a=t.list;return e=(a||[]).filter(function(e){return e.isDefaultAddress})[0],N.location=e,I(e)?r(e):(e=(a||[]).sort(function(e,r){return new Date(r.operateTime)-new Date(e.operateTime)})[0],I(e)?r(e):void r({addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""}))})}).catch(function(){return{addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""}}),N.promise)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSearchHourReachAddress=exports.setWqAddrLocation=exports.getLocationSync=exports.setLocation=exports.setCookieAddress=exports.getDistanceLocation=exports.getCoordinate=exports.gethourReachAddress=exports.getDefaultAddress=exports.getLocation=exports.getCookieAddress=exports.getAddressList=exports.getAddressbyLocation=void 0;var y=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e},x=function(){function e(e,r){var t=[],a=!0,n=!1,d=void 0;try{for(var o,i=e[Symbol.iterator]();!(a=(o=i.next()).done)&&(t.push(o.value),!r||t.length!==r);a=!0);}catch(e){n=!0,d=e}finally{try{!a&&i.return&&i.return()}finally{if(n)throw d}}return t}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),b=e(require("../../../../../common/request/request.js")),w=e(require("@base/cookie")),A=require("../../../../../common/address_api/address_api_v2"),j=require("../../../../../common/user_info"),P=require("./const.js"),L=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/crypto-js/crypto-js.js")),k=require("./runtime"),_="np!u5chin@adm!n1aaaaaaa2",S={addressId:"",areaId:"",areaName:"",addressName:"",coordinate:"",latitude:"",longitude:""};exports.getAddressbyLocation=u,exports.getAddressList=p,exports.getCookieAddress=i,exports.getLocation=c,exports.getDefaultAddress=v,exports.gethourReachAddress=function(){var e=this;return new Promise(function(){var t=r(k.mark(function r(t,n){var d;return k.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(d={addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""},d=i(),console.log("cookie-2",d),!I(d)){e.next=7;break}return a(d),t(d),e.abrupt("return",d);case 7:return e.next=9,l();case 9:if(d=e.sent,!I(d)){e.next=15;break}return h(d),a(d),t(d),e.abrupt("return",d);case 15:return e.next=17,c();case 17:if(d=e.sent,console.log("detail-2",d),!I(d)){e.next=24;break}return h(d),a(d),t(d),e.abrupt("return",d);case 24:return e.next=26,N(d);case 26:if(d=e.sent,!I(d)){e.next=32;break}return h(d),a(d),t(d),e.abrupt("return",d);case 32:return d=v(),console.log("default-2",d),a(d),t(d),e.abrupt("return",d);case 37:case"end":return e.stop()}},r,e)}));return function(e,r){return t.apply(this,arguments)}}()).catch(function(){var e=v();return a(e),e})},exports.getCoordinate=s,exports.getDistanceLocation=l,exports.setCookieAddress=h,exports.setLocation=a,exports.getLocationSync=function(){return S},exports.setWqAddrLocation=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=r.syncAddr,n=void 0!==t&&t,d=r.addrValidate,o=void 0===d||d;return new Promise(function(r,t){if(!e)return t(new Error("wqAddr 未传递"));if(!e.includes("|")||e.includes("%"))try{e=e.includes("%u")?unescape(e):decodeURIComponent(e)}catch(e){return t(new Error("尝试decode失败，wqAddr格式错误"))}var d=e.split(/\|/),i=x(d,5),s=i[0],u=void 0===s?"":s,c=i[1],l=void 0===c?"":c,p=i[2],f=void 0===p?"":p,m=i[3],g=void 0===m?"":m,v=i[4],h=void 0===v?"":v;if(o&&!l)return t(new Error("地址格式有误"));if(o&&!h)return t(new Error("经纬度为必须值"));var I=h.split(","),N=void 0,y=void 0;3==I.length?(y=I[1]||"",N=I[2]||""):(y=I[0]||"",N=I[1]||""),a({latitude:N,longitude:y,addressId:u,addressName:g,areaId:l,areaName:f}),n&&(0,j.updateAddress)({addressId:u,addressName:g,areaId:l,areaName:f,coordinate:h}),r()}).catch(function(e){throw console.error(e),e})},exports.getSearchHourReachAddress=function(){var e=this;return new Promise(function(){var t=r(k.mark(function r(t,n){var d;return k.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return d={addressId:"",addressName:"",longitude:"",latitude:"",areaId:"",areaName:"",coordinate:""},e.next=3,l();case 3:if(d=e.sent,!I(d)){e.next=9;break}return h(d),a(d),t(d),e.abrupt("return",d);case 9:return e.next=11,c();case 11:if(d=e.sent,console.log("detail-2",d),!I(d)){e.next=18;break}return h(d),a(d),t(d),e.abrupt("return",d);case 18:if(d=i(),console.log("cookie-2",d),!I(d)){e.next=24;break}return a(d),t(d),e.abrupt("return",d);case 24:return e.next=26,N(d);case 26:if(d=e.sent,!I(d)){e.next=32;break}return h(d),a(d),t(d),e.abrupt("return",d);case 32:return d=v(),console.log("default-2",d),a(d),t(d),e.abrupt("return",d);case 37:case"end":return e.stop()}},r,e)}));return function(e,r){return t.apply(this,arguments)}}()).catch(function(){var e=v();return a(e),e})};
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/address.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/base.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(e){var o=Object.keys(t).map(function(e){return e+"="+t[e]}).join("&");return o&&(e+=(-1==e.indexOf("?")?"?":"&")+o),e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.ptagReport=exports.meridianReport=exports.xgoto=exports.gotoItem=exports.toMiniProgram=exports.event=exports.app=exports.JD=exports.ENV=void 0;var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.observe=function(e,t,o){var n=void 0,r=function(){},i=function(){"function"==typeof o&&o(),r()};if(p.isXcx){n=e.createIntersectionObserver(),r=function(){n&&("function"==typeof n.disconnect&&n.disconnect(),n=null)};try{n.relativeToViewport().observe(t,i)}catch(e){i()}}return{disconnect:r}};var n=e(require("../../../../../common/wxcontext")),r=e(require("../../../../../libs/emitter.js")),i=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../../../../common/navigator.js")),u=e(require("../../../../../api/JDReport/weixinAppReport.js")),c=e(require("../../../../../api/Ptag/report_manager_wqvue.js")),p=exports.ENV={isWx:"weixin"==n.default.JD.device.scene,isSq:"qq"==n.default.JD.device.scene,isM:!n.default.isXCX&&"object"==("undefined"==typeof location?"undefined":o(location))&&/(^|[&|?])sceneval=2([&|#]|$)/.test(location.search)||"object"==("undefined"==typeof document?"undefined":o(document))&&-1!=(document.domain||"").indexOf("m.jd.com"),isXcx:n.default.isXCX},a=(exports.JD=n.default.JD||{},exports.app=p.isXcx&&"function"==typeof getApp&&getApp()||{event:new r.default});exports.event=a.event,exports.toMiniProgram=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};p.isXcx&&"function"==typeof n.default.navigateToMiniProgram&&n.default.navigateToMiniProgram(e)},exports.gotoItem=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(p.isXcx)i&&"function"==typeof i.gotoItem&&i.gotoItem(e,t);else{var o="//wqitem.jd.com/item/view?sku="+e.sku+"&price="+e.price;o="function"==typeof window.getItemLink?window.getItemLink(o):o;for(var n in e)-1==["sku","price"].indexOf(n)&&(o+="&"+n+"="+e[n]);window.location.href=o}},exports.xgoto=function(e){var o=e.xcx,n=void 0===o?null:o,r=e.h5,u=void 0===r?null:r;if(n="string"==typeof n?{url:n}:n,u="string"==typeof u?{url:u}:u,p.isXcx){var c="",a={},f="";if(!n&&u&&u.url)c="/pages/h5/index",a={url:t(u.url,u.params)},f=u.method||"";else{if(!n||!n.url)return;c=n.url,a=n.params||{},f=n.method||""}i&&"function"==typeof i.goto&&i.goto(c,a,{method:f})}else{if(!u||!u.url)return;var s=t(u.url,u.params);"redirectTo"===u.method?window.location.replace(s):window.location.href=s}};exports.meridianReport=u.default,exports.ptagReport=c.default;
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/base.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.STORE_PRE_HOUSE="15",exports.STORE_LINK_NEW="/pages/prewarehouse/pages/index/index",exports.STORE_LINK_OLD="/pages/mendianStore/pages/index/index",exports.DRUG_DELIVERY=["2","3"],exports.ADDRESS_TOEKN="pQ1U0+t/RPkNCyCiGt06EAn4Hek+rSRMIeSOWxriYroTmgeacSVaoRP7O++uZ1xz",getApp().env,exports.baseApi="https://api.m.jd.com/client.action";
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/featchNew.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){var r={};for(var o in e)t.indexOf(o)>=0||Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e};exports.default=function(c){var u=c.functionId,s=void 0===u?"":u,l=(c.sourceType,c.eidReport),f=void 0!==l&&l,y=c.verifyCode,g=c.data,m=void 0===g?{}:g,v=e(c,["functionId","sourceType","eidReport","verifyCode","data"]),h=JSON.stringify(t({tenantCode:a,loginType:11,appId:getApp().appId,bizModelCode:"5",loginWQBiz:p,token:getApp().__token__,bizModeEntry:d,bizModeFramework:"wx",uuid:(0,n.checkVisitKey)(),bizModeClientType:"WxMiniProgram",externalLoginType:1},m)),_={url:i.baseApi,data:{appid:"jdmini-wx-search",functionId:s,body:h,loginType:11,uuid:(0,n.checkVisitKey)(),xAPIScval2:getApp().appType||"wx"},color:!0,eidReport:f,channel:"http-direct"};return y&&(_.verifyCode=y),m.cthr&&(_.data.cthr=m.cthr),v.ump&&(_.ump=v.ump),v.timeout&&(_.timeout=v.timeout),o.request.get(_).then(function(){return arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}}).catch(function(e){var t=e.code,o=e.message,i=e.detail;return console.warn(s+" 获取失败，code:"+t+"，message:"+o+"，detail:"+i),r.default.reject({code:t,message:o,functionId:s,params:_,detail:i})})};var r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../libs/promise.min")),o=require("../../../../../common/request/request"),i=require("./const.js"),n=require("../../../../../common/visitkey"),a=getApp().__colaTenantCode__||"jgminise",d=getApp().scene,p="golden-trade";
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/featchNew.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/meridian.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.W_jdgwxcx_NearbyLife_Search_Address="W_jdgwxcx_NearbyLife_Search_Address",exports.W_jdgwxcx_NearbyLife_Search_ProdCardExpo="W_jdgwxcx_NearbyLife_Search_ProdCardExpo",exports.W_jdgwxcx_NearbyLife_Search_ProdCard_Store="W_jdgwxcx_NearbyLife_Search_ProdCard_Store",exports.W_jdgwxcx_NearbyLife_Search_ProdCard_Pro="W_jdgwxcx_NearbyLife_Search_ProdCard_Pro",exports.W_jdgwxcx_NearbyLife_Search_ProdCard_Other="W_jdgwxcx_NearbyLife_Search_ProdCard_Other",exports.W_jdgwxcx_searchresult_ProductListGoTOP="W_jdgwxcx_searchresult_ProductListGoTOP";
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/meridian.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.EXPOSE_HOURREACH_TAB="7562.2.42",exports.CLICK_HOURREACH_TAB="7429.5.22",exports.CLICK_HOURREACH_ADDRESS="7429.10.1",exports.EXPOSE_HOURREACH_STORE="7562.2.43",exports.CLICK_HOURREACH_STORE="7429.10.2",exports.CLICK_HOURREACH_STORE_ITEM="7429.10.3",exports.CLICK_HOURREACH_MORE="7429.10.4";
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/report.manager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}function r(){return{sf:a.sf||"",search_kwd:encodeURIComponent(a.keyword||""),ss_hccid1s:a.hcCid1s||"",ss_hccid2s:a.hcCid2s||"",ss_hccid3s:a.hcCid3s||"",ss_mtest:a.mtest,ss_mtest_act:a.act}}function t(e,t,o){e&&(d[e]&&(t=Object.assign({},r(),t),i.ptagReport.addPtagExposure(d[e],t)),s[e]&&(o=Object.assign({eid:s[e]},o),n.exposure(o)))}function o(e,r){return{store_type:e.store_type,is_o2o:"5"==e.store_type?"1":"0",saleinfo:e.saleInfo,distance:e.gis_distance,time:e.store_aging,venderId:e.vender_id,storeId:e.store_id,red_price:r.red_price,skuId:r.wareid}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getReportInfo=exports.initReportInfo=exports.reportExposure=exports.reportStoreItemExposureToMeridian=exports.collectExposureStoreItem=exports.reportClick=void 0;var i=require("./base.js"),s=e(require("./meridian.js")),d=e(require("./ptag.js")),n=i.meridianReport.init();n.set({siteId:"JA2019_5112348",appid:i.app.appId||"",account:i.JD.cookie.get("pin")||"",openid:i.JD.cookie.get("wxapp_openid")||"",unionid:i.JD.cookie.get("unionid")||""});var p=[],a={};exports.reportClick=function(e,t,o){if(e){var p=d[e];p&&(t&&t.realPtag&&(p=p.replace("xxx",t.realPtag),delete t.realPtag),t=Object.assign({},r(),t),i.ptagReport.addPtag(p,t)),s[e]&&(o=Object.assign({eid:s[e]},o),n.click(o))}},exports.collectExposureStoreItem=function(e,r){if(e&&r&&!p.find(function(e){return e.skuId===r.wareid})){var t=o(e,r);p.push(t)}},exports.reportStoreItemExposureToMeridian=function(){p&&p.length&&(t("W_jdgwxcx_NearbyLife_Search_ProdCardExpo",{},{eparam:p,pageId:"W_jdgwxcx_NearbyLife"}),p=[])},exports.reportExposure=t,exports.initReportInfo=function(e){var r=e.keyword,t=void 0===r?"":r,o=e.sf,i=void 0===o?"":o,s=e.as,d=void 0===s?"":s,n=e.pvid,p=void 0===n?"":n,c=e.version,u=void 0===c?"":c,f=e.enkwd,x=void 0===f?"":f,v=e.mtest,_=void 0===v?"":v,g=e.upf,l=void 0===g?"":g,h=e.act,I=void 0===h?"":h,k=e.hcCid1s,m=void 0===k?"":k,w=e.hcCid2s,y=void 0===w?"":w,C=e.hcCid3s,j=void 0===C?"":C,b=e.rewrite,E=void 0===b?{}:b,P=e.requerySearch;a={keyword:t,sf:i,as:d,pvid:p,version:u,enkwd:x,mtest:_,upf:l,act:I,hcCid1s:m,hcCid2s:y,hcCid3s:j,rewrite:E,requerySearch:void 0===P?"":P}},exports.getReportInfo=function(){return a};
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/report.manager.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(r){function e(t,r,e,n){var i=r&&r.prototype instanceof o?r:o,a=Object.create(i.prototype),c=new p(n||[]);return a._invoke=f(t,e,c),a}function n(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}function o(){}function i(){}function a(){}function c(t){["next","throw","return"].forEach(function(r){t[r]=function(t){return this._invoke(r,t)}})}function u(r){function e(o,i,a,c){var u=n(r[o],r,i);if("throw"!==u.type){var f=u.arg,h=f.value;return h&&"object"===(void 0===h?"undefined":t(h))&&m.call(h,"__await")?Promise.resolve(h.__await).then(function(t){e("next",t,a,c)},function(t){e("throw",t,a,c)}):Promise.resolve(h).then(function(t){f.value=t,a(f)},function(t){return e("throw",t,a,c)})}c(u.arg)}var o=void 0;this._invoke=function(t,r){function n(){return new Promise(function(n,o){e(t,r,n,o)})}return o=o?o.then(n,n):n()}}function f(t,r,e){var o=E;return function(i,a){if(o===j)throw new Error("Generator is already running");if(o===O){if("throw"===i)throw a;return d()}for(e.method=i,e.arg=a;;){var c=e.delegate;if(c){var u=h(c,e);if(u){if(u===S)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(o===E)throw o=O,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);o=j;var f=n(t,r,e);if("normal"===f.type){if(o=e.done?O:_,f.arg===S)continue;return{value:f.arg,done:e.done}}"throw"===f.type&&(o=O,e.method="throw",e.arg=f.arg)}}}function h(t,r){var e=t.iterator[r.method];if(e===g){if(r.delegate=null,"throw"===r.method){if(t.iterator.return&&(r.method="return",r.arg=g,h(t,r),"throw"===r.method))return S;r.method="throw",r.arg=new TypeError("The iterator does not provide a 'throw' method")}return S}var o=n(e,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,S;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=g),r.delegate=null,S):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,S)}function l(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function s(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function p(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(l,this),this.reset(!0)}function y(t){if(t){var r=t[L];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(m.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=g,r.done=!0,r};return n.next=n}}return{next:d}}function d(){return{value:g,done:!0}}var v=Object.prototype,m=v.hasOwnProperty,g=void 0,w="function"==typeof Symbol?Symbol:{},L=w.iterator||"@@iterator",x=w.asyncIterator||"@@asyncIterator",b=w.toStringTag||"@@toStringTag";r.wrap=e;var E="suspendedStart",_="suspendedYield",j="executing",O="completed",S={},k={};k[L]=function(){return this};var G=Object.getPrototypeOf,N=G&&G(G(y([])));N&&N!==v&&m.call(N,L)&&(k=N);var P=a.prototype=o.prototype=Object.create(k);i.prototype=P.constructor=a,a.constructor=i,a[b]=i.displayName="GeneratorFunction",r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===i||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,a):(t.__proto__=a,b in t||(t[b]="GeneratorFunction")),t.prototype=Object.create(P),t},r.awrap=function(t){return{__await:t}},c(u.prototype),u.prototype[x]=function(){return this},r.AsyncIterator=u,r.async=function(t,n,o,i){var a=new u(e(t,n,o,i));return r.isGeneratorFunction(n)?a:a.next().then(function(t){return t.done?t.value:a.next()})},c(P),P[b]="Generator",P[L]=function(){return this},P.toString=function(){return"[object Generator]"},r.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},r.values=y,p.prototype={constructor:p,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=g,this.done=!1,this.delegate=null,this.method="next",this.arg=g,this.tryEntries.forEach(s),!t)for(var r in this)"t"===r.charAt(0)&&m.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=g)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){function r(r,n){return i.type="throw",i.arg=t,e.next=r,n&&(e.method="next",e.arg=g),!!n}if(this.done)throw t;for(var e=this,n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n],i=o.completion;if("root"===o.tryLoc)return r("end");if(o.tryLoc<=this.prev){var a=m.call(o,"catchLoc"),c=m.call(o,"finallyLoc");if(a&&c){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(a){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return r(o.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&m.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=r&&r<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=r,o?(this.method="next",this.next=o.finallyLoc,S):this.complete(i)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),S},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),s(e),S}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;s(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:y(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=g),S}}}("object"===("undefined"==typeof module?"undefined":t(module))?module.exports:{});
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatDate=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Date.now(),t=arguments[1],r=new Date;r.setTime(e);var o={"M+":r.getMonth()+1,"d+":r.getDate(),"h+":r.getHours(),"m+":r.getMinutes(),"s+":r.getSeconds(),"q+":Math.floor((r.getMonth()+3)/3),"S+":r.getMilliseconds()};/(y+)/i.test(t)&&(t=t.replace(RegExp.$1,(r.getFullYear()+"").substr(4-RegExp.$1.length)));for(var n in o)new RegExp("("+n+")").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?o[n]:("00"+o[n]).substr((""+o[n]).length)));return t},exports.getImg=function(t,r,o){for(var n,a=arguments.length,s=Array(a>3?a-3:0),u=3;u<a;u++)s[u-3]=arguments[u];return(n=e.default.JD.img).getImgUrl.apply(n,[t,r,o].concat(s)).replace(/^http:/,"https:")},exports.getProp=function(e,t){if(!e||!t)return e;for(var r=t.split("."),o=e,n="",a=0;a<r.length;a++)if(n=r[a],!(o=o[n]))return;return o},exports.convertToPriceFormat=function(e){var t=Number(e);return Number.isNaN(t)&&(t=parseFloat(e),Number.isNaN(t))?(console.log("error!! 输入的字符"+e+"不是数字!!！"),e):Number(t.toFixed(2))+""};var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext"));
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/hour-reach/model/search-index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.doSearch=void 0;var t=e(require("../../../../../libs/promise.min")),r=e(require("../common/featchNew.js")),o=require("../common/base.js");exports.doSearch=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n={datatype:o.ENV.isXcx?4:1,pageId:"W_jdgwxcx_searchresult"};if(o.ENV.isXcx){var i="function"==typeof getApp?getApp():{scene:"",systemInfo:{platform:""}};n.scene=i.scene,n.platform=i.systemInfo.platform}for(var s in e){var a=e[s];void 0!==a&&null!==a&&""!==a&&(n[s]=a)}return n.filt_type&&n.filt_type.indexOf("bybt")>-1&&(n.isBybtFilter=1),n.key&&n.key.length>100&&(n.key=n.key.slice(0,100)),(0,r.default)({data:n,functionId:"hourlySearchWare",eidReport:!0}).then(function(e){return e.body}).catch(function(e){return console.warn(e),t.default.reject(Object.assign({},e,{error:!0}))})};
},{isPage:false,isComponent:false,currentFile:'pages/search/components/hour-reach/model/search-index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var e in n)Object.prototype.hasOwnProperty.call(n,e)&&(t[e]=n[e])}return t},o={};exports.install=function(t){o=t},exports.confirm=function(n){n="string"==typeof n?{content:n}:n,o._showModal(t({},n,{showCancel:!0}))},exports.alert=function(n){n="string"==typeof n?{content:n}:n,o._showModal(t({},n,{showCancel:!1}))},exports.toast=function(t){t="string"==typeof t?{content:t}:t,o._showToast(t)};
},{isPage:false,isComponent:false,currentFile:'pages/search/components/modal/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components/search-bar/commands.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e){var t=e.title,o=void 0===t?"":t,n=e.content,i=void 0===n?"":n,s=e.confirmText,c=void 0===s?"知道了":s,a=e.callback;wx.showModal({title:o,content:i,showCancel:!1,confirmText:c,success:function(e){e.confirm?(a&&a(),console.log("用户点击确定")):e.cancel&&console.log("用户点击取消")}})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.cmdProcessHandle=exports.getArrayCommand=exports.isCommandCode=exports.commandLists=void 0;var o=e(require("../../../../common/cookie-v2/cookie.js")),n=e(require("../../../../common/navigator.js")),i=e(require("../../../../common/localStorage.js")),s=getApp(),c={"//getsysinfo":"系统信息","//getsys":"系统信息","//getNetwork":"网络类型","//getNet":"网络类型","//getLocation":"当前的地理位置、速度","//clearStorage":"清除本地缓存","//cls":"清除本地缓存","//clskey":"清除本地缓存cookies字段wq_skey值字段","//mdfskey":"模拟登录态过期","//rmPPMS":"清除本地缓存ppms数据","//getvk":"获取cookie里的visitkey","//setCJSPreviewTime":"设置预览时间"},a=/^\/\/goto\s(http:|https:|\/pages\/)/,r={"手机品牌":"brand","手机型号":"model","设备像素比":"pixelRatio","屏幕宽度":"screenWidth","屏幕高度":"screenHeight","可使用窗口宽度":"windowWidth","可使用窗口高度":"windowHeight","微信设置的语言":"language","微信版本号":"version","操作系统版本":"system","客户端平台":"platform","用户字体大小设置":"fontSizeSetting","客户端基础库版本":"SDKVersion"};exports.commandLists=c,exports.isCommandCode=function(e){var t=e.split(" ");return c.hasOwnProperty(t[0])||a.test(e)},exports.getArrayCommand=function(){var e=[];return Object.keys(c).map(function(t){e.push({cmd:t,info:c[t]})}),e},exports.cmdProcessHandle=function(e){var l=e.split(" "),u=l[0],d=l[1],w=""+c[u],m="";if(a.test(e)){var y=e.replace(a,function(e,t){return t});t({title:"跳转页面",content:"将要跳转到 "+y+" ",callback:function(){n.goto(y)}})}else switch(u){case"//getsysinfo":case"//getsys":wx.getSystemInfo({success:function(e){Object.values(r).map(function(t){t in e&&(m+=t+": \t\t "+e[t]+"\r\n")}),m+="version: \t\t "+s.version+"\r\n",t({title:w,content:m})},fail:function(){wx.showToast({title:"获取"+w,icon:"none",duration:2e3})}});break;case"//getNetwork":case"//getNet":wx.getNetworkType({success:function(e){var o={"网络类型":"networkType"};Object.values(o).map(function(t){t in e&&(m+=t+": \t\t "+e[t]+"\n")}),t({title:w,content:m})},fail:function(){wx.showToast({title:"获取"+w,icon:"none",duration:2e3})}});break;case"//getLocation":wx.getLocation({success:function(e){var o={"纬度":"latitude","经度":"longitude","速度":"speed","位置的精确度":"accuracy","高度":"altitude","垂直精度":"verticalAccuracy","水平精度":"horizontalAccuracy"};Object.values(o).map(function(t){t in e&&(m+=t+": \t\t "+e[t]+"\n")}),t({title:w,content:m})},fail:function(){wx.showToast({title:"获取"+w,icon:"none",duration:2e3})}});break;case"//clearStorage":case"//cls":try{d?(wx.removeStorageSync(d),t({title:"本地缓存"+d+"清除成功"})):(wx.clearStorageSync(),t({title:"本地缓存清除成功"}))}catch(e){wx.showToast({title:"清理失败",icon:"none",duration:2e3})}break;case"//clskey":try{o.removeCookie(["wq_skey"]),t({title:"本地缓存cookies字段wq_skey值清除成功"})}catch(e){wx.showToast({title:"清理wq_skey值失败",icon:"none",duration:2e3})}break;case"//mdfskey":try{o.setCookie({data:{wq_skey:{key:"wq_skey",value:"1234",maxAge:2592e6}}}),t({title:"模拟登录态过期已设置成功"})}catch(e){wx.showToast({title:"模拟登录态过期失败",icon:"none",duration:2e3})}break;case"//rmPPMS":try{var k=wx.getStorageInfoSync();k.keys&&k.keys.map(function(e){/Request_https/.test(e)&&wx.removeStorageSync(e)}),t({title:"本地缓存PPMS数据清除成功"})}catch(e){wx.showToast({title:"清理ppms数据失败",icon:"none",duration:2e3})}break;case"//getvk":try{t({content:"获取到cookie中visitkey为"+o.getCookie("visitkey")})}catch(e){wx.showToast({title:"获取cookie里的visitkey失败",icon:"none",duration:2e3})}break;case"//setCJSPreviewTime":try{/^\d{4}\/\d{2}\/\d{2}-\d{2}:\d{2}:\d{2}$/.test(d)?(i.set("CJSPreviewTime",d,"1d"),t({title:"设置预览时间"+d+"成功，请重启小程序"})):t(d?{title:"时间格式不正确，格式为2024/11/01-12:00:00"}:{title:"未填写预览时间"})}catch(e){wx.showToast({title:"设置预览时间失败",icon:"none",duration:2e3})}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/components/search-bar/commands.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components_old/filter_status_ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];return 0!=n.length&&(n=new Map(n.map(function(e){return[e.name,"FILTER_SERVICE_"+t.toUpperCase()+"_"+e.key]}))).get(e)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.FilterStatusPtag=void 0;var n=function(){function e(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,a.key,a)}}return function(t,n,a){return n&&e(t.prototype,n),a&&e(t,a),t}}(),a=require("../path.js"),r=require("../../../api/Ptag/Ptag_utils.js"),i={serviceNameList:[{name:"京东物流",key:"JDEXPRESS"},{name:"有货优先",key:"YOUHUO"},{name:"货到付款",key:"HDFK"},{name:"全球购商品",key:"QQG"},{name:"促销商品",key:"SALESGOODS"},{name:"211限时达",key:"ZY"},{name:"新品",key:"XINPIN"},{name:"PLUS专享价",key:"PLUS"},{name:"京尊达",key:"JZD"},{name:"艺术品",key:"ART"}],btnNameList:[{name:"确定",key:"CONFIRM"},{name:"重置",key:"RESET"},{name:"分类",key:"IN"}]},u=function(){function u(){e(this,u)}return n(u,null,[{key:"reportServicePtag",value:function(e,n,u){var o=t(e,n,i[u]);o&&r.PtagUtils.addPtag(a.Ptag[o])}}]),u}();exports.FilterStatusPtag=u;
},{isPage:false,isComponent:false,currentFile:'pages/search/components_old/filter_status_ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/components_old/search-bar/commands.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e){var t=e.title,o=void 0===t?"":t,n=e.content,s=void 0===n?"":n,c=e.confirmText,i=void 0===c?"知道了":c,a=e.callback;wx.showModal({title:o,content:s,showCancel:!1,confirmText:i,success:function(e){e.confirm?(a&&a(),console.log("用户点击确定")):e.cancel&&console.log("用户点击取消")}})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.cmdProcessHandle=exports.getArrayCommand=exports.isCommandCode=exports.commandLists=void 0;var o=e(require("../../../../common/cookie-v2/cookie.js")),n=e(require("../../../../common/navigator.js")),s=getApp(),c={"//getsysinfo":"系统信息","//getsys":"系统信息","//getNetwork":"网络类型","//getNet":"网络类型","//getLocation":"当前的地理位置、速度","//clearStorage":"清除本地缓存","//cls":"清除本地缓存","//clskey":"清除本地缓存cookies字段wq_skey值字段","//mdfskey":"模拟登录态过期","//rmPPMS":"清除本地缓存ppms数据","//getvk":"获取cookie里的visitkey"},i={"手机品牌":"brand","手机型号":"model","设备像素比":"pixelRatio","屏幕宽度":"screenWidth","屏幕高度":"screenHeight","可使用窗口宽度":"windowWidth","可使用窗口高度":"windowHeight","微信设置的语言":"language","微信版本号":"version","操作系统版本":"system","客户端平台":"platform","用户字体大小设置":"fontSizeSetting","客户端基础库版本":"SDKVersion"};exports.commandLists=c,exports.isCommandCode=function(e){return c.hasOwnProperty(e)},exports.getArrayCommand=function(){var e=[];return Object.keys(c).map(function(t){e.push({cmd:t,info:c[t]})}),e},exports.cmdProcessHandle=function(e){var a=void 0,r="";if(a=""+c[e],/^\/\/goto\s(http|https:\/\/\w+)/.test(e)){var l=e.replace(/^\/\/goto\s(http|https:\/\/\w+)/,function(e,t){return t});t({title:"跳转H5",content:"将要跳转到 "+l+" ",callback:function(){n.goto("/pages/h5/index",{url:l})}})}else switch(e){case"//getsysinfo":case"//getsys":wx.getSystemInfo({success:function(e){Object.values(i).map(function(t){t in e&&(r+=t+": \t\t "+e[t]+"\r\n")}),r+="version: \t\t "+s.version+"\r\n",t({title:a,content:r})},fail:function(){wx.showToast({title:"获取"+a,icon:"none",duration:2e3})}});break;case"//getNetwork":case"//getNet":wx.getNetworkType({success:function(e){var o={"网络类型":"networkType"};Object.values(o).map(function(t){t in e&&(r+=t+": \t\t "+e[t]+"\n")}),t({title:a,content:r})},fail:function(){wx.showToast({title:"获取"+a,icon:"none",duration:2e3})}});break;case"//getLocation":wx.getLocation({success:function(e){var o={"纬度":"latitude","经度":"longitude","速度":"speed","位置的精确度":"accuracy","高度":"altitude","垂直精度":"verticalAccuracy","水平精度":"horizontalAccuracy"};Object.values(o).map(function(t){t in e&&(r+=t+": \t\t "+e[t]+"\n")}),t({title:a,content:r})},fail:function(){wx.showToast({title:"获取"+a,icon:"none",duration:2e3})}});break;case"//clearStorage":case"//cls":try{wx.clearStorageSync(),t({title:"本地缓存清除成功"})}catch(e){wx.showToast({title:"清理失败",icon:"none",duration:2e3})}break;case"//clskey":try{o.removeCookie(["wq_skey"]),t({title:"本地缓存cookies字段wq_skey值清除成功"})}catch(e){wx.showToast({title:"清理wq_skey值失败",icon:"none",duration:2e3})}break;case"//mdfskey":try{o.setCookie({data:{wq_skey:{key:"wq_skey",value:"1234",maxAge:2592e6}}}),t({title:"模拟登录态过期已设置成功"})}catch(e){wx.showToast({title:"模拟登录态过期失败",icon:"none",duration:2e3})}break;case"//rmPPMS":try{var u=wx.getStorageInfoSync();u.keys&&u.keys.map(function(e){/Request_https/.test(e)&&wx.removeStorageSync(e)}),t({title:"本地缓存PPMS数据清除成功"})}catch(e){wx.showToast({title:"清理ppms数据失败",icon:"none",duration:2e3})}break;case"//getvk":try{t({content:"获取到cookie中visitkey为"+o.getCookie("visitkey")})}catch(e){wx.showToast({title:"获取cookie里的visitkey失败",icon:"none",duration:2e3})}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/components_old/search-bar/commands.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/constants/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r,_){return r in e?Object.defineProperty(e,r,{value:_,enumerable:!0,configurable:!0,writable:!0}):e[r]=_,e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.OFTEN_BUY=exports.AI_HOT_RANK=exports.HOT_RANK=exports.RESOURCEMAP=exports.SOURCE_TYPE=exports.ADDRESS_TOEKN=exports.DRUG_DELIVERY=exports.STORE_LINK_OLD=exports.STORE_LINK_NEW=exports.STORE_PRE_HOUSE=void 0;var r,_=require("../constants/sf.js");exports.STORE_PRE_HOUSE="15",exports.STORE_LINK_NEW="/pages/prewarehouse/pages/index/index",exports.STORE_LINK_OLD="/pages/mendianStore/pages/index/index",exports.DRUG_DELIVERY=["2","3"],exports.ADDRESS_TOEKN="pQ1U0+t/RPkNCyCiGt06EAn4Hek+rSRMIeSOWxriYroTmgeacSVaoRP7O++uZ1xz",exports.SOURCE_TYPE="wx-search",exports.RESOURCEMAP=(r={},e(r,_.SF_SEARCH_NAME,1),e(r,_.SF_HOT_WORD,2),e(r,_.SF_SEARCH_RANK,3),r),exports.HOT_RANK="HOT_RANK",exports.AI_HOT_RANK="AI_HOT_RANK",exports.OFTEN_BUY="OFTEN_BUY";
},{isPage:false,isComponent:false,currentFile:'pages/search/constants/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/constants/meridian.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.CLICK_SMARTBOX_ACTIVE="JDShopping_SearchResult_SearchArea",exports.CLICK_SMARTBOX_DELETE="JDShopping_SearchResult_SearchKeyDelete",exports.CLICK_SMARTBOX_SEARCH="JDShopping_Search_Search",exports.CLICK_SMARTBOX_SEARCH_DARK="JDShopping_Search_Search",exports.CLICK_SMARTBOX_CLEAR="JDShopping_Search_DeleteKey",exports.CLICK_SMARTBOX_HISTORY="JDShopping_Search_LastSearch",exports.CLICK_SMARTBOX_HISTORY_CLEAR="JDShopping_Search_ClearLastSearch",exports.CLICK_SMARTBOX_HOT="JDShopping_Search_HotSearchKey",exports.CLICK_SMARTBOX_HOT_RRESH="JDShopping_Search_HotSearchChange",exports.CLICK_SMARTBOX_HOT_SHOW="JDShopping_Search_HotSearchHide",exports.CLICK_SMARTBOX_HOT_HIDE="JDShopping_Search_HotSearchHide",exports.CLICK_SMARTBOX_ACT="JDShopping_Search_ActivityList",exports.CLICK_SMARTBOX_ACT_MORE="JDShopping_Search_ActivityList",exports.CLICK_SMARTBOX_LIST="JDShopping_Search_SmartboxRecommendLeft",exports.CLICK_SMARTBOX_LIST_TAG="JDShopping_Search_SmartboxRecommendRight",exports.CLICK_SMARTBOX_LIST_QUICK="JDShopping_Search_SmartboxRecommendRightArrow",exports.CLICK_SMARTBOX_LIST_SHOP="JDShopping_Search_SmartboxRecommend",exports.CLICK_SMARTBOX_LIST_GLOBAL="JDShopping_Search_SmartboxRecommend",exports.CLICK_SMARTBOX_LIST_ACT="JDShopping_Search_SmartboxRecommend",exports.CLICK_SMARTBOX_LIST_ART="JDShopping_Search_SmartboxRecommend",exports.CLICK_SMARTBOX_LIST_URL="JDShopping_Search_SmartboxRecommend",exports.CLICK_TOP_CATEGORY="JDShopping_SearchResult_CategoryFloor",exports.CLICK_TOP_SHOP="JDShopping_SearchResult_CarouselShopFloor",exports.CLICK_TOP_SHOP_SLIP="JDShopping_SearchResult_CarouselShopFloorSlip",exports.CLICK_TOP_AD_SHOP_JINGXUAN_IMAGE="JDShopping_SearchResult_AdvertiseShopFloor",exports.CLICK_TOP_AD_SHOP_JINGXUAN_LINK="JDShopping_SearchResult_AdvertiseShopFloor",exports.CLICK_TOP_AD_SHOP_JINGXUAN_LINK_BTN="JDShopping_SearchResult_AdvertiseShopFloor4Btn",exports.CLICK_TOP_COUPON_PRECISE="JDShopping_SearchResult_CouponFloor",exports.CLICK_TOP_COUPON_PPMS="JDShopping_SearchResult_CouponFloorPPMS",exports.CLICK_TOP_WRITER="JDShopping_SearchResult_BookAuthorFloor",exports.CLICK_TOP_PORTAL="JDShopping_SearchResult_LibraryAreaFloor",exports.EXPOSE_TOP="JDShopping_SearchResult_TopActivityExpo",exports.CLICK_BAR_MODE_CHANGE="JDShopping_SearchResult_SearchTab",exports.CLICK_BAR_TAB_SHOP="JDShopping_SearchResult_SearchTab",exports.CLICK_BAR_SORT="JDShopping_SearchResult_SearchTab",exports.CLICK_BAR_SERVICE="JDShopping_SearchResult_SearchTab",exports.CLICK_BAR_FILTER="JDShopping_SearchResult_SearchTab",exports.CLICK_DROP_SORT_COMPREHENSIVE="JDShopping_SearchResult_ComprehensiveList",exports.CLICK_DROP_SORT_WINSDATE_DESC="JDShopping_SearchResult_ComprehensiveList",exports.CLICK_DROP_SORT_COMMENT_DESC="JDShopping_SearchResult_ComprehensiveList",exports.CLICK_DROP_SERVICE_RESET="JDShopping_SearchResult_ListReset",exports.CLICK_DROP_SERVICE_CONFIRM="JDShopping_SearchResult_ListCommit",exports.CLICK_BAR_QUICK="JDShopping_SearchResult_SearchSecondTab",exports.CLICK_DROP_FILTER_QUICK_RESET="JDShopping_SearchResult_ListReset",exports.CLICK_DROP_FILTER_QUICK_COMFRIM="JDShopping_SearchResult_ListCommit",exports.CLICK_BAR_FILTER_BANNER_ACT_CHECK="JDShopping_SearchResult_SearchThirdTab",exports.CLICK_BAR_FILTER_BANNER_ACT_UNCHECK="JDShopping_SearchResult_SearchThirdTab",exports.CLICK_FILTER_CONFIRM="JDShopping_SearchResult_FilterConfirm",exports.CLICK_FILTER_RESET="JDShopping_SearchResult_FilterReset",exports.CLICK_FILTER_CANCEL="JDShopping_SearchResult_FilterXClose",exports.CLICK_FILTER_CANCEL_BG="JDShopping_SearchResult_FilterEmptyClose",exports.EXPOSE_ITEM="JDShopping_SearchResult_ProductExpo",exports.CLICK_ITEM="JDShopping_SearchResult_Product",exports.CLICK_ITEM_SHOP="JDShopping_SearchResult_ProductGoShop",exports.CLICK_ITEM_ADDCART="JDShopping_SearchResult_ProductGoCart",exports.CLICK_MIDDLE_ADSHOP="JDShopping_SearchResult_AdvertiseInFloor",exports.EXPOSE_MIDDLE_COUPON="JDShopping_Search_InFloorExpo",exports.CLICK_MIDDLE_COUPON="JDShopping_SearchResult_CouponInFloor",exports.EXPOSE_MIDDLE_BANNER="JDShopping_Search_InFloorExpo",exports.CLICK_MIDDLE_BANNER="JDShopping_SearchResult_BannerInFloor",exports.EXPOSE_MIDDLE_TAG_1="JDShopping_Search_InFloorExpo",exports.EXPOSE_MIDDLE_TAG_2="JDShopping_Search_InFloorExpo",exports.CLICK_MIDDLE_TAG_1="JDShopping_SearchResult_KeyWordsInFloor",exports.CLICK_MIDDLE_TAG_2="JDShopping_SearchResult_KeyWordsInFloor",exports.CLICK_OTHER_BACK_TOP="JDShopping_SearchResult_ProductGoTop",exports.CLICK_SC_SMARTBOX_FOCUS="JDS_CoupSearch_SearchFocus",exports.CLICK_SC_SMARTBOX_SEARCH="JDS_CoupSearch_Search",exports.CLICK_SC_SMARTBOX_CART="JDS_CoupSearch_CartIcon",exports.CLICK_SC_SMARTBOX_DELETE="JDS_CoupSearch_SearchDelete",exports.CLICK_SC_DROP_SORT_DEFAULT="JDS_CoupSearch_Tab",exports.CLICK_SC_DROP_SORT_SALE="JDS_CoupSearch_Tab",exports.CLICK_SC_DROP_SORT_PRICE_ASC="JDS_CoupSearch_Tab",exports.CLICK_SC_DROP_SORT_PRICE_DESC="JDS_CoupSearch_Tab",exports.CLICK_SC_FILTER_CONFIRM="JDS_CoupSearch_FilterCommit",exports.CLICK_SC_FILTER_RESET="JDS_CoupSearch_FilterReset",exports.CLICK_SC_OTHER_BACK_TOP="JDS_CoupSearch_ProductTop",exports.CLICK_SP_SMARTBOX_FOCUS="JDS_PromSearch_SearchFocus",exports.CLICK_SP_SMARTBOX_SEARCH="JDS_PromSearch_Search",exports.CLICK_SP_SMARTBOX_CART="JDS_PromSearch_CartIcon",exports.CLICK_SP_SMARTBOX_DELETE="JDS_PromSearch_SearchDelete",exports.CLICK_SP_DROP_SORT_DEFAULT="JDS_PromSearch_Tab",exports.CLICK_SP_DROP_SORT_SALE="JDS_PromSearch_Tab",exports.CLICK_SP_DROP_SORT_PRICE_ASC="JDS_PromSearch_Tab",exports.CLICK_SP_DROP_SORT_PRICE_DESC="JDS_PromSearch_Tab",exports.CLICK_SP_FILTER_CONFIRM="JDS_PromSearch_FilterCommit",exports.CLICK_SP_FILTER_RESET="JDS_PromSearch_FilterReset",exports.CLICK_SP_OTHER_BACK_TOP="JDS_PromSearch_ProductTop",exports.CLICK_EX_CATEGORY="JDS_ProExchange_FilterItem",exports.CLICK_EX_ITEM_TOGGLE="JDS_ProExchange_Choose",exports.CLICK_EX_SUBMIT="JDS_ProExchange_ConfirmExch",exports.CLICK_EX_COUNT_MODAL_SHOW="JDS_ProExchange_ViewSubtotal",exports.CLICK_EX_COUNT_MODAL_HIDE="JDS_ProExchange_ViewSubtotal_Close",exports.CLICK_EX_COUNT_MODAL_CONFIRM="JDS_ProExchange_ViewSubtotal_Confirm",exports.CLICK_EX_COUNT_MODAL_TOGGLE="JDS_ProExchange_ViewSubtotal_Choose",exports.W_jdgwxcx_searchresult_ProductListCategory="W_jdgwxcx_searchresult_ProductListCategory",exports.W_jdgwxcx_searchresult_ProductListRecText="W_jdgwxcx_searchresult_ProductListRecText",exports.W_jdgwxcx_searchresult_ProductListSpecialActivityexpo="W_jdgwxcx_searchresult_ProductListSpecialActivityexpo",exports.W_jdgwxcx_searchresult_ProductListCategoryexpo="W_jdgwxcx_searchresult_ProductListCategoryexpo",exports.W_jdgwxcx_searchresult_SmartboxSearch="W_jdgwxcx_searchresult_SmartboxSearch",exports.W_jdgwxcx_searchresult_SmartboxDeleteKey="W_jdgwxcx_searchresult_SmartboxDeleteKey",exports.W_jdgwxcx_searchresult_SmartboxClearLastSearch="W_jdgwxcx_searchresult_SmartboxClearLastSearch",exports.W_jdgwxcx_searchresult_SmartboxUnfold="W_jdgwxcx_searchresult_SmartboxUnfold",exports.W_jdgwxcx_searchresult_SmartboxLastSearch="W_jdgwxcx_searchresult_SmartboxLastSearch",exports.W_jdgwxcx_searchresult_SmartboxHotSearchHide="W_jdgwxcx_searchresult_SmartboxHotSearchHide",exports.W_jdgwxcx_searchresult_SmartboxHotSearchChange="W_jdgwxcx_searchresult_SmartboxHotSearchChange",exports.W_jdgwxcx_searchresult_SmartboxSearchKey="W_jdgwxcx_searchresult_SmartboxSearchKey",exports.W_jdgwxcx_searchresult_SmartboxAssociativeWord="W_jdgwxcx_searchresult_SmartboxAssociativeWord",exports.W_jdgwxcx_searchresult_SmartboxOptimizingWord="W_jdgwxcx_searchresult_SmartboxOptimizingWord",exports.W_jdgwxcx_searchresult_SmartboxToActivity="W_jdgwxcx_searchresult_SmartboxToActivity",exports.W_jdgwxcx_searchresult_SmartboxHistoryexpo="W_jdgwxcx_searchresult_SmartboxHistoryexpo",exports.W_jdgwxcx_searchresult_HotWordexpo="W_jdgwxcx_searchresult_HotWordexpo",exports.W_jdgwxcx_searchresult_SmartboxAssociativeShop="W_jdgwxcx_searchresult_SmartboxAssociativeShop",exports.W_jdgwxcx_searchresult_ProductListProductCard="W_jdgwxcx_searchresult_ProductListProductCard",exports.W_jdgwxcx_searchresult_ProductListAddCart="W_jdgwxcx_searchresult_ProductListAddCart",exports.W_jdgwxcx_searchresult_ProductListAdShop="W_jdgwxcx_searchresult_ProductListAdShop",exports.W_jdgwxcx_searchresult_ProductListAdShopExpo="W_jdgwxcx_searchresult_ProductListAdShopExpo",exports.W_jdgwxcx_searchresult_ProductListRanklist="W_jdgwxcx_searchresult_ProductListRanklist",exports.W_jdgwxcx_searchresult_ProductListTopShopLink="W_jdgwxcx_searchresult_ProductListTopShopLink",exports.W_jdgwxcx_searchresult_ProductListSortbykeyword="W_jdgwxcx_searchresult_ProductListSortbykeyword",exports.W_jdgwxcx_searchresult_ProductListViewmode="W_jdgwxcx_searchresult_ProductListViewmode",exports.W_jdgwxcx_searchresult_ProductListRanklistexpo="W_jdgwxcx_searchresult_ProductListRanklistexpo",exports.W_jdgwxcx_searchresult_ProductListTopShopCardexpo="W_jdgwxcx_searchresult_ProductListTopShopCardexpo",exports.W_jdgwxcx_searchresult_ProductListFilterOutButton="W_jdgwxcx_searchresult_ProductListFilterOutButton",exports.W_jdgwxcx_searchresult_MyIDPlus_Add="W_jdgwxcx_searchresult_MyIDPlus_Add",exports.W_jdgwxcx_searchresult_MyIDPlus_Management="W_jdgwxcx_searchresult_MyIDPlus_Management",exports.W_jdgwxcx_searchresult_MyIDPlus_btn="W_jdgwxcx_searchresult_MyIDPlus_btn",exports.W_jdgwxcx_searchresult_ProductListFilterOutButton_Expo="W_jdgwxcx_searchresult_ProductListFilterOutButton_Expo",exports.W_jdgwxcx_searchresult_ProductListSearchfilter="W_jdgwxcx_searchresult_ProductListSearchfilter",exports.W_jdgwxcx_searchresult_ProductListSpecialActiviy="W_jdgwxcx_searchresult_ProductListSpecialActiviy",exports.W_jdgwxcx_searchresult_ProductListGoTOP="W_jdgwxcx_searchresult_ProductListGoTOP",exports.W_jdgwxcx_searchresult_ProductListViewHistory="W_jdgwxcx_searchresult_ProductListViewHistory",exports.W_jdgwxcx_searchresult_ProductListCart="W_jdgwxcx_searchresult_ProductListCart",exports.W_jdgwxcx_searchresult_ProductListXSDTab="W_jdgwxcx_searchresult_ProductListXSDTab",exports.W_jdgwxcx_searchresult_ProductListViewHistoryexpo="W_jdgwxcx_searchresult_ProductListViewHistoryexpo",exports.W_jdgwxcx_searchresult_ProductListCartexpo="W_jdgwxcx_searchresult_ProductListCartexpo",exports.W_jdgwxcx_searchresult_ProductListXSDTabexpo="W_jdgwxcx_searchresult_ProductListXSDTabexpo",exports.W_jdgwxcx_searchresult_SmartboxCiphertextexpo="W_jdgwxcx_searchresult_SmartboxCiphertextexpo",exports.W_jdgwxcx_searchresult_ProductListRecTextexpo="W_jdgwxcx_searchresult_ProductListRecTextexpo",exports.EXPO_SEARCH_HOTLIST="W_jdgwxcx_searchresult_HotListExpo",exports.CLICK_SEARCH_HOTLISTMORE="W_jdgwxcx_searchresult_HotListMore",exports.CLICK_SEARCH_HOTLIST="W_jdgwxcx_searchresult_HotList",exports.CLICK_SEARCH_HIDELISTBUTTON="W_jdgwxcx_searchresult_HideListButton",exports.EXPO_SEARCH_SUPPLYCHAIN="W_jdgwxcx_searchresult_SupplyChainExpo",exports.CLICK_SEARCH_SUPPLYCHAINE="W_jdgwxcx_searchresult_SupplyChain",exports.CLICK_SEARCH_SUPPLYCHAINEMORE="W_jdgwxcx_searchresult_SupplyChainMore",exports.CLICK_OFTENBUY_TAG="W_jdgwxcx_searchresult_OftenBuyTab",exports.EXPOSE_OFTENBUY_TAG="W_jdgwxcx_searchresult_OftenBuyTabExpo",exports.CLICK_OFTENBUY_LIST_MORE="W_jdgwxcx_searchresult_OftenBuyMore",exports.EXPOSE_OFTENBUY_LIST="W_jdgwxcx_searchresult_OftenBuyExpo",exports.CLICK_OFTENBUY_CART="W_jdgwxcx_searchresult_OftenBuyCart",exports.CLICK_OFTENBUY_SKU="W_jdgwxcx_searchresult_OftenBuySKU",exports.CLICK_PFGIFT_MODE="W_jdgwxcx_searchresult_ProductListProductCard",exports.EXOP_PFGIFT_MODE="W_jdgwxcx_searchresult_productlistproductcardsexpo",exports.W_jdgwxcx_searchresult_productlistproductcards_adv_expo="W_jdgwxcx_searchresult_productlistproductcards_adv_expo",exports.NEW_EXOP_PFGIFT_MODE="W_jdgwxcx_searchresult_interfaceExpo",exports.CLICK_SEARCH_BUTTEN="W_jdgwxcx_searchresult_SmartboxSearchButton",exports.CLICK_RANK="W_jdgwxcx_searchresult_productlistardsrank",exports.CLICK_SUPPORT_ITEM="W_jdgwxcx_searchresult_PriorityProductCard",exports.EXPOSE_SUPPORT_ITEM="W_jdgwxcx_searchresult_PriorityProductCardExpo",exports.EXPOSE_SMART_LIST="W_jdgwxcx_searchresult_SmartboxAssociativeWordexpo",exports.W_jdgwxcx_PromoSearch_BigSaleFloor="W_jdgwxcx_PromoSearch_BigSaleFloor",exports.W_jdgwxcx_searchresult_ProductListStore="W_jdgwxcx_searchresult_ProductListStore",exports.W_jdgwxcx_NearbyLife_Search_Address="W_jdgwxcx_NearbyLife_Search_Address",exports.W_jdgwxcx_NearbyLife_Search_ProdCardExpo="W_jdgwxcx_NearbyLife_Search_ProdCardExpo",exports.W_jdgwxcx_NearbyLife_Search_ProdCard_Store="W_jdgwxcx_NearbyLife_Search_ProdCard_Store",exports.W_jdgwxcx_NearbyLife_Search_ProdCard_Pro="W_jdgwxcx_NearbyLife_Search_ProdCard_Pro",exports.W_jdgwxcx_NearbyLife_Search_ProdCard_Other="W_jdgwxcx_NearbyLife_Search_ProdCard_Other",exports.W_jdgwxcx_searchresult_TopicExpo="W_jdgwxcx_searchresult_TopicExpo",exports.W_jdgwxcx_searchresult_Topic="W_jdgwxcx_searchresult_Topic",exports.W_jdgwxcx_searchresult_TopicSkuExpo="W_jdgwxcx_searchresult_TopicSkuExpo",exports.W_jdgwxcx_searchresult_TopicSku="W_jdgwxcx_searchresult_TopicSku",exports.W_jdgwxcx_searchresult_MainSku="W_jdgwxcx_searchresult_MainSku",exports.W_jdgwxcx_searchresult_MainSkuExpo="W_jdgwxcx_searchresult_MainSkuExpo",exports.W_jdgwxcx_searchresult_NewHotListExpo="W_jdgwxcx_searchresult_NewHotListExpo",exports.W_jdgwxcx_searchresult_NewOftenBuyExpo="W_jdgwxcx_searchresult_NewOftenBuyExpo",exports.W_jdgwxcx_searchresult_NewHotList="W_jdgwxcx_searchresult_NewHotList",exports.W_jdgwxcx_searchresult_NewOftenBuy="W_jdgwxcx_searchresult_NewOftenBuy",exports.W_jdgwxcx_searchresult_NewOftenBuyMore="W_jdgwxcx_searchresult_NewOftenBuyMore",exports.W_jdgwxcx_searchresult_NewHideListButton="W_jdgwxcx_searchresult_NewHideListButton",exports.W_jdgwxcx_CouponSearch_SearchBoxClick="W_jdgwxcx_CouponSearch_SearchBoxClick",exports.W_jdgwxcx_CouponSearch_Tab="W_jdgwxcx_CouponSearch_Tab",exports.W_jdgwxcx_CouponSearch_AddToCart="W_jdgwxcx_CouponSearch_AddToCart",exports.W_jdgwxcx_CouponSearch_Card="W_jdgwxcx_CouponSearch_Card",exports.W_jdgwxcx_CouponSearch_GoToCart="W_jdgwxcx_CouponSearch_GoToCart",exports.W_jdgwxcx_CouponSearch_CardExpo="W_jdgwxcx_CouponSearch_CardExpo",exports.W_jdgwxcx_PromoSearch_SearchBoxClick="W_jdgwxcx_PromoSearch_SearchBoxClick",exports.W_jdgwxcx_PromoSearch_Tab="W_jdgwxcx_PromoSearch_Tab",exports.W_jdgwxcx_PromoSearch_AddToCart="W_jdgwxcx_PromoSearch_AddToCart",exports.W_jdgwxcx_PromoSearch_Card="W_jdgwxcx_PromoSearch_Card",exports.W_jdgwxcx_PromoSearch_GoToCart="W_jdgwxcx_PromoSearch_GoToCart",exports.W_jdgwxcx_PromoSearch_CardExpo="W_jdgwxcx_PromoSearch_CardExpo",exports.W_jdgwxcx_searchresult_BackClick="W_jdgwxcx_searchresult_BackClick",exports.W_jdgwxcx_searchresult_ThreeOrdFloorExpo="W_jdgwxcx_searchresult_ThreeOrdFloorExpo",exports.W_jdgwxcx_searchresult_ThreeOrdFloorClick="W_jdgwxcx_searchresult_ThreeOrdFloorClick",exports.Search_Unit_Result_Click="Search_Unit_Result_Click",exports.W_jdgwxcx_searchresult_AiHotspotListExpo="W_jdgwxcx_searchresult_AiHotspotListExpo",exports.W_jdgwxcx_searchresult_AiHotspotList="W_jdgwxcx_searchresult_AiHotspotList";
},{isPage:false,isComponent:false,currentFile:'pages/search/constants/meridian.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/constants/ppms.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r,t){return r in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}Object.defineProperty(exports,"__esModule",{value:!0});var r,t=exports.PPMS_CATEGORY=28246,P=exports.PPMS_KEYWORDS=36780;exports.PPMS_CATEGORY_BIG_MODE="mnyoksf247fw2fdkx4iys",exports.PPMS_CATEGORY_BIG_MODE_GRAY="vtycu2746yc9qwg53eney",exports.PPMS_MAP=(r={},e(r,t,"_categoryInfo"),e(r,P,"_searchKeywords"),r),exports.PPMS_CATEGORY_MAP={CART:0,BELT:1,SHORT_TITLE:2,CAR:3,BABY:4,AUCTION:5,COMMENT:6,RANKING:7,ESTATE:8,ART:9},exports.PPMS_KEYWORDS_MAP={MEDICINE:0};
},{isPage:false,isComponent:false,currentFile:'pages/search/constants/ppms.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/constants/ppmsConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.ppmsConfig={28246:[{ppmsItemId:8,ppms_itemName:"一键加车类目",cid1s:"1319|6233|12218|16750|",cid2s:"1387|6313|1523|6219|6197|5019|1581|1583|1584|1585|2641|6743|9196|729|12221|6995|12147|13591|9859|6998|13586|6996|1383|1384|1385|1386|6999|6997|13968|13963|",cid3s:"1389|1390|1392|1396|11970|1662|1663|1667|1669|1670|1671|1416|16838|1425|1426|1428|13544|13546|13548|16833|16834|16836|16839|16842|16843|16847|16848|16852|16855|16857|16858|16859|16862|16863|16867|16868|16886|15908|15909|15910|15911|15912|15913|15914|15915|15916|15917|15918|15919|15920|15921|15922|15923|15924|15925|15926|15927|15928|15929|15930|15931|15932|15933|15934|15935|15936|15937|15938|15939|15940|15941|",__modifytime__:"2020-08-19 20:02:16"},{ppmsItemId:9,ppms_itemName:"腰带类目",cid1s:"1315|1318|1319|1620|1672|5025|6144|6196|6728|9192|9847|9855|11729|12379|13314|12259|1320|1319|1316|6994|6233|12473",cid2s:"",cid3s:"",__modifytime__:"2017-10-31 10:44:57"},{ppmsItemId:10,ppms_itemName:"短标题类目",cid1s:"1315|11729",cid2s:"",cid3s:""},{ppmsItemId:11,ppms_itemName:"车管家类目",cid1s:"",cid2s:"",cid3s:"11881|6798|11852|6767|11859|11849|9248|6766|11850|9971|6768|6756|13295|6972|11883|11882|14879|14880|14888|14889|14890|13992|13244|14890|14889|14888|14879|6798",__modifytime__:"2018-04-18 16:05:07"},{ppmsItemId:12,ppms_itemName:"陪伴计划类目",cid1s:"",cid2s:"",cid3s:"7057",__modifytime__:"2017-08-25 13:43:38"},{ppmsItemId:13,ppms_itemName:"拍卖商品类目",cid1s:"",cid2s:"12651|12667|12668|12669|12670|12671|12672|12673|12674|12675|12676|12677|12678|12679|12680|12681|13122|13123|13124|13232|13125|13126|13127|13128",cid3s:"",__modifytime__:"2017-11-23 10:19:43"},{ppmsItemId:14,ppms_itemName:"评论数文案修改类目",cid1s:"",cid2s:"",cid3s:"",__modifytime__:"2021-01-21 11:18:22"},{ppmsItemId:15,ppms_itemName:"排行榜类目",cid1s:"",cid2s:"",cid3s:"700|12807|7170|5012|831|832|834|841|12351|666|2694|13662|842|12348|12347|12349|12806|869|12353|13658|838|12358",__modifytime__:"2017-10-24 19:20:04"},{ppmsItemId:16,ppms_itemName:"房产业务类目",cid1s:"",cid2s:"",cid3s:"15085|15086|15091|15092",__modifytime__:"2017-11-30 10:40:18"},{ppmsItemId:17,ppms_itemName:"艺术品类目",cid1s:"",cid2s:"",cid3s:"11163",__modifytime__:"2018-07-19 19:45:19"}],36780:[{ppmsItemId:169,ppms_itemName:"医药无结果跳转医药小程序",keywords:"双黄连口服液自营|三精双黄连口服液|双黄连口服液三精|双黄连口服液儿童|三精双黄连|太龙双黄连口服液|三精双黄连口服液京东自营|双黄连口服液太龙|连花清瘟|莲花清瘟|莲花清瘟感冒颗粒|连花清瘟胶囊|莲花清瘟胶囊京东自营|霍香正气口服液|复方金银花颗粒自营|力度伸|香雪抗病毒口服液|太龙双黄连口服液儿童|双黄连胶囊|莲花清瘟胶囊颗粒|双黄连口服液福森|伦地西韦|洛匹那韦利托那韦片|洛匹那韦|双黄连|双黄莲|眼药水|六味地黄丸|京东大药房|京东大药房自营|补肾壮阳|维生素e|补肾|避孕药|万艾可京东自营|感冒药|维生素d|必利劲京东自营|六味地黄丸同仁堂|999感冒灵|维生素b|阿莫西林|葡萄糖酸钙锌口服溶液|红霉素软膏|非布司他|六味地黄丸 同仁堂|开塞露|维a酸乳膏|盐酸纳洛酮|迪巧|伊可新ad滴剂0-1岁|夫西地酸乳膏|滴眼液|米诺地尔|阿莫西林胶囊|盐酸纳洛酮舌下片|眼药水京东自营|维生素b6|便秘|阿托伐他汀钙片|伊可新ad滴剂 0-1岁|药品|六位地黄丸|维生素b2|小儿氨酚黄那敏颗粒|胃药|玻璃酸钠滴眼液|头孢克肟|迪巧儿童钙|爱乐维孕妇维生素|汇仁肾宝片京东自营|苯磺酸氨氯地平片|奥美拉唑肠溶胶囊|非布司他片|蒲地蓝消炎口服液|希爱力京东自营|维生素ad|布洛芬|阿司匹林肠溶片|妈富隆|左氧氟沙星片|乌鸡白凤丸同仁堂京东自营|鸿茅药酒|妇科炎症药阴道用药|维生素d滴剂|知柏地黄丸|养血生发胶囊|积雪苷霜软膏|奥利司他胶囊京东自营|药品京东自营|奥美拉唑|小儿豉翘清热颗粒|氯雷他定片|止咳糖浆|肾宝片男性京东自营|孟鲁司特钠片|京东药房|皮炎平|感冒|避孕药事后72|早泄药|维生素ad滴剂|桂附地黄丸|复方甘草酸苷片|活络油|药酒|维生素e软胶囊|999皮炎平|异维a酸软胶囊|蓝芩口服液|灰指甲|葡萄糖酸钙|止咳|米非酮片流产药|米诺地尔搽剂|达克宁软膏|咳嗽药|早泄|复合维生素|阿司匹林|紧急避孕药|雷贝拉唑钠肠溶片|维生素d3|朗迪碳酸钙d3颗粒|迪巧孕妇钙片|感冒药京东自营|感冒清热颗粒|左氧氟沙星滴眼液|奥司他韦颗粒小儿|盐酸特比萘芬乳膏|转移因子口服液|红霉素眼膏|维生素b族|布洛芬缓释胶囊|鼻渊通窍颗粒|绞股蓝|三精牌葡萄糖酸钙锌口服液儿童|地奈德乳膏|太极|蒲地蓝消炎片|三九感冒灵颗粒|复方酮康唑软膏|湿疹膏成人|顺尔宁|亮甲灰指甲京东自营|罗红霉素|银胡感冒散|皮康王|生发|口服液|灰指甲专用药|他克莫司软膏|利多卡因乳膏|厄贝沙坦片|头孢地尼分散片|二甲双胍缓释片|碳酸钙|糠酸莫米松鼻喷雾剂|瑞舒伐他汀钙片|维生素a|湿疹|克拉霉素|感冒灵|百多邦莫匹罗星软膏|硝呋太尔制霉素阴道软胶囊|尿素维e乳膏|硝苯地平缓释片|克霉唑乳膏|妇科千金片|莫匹罗星软膏|草酸艾司西酞普兰片|咳嗽|阿昔洛韦软膏|补血口服液|驴胶补血颗粒|维生素b1|抗病毒口服液|克霉唑阴道片|人工牛黄甲硝唑胶囊|阿奇霉素干混悬剂|复方利多卡因乳膏|南岛葡萄糖酸锌片|珍视明滴眼液|碳酸钙d3颗粒|阴道炎|京东药店京东自营药品|补肾全球购|重组牛碱性成纤维细胞生长因子凝胶|红霉素|丹参片|眼药水疲劳|益气养血口服液|替米沙坦片|卤米松乳膏|奥司他韦|硫酸氢氯吡格雷片|复方丹参片|脑心舒口服液|九芝堂六味地黄丸|苏黄止咳胶囊|参花消渴茶|三九胃泰|乳果糖口服溶液|开塞露成人|湿疹膏|杞菊地黄丸|拜新同|牛黄解毒片|双氯芬酸钠缓释片|地黄丸|孟鲁司特钠咀嚼片儿童|葡萄糖酸锌口服液|双黄连口服液|莲花清瘟胶囊|香砂养胃丸|鸿茅药酒京东自营|皮炎平999自营|五维赖氨酸口服溶液|盐酸特比萘芬片|六味地黄丸自营|阿卡波糖片|固精补肾丸|咪喹莫特乳膏|补血|迪巧成人钙|厄贝沙坦氢氯噻嗪片|早泄治疗|壮阳补肾|曲安奈德益康唑乳膏|美林布洛芬|盐酸左氧氟沙星片|地屈孕酮片|氢醌乳膏|肾虚肾亏补肾壮阳生精阳痿早泄|男性性用药|富马酸替诺福韦二吡呋酯片|六味地黄胶囊|奥美拉唑肠溶胶囊 自营|开喉剑喷雾剂儿童型|糠酸莫米松乳膏|滴眼液缓解眼疲劳|三黄片|氯霉素滴眼液|必利劲 京东自营|布拉氏酵母菌散|氯雷他定|避孕药长期|增大增粗|九芝堂驴胶补血颗粒|丹参酮胶囊|跌打损伤|强力枇杷露|手淫过度早泄药|参花消渴茶京东自营|康王洗发水 京东自营|奥美拉挫|诺氟沙星胶囊|妇科炎症|复方甘草酸苷胶囊|阳痿早泄|男用药|葵乐氨酚|易坦静氨溴特罗口服溶液自营|头孢克洛|性用药口服|格列美脲片|卡泊三醇软膏|妈富隆京东自营|龟鹿补肾丸|氧氟沙星滴眼液|桔贝合剂|毓婷紧急避孕药|硝苯地平控释片|舒尔佳奥利司他胶囊京东自营|处方药|苯磺酸左旋氨氯地平片|牛黄清胃丸|天草丹参保心茶|星鲨维生素d|锁阳|维生素b6软膏|止咳化痰|布洛芬混悬液|黛力新|猴耳环消炎颗粒|红花油跌打损伤京东自营|补肾固精|治疗阳痿早泄药|维生素b12|盐酸米诺环素胶囊|依巴斯汀片|紧急避孕药京东自营|气血康口服液|还少胶囊|十滴水自营|黄连上清片|硫软膏|止痛药|脂溢性皮炎|健脑补肾丸|复合维生素b|扶他林软膏|六味地黄丸男|扑尔敏|养血清脑颗粒|枸橼酸莫沙必利片|小儿消积止咳口服液|奥氮平片|补佳乐|鱼石脂软膏|补血补气|活血止痛膏|倍他乐克|强骨生血口服液|缬沙坦胶囊|补中益气丸北京同仁堂|蛋白琥珀酸铁口服溶液|利多卡因凝胶|优甲乐左甲状腺素钠片50ug|畅沛|哈西奈德溶液|纳洛酮舌下片|风寒感冒颗粒|互联网医院开处方|马来酸噻吗洛尔滴眼液|三精牌葡萄糖酸锌口服液|金振口服液|阿奇霉素分散片|盐酸二甲双胍缓释片|活血化瘀|枸地氯雷他定片|疏肝解郁胶囊|万艾可 京东自营|健儿清解液|维c银翘片|便秘药|丁苯酞软胶囊|川百止痒洗剂|奥卡西平片|盐酸舍曲林片|霉菌性阴道炎用药|补脾益肠丸|妇科用药|清热散结片|雷诺考特|酮康唑软膏|达比加群酯胶囊110mg京东大药房|络活喜|罗红霉素胶囊|六位地黄丸京东自营|儿童维生素|胃苏颗粒|曲咪新乳膏|盐酸左氧氟沙星胶囊|头孢克肟分散片|消炎利胆片|丹鹿通督片|泮托拉唑钠肠溶胶囊|水杨酸软膏|皮康王复方酮康唑软膏|维生素c泡腾片|摩罗丹京东自营|氯沙坦钾片|避孕药事后|京东自营药品|眼药水缓解疲劳眼干眼涩|马来酸依那普利片|复方甲氧那明胶囊|五子衍宗丸浓缩丸|小儿止咳|丁硼乳膏|复方多粘菌素b软膏|止咳药|普拉洛芬滴眼液|尿素软膏|疏肝益阳胶囊|盐酸左西替利嗪片|参茸补肾片|聚乙烯醇滴眼液|七叶洋地黄双苷滴眼液|京东大药房自营儿童药|盐酸坦索罗辛缓释胶囊|孟鲁司特钠咀嚼片|儿童感冒药|积雪苷片|头孢克肟颗粒|地奈德乳膏京东自营|妇科凝胶|益肾灵颗粒|龙骨壮骨颗粒|生发丸|桂附理中丸|达格列净片|异维a酸红霉素凝胶|沙美特罗替卡松粉吸入剂250|醋酸泼尼松片|富马酸比索洛尔片|曲安奈德新霉素贴膏|避孕药长期一片一个月|盐酸帕罗西汀片|丙酸氟替卡松乳膏|塞来昔布胶囊|甲硝唑阴道栓|小儿肺咳颗粒|白云山明兴清开灵口服液10ml*10支1盒|百多邦软膏|胃药京东自营|舒肝解郁胶囊|右旋糖酐铁口服溶液|男性用药|伤湿止痛膏|四季抗病毒合剂|熊去氧胆酸胶囊|妇科洗液|赖氨酸维b12颗粒|瑞舒伐他汀钙片10mg7片|米氮平片|吸入用布地奈德混悬液|桉柠蒎肠溶软胶囊|恩替卡韦胶囊|奥美拉唑肠溶片|海露滴眼液|胃仙u|前列舒乐胶囊|去痛片|氟哌噻吨美利曲辛片|尿素乳膏|舒筋活血片|波立维硫酸氢氯吡格雷片75mg7片|雷贝拉唑钠肠溶胶囊|众生丸|舒利迭|京东到家药店|阿法骨化醇软胶囊|盐酸西替利嗪滴剂|复方醋酸氟轻松酊|朗迪 碳酸钙d3颗粒|泰诺林|克拉霉素缓释片|防风通圣丸|磷酸奥司他韦颗粒|男士成人性用药|立普妥 阿托伐他汀钙片 20mg*7片|厄贝沙坦|锁阳补肾胶囊|代文缬沙坦胶囊80mg*7自营|骨化三醇软胶囊|四磨汤口服液|草木犀流浸液片|艾司奥美拉唑镁肠溶片|奥拉西坦胶囊|罗红霉素分散片|格华止|早泄延时|牛黄解毒丸|三黄片自营|左乙拉西坦片|左氧氟沙星胶囊|除脂生发片|富马酸喹硫平片|艾普拉唑肠溶片|血塞通软胶囊|复方金银花颗粒|仙特明|利多卡因乳膏延时用|葵花护肝片|小儿感冒颗粒|恩替卡韦分散片润众|可乐必妥|妥布霉素地塞米松滴眼液|雷贝拉唑|牛黄解毒片京东自营|青鹏软膏|内舒拿糠酸莫米松鼻喷雾剂|仁和阿莫西林胶囊0.25g*40粒/盒|肾骨片|阿德福韦酯片|艾瑞昔布片|头孢拉定|孟鲁司特钠|消积止咳口服液|生发剂|匹多莫德口服液|健胃消食口服液|酒石酸美托洛尔片|琥珀酸美托洛尔缓释片|盐酸氟桂利嗪胶囊|头孢克洛干混悬剂|洛索洛芬钠片|维生素e乳膏|华佗再造丸|振源胶囊|长效避孕药|阿莫西林克拉维酸钾片|复方甘草口服液|替格瑞洛片|静心口服液|小儿咳喘灵口服液|复方利多卡因乳膏男用|匹多莫德|妥布霉素滴眼液|缬沙坦分散片|氧氟沙星|性用药片|柳氮磺吡啶肠溶片|b族维生素|奥美沙坦酯片|右归丸同仁堂自营自营|多磺酸粘多糖乳膏|豉翘清热颗粒儿童|格华止盐酸二甲双胍片0.5|活血止痛胶囊|乌鸡白凤丸自营|利多卡因气雾剂|明目地黄丸|易坦静儿童|阿莫西林胶囊自营|伟哥 性药|速效救心丸自营|阿莫西林克拉维酸钾干混悬剂|前列康舒胶囊|止咳糖浆京东自营|米诺地尔生发液|利巴韦林|坎地沙坦酯片|铝镁加混悬液|萘替芬酮康唑乳膏|托百士|替米沙坦|复方氟米松软膏|蛇胆川贝液|康妇消炎栓|利伐沙班片|利伐沙班片10mg|参松养心胶囊|克拉霉素片|卡马西平片|蒲地蓝口服液|补肾壮阳 医药保健|波立维硫酸氢氯吡格雷片75mg 7片|马来酸曲美布汀片|头孢地尼胶囊|卡泊三醇|静灵口服液|利培酮片|吲达帕胺片|熊去氧胆酸片|丙戊酸钠缓释片|醋酸钙|退烧 芬必得酚咖片|蒲地兰消炎口服液|布洛芬颗粒|一清胶囊|宝乐安酪酸梭菌活菌散|多种维生素|去痘痘药膏|美沙拉秦肠溶肠片|阿乐 阿托伐他汀钙片 20mg*7片|维生素d3婴儿|乌灵胶囊自营|奥司他韦胶囊|拜阿司匹林肠溶片|磷酸奥司他韦|替硝唑片|清开灵颗粒|美沙拉嗪肠溶片|奥美拉挫肠溶胶囊|脱发药品|知柏地黄丸京东自营|克拉霉素分散片|小儿咳喘灵泡腾片|甘草锌颗粒|清热散结胶囊|京东大药房 自|小儿咳嗽糖浆|骨质增生|培菲康|利巴韦林颗粒|甲硝唑片 京东自营|京东自营云南白药气雾剂|龙珠软膏|清火栀麦片|莲花清瘟颗粒|噻托溴铵吸入粉雾剂|蓝芩口服液京东自营|赖氨酸磷酸氢钙颗粒|儿童感冒药京东自营|咽炎片京东自营|早泄中药|性用药 房事|希舒美阿奇霉素干混悬剂|京东大药房 自营|四味脾胃舒颗粒|小儿止咳糖浆|补肺丸自营|伊可新自营|前列康胶囊自营|芪枣颗粒|希刻劳|氨溴特罗口服溶液儿童|癌症止痛药|消肿止痛酊|百多邦软膏自营|苁蓉益肾颗粒|芬必得布洛芬缓释胶囊|性用药 口服|滴眼液 缓解眼疲劳|穿心莲内酯滴丸|人参归脾丸自营|黄连上清丸|六神丸京东自营|风湿膏药贴|氟康唑胶囊|鱼腥草口服液|感冒灵颗粒|利沛珠药|赖氨肌醇维b12口服溶液|小儿化痰止咳颗粒|力度伸维生素c泡腾片|多糖铁复合物胶囊 自营|维a酸软膏|汇仁肾宝 京东自营|丹参片京东自营|好医生康复新液|奥硝唑片|同仁堂感冒清热颗粒|补肾壮阳药|磷酸奥司他韦颗粒 儿童|维生素 京东国际|祖卡木颗粒|杞菊地黄丸京东自营|阿奇霉素肠溶胶囊|维参锌胶囊|红霉素软膏自营|阿托伐他汀钙片 20mg|右归丸 京东自营|硫酸特布他林雾化液|曼迪米诺地尔酊|药品韦哥|复方福尔可定口服溶液|鼻渊通窍颗粒自营|卤米松|拜阿司匹林|摩罗丹胃药|克洛己新干混悬剂|复方血栓通胶囊|阿里健康 京东大药房|巴戟口服液|灰黄霉素片|阳痿早泄增粗增大延时药|快克感冒药京东自营|宁泌泰胶囊|治疗早泄药|慢严舒柠咽炎片自营|脑蛋白水解物片|米诺地尔酊 京东自营|酪酸梭菌活菌散|达英35 炔雌醇环丙孕酮片 21片|内消瘰疬丸|酚氨咖敏颗粒|洛索洛芬钠凝胶膏|鼻窦炎口服液|头孢克肟胶囊|黄莲上清片|云南白药胶囊京东大药房|制霉素片|感冒冲剂|利巴韦林喷雾剂|开塞露儿童|雾化药布地奈德|小儿咽扁颗粒|西比灵|抗感颗粒儿童装|榕敏颗粒|富露施|寒喘祖帕颗粒|阳痿早泄中药|清咽滴丸|熊胆滴眼液|滋肾育胎丸|耐信艾司奥美拉唑镁肠溶片|双羊喉痹通颗粒|代文 缬沙坦胶囊 80mg*7自营|鲜竹沥口服液|小儿智力糖浆|左卡尼汀口服溶液|阿莫西林颗粒|孕妇维生素|隐形眼镜眼药水|感康自营|小儿定喘口服液|托百士滴眼液|米非司 酮片|千白氢醌乳膏正品|吲哚美辛栓|灰指甲专用药京东自营|益脑宁片|氯芬黄敏片|银花泌炎灵片|人胎盘片|豉翘清热颗粒 儿童|麒麟丸自营|溴吡斯的明片|硫酸羟氯喹片|开塞露自营|小儿咳喘灵口服液浓缩型|陈香露白露片|尤卓尔|盐酸纳诺酮舌下片|普瑞巴林胶囊|羚贝止咳糖浆|克霉唑软膏|丹参酮胶囊自营|长春宝口服液|小儿消积止咳颗粒|小儿咳喘灵颗粒|天劲强骨生血口服液|眼药水消炎|易善复|小儿消积止咳|奥美拉唑肠溶胶囊 进口|六位地黄丸同仁堂|匹伐他汀钙片|金水宝胶囊 京东自营|复方克霉唑乳膏|溴隐亭|桂附地黄丸京东自营|京东大药房自营 儿童药|阿奇霉素片|络活喜京东自营|中成药药品|胎盘片|金双歧杆菌三联菌片|万艾可进口 京东自营|福尔可定|头孢拉定胶囊|派瑞松软膏|复方木芙蓉凃鼻软膏|米氮平片派迪生|复方福尔可定|十滴水洗脸|头疼药|甜梦口服液|美沙拉秦栓|维生素e自营|维生素c咀嚼片|兰索拉唑肠溶片|盐酸克林霉素棕榈酸酯分散片|复方氨酚烷胺片|同仁堂牛黄解毒片|维生素a酸乳膏|吸入用异丙托溴铵溶液|蓝岑口服液|肤痔清软膏|比智高赖氨酸磷酸氢钙颗粒儿童|清热解毒口服液|阿斯美复方甲氧那明胶囊60粒|肠胃宁片|氧氟沙星凝胶|磷酸奥司他韦胶囊|清肺消炎丸|维生素片|短效避孕药|妥布霉素地塞米松眼膏|顺尔宁 4mg儿童|盐酸坦洛新缓释片|苏黄止咳胶囊24粒自营|信必可都保|环孢素软胶囊|滴眼液自营|伐昔洛韦|芩翘口服液|磷酸铝凝胶|妈富隆避孕药京东自营|感冒颗粒|艾乐维|奥司他韦颗粒|胃复春片|匹多莫德颗粒|谷维素片+维生素b1片|罗红霉素氨溴索片|海马补肾丸|阿奇霉素儿童|伟哥自营|匹多莫德分散片|四磨汤口服液京东自营|左西替利嗪片|金乌骨通胶囊|酚氨咖敏片|夫西地酸软膏|活血胶囊|小儿肺热咳喘口服液|药店京东自营 感冒|气血和胶囊京东自营|生乳灵|优甲乐左甲状腺素钠片100ug|玉屏风口服液|玄麦甘桔颗粒自营|红金消结胶囊|异丙托溴铵雾化溶液|肺力咳合剂 京东自营|消积止咳|脑心舒|悦而维生素d3|养血生发胶囊京东自营|脑蛋白水解物口服液|可定 瑞舒伐他汀钙片 10mg*7片|蒲地兰消炎片|维生素b12 成人|六位 地黄丸|美满霉素|恩替卡韦分散片 润众|琥珀酸亚铁缓释片|鸿茅药酒 京东自营|神威大药房|非那雄胺片自营|达喜铝碳酸镁片|连花清瘟颗粒|白加黑感冒药|特布他林雾化液|补肾益脑丸|复方胆氨片|通窍鼻炎颗粒|扎冲十三味丸|维生素c 泡腾片|21金维他 京东自营|半夏露颗粒|京东大药房男性用药|溶菌酶含片|地榆升白片|儿童咳嗽药|咳特灵|玻璃酸钠滴眼液德国进口|感冒药成人|蚂蚁双参通痹丸|盐酸纳洛酮舌下片自营|活力苏口服液|环孢素|赛乐赛减肥药正品自营|金天格胶囊|连翘败毒丸|转移因子口服溶液|银翘解毒颗粒|米非酮片一盒6片|泰利必妥滴耳液|瑞舒伐他汀钙片5mg|熊胆痔疮膏|三九胃泰颗粒|宝尼小儿咳嗽糖浆|丁酸氢化可的松乳膏|奥硝唑分散片|天然维生素e|曲安奈德鼻喷雾剂|咳嗽药儿童|b12维生素|汇仁肾宝增大增粗|维生素a 成人|氯化钾缓释片|脾氨肽口服冻干粉 百利金|氟米龙滴眼液|固肾生发丸|加巴喷丁胶囊|双歧杆菌乳杆菌三联活菌片|辛复宁重组人干扰素2b阴道泡腾胶囊|结肠炎用药|甲氨蝶呤片100片|葆宫止血颗粒|复方吲哚美辛酊|白脉软膏|汇仁肾宝片|立普妥阿托伐他汀钙片20mg*28片|黛力新氟哌噻美利曲辛片 20片|冬凌草片|汇源肾宝片男|尼莫地平片|千山活血膏|蒲地蓝口服液京东自营|妈富隆避孕药|耳聋左慈丸|阿戈美拉汀片|乳酸菌素片京东自营|施慧达京东自营|盐酸氨溴索口服溶液|甲磺酸倍他司汀片|甲钴胺分散片|金莲花颗粒|盐酸莫西沙星片|小儿氨酚黄那敏颗粒 京东自营|归脾丸 京东自营|盐酸金刚乙胺口服液|复方乙酰水杨酸片|风寒感冒|好医生抗感颗粒小儿|孟鲁司特|天和骨通贴膏|白加黑感冒片|美沙拉嗪|葫芦娃小儿肺热咳喘颗粒|胆木浸膏糖浆|尼可地尔片|托拉塞米片|国公酒自营|乙酰半胱氨酸泡腾片|小儿止咳化痰颗粒|益肾壮阳膏|感冒药儿童|双氯芬酸钠滴眼液|茵栀黄口服液|小儿肺热清颗粒|硝酸甘油片|克拉霉素胶囊|橘红痰咳液|瑞舒伐他汀钙片 10mg*28片|巴氯芬片|羔羊胃提取物维b12胶囊|阿莫西林克拉维酸钾分散片|复方利多卡因|康妇炎胶囊|艾洛松软膏|斯皮仁诺|右旋糖酐铁分散片|碳酸钙d3片|他克莫司胶囊|霉菌性阴道炎用药京东自营|氨酚麻美干混悬剂|仲景六味地黄丸|黄连素片自营|护彤小儿氨酚黄那敏颗粒|米诺地尔酊京东自营|开同复方α-酮酸片|泰诺林退烧药婴儿|氯吡格雷片75mg京东自营|可定 瑞舒伐他汀钙片 10mg*28片|双料喉风散|汇源牌肾宝|小儿麻甘颗粒|丙酸氯倍他索乳膏|小柴胡颗粒白云山|扶正化瘀胶囊|复方熊胆滴眼液|九味羌活丸|希刻劳头孢克洛干混悬剂|鸡骨草胶囊|氟轻松软膏|维生素ad软胶囊|转移因子口服液 京东自营|迪巧钙片|清热消炎宁片|阿莫西林分散片|雷诺考特布地奈德鼻喷雾剂自营|射干利咽口服液|氨溴特罗口服溶液|维生素b4|舒肝解郁胶囊自营|血塞通分散片|金莲花软胶囊|泮托拉唑钠肠溶片|振源片|盐酸坦索罗辛缓释胶囊 京东自营|氢醌乳膏千白京东自营|脾氨肽口服溶液|红金消结片|乙酰半胱氨酸颗粒|槐耳颗粒|阿托伐他丁钙片|噻托溴铵粉雾剂|抗疲劳眼药水|复方鳖甲软肝片|复方角菜酸酯乳膏|乌鸡白凤丸 同仁堂|达格列净|摩罗丹浓缩丸|优思明 京东自营|多种维生素儿童|牛黄消炎片|美沙拉嗪 栓剂|血府逐瘀口服液|尿路感染药女|息斯敏|地奈德|二十五味珊瑚丸|定坤丹水蜜丸|风度舌下片|氯雷他定片自营|前列舒乐|蒲地蓝消炎片自营|瑞舒伐他汀|白蕊颗粒 儿童|布地奈德雾化|阿伐他汀钙片|猴头菌提取物颗粒|特比奈芬片|阿米迪妥洛特罗贴剂|复方硫酸亚铁叶酸片|疏风解毒胶囊|手淫过度阳痿早泄|福多司坦片|咽扁颗粒|康隆小儿咳喘灵口服液浓缩型|枸橼酸氢钾钠颗粒|美沙拉秦|阿托伐他汀钙片 立普妥|腺苷钴胺片|宝咳宁颗粒|牛黄上清丸|利巴韦林片|小儿清热宁颗粒|阿司匹林泡腾片|伊木萨克片京东自营|蒲地蓝消炎胶囊|拜阿司匹林肠溶片自营|粉尘螨滴剂|硝呋太尔片|固本益肠片|干眼症眼药水|阿托伐他汀钙胶囊|蒙脱石散婴儿|鼻炎通窍颗粒|新乐敦眼药水|氯吡格雷|康王复方酮康唑发用洗剂京东自营|调经养血月经量少|羟苯磺酸钙分散片|杜密克乳果糖口服溶液|普济痔疮栓|避孕套|情趣内衣|充气娃娃|飞机杯|震动棒|男用延时|实体娃娃|润滑液|安全套|性用药|维生素c|维生素e乳|伟歌万艾可|肠胃养护|维生素|标婷维生素e乳|印度神油|性用药女|三七粉|补肾壮阳增大增粗|印度神油增大增粗|维生素/矿物质|性用药 女用|恩替卡韦分散片|印度神油男用喷剂京东自营|补肾壮阳茶|盐酸达泊西汀片|三七粉自营|黄道益活络油香港原装正品|性用药夫妻|性用药品女用口服|康王复方酮康唑发用洗剂|黄道益活络油|三七粉同仁堂|生发液|标婷维生素e乳京东自营|女人春性用药|协和维生素e乳|金戈25mg|",__modifytime__:"2020-02-03 15:54:28"}],mnyoksf247fw2fdkx4iys:[{ppms_itemName:"搜索结果默认展示大图模式",ppmsItemId:166,startTime:"2022/01/13 16:27:00",endTime:"2030/12/31 18:00:00",cids:"1315|1316|1319|1672|1318|6144|11729",feature:"SEARCH_LIST_MODE"}],vtycu2746yc9qwg53eney:[{ppms_itemName:"品类灰度",ppmsItemId:168,startTime:"2022/02/16 18:00:00",endTime:"2028/05/22 17:00:00",feature:"SEARCH_LIST_MODE_GRAY",cids:"830|16750|15901|1320",min:"000",max:"999",white:"yuwen025|jd_769d439db103e|jd_439ac2c675ad0"}]};
},{isPage:false,isComponent:false,currentFile:'pages/search/constants/ppmsConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/constants/ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.CLICK_SEARCH_BUTTEN="7429.4.36",exports.EXPOSE_SMART_LIST="7562.1.12",exports.CLICK_ITEM_KEY="138926.1.6",exports.CLICK_ITEM_TAG="138926.1.7",exports.CLICK_MID_TAG="138926.1.10",exports.CLICK_RANK_INFO="138926.7.6",exports.EXPOSE_RANK_INFO="7562.2.48",exports.CLICK_RANKINFO="7429.6.60",exports.CLICK_RANK="7429.6.59",exports.CLICK_SMARTBOX_FOCUS="7429.4.1",exports.CLICK_SMARTBOX_CANCEL="7429.4.2",exports.CLICK_SMARTBOX_SEARCH="138926.1.2",exports.CLICK_SMARTBOX_SEARCH_DARK="138926.1.1",exports.CLICK_SMARTBOX_SEARCH_DARK_URL="138926.1.5",exports.CLICK_SMARTBOX_CLEAR="7429.4.4",exports.CLICK_SMARTBOX_HISTORY="138926.2.1",exports.CLICK_SMARTBOX_HISTORY_CLEAR="7429.4.6",exports.CLICK_SMARTBOX_HISTORY_FOLD="7429.4.22",exports.CLICK_SMARTBOX_HISTORY_UNFOLD="7429.4.21",exports.EXPOSE_SMARTBOX_HISTORY_UNFOLD="7562.1.2",exports.EXPOSE_SMARTBOX_HOT="7562.1.3",exports.CLICK_SMARTBOX_HOT_ANY="7429.4.7",exports.CLICK_SMARTBOX_HOT="138926.3.xxx",exports.CLICK_SMARTBOX_HOT_RRESH="7429.4.8",exports.CLICK_SMARTBOX_HOT_SHOW="7092.8.37",exports.CLICK_SMARTBOX_HOT_HIDE="7092.8.36",exports.EXPOSE_SMARTBOX_SSK="7562.1.4",exports.CLICK_SMARTBOX_SSK="7429.4.23",exports.EXPOSE_SMARTBOX_SQK="7562.1.5",exports.CLICK_SMARTBOX_SQK="7429.4.24",exports.CLICK_SMARTBOX_ACT="7429.4.19",exports.CLICK_SMARTBOX_ACT_MORE="7429.4.20",exports.CLICK_SMARTBOX_LIST="7429.4.9",exports.CLICK_SMARTBOX_LIST_TAG="7429.4.10",exports.CLICK_SMARTBOX_LIST_QUICK="7429.4.13",exports.CLICK_SMARTBOX_LIST_SHOP="7429.4.11",exports.CLICK_SMARTBOX_LIST_GLOBAL="7429.4.15",exports.CLICK_SMARTBOX_LIST_ACT="7429.4.14",exports.CLICK_SMARTBOX_LIST_ART="7429.4.16",exports.CLICK_SMARTBOX_LIST_URL="7429.4.17",exports.EXPOSE_SMARTBOX_DARKTEXT="7562.1.1",exports.EXPOSE_SMARTBOX_LITTLE_HORN="7562.1.6",exports.CLICK_SMARTBOX_LITTLE_HORN="7429.4.25",exports.CLICK_TOP_CATEGORY="7429.8.2",exports.EXPOSE_TOP_CATEGORY="7562.2.49",exports.EXPOSE_TOP_LOOP_SHOP="7562.2.1",exports.CLICK_TOP_SHOP="7429.8.1",exports.CLICK_ADD_SHOP="138926.10.1",exports.EXPOSE_TOP_AD_SHOP_JINGXUAN="7562.2.2",exports.CLICK_TOP_AD_SHOP_JINGXUAN_IMAGE="7429.8.3",exports.CLICK_TOP_AD_SHOP_JINGXUAN_LINK="7429.8.4",exports.EXPOSE_TOP_COUPON_PRECISE="7562.2.6",exports.CLICK_TOP_COUPON_PRECISE="7429.8.5",exports.EXPOSE_TOP_COUPON_PPMS="7562.2.29",exports.CLICK_TOP_COUPON_PPMS="7429.8.18",exports.EXPOSE_TOP_WRITER="7562.2.7",exports.CLICK_TOP_WRITER="7429.8.6",exports.EXPOSE_TOP_PORTAL="37024.12.7",exports.CLICK_TOP_PORTAL="7092.17.27",exports.CLICK_BAR_MODE_CHANGE="7429.4.12",exports.CLICK_BAR_TAB_SHOP="7429.5.16",exports.CLICK_BAR_SORT="7429.5.6",exports.CLICK_BAR_SORT_SALE="7429.5.2",exports.CLICK_BAR_SERVICE="7429.5.11",exports.CLICK_BAR_FILTER="7429.5.5",exports.CLICK_BAR_SORT_PRICE_ASC="7429.5.8",exports.CLICK_BAR_SORT_PRICE_DESC="7429.5.9",exports.CLICK_DROP_SORT_COMPREHENSIVE="7429.5.1",exports.CLICK_DROP_SORT_WINSDATE_DESC="7429.5.7",exports.CLICK_DROP_SORT_COMMENT_DESC="7429.5.10",exports.CLICK_DROP_SERVICE_CHECKED="7429.5.12",exports.CLICK_DROP_SERVICE_UNCHECKED="7429.5.13",exports.CLICK_DROP_SERVICE_RESET="7429.5.14",exports.CLICK_DROP_SERVICE_CONFIRM="7429.5.15",exports.EXPOSE_BAR_SERVICE_PINGOU="7562.2.10",exports.CLICK_BAR_SERVICE_PINGOU="7429.9.27",exports.EXPOSE_BAR_SERVICE_XINPIN="7562.2.20",exports.CLICK_BAR_SERVICE_XINPIN="7429.9.29",exports.EXPOSE_BAR_SERVICE_JINGDONGWULIU="7562.2.21",exports.CLICK_BAR_SERVICE_JINGDONGWULIU="7429.9.30",exports.EXPOSE_BAR_PAIPAI_SECOND_HAND="7562.2.44",exports.CLICK_BAR_PAIPAI_SECOND_HAND="7429.5.23",exports.CLICK_DROP_FILTER_QUICK_RESET="7429.9.5",exports.CLICK_DROP_FILTER_QUICK_COMFRIM="7429.9.6",exports.CLICK_BAR_FILTER_QUICK_1_UNFLOD="7429.9.1",exports.CLICK_BAR_FILTER_QUICK_1_FLOD="7429.9.2",exports.CLICK_DROP_FILTER_QUICK_1_CHECK="7429.9.3",exports.CLICK_DROP_FILTER_QUICK_1_UNCHECK="7429.9.4",exports.CLICK_BAR_FILTER_QUICK_2_UNFLOD="7429.9.7",exports.CLICK_BAR_FILTER_QUICK_2_FLOD="7429.9.8",exports.CLICK_DROP_FILTER_QUICK_2_CHECK="7429.9.9",exports.CLICK_DROP_FILTER_QUICK_2_UNCHECK="7429.9.10",exports.CLICK_BAR_FILTER_QUICK_3_UNFLOD="7429.9.13",exports.CLICK_BAR_FILTER_QUICK_3_FLOD="7429.9.14",exports.CLICK_DROP_FILTER_QUICK_3_CHECK="7429.9.15",exports.CLICK_DROP_FILTER_QUICK_3_UNCHECK="7429.9.16",exports.CLICK_BAR_FILTER_QUICK_4_UNFLOD="7429.9.19",exports.CLICK_BAR_FILTER_QUICK_4_FLOD="7429.9.20",exports.CLICK_DROP_FILTER_QUICK_4_CHECK="7429.9.21",exports.CLICK_DROP_FILTER_QUICK_4_UNCHECK="7429.9.22",exports.EXPOSE_BAR_FILTER_BANNER_ACT="7562.2.26",exports.CLICK_BAR_FILTER_BANNER_ACT_CHECK="7429.5.20",exports.CLICK_BAR_FILTER_BANNER_ACT_UNCHECK="7429.5.21",exports.EXPOSE_FILTER_SERVICE_PINGOU="7562.2.11",exports.CLICK_FILTER_SERVICE_PINGGOU="7430.2.13",exports.CLICK_FILTER_SERVICE_JINGDONGWULIU="7430.2.1",exports.CLICKFILTER_SERVICE_JINGZUNDAO="7430.2.9",exports.CLICK_FILTER_SERVICE_YOUHUOYOUXIAN="7430.2.11",exports.CLICK_FILTER_SERVICE_HUODAOFUKUAN="7430.2.12",exports.CLICK_FILTER_SERVICE_211="7430.2.4",exports.CLICK_FILTER_SERVICE_XINPIN="7430.2.5",exports.CLICK_FILTER_SERVICE_GLOBAL="7430.2.6",exports.CLICK_FILTER_SERVICE_PLUS="7430.2.7",exports.CLICK_FILTER_SERVICE_SALESGOODS="7430.2.8",exports.CLICK_FILTER_SERVICE_ART="7430.2.2",exports.CLICK_FILTER_SERVICE_ART_UNCHECK="7430.2.3",exports.CLICK_FILTER_CONFIRM="7430.1.1",exports.CLICK_FILTER_RESET="7430.1.2",exports.CLICK_FILTER_CATEGORY_ENTER="7430.6.1",exports.CLICK_FILTER_CATEGORY_CHECK="7430.6.2",exports.CLICK_FILTER_PRICE_INPUT_MIN="7430.5.1",exports.CLICK_FILTER_PRICE_INPUT_MAX="7430.5.2",exports.CLICK_FILTER_PRICE_1_ACTIVE="7430.5.3",exports.CLICK_FILTER_PRICE_1_INACTIVE="7430.5.4",exports.CLICK_FILTER_PRICE_2_ACTIVE="7430.5.5",exports.CLICK_FILTER_PRICE_2_INACTIVE="7430.5.6",exports.CLICK_FILTER_PRICE_3_ACTIVE="7430.5.7",exports.CLICK_FILTER_PRICE_3_INACTIVE="7430.5.8",exports.EXPOSE_AD_ITEM="7562.2.8",exports.EXPOSE_LIVE_ITEM="7562.2.46",exports.EXPOSE_SUPPORT_ITEM="7562.2.47",exports.CLICK_LIVE_ITEM="7429.6.57",exports.CLICK_IN_LIVE_ITEM="138926.7.4",exports.CLICK_IN_SUPPORT_ITEM="138926.12.1",exports.CLICK_ITEM="7429.6.1",exports.CLICK_SUPPORT_ITEM="7429.6.58",exports.CLICK_ITEM_SHOP="7429.6.24",exports.CLICK_ITEM_ADDCART="7429.6.8",exports.CLICK_ITEM_SIMILAR_BTN="7429.6.4",exports.CLICK_ITEM_SIMILAR_MASK="7429.6.5",exports.CLICK_ITEM_DAOJIA="7429.6.53",exports.CLICK_SKUSWITCH_ENTER="7429.6.37",exports.CLICK_SKUSWITCH_FAVORITE="7429.6.38",exports.CLICK_SKUSWITCH_FAVORITE_CANCEL="7429.6.42",exports.CLICK_SKUSWITCH_ADDCART="7429.6.39",exports.CLICK_SKUSWITCH_SIMILAR="7429.6.40",exports.CLICK_SKUSWITCH_TO_ITEM="7429.6.41",exports.EXPOSE_NORESULT_RECOMMAND="7562.3.1",exports.EXPOSE_NORESULT_AUTOFIX="7562.3.2",exports.EXPOSE_NORESULT_FALLBACK="7562.3.3",exports.CLICK_NORESULT_AUTOFIX="7429.7.6",exports.CLICK_NORESULT_RECOMMAND_1="7429.7.3",exports.CLICK_NORESULT_RECOMMAND_2="7429.7.4",exports.EXPOSE_NORESULT_TO_YIYAO="137886.7.1",exports.CLICK_NORESULT_TO_YIYAO="7429.7.7",exports.EXPOSE_MIDDLE_ADSHOP="7562.2.12",exports.CLICK_MIDDLE_ADSHOP="7429.6.51",exports.EXPOSE_MIDDLE_COUPON="7562.2.41",exports.CLICK_MIDDLE_COUPON="7429.6.52",exports.EXPOSE_MIDDLE_BANNER="7562.2.40",exports.CLICK_MIDDLE_BANNER="7429.6.9",exports.EXPOSE_MIDDLE_TAG_1="7562.2.38",exports.EXPOSE_MIDDLE_TAG_2="7562.2.39",exports.CLICK_MIDDLE_TAG_1="7429.6.35",exports.CLICK_MIDDLE_TAG_2="7429.6.36",exports.EXPOSE_PSEUDO_RANK_1="7562.2.34",exports.EXPOSE_PSEUDO_RANK_2="7562.2.35",exports.EXPOSE_PSEUDO_RANK_3="7562.2.36",exports.EXPOSE_PSEUDO_RANK_4="7562.2.37",exports.CLICK_PSEUDO_RANK_1="7429.6.47",exports.CLICK_PSEUDO_RANK_2="7429.6.48",exports.CLICK_PSEUDO_RANK_3="7429.6.49",exports.CLICK_PSEUDO_RANK_4="7429.6.50",exports.CLICK_PSEUDO_RANK_I1="138926.5.1",exports.CLICK_PSEUDO_RANK_I2="138926.5.2",exports.CLICK_PSEUDO_RANK_I3="138926.5.3",exports.CLICK_PSEUDO_RANK_I4="138926.5.4",exports.EXPOSE_PSEUDO_SUPPLY_1="7562.2.45",exports.CLICK_PSEUDO_SUPPLY_1="7429.6.54",exports.CLICK_SHOP_ENTER="7429.9.25",exports.CLICK_SHOP_SKU="7429.9.26",exports.EXPOSE_HOURREACH_TAB="7562.2.42",exports.CLICK_HOURREACH_TAB="7429.5.22",exports.CLICK_HOURREACH_ADDRESS="7429.10.1",exports.EXPOSE_HOURREACH_STORE="7562.2.43",exports.CLICK_HOURREACH_STORE="7429.10.2",exports.CLICK_HOURREACH_STORE_ITEM="7429.10.3",exports.CLICK_HOURREACH_MORE="7429.10.4",exports.EXPOSE_HONGBAO_NEWER="7562.2.27",exports.CLICK_HONGBAO_NEWER="7429.6.28",exports.EXPOSE_FLOAT_COUPON="7562.2.30",exports.CLICK_FLOAT_COUPON_DRAW="7429.6.30",exports.CLICK_FLOAT_COUPON_CLOSE="7429.6.31",exports.EXPOSE_FLOAT_COUPON_SUCCESS="7562.2.32",exports.EXPOSE_FLOAT_COUPON_FAIL="7562.2.33",exports.EXPOSE_FLOAT_COUPON_ENTER="7562.2.31",exports.CLICK_FLOAT_COUPON_ENTER="7429.6.33",exports.CLICK_FLOAT_COUPON_ENTER_CLOSE="7429.6.34",exports.CLICK_OTHER_BACK_TOP="7429.6.2",exports.CLICK_OTHER_TO_FOOTPRINT="7429.6.32",exports.CLICK_SC_SMARTBOX_FOCUS="7466.1.1",exports.CLICK_SC_SMARTBOX_CANCEL="7466.1.3",exports.CLICK_SC_SMARTBOX_SEARCH="7466.1.2",exports.CLICK_SC_SMARTBOX_CART="7466.1.4",exports.CLICK_SC_TOP_SHOP="7466.2.1",exports.CLICK_SC_BAR_CATEGORY="7466.3.1",exports.CLICK_SC_BAR_SORT="7466.3.17",exports.CLICK_SC_BAR_PRICE="7466.3.19",exports.CLICK_SC_BAR_FILTER="7466.3.5",exports.CLICK_SC_DROP_SORT_DEFAULT="7466.3.18",exports.CLICK_SC_DROP_SORT_SALE="7466.3.2",exports.CLICK_SC_DROP_SORT_PRICE_ASC="7466.3.3",exports.CLICK_SC_DROP_SORT_PRICE_DESC="7466.3.4",exports.CLICK_SC_DROP_SORT_COMMENT="7466.3.15",exports.CLICK_SC_DROP_PRICE_ITEM="7466.3.16",exports.CLICK_SC_DROP_PRICE_INPUT_MIN="7466.3.8",exports.CLICK_SC_DROP_PRICE_INPUT_MAX="7466.3.9",exports.CLICK_SC_ITEM="7466.4.1",exports.CLICK_SC_ITEM_CART="7466.4.2",exports.CLICK_SC_OTHER_BACK_TOP="7466.4.3",exports.CLICK_SC_COUNT_CART="7466.5.6",exports.CLICK_SC_COUNT_PAY="7466.5.7",exports.CLICK_SC_COUNT_CLOSE="7466.5.1",exports.CLICK_SC_COUNT_CHECKED="7466.5.2",exports.CLICK_SC_COUNT_UNCHECKED="7466.5.3",exports.CLICK_SC_COUNT_FOLD="7466.5.4",exports.CLICK_SC_COUNT_UNFOLD="7466.5.5",exports.CLICK_SC_COUNT_BACK="7466.6.1",exports.CLICK_SC_COUNT_APAY="7466.6.2",exports.CLICK_SC_COUNT_OVERSEA="7466.6.3",exports.CLICK_SC_COUNT_NORMAL="7466.6.4",exports.CLICK_SP_SMARTBOX_FOCUS="7465.1.1",exports.CLICK_SP_SMARTBOX_CANCEL="7465.1.3",exports.CLICK_SP_SMARTBOX_SEARCH="7465.1.2",exports.CLICK_SP_SMARTBOX_CART="7465.1.4",exports.CLICK_SP_BAR_CATEGORY="7465.3.1",exports.CLICK_SP_BAR_SORT="7465.3.17",exports.CLICK_SP_BAR_PRICE="7465.3.19",exports.CLICK_SP_BAR_FILTER="7465.3.5",exports.CLICK_SP_DROP_SORT_DEFAULT="7465.3.18",exports.CLICK_SP_DROP_SORT_SALE="7465.3.2",exports.CLICK_SP_DROP_SORT_PRICE_ASC="7465.3.3",exports.CLICK_SP_DROP_SORT_PRICE_DESC="7465.3.4",exports.CLICK_SP_DROP_SORT_COMMENT="7465.3.15",exports.CLICK_SP_DROP_PRICE_ITEM="7465.3.16",exports.CLICK_SP_DROP_PRICE_INPUT_MIN="7465.3.8",exports.CLICK_SP_DROP_PRICE_INPUT_MAX="7465.3.9",exports.CLICK_SP_ITEM="7465.4.1",exports.CLICK_SP_ITEM_CART="7465.4.2",exports.CLICK_SP_OTHER_BACK_TOP="7465.4.3",exports.CLICK_SP_COUNT_CART="7465.5.6",exports.CLICK_SP_COUNT_EXCHANGE="7465.5.5",exports.CLICK_SP_COUNT_MODAL_CONFIRM="7465.5.1",exports.CLICK_SP_COUNT_MODAL_CLOSE="7465.5.2",exports.CLICK_SP_COUNT_MODAL_SELECT="7465.5.3",exports.CLICK_SP_COUNT_MODAL_UNSELECT="7465.5.4",exports.EXPOSE_EX_PAGE="7014.18.21",exports.CLICK_EX_CATEGORY="7014.18.23",exports.CLICK_EX_ITEM="7014.18.116",exports.CLICK_EX_SUBMIT="7014.18.22",exports.CLICK_EX_COUNT_MODAL_SHOW="7014.18.24",exports.SEARCH_HIDDEN_WORD="138067.2.5",exports.SEARCH_RECOMMAND_WORD_PRODUCT="7429.7.5",exports.SEARCH_FILTER_ADDRESS="7430.10.1",exports.SEARCH_FILTER_ADDRESS_SELECT="7430.8.1",exports.SEARCH_FILTER_ADDRESS_EDITSELECT="7430.8.2",exports.FILTER_PRICE_SALES_INPUT_START="7465.3.8",exports.FILTER_PRICE_SALES_INPUT_END="7465.3.9",exports.FILTER_PRICE_COUPON_INPUT_START="7466.3.8",exports.FILTER_PRICE_COUPON_INPUT_END="7466.3.9",exports.FILTER_SERVICE_SALES_CONFIRM="7465.3.6",exports.FILTER_SERVICE_SALES_RESET="7465.3.7",exports.FILTER_SERVICE_SALES_JDEXPRESS="7465.3.10",exports.FILTER_SERVICE_SALES_YOUHUO="7465.3.11",exports.FILTER_SERVICE_SALES_HDFK="7465.3.12",exports.FILTER_SERVICE_SALES_QQG="7465.3.13",exports.FILTER_SERVICE_SALES_SALESGOODS="7465.3.14",exports.FILTER_SERVICE_SALES_IN="7465.3.1",exports.FILTER_SERVICE_COUPON_CONFIRM="7466.3.6",exports.FILTER_SERVICE_COUPON_RESET="7466.3.7",exports.FILTER_SERVICE_COUPON_JDEXPRESS="7466.3.10",exports.FILTER_SERVICE_COUPON_YOUHUO="7466.3.11",exports.FILTER_SERVICE_COUPON_HDFK="7466.3.12",exports.FILTER_SERVICE_COUPON_QQG="7466.3.13",exports.FILTER_SERVICE_COUPON_SALESGOODS="7466.3.14",exports.FILTER_SERVICE_COUPON_IN="7466.3.1",exports.CLOSE_SIMILAR_MASK="7429.6.12",exports.CLICK_SIMILAR_MASK_SKU="7429.6.13",exports.CLICK_SIMILAR_MASK_MORE="7429.6.14",exports.EXPOSE_EMOJI="7562.2.3",exports.EXPOSE_BOX="7562.2.4",exports.CLOSE_BOXE_TAB="7429.6.19",exports.CLICK_BOXE_TAB="7429.6.20",exports.EXPOSE_FULL_SCREEN="7562.2.5",exports.CLOSE_FULL_SCREEN_EGG="7429.6.21",exports.CLICK_FULL_SCREEN_TAB="7429.6.22",exports.CLICK_SMARTBOX_HOTRANK="7429.4.29",exports.CLICK_SEARCH_HOTLIST="7429.4.30",exports.CLICK_SMARTBOX_TOGGLERANK="7429.4.32",exports.EXPOSE_SMARTBOX_HOTRANK="7562.1.10",exports.CLICK_IN_SMARTBOX_HOTRANK="138926.9.5",exports.CLICK_IN_SMARTBOX_HOTGOOD="138926.9.6",exports.CLICK_IN_SMARTBOX_EXPLOSIVEHOTGOOD="138926.9.7",exports.EXPOSE_SMARTBOX_SUPPLYCHAIN="7562.1.8",exports.CLICK_SMARTBOX_SUPPLYCHAIN_GOOD="7429.4.34",exports.CLICK_SMARTBOX_SUPPLYCHAIN_MORE="7429.4.35",exports.CLICK_IN_SMARTBOX_SUPPLYCHAIN_GOOD="138926.8.2",exports.CLICK_IN_SMARTBOX_SUPPLYCHAIN_MEETING="138926.8.3",exports.CLICK_IN_SMARTBOX_SUPPLYCHAIN_MORE="138926.8.1",exports.EXPOSE_SMARTBOX_OFTEN_BUY_TAG="7562.1.9",exports.CLICK_SMARTBOX_OFTEN_BUY_TAG="7429.4.26",exports.CLICK_SMARTBOX_OFTEN_BUY_TAG_INNER="138926.9.1",exports.EXPOSE_SMARTBOX_OFTEN_BUY_RANK="7562.1.11",exports.CLICK_SMARTBOX_OFTEN_BUY_RANK="7429.4.28",exports.CLICK_SMARTBOX_OFTEN_BUY_RANK_INNER="138926.9.2",exports.CLICK_SMARTBOX_OFTEN_BUY_RANK_PRODUCT="7429.4.31",exports.CLICK_SMARTBOX_OFTEN_BUY_RANK_PRODUCT_INNER="138926.9.3",exports.CLICK_SMARTBOX_OFTEN_BUY_RANK_ADD_CAR="7429.4.33",exports.CLICK_SMARTBOX_OFTEN_BUY_RANK_ADD_CAR_INNER="138926.9.4",exports.EXPOSE_PFGIFT="7429.6.55",exports.CLICK_PFGIFT="7429.6.56",exports.CLICK_PFGIFT_INNER="138926.7.5",exports.SALE_SEARCH_FLOOR_EXPOSE="7465.7.1",exports.CLICK_WENZHEN="7429.6.61",exports.EXPOSE_WENZHEN="7562.2.50";
},{isPage:false,isComponent:false,currentFile:'pages/search/constants/ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/constants/sf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.SF_RELATED_WORD=8,exports.SF_SEARCH_BAR=11,exports.SF_LIST_TEXT=12,exports.SF_LIST_TAG=13,exports.SF_HISTORY=14,exports.SF_HOT_WORD=15,exports.SF_SEARCH_SHOP=16,exports.SF_GLOBAL=17,exports.SF_ACTIVITY=19,exports.SF_SEARCH_NAME=20,exports.SF_SEARCH_REPLACE=31,exports.SF_SEARCH_SUGGEST=32,exports.SF_SEARCH_RECOMMEND=33,exports.SF_SEARCH_ACTURL=61,exports.SF_SEARCH_ART=62,exports.SF_SEARCH_TOPIC=63,exports.SF_SEARCH_RANK=64;
},{isPage:false,isComponent:false,currentFile:'pages/search/constants/sf.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/managers/ppms.manager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{feature:""};if(!t)return!1;var r=t.feature?t:[];if(!r)return!1;var n=(r.white||"").split("|").filter(function(e){return e}),u=parseInt(r.min),a=parseInt(r.max),s=(0,o.decode)(i.JD.cookie.get("jdpin")||i.JD.cookie.get("pin")||""),c=parseInt((i.JD.cookie.get("visitkey")||"").slice(-3));return n.indexOf(s)>-1||c>=u&&c<=a}function t(e){if(!e)return!1;var t=e.startTime,r=e.endTime,n=(new Date).getTime();return new Date(t).getTime()<=n&&new Date(r).getTime()>=n}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getListDefaultMode=exports.inGray=exports.getKeywords=exports.inCategory=exports.initPPMS=void 0;var r=function(){function e(e,t){var r=[],n=!0,i=!1,o=void 0;try{for(var u,a=e[Symbol.iterator]();!(n=(u=a.next()).done)&&(r.push(u.value),!t||r.length!==t);n=!0);}catch(e){i=!0,o=e}finally{try{!n&&a.return&&a.return()}finally{if(i)throw o}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),n=require("../../constants/ppmsConfig.js"),i=require("../../common/js/base"),o=require("../../common/js/utils.js"),u=require("../../constants/ppms.js"),a=function(){return new Promise(function(e){e(n.ppmsConfig)})},s={category:[],keywords:[],category_big_mode:[],category_big_mode_gray:[]},c=null,f=null,d=6e5;exports.initPPMS=function(e){return(e||Date.now()-f<d)&&c?c:(f=Date.now(),c=a().then(function(e){s.category=(e[u.PPMS_CATEGORY]||[]).map(function(e){return[(e.cid1s||"").split("|").filter(function(e){return e}),(e.cid2s||"").split("|").filter(function(e){return e}),(e.cid3s||"").split("|").filter(function(e){return e})]}),s.keywords=(e[u.PPMS_KEYWORDS]||[]).map(function(e){return(e.keywords||"").split("|").filter(function(e){return e})}),s.category_big_mode=e[u.PPMS_CATEGORY_BIG_MODE]||[],s.category_big_mode_gray=e[u.PPMS_CATEGORY_BIG_MODE_GRAY]||[]}))},exports.inCategory=function(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],n=r(t,3),i=n[0],o=void 0===i?"":i,u=n[1],a=void 0===u?"":u,c=n[2],f=[o,a,void 0===c?"":c],d=s.category[e]||[],g=0;g<d.length;g++)if(-1!=(d[g]||[]).indexOf(f[g]))return!0;return!1},exports.getKeywords=function(e){return(s.keywords||[])[e]||[]},exports.inGray=e,exports.getListDefaultMode=function(r,n,i){var o=s.category_big_mode[0]||{},u=s.category_big_mode_gray[0]||{},a=o.cids||"",c=u.cids||"";return e("SEARCH_LIST_MODE_GRAY",u)&&t(u)&&(a+=c),!a||-1==a.indexOf(r)&&-1==a.indexOf(n)&&-1==a.indexOf(i)?1:2};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/managers/ppms.manager.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/managers/report.manager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(){return{sf:S.sf||"",search_kwd:encodeURIComponent(S.keyword||""),ss_hccid1s:S.hcCid1s||"",ss_hccid2s:S.hcCid2s||"",ss_hccid3s:S.hcCid3s||"",ss_mtest:S.mtest,ss_mtest_act:S.act}}function r(e,r,o){e&&(h[e]&&(r=Object.assign({},t(),r),x.ptagReport.addPtagExposure(h[e],r)),v[e]&&(o=Object.assign({eid:v[e]},o),E.exposure(o)))}function o(e,r,o){if(e){var i=h[e];i&&(r&&r.realPtag&&(i=i.replace("xxx",r.realPtag),delete r.realPtag),r=Object.assign({},t(),r),x.ptagReport.addPtag(i,r)),v[e]&&(o=Object.assign({eid:v[e]},o),E.click(o))}}function i(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments[1],r=arguments[2];if(e){var o="";if(r)for(var i in r)if(r.hasOwnProperty(i)){var p=r[i];o+="&"+i+"="+p}if(r&&r.draOpId)try{(0,w.draCustomInitReport)({opId:r.draOpId})}catch(e){console.log("【烛笼异常上报失败】",e)}x.request.get({url:e,data:t,ump:r,dataType:"text",priority:"REPORT"}).then(function(){r&&r.opId&&s(r.opId,0,o)}).catch(function(e){if(r&&r.draOpId)try{var t=e||{},i=t.code,p=void 0===i?"-1":i,n=t.message,d=void 0===n?"":n,a=t.errMsg,c=void 0===a?"":a,u=t.detail;(0,w.draCustomErrorReport)({opId:r.draOpId,code:p,message:d,errMsg:c,httpcode:u})}catch(e){console.log("【烛笼异常上报失败】",e)}if(r&&r.opId){var _=JSON.stringify(e);s(r.opId,1,"广告上报失败了，上报error===>"+o+_)}})}}function s(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";"object"==(void 0===r?"undefined":m(r))&&(r=r.code+" - "+r.message),I.umpBiz({bizid:P,operation:e,result:~~t,message:r})}function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};x.ptagReport.pinLikeClick(Object.assign({source:1,recpos:2001,service_type:"searchn"},e))}function n(e){if(!e)return{};var t=(0,y.getFilterParams)();return{skuid:e.wareid,pos:e.cgind,ss_page:e.page||1,ss_price:parseFloat(e.price._value).toFixed(2)||"",ss_pos_type:e.isAd?"ad":"normal",ss_ver:e.ver,ifad:e.ifad,event_id:e.eventid,csid:e.csid,tfs_info:e.tfs_info,pingou:e.isPingou?1:"",filt_type:t.filt_type||"",sort_type:t.sort_type||"",expression_key:t.expression_key||"",version:S.version,pvid:S.pvid,enkwd:S.enkwd}}function d(e){if(!e)return{};var t=e.tags||{};return{eparam:[e.wareid,e.cgind-1,e.isAd?1:0,(t.title||[]).map(function(e){return e&&e.name||""}).join("#")||-1,(t.price||[]).map(function(e){return e&&e.name||""}).join("#")||-1,(t.comment||[]).concat(t.price_bottom).map(function(e){return e&&e.name||""}).join("#")||-1,(t.shop||[]).map(function(e){return e&&e.name||""}).join("#")||-1,(0,y.genMeridianReportParams)()].join("_")}}function a(){var e=((0,k.getCookie)("PPRD_P")||"").match(/LOGID\.(\d+\.\d+)/),t="";return e&&(t=e[1]),t}function c(e){var t=e||{},r=t.item,o=t.keyword,i=void 0===o?"":o,s=t.sortType,p=void 0===s?"":s,n=t.activitySort,d=void 0===n?0:n,c=t.head,u=void 0===c?{}:c,_=t.secfilter,l=void 0===_?[]:_;if(!r)return{};var f=u&&u.Query||{},m=u&&u.Summary||{},x={page_name:"ProductList",skuid:r.wareid,keyWord:r.keyword,skutype:r.isAd?1:0,entrance_name:r.shop_name,floorid:r.cgind,thirdproductcategory:r.catid,shopid:r.shop_id,pvid:r.session_id,logid:a&&a(),csid:r.csid,page:r.page,sort_type:p,is_active_filt:d,mtest:r.Mtest,query:i,hc_cid3:r.hcCid3s,cid3:r.catid,expo_price:r.jdprice||"",ori_price:r.originprice||"",type:g(r.tags)?0:1,is_o2o:"5"==r.store_type?"1":"0",rankInfo:r.rankInfo?"1":"0",is_diag:"embedded"==r.type?"1":"0",store_type:r.store_type,live_sku_status:r.nowLive?1:0,first_giftcash:r.pfgift&&r.pfgift.t||"",recall_cnt:m.ResultCount||"",mtest_act:f.Sort&&f.Sort.ACT||"",secfilter:l||[],caller:"1099",aihotspot_id:r.aihotspot_id,resourceid:r.resourceid};if(r.newUserPrice&&(x.price_tag=1),r.price_labels&&(x.price_tag=r.price_labels),r.isTuan&&(x.tip_type="tuan"),"1"==x.is_o2o){x.storeid=r.store_id||"",x.venderId=r.vender_id||"",x.time=r.store_agingtype_old||"",x.distance=r.gis_distance||"",x.red_price=r.jdprice||"";var h="";r.tags&&r.tags.price_bottom&&Array.isArray(r.tags.price_bottom)&&r.tags.price_bottom.length>0&&(h=r.tags.price_bottom[0]&&"小时购新人券"==r.tags.price_bottom[0].name?r.tags.price_bottom[0].price||"":r.tags.price_bottom[0].text||""),x.saleinfo=h,x.newUserCoupon=r.ncoupon&&r.ncoupon[0]&&"2"==r.ncoupon[0].t?"1":"0"}if(r.threeSc&&(x.ThreeSc="1"),r.touchstone_expids&&r.touchstone_expids.length&&(x.touchstone_expids=r.touchstone_expids),r.mainImageInfo)if(x.prodPicLayer="1",r.mainImageInfo.templateBindingDatas){var v=[];r.mainImageInfo.templateBindingDatas.map(function(e){e&&v.push(e.templateType||"")}),x.templateType=v}else x.templateType=[];else x.prodPicLayer="0";return x}function u(e){e&&e.length&&(console.log("reportAtLeastFiveEntries====>",e),r("EXOP_PFGIFT_MODE",{},{eparam:e,pageId:"W_jdgwxcx_searchresult"}))}function _(e,t){return{store_type:e.store_type,is_o2o:"5"==e.store_type?"1":"0",saleinfo:e.saleInfo,distance:e.gis_distance,time:e.store_aging,venderId:e.vender_id,storeId:e.store_id,red_price:t.red_price,skuId:t.wareid}}function g(e){var t=[];return e&&e.price_bottom&&Array.isArray(e.price_bottom)&&e.price_bottom.length>0&&(t=e.price_bottom.filter(function(e){return"自营"==e.name})),t.length>0}function l(e,t){if(e&&!!!t.exposureArr.find(function(t){return t.skuid===e.id})){var r=e.sourceType||"",o={skuid:e.id,third_category_id:e.catid,price:e.price&&e.price.join("."),sourceType:r};t.exposureArr.push(o);var s=e.exposal_url,p=e.csid,n=e.isAd,d=e.adExpoOpId;n&&s&&i(s,{csid:p},{bizId:P,opId:d,csid:e.csid||"",skuId:e.wareid||"",adPosId:e.adPosId||"",url:e.exposal_url||"",draOpId:6})}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportsubPagesItemExposureToMeridian=exports.observer=exports.getLogId=exports.reportStoreItemExposureToMeridian=exports.collectExposureStoreItem=exports.reportPfGiftExposure=exports.reportNewItemExposureToMeridian=exports.reportItemExposureToMeridian=exports.collectExposureItem=exports.getItemClickMeridianParams=exports.getMeridian=exports.reportMeridianPv=exports.reportItemToAd=exports.reportShopClick=exports.reportItemClick=exports.reportSupportItemExposure=exports.reportLiveItemExposure=exports.reportAdItemExposure=exports.reportItemExposure=exports.reportPtagPv=exports.reportPinLikeClick=exports.reportAd=exports.reportClick=exports.reportExposure=exports.getReportInfo=exports.initReportInfo=void 0;var f=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},m="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},x=require("../../common/js/base.js"),h=e(require("../../constants/ptag.js")),v=e(require("../../constants/meridian.js")),y=require("../stores/filter.store.js"),I=e(require("../../../../common/fe_report/usability.js")),k=require("../../../../common/cookie-v2/cookie.js"),w=require("../../../../common/fe_report/drasdk.js"),P=759,E=x.meridianReport.init();E.set({siteId:"JA2019_5112348",appid:x.app.appId||"",account:x.JD.cookie.get("pin")||"",openid:x.JD.cookie.get("wxapp_openid")||"",unionid:x.JD.cookie.get("unionid")||""});var b=[],j=[],C=[],S={};exports.initReportInfo=function(e){var t=e.keyword,r=void 0===t?"":t,o=e.sf,i=void 0===o?"":o,s=e.as,p=void 0===s?"":s,n=e.pvid,d=void 0===n?"":n,a=e.version,c=void 0===a?"":a,u=e.enkwd,_=void 0===u?"":u,g=e.mtest,l=void 0===g?"":g,f=e.upf,m=void 0===f?"":f,x=e.act,h=void 0===x?"":x,v=e.hcCid1s,y=void 0===v?"":v,I=e.hcCid2s,k=void 0===I?"":I,w=e.hcCid3s,P=void 0===w?"":w,E=e.rewrite,b=void 0===E?{}:E,j=e.requerySearch;S={keyword:r,sf:i,as:p,pvid:d,version:c,enkwd:_,mtest:l,upf:m,act:h,hcCid1s:y,hcCid2s:k,hcCid3s:P,rewrite:b,requerySearch:void 0===j?"":j}},exports.getReportInfo=function(){return S},exports.reportExposure=r,exports.reportClick=o,exports.reportAd=i,exports.reportPinLikeClick=p,exports.reportPtagPv=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments[1],r=arguments[2],o=arguments[3];x.ptagReport.addSearchPagePv("http://wq.jd.com/wxapp/pages/search/list/list",{kwd:encodeURIComponent(S.keyword),kwd_result:0==e?0:1,sf:S.sf||"",as:S.as||"",ss_hccid1s:S.hcCid1s,ss_hccid2s:S.hcCid2s,ss_hccid3s:S.hcCid3s,ss_mtest:S.mtest,ss_mtest_act:S.act,tfs_info:o,projectid:"",filt_type:t,sort_type:r})},exports.reportItemExposure=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,r=arguments[2],o=arguments[3],i=arguments[4],s=arguments[5],p=arguments[6],n=arguments[7],d=arguments[8],a=arguments[9],c=[],u=[],_=[],g=[],l=[],f=[],m=[],v=[];(e||[]).forEach(function(e,t){e.isAd?(u.push(e.wareid),_.push(e.wareid+"|"+(t+1)),l.push(e.wareid+",0,0,0,0,0,0,0,0"),g.push(e.flow_order)):"embedded"==e.type?v.push(e.wareid):(c.push(e.wareid),l.push(e.showlog_new+","+(e.wareInStock||"0")+",0,0"),e.isPingou&&f.push(e.wareid),e.isStore&&m.push(e.wareid))});var y=((S.hcCid3s||"").split(";")||[])[0]||"",I={sf:p.sf,ss_exp_type:1,search_kwd:encodeURIComponent(S.keyword),intenid:y,actid:p.as||0,exp_sku_list:c.join("_"),exp_sku_qtty:c.length,ad_sku_list:_.join(","),wids_info:l.length>0?l.join(";")+";":"",pg_sku_list:f.join(","),dj_sku_list:m.join(","),ifad:d.ifad,event_id:d.eventid,csid:d.csid||"",ss_page:t||1,user_psn_flag:S.upf||"",ss_act:S.act||"",ss_hccid1s:S.hcCid1s||"",ss_hccid2s:S.hcCid2s||"",ss_hccid3s:S.hcCid3s||"",ss_mtest:S.mtest||"",ss_mtest_act:S.act||"",tfs_info:a||"",filt_type:n.filt_type||"",sort_type:n.sort_type||"",expression_key:n.expression_key||""},k=null;if(u.length&&(k=Object.assign({},I,{ss_exp_type:2,exp_sku_list:u.join("_"),exp_sku_qtty:u.length,flow_order:g.join("_")})),r){var w=r.child_link||[];I.belt_adshop_skus=w.map(function(e){return e.sku_id}).join(",")}if(o&&o.length){var P=[];o.forEach(function(){((arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).tag_list||[]).forEach(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.taglog&&P.push(e.taglog)})}),I.exp_attr_cou="b_"+P.length,I.exp_attr_log=P.join("_")}i&&(I.exp_cate_log=i.map(function(e){return e.taglog}).join("|")),s&&(I.ss_recword="1",I.ss_reqsea=S.requerySearch),c.length&&x.ptagReport.addSearchPageExposure(I),u.length&&x.ptagReport.addSearchPageExposure(k),v.length&&x.ptagReport.addPtagExposure(h.EXPOSE_WENZHEN,{skuid:v})},exports.reportAdItemExposure=function(e,t,o){e&&(x.ptagReport.addPtag(h.EXPOSE_AD_ITEM,{csid:t}),i(e,{csid:t},{bizId:P,opId:28,draOpId:6}));try{var s=o.item;r("W_jdgwxcx_searchresult_productlistproductcards_adv_expo",{},{eparam:c(o),ext:{extension_id:s.extension_id_json},pageId:"W_jdgwxcx_searchresult"})}catch(e){console.log(e)}},exports.reportLiveItemExposure=function(){x.ptagReport.addPtag(h.EXPOSE_LIVE_ITEM)},exports.reportSupportItemExposure=function(e){var t=e.tags&&e.tags.price_bottom&&e.tags.price_bottom.some(function(e){return"自营"==e.name})?0:1;r("EXPOSE_SUPPORT_ITEM",{},{eparam:{floorid:e.ind,cid3:e.catid,source:t,skuid:e.wareid,keyWord:e.keyword}})},exports.reportItemClick=function(e){var t=e.item;if(t){if(t.isAd)i(t.click_url,{csid:t.csid},{bizId:P,opId:11,csid:t.csid||"",skuId:t.wareid||"",adPosId:t.adPosId||"",url:t.click_url||"",draOpId:7}),p({ad_type:3,skuid:t.wareid,page:t.page,index:t.ind,ext:{extension_id:t.extension_id}});else if(t.isSupport){var r=t.tags&&t.tags.price_bottom&&t.tags.price_bottom.some(function(e){return"自营"==e.name})?0:1;o("CLICK_SUPPORT_ITEM",{},{eparam:{floorid:t.ind,cid3:t.catid,source:r,skuid:t.wareid,keyWord:t.keyword}})}"5"==t.type&&o("Search_Unit_Result_Click",{},{eparam:{skuid:t.wareid},pageId:"W_jdgwxcx_searchresult_views"}),o("CLICK_ITEM",n(t),d(t));var s=c(e),a={};t.isAd&&t.extension_id_json&&(a.extension_id=t.extension_id_json),o("W_jdgwxcx_searchresult_ProductListProductCard",{},{eparam:s,pageId:"W_jdgwxcx_searchresult",ext:a})}},exports.reportShopClick=function(e){if(e){var t="";e.tags&&e.tags.price_bottom&&Array.isArray(e.tags.price_bottom)&&e.tags.price_bottom.length>0&&(t=e.tags.price_bottom[0]&&"小时购新人券"==e.tags.price_bottom[0].name?e.tags.price_bottom[0].price:e.tags.price_bottom[0].text),o("W_jdgwxcx_searchresult_ProductListStore",{},{eparam:{pvid:e.session_id,logid:a&&a(),csid:e.csid,page:e.page,skuList:e.wareid,keyword:e.keyword,hc_cid3:e.hcCid3s,is_o2o:"5"==e.store_type?"1":"0",shopid:e.shop_id||"",storeid:e.store_id||"",venderId:e.vender_id||"",store_type:e.store_type||"",time:e.store_agingtype_old||"",distance:e.gis_distance||"","floorid ":e.ind||"",saleInfo:t,mtest:e.Mtest||"",newUserCoupon:e.ncoupon&&e.ncoupon[0]&&"2"==e.ncoupon[0].t?"1":"0"},pageId:"W_jdgwxcx_searchresult"})}},exports.reportItemToAd=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",s=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"",p=arguments[6];if(e&&e.length&&o){var n=(e||[]).map(function(e){return{sku_id:e.wareid,spu_id:e.product_id,order:e.ind+"",source_sys:e.isAd?"1":"0"}}),d={device_id:"",pos_id:o||"",keyword:r,page:t+"",csid:s,session_id:i,uuid:x.JD.cookie.get("visitkey")||"",wechat_union_id:x.JD.cookie.get("unionid")||"",wechat_open_id:x.JD.cookie.get("wxapp_openid")||"",jda:x.JD.cookie.get("__jda")||"",value:{skus:n}};p&&(d.activity_id=""+p),x.request.post({url:"http://xlog.jd.com/v1/ael",data:d,header:{"Content-Type":"application/json"},channel:"http-direct",priority:"REPORT"}).then(function(){}).catch(function(){})}},exports.reportMeridianPv=function(e){var t=e.pageId,r=void 0===t?"":t,o=e.pparam,i=void 0===o?"":o,s=e.url,p=void 0===s?"":s,n=e.urlParam,d=void 0===n?"":n,a=e.loadtime,c=void 0===a?"":a;E.pv({url:p||"pages/search/list/list",urlParam:d,pageId:r,pname:"",pparam:i,title:"搜索",loadtime:c})},exports.getMeridian=function(){return E},exports.getItemClickMeridianParams=d,exports.collectExposureItem=function(e){var t=e.item;if(t&&!b.find(function(e){return e.wareid===t.wareid})){var r=c(e);if(b.push(r),j.push(r),j.length>=5){var o=j.slice(0,5);j=j.slice(5),u(o)}}},exports.reportItemExposureToMeridian=function(){j&&j.length&&(console.log("get product item exposure item param====>",j),r("EXOP_PFGIFT_MODE",{},{eparam:j,pageId:"W_jdgwxcx_searchresult"}),j=[])},exports.reportNewItemExposureToMeridian=function(e,t){r("NEW_EXOP_PFGIFT_MODE",{},{eparam:e.map(function(e){return c(f({item:e},t))}),pageId:"W_jdgwxcx_searchresult"})},exports.reportPfGiftExposure=function(e){r("EXPOSE_PFGIFT",{gift_type:e.t})},exports.collectExposureStoreItem=function(e,t){if(e&&t&&!C.find(function(e){return e.skuId===t.wareid})){var r=_(e,t);C.push(r)}},exports.reportStoreItemExposureToMeridian=function(){C&&C.length&&(r("W_jdgwxcx_NearbyLife_Search_ProdCardExpo",{},{eparam:C,pageId:"W_jdgwxcx_NearbyLife"}),C=[])},exports.getLogId=a,exports.observer=function(){var e=[];return{add:function(t,r,o,i){var s=(0,x.observe)(t,r,function(){l(o,i)});e.push(s)},clear:function(){e.forEach(function(e){e&&e.disconnect&&e.disconnect()}),e=[]}}},exports.reportsubPagesItemExposureToMeridian=function(e,t,o){e.exposureArr&&e.exposureArr.length&&(console.log("11  get product item exposure item param====>",e.exposureArr),r(o,{},{eparam:e.exposureArr,pageId:t}),e.exposureArr=[])};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/managers/report.manager.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/filter.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,r,t){return r in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}function r(e){if(Array.isArray(e)){for(var r=0,t=Array(e.length);r<e.length;r++)t[r]=e[r];return t}return Array.from(e)}function t(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",t=arguments[2];if(!r)return[];var i=[],n=void 0,a=void 0;if("yes"==t){n=new RegExp("\\[[(|]\\]"+e+",,([^[]*)","g");do{(a=n.exec(r))&&i.push(a[1])}while(a)}else n=new RegExp(e+",,([^;]*)"),(a=r.match(n))&&i.push(a[1]);return i}function i(){var e=[];return b.forEach(function(r){var t=P[r];if(t&&t.length){var i=t.reduce(function(e,t,i,n){return 1==n.length?r+",,"+t+";;":i==n.length-1?""+e+r+",,"+t+"[)]":""+e+r+",,"+t+"[|]"},"[(]");e.push(i)}}),e.join("[+]")}function n(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").indexOf("[|]")>-1}function a(e,r){var t=new RegExp(e+",([^;]*)"),i=r.match(t),n=i&&i[1]?i[1]:"",a=void 0,c=void 0,o=void 0;switch(e){case"expand_name":if(a={},n){var s=new RegExp("([^:@^]*)(?:::|@@)([^^;]*)","g"),u=void 0;do{(u=s.exec(n))&&(a[u[2]]=u[1].split("||"))}while(u)}return a;case"redisstore":case"delivertime":case"car_model_id":case"plus_promotion":return n;case"promotion_address":case"promotion_type":case"product_ext":case"productext2":return c=[],n&&n.split("||").forEach(function(e){var r=e.match(/b(\d+)v(\d+)/i);r&&c.push(r[1])}),c;case"ico":case"icon_ids":return c=[],n&&n.split("||").forEach(function(e){var r=e.match(/L(\d+)M(\d+)/i);r&&c.push(r[1])}),c;case"pingou_price":case"dredisprice":return n&&(o=n.match(/(?:L(\d+))?(?:M(\d+))?/i)),o?[o[2],o[1]]:[];case"bybt":return n&&(o=n.match(/M(\d+)/i)),o?o[1]:"";case"mycar":return n||"";default:return n&&(o=n.match(/L(\d+)M(\d+)/i)),o?o[1]:""}}function c(){var e=[];return S.forEach(function(t){var i=P[t];if(i){var n="",a=[];if("mycar"!=t){switch(t){case"expand_name":for(var c in i){var o=i[c];o&&o.length&&a.push(o.join("||")+"@@"+c)}n=a.length?a.join("^^"):"";break;case"redisstore":break;case"delivertime":case"car_model_id":case"plus_promotion":n=i||"";break;case"promotion_address":case"promotion_type":case"product_ext":case"productext2":n=i.length?i.map(function(e){return"b"+e+"v1"}).join("||"):"";break;case"ico":case"icon_ids":n=i.length?i.map(function(e){return"L"+e+"M"+e}).join("||"):"";break;case"pingou_price":case"dredisprice":n=(i=i.slice(0,2).map(function(e){return parseInt(e)}))[0]>=0&&i[1]>=0&&"L"+Math.max.apply(Math,r(i))+"M"+Math.min.apply(Math,r(i))||i[0]>=0&&"M"+i[0]||i[1]>=0&&"L"+i[1]||"";break;case"bybt":n=i?"M"+i:"";break;default:n=i?"L"+i+"M"+i:""}n&&e.push(t+","+n+";")}}}),e.join("")}function o(){return P.sort_type||""}function s(e){var r=e.split("/");e=r[0]||"";var t=r[1]||"",i=P[e]||"";return t?i[t]||"":i}function u(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments[1],t=arguments[2],i=e.split("/");e=i[0]||"";var n=void 0,a=P[e];switch(e){case"expand_name":if(!(n=i[1]||""))break;a[n]=a[n]||[],l(a[n],r,t);break;case"pingou_price":case"dredisprice":P[e]="uncheck"===t?[]:Array.isArray(r)?Object.assign([],r):[];break;default:Array.isArray(a)?Array.isArray(r)?r.forEach(function(e){return l(a,e,t)}):l(a,r,t):P[e]="uncheck"===t?"":r}}function l(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=arguments[1],t=arguments[2],i=e.indexOf(r);"check"===t?-1==i&&e.push(r):"uncheck"===t&&-1!=i&&e.splice(i,1)}function d(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.ObjExist_Statistic,t=e.ObjB_TextCollection,i=e.ObjCollection,n=e.Interval_Price,a=e.ObjExtAttrCollection,c=e.ObjB_OmsAttrCollection,o=e.Head,s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=s.activity,l=s.hasArt,d=s.yhyx,g={sort:p(),service:f(r,u,l,d),category:v(i),price:h(n),brand:m(t,(0,E.getProp)(o,"Query.QueryProcessor.ExpressionKey")),exp_color:_("exp_color",t),exp_size:_("exp_size",t),quick:null},x=["brand","exp_color","exp_size"],b=k(a);Object.keys(b).forEach(function(e){g[e]=b[e],x.push(e)}),x=x.filter(function(e){return g[e]&&g[e].list&&g[e].list.length}).sort(function(e,r){return g[e].order>g[r].order?1:-1});var S=y(c);return Object.keys(S).forEach(function(e){g[e]=S[e],x.push(e)}),g.orderView=x,console.log("%c-> ","color: #dd4a68",g),g}function p(){return{list:A.map(function(e,r){var t=Object.assign({},e);return t.id=r,t.checked=P.sort_type===t.value,t})}}function f(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]&&arguments[2];1==arguments[3]&&u("redisstore","1","check");var n=j.find(function(e){return"ico"===e.key||"icon_ids"===e.key})||{};t.value&&(t.col_filt_url||t.after_filt_url)&&(n.name=t.value||"活动",n.value=[t.value],n.view=t.col_filt_url?"banner":"quick",n.logo=(0,E.getImg)(-1!=n.view.indexOf("banner")?t.col_filt_url:t.after_filt_url),n.key="icon_ids");var a=r.Delivertime||[],c=e({"我的爱车":r.myCar&&r.myCar.show||!1,"百亿补贴":"1"==r.HasBYBTware,"211限时达":!!a.find(function(e){return"1"==e.type}),"京尊达":"1"==r.HasVIPware,"PLUS专享":"1"==r.HasPLUSware,"新品":"1"==r.HasFZXPware||-1!=(P.product_ext||[]).indexOf("26"),"艺术品":i||-1!=(P.productext2||[]).indexOf("5"),"拍拍二手":"1"==r.HasSecondware||"13765"==P.cid1},n.name,n.value&&n.value.length>0);return{list:j.filter(function(e){return void 0===c[e.name]||c[e.name]}).map(function(e,t){var i=Object.assign({},e);i.id=t;var n=i.key,a=i.value;if("mycar"===n){var c=(r||{}).myCar,o=c.show,s=c.status,u=c.list,l=c.filterText,d=c.floatText,p=c.managerUrl,f=c.addUrl,v=c.limitNum;if(i.extData=r.myCar||{},i.list=u,i.filterText=l||"",i.floatText=d||"",i.managerUrl=p||"",i.addUrl=f||"",i.limitNum=v||"",i.status=s,i.show=o,0!==s&&1!==s||(i.logo="https://img11.360buyimg.com/img/jfs/t1/72958/1/27669/3120/66ab341fF261a4013/3849e3a488826ee1.png",i.logoActive="https://img10.360buyimg.com/img/jfs/t1/231286/18/24213/3016/66ab33fdFc2f34228/5ab287f5024f191f.png"),2===s&&u.length>0){var h=u.filter(function(e){return e.selected})[0]||{};i.logo=(0,E.getImg)(h.logoUrl||""),i.logoActive=(0,E.getImg)(h.logoUrl||"")}}var m=P[n];if(Array.isArray(m))if(Array.isArray(a)){var _=m.filter(function(e){return-1!=a.indexOf(e)});i.checked=_.length===a.length}else i.checked=-1!=m.indexOf(a);else i.checked=m==a;return i})}}function v(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.cid2||[],t=e.catid||[],i={},n=[],a="";return r.forEach(function(e){var r={id:e.Classification,name:e.Name,value:e.Classification,key:e.Field,checked:e.Classification==P.cid2,children:[]};r.value&&r.name&&(r.checked&&(a=r.name),i[e.Classification]=r,n.push(r))}),t.forEach(function(e){var r={id:e.Classification,name:e.Name,value:e.Classification,key:e.Field,checked:e.Classification==P.catid,parent:e.FClassification};if(r.value&&r.name){r.checked&&(a=r.name);var t=i[e.FClassification];t&&t.children.push(r)}}),{list:n,current:a,associate:["cid1","cid2","catid"]}}function h(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=[],t=P.dredisprice.join("-"),i=0;i<e.length;i++){var n=e[i]||{},a=n.start,c=n.end,o=n.percent;if(a&&c&&o){var s=a+"-"+c,u=s===t;r.push({name:s,value:[a,c],key:"dredisprice",checked:u,id:i,percent:o})}}return{list:r,current:t,editable:!0}}function m(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",t=e.brand||{},i=parseInt(t.sortorder),n=(t.value||"").replace(/(\|=\|)$/,"").split("|=|"),a=(t.id||"").replace(/;$/,"").split(";"),c=(t.pinyin||"").replace(/;$/,"").split(";");if(r){var o=r.match(/brand,,([^;]*)/);if(o=o&&o[1]){var s=n.indexOf(o);-1!=s?(n=n.splice(s,1),a=a.splice(s,1),c=c.splice(s,1)):(n=[o],a=[""],c=["#"]),u("brand",o,"check")}}for(var l=[],d=[],p=[],f=0;f<n.length&&f<200;f++){var v=n[f],h=a[f],m=(c[f]||"").toUpperCase();if(v&&h&&m){var _=(P.brand||[]).indexOf(v)>-1;_&&p.push(v),d.push({name:v,value:v,key:"brand",checked:_,id:h,pinyin:m}),-1==l.indexOf(m)&&l.push(m)}}return l.sort(),{list:d,current:p,order:i,title:"品牌",type:"brand",alphabet:l}}function _(e){var r=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{})[e]||{},t=parseInt(r.sortorder),i={exp_color:"颜色",exp_size:"尺码"},n=[],a=[];return(r.value||"").replace(/;$/,"").split(";").forEach(function(r,t){if(r){var i=(P[e]||[]).indexOf(r)>-1;i&&a.push(r),n.push({name:r,value:r,key:e,checked:i,id:t})}}),{list:n,current:a,order:t,title:i[e],type:e}}function k(){var e={};return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).forEach(function(r){if(r&&r.expandsortid&&r.expandsortname){for(var t="expand_name/"+r.expandsortid,i=r.expandsortname,n=parseInt(r.sortorder),a=[],c=[],o=(r.valueid||"").replace(/;$/,"").split(";"),s=(r.valuename||"").replace(/;$/,"").split(";"),u=0;u<o.length;u++){var l=o[u],d=s[u];if(l&&d){var p=(P.expand_name[r.expandsortid]||[]).indexOf(l)>-1;p&&c.push(d),a.push({name:d,value:l,key:t,checked:p,id:l})}}e[t]={list:a,current:c,order:n,title:i,type:t}}}),e}function y(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r={},t={publishers:"出版社",package:"包装",dregion:"地区",media:"介质",packstate:"是否套装"};return Object.keys(t).forEach(function(i,n){var a=e[i];if((a=Array.isArray(a)?a:a&&a.value)&&a.length){var c=t[i],o=100+n,s=[],u=[];if("packstate"===i){s.push({name:"是",value:"1",key:"packnum",checked:1===parseInt(P.packnum),id:1},{name:"否",value:"0",key:"packnum",checked:0===parseInt(P.packnum),id:2});var l=s.find(function(e){return e.checked});u=l?l.name:""}else a.forEach(function(e,r){if(e){var t=(P[i]||[]).indexOf(e)>-1;t&&u.push(e),s.push({name:e,value:e,key:i,checked:t,id:r})}});r[i]={list:s,current:u,order:o,title:c,type:i}}}),r}function g(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).car_model_id,r=[];if(e){var t=M.find(function(e){return e&&"car_model_id"===e.key});t&&(t.value=e,t.checked=P.car_model_id==t.value,r.push(t))}return r=r.map(function(e,r){return e.id=r,e.type="quick",e}),{list:r}}function x(){var e=[],t={brand:"exbrand",exp_color:"excolor",exp_size:"exsize"};["brand","exp_color","exp_size"].forEach(function(r){var i=P[r];i&&i.length&&e.push(t[r]+"_"+i.join("||"))});var i=(P.dredisprice||[]).slice(0,2).map(function(e){return parseInt(e)});if(i&&i.length){var n=i[0]>=0&&i[1]>=0&&Math.min.apply(Math,r(i))||i[0]||0,a=i[0]>=0&&i[1]>=0&&Math.max.apply(Math,r(i))||i[1]||1e9;e.push("exprice_"+n+"-"+a)}var c=P.expand_name||{};for(var o in c){var s=c[o];c.hasOwnProperty(o)&&s&&s.length&&e.push(o+"_"+s.join("||"))}return e.join("@")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.genMeridianReportParams=exports.getFilterParams=exports.genSortType=exports.genFilterType=exports.isMultiSelect=exports.genExpressionKey=exports.getFilter=exports.store=exports.SORT_TYPE=void 0;var E=require("../../common/js/utils.js"),b=["brand","exp_color","exp_size","publishers","package","dregion","media"],S=["mycar","delivertime","redisstore","col_type","bybt","cod","ico","icon_ids","cid1","cid2","catid","virtual_categorys","product_ext","productext2","promotion_type","plus_promotion","promotion_address","pingou_price","dredisprice","expand_name","car_model_id","packnum"],O=exports.SORT_TYPE={COMPREHENSIVE:"",PRICE_ASC:"sort_dredisprice_asc",PRICE_DESC:"sort_dredisprice_desc",SALE_DESC:"sort_totalsales15_desc",SALE_3D_DESC:"sort_redissale_desc",COMMENT_DESC:"sort_commentcount_desc",GOOD_DESC:"sort_good_desc",WINSDATE_DESC:"sort_winsdate_desc",PINGOU_NUM_DESC:"sort_pingou_num_desc"},C={default:O.COMPREHENSIVE,sales:O.SALE_DESC,price_desc:O.PRICE_DESC,price_asc:O.PRICE_ASC,winsdate_desc:O.WINSDATE_DESC,commentcount_desc:O.COMMENT_DESC},w={"京东物流":{key:"col_type",value:"0"},"百亿补贴":{key:"bybt",value:"1"},"货到付款":{key:"cod",value:"1"},"促销商品":{key:"promotion_address",value:["2","7"]},"211限时达":{key:"delivertime",value:"1"},"新品":{key:"product_ext",value:"26"},"京尊达":{key:"product_ext",value:"3"},"京东国际":{key:"product_ext",value:"11"},"PLUS专享价":{key:"promotion_type",value:"4"},"PLUS专享":{key:"plus_promotion",value:"1"},"艺术品":{key:"productext2",value:"5"},"拼购商品":{key:"productext2",value:"12"}},P={},A=[{name:"综合",value:O.COMPREHENSIVE,key:"sort_type",checked:!1},{name:"最新上架",value:O.WINSDATE_DESC,key:"sort_type",checked:!1},{name:"价格最低",value:O.PRICE_ASC,key:"sort_type",checked:!1},{name:"价格最高",value:O.PRICE_DESC,key:"sort_type",checked:!1},{name:"评价最多",value:O.COMMENT_DESC,key:"sort_type",checked:!1},{name:"销量",value:O.SALE_DESC,key:"sort_type",checked:!1}],j=[{name:"我的爱车",value:"1",key:"mycar",checked:!1,view:"quick",order:0,type:"mycar"},{name:"百亿补贴",value:"1",key:"bybt",checked:!1,view:"quick",order:1,logo:"https://img12.360buyimg.com/img/s136x28_jfs/t1/167205/29/35904/2182/6422aa02F8c326ff8/d33a408391ae722c.png",logoActive:"https://img12.360buyimg.com/img/s136x28_jfs/t1/167924/18/30440/2964/6422aa03F6301e506/ac0bbaf90e1a9f22.png"},{name:"京东物流",value:"0",key:"col_type",checked:!1,view:"quick,panel",order:2},{name:"京尊达",value:"3",key:"product_ext",checked:!1,view:"fixed,panel"},{name:"有货优先",value:"1",key:"redisstore",checked:!1,view:"panel"},{name:"货到付款",value:"1",key:"cod",checked:!1,view:"fixed,panel"},{name:"211限时达",value:"1",key:"delivertime",checked:!1,view:"fixed,panel"},{name:"新品",value:"26",key:"product_ext",checked:!1,view:"quick,panel",order:3},{name:"京东国际",value:"11",key:"product_ext",checked:!1,view:"fixed,panel"},{name:"PLUS专享",value:"1",key:"plus_promotion",checked:!1,view:"fixed,panel"},{name:"促销商品",value:["2","7"],key:"promotion_address",checked:!1,view:"fixed,panel"},{name:"艺术品",value:"5",key:"productext2",checked:!1,view:"fixed,panel"},{name:"拍拍二手",value:"13765",key:"cid1",checked:!1,view:"quick,panel",order:5},{name:"活动",value:[],key:"ico",checked:!1,logo:"",view:"quick",order:1}],M=[{name:"匹配爱车",value:"",key:"car_model_id",checked:!1,order:2}],I={single:function(){function e(e,r,t,i){var n=r==e.id&&"check"===t;if(e.checked!=n&&(e.checked=n),r==e.id)return u(e.key,e.value,t),"check"===t&&{key:e.key,name:(i?i.name+"/":"")+e.name}}function r(e,r){return e&&e.name&&e.key?e:r}var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments[1],n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"check",a={name:"",key:""};(t.list||[]).forEach(function(t){a=r(e(t,i,n),a),t.children&&t.children.forEach(function(c){return a=r(e(c,i,n,t),a)})}),(t.associate||[]).filter(function(e){return e!=a.key}).forEach(function(e){return u(e,"","uncheck")}),t.current=a.name},multiple:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments[1],t=arguments[2],i=(e.list||[]).find(function(e){return r==e.id});if(i){i.checked="check"===t,u(i.key,i.value,t);var n=e.current||[],a=n.indexOf(i.name);i.checked?-1==a&&n.push(i.name):a>-1&&n.splice(a,1),e.current=n}},reset:function(){function e(e){var r=arguments.length>1&&void 0!==arguments[1]&&arguments[1];(e.checked||r)&&(e.checked=!1,u(e.key,e.value,"uncheck"))}var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";(r.list||[]).forEach(function(i,n){t&&-1==(i.view||"fixed,quick,panel").indexOf(t)||(e(i,r.editable&&0==n),i.children&&i.children.forEach(function(r){return e(r)}))}),(r.associate||[]).forEach(function(e){return u(e,"","uncheck")}),r.current=Array.isArray(r.current)?[]:""},edit:function(){function e(e,t){var i=r(e.value,t);return e.checked!=i&&(e.checked=i),i&&e.name}function r(e,r){return e.toString()===r.toString()}function t(e,r){return e||r}var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments[1],a=arguments[2],c=arguments[3],o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"single";u(n,a,"check");var s=i.list||[];if("single"===o)s.forEach(function(r){c=t(e(r,a),c),r.children&&r.children.forEach(function(r){return c=t(e(r,a),c)})}),(i.associate||[]).filter(function(e){return e!=n}).forEach(function(e){return u(e,"","uncheck")}),i.current=c;else{var l=s.find(function(e){return r(e.value,a)});l&&(l.checked=!0,c=l.name);var d=i.current||[];-1==d.indexOf(c)&&d.push(c),i.current=d}}},F=function(){var e=[],r={exist:function(){return!!e.length},save:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e.push(JSON.stringify({filter:r,panel:t}))},restore:function(){if(r.exist()){var t=JSON.parse(e[0]);return r.clear(),t}},pop:function(){if(r.exist())return JSON.parse(e.pop())},clear:function(){e=[]}};return r}(),D=function(){var e=null;return{pushState:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e=JSON.stringify({filter:r,panel:t})},popState:function(){var r=JSON.parse(e);return e=null,r}}}(),N=function(){function e(e){var i={},n=r.orderView||[];for(var a in r)if(r.hasOwnProperty(a)){var c=r[a]||{},o=c;c.list&&c.list.length&&(o=Object.assign({},c),-1==t.indexOf(a)&&a!==e&&(o.list=-1==n.indexOf(a)?[]:c.list.slice(0,24))),i[a]=o}return i}var r={},t=["sort","service","price"];return{init:function(t,i){return r=d(t,i),e()},update:function(t,i){switch(t){case"quick":r[t]=g(i);break;case"service":r[t]=f(i.ObjExist_Statistic,i.activity,i.hasArt,i.yhyx)}return e()},reset:function(t){return r=t,e()},partial:e,full:function(){return r||{}},prop:function(e){return r[e]||{}}}}();exports.store={state:{filterPanel:{}},actions:{_initFilter:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.yhyx,i=void 0===r?1:r,n=(e.mycar,e.sort_type),c=void 0===n?"":n,o=e.filt_type,s=void 0===o?"":o,l=e.expression_key,d=void 0===l?"":l,p=e.multi_select,f=void 0===p?"":p,v=e.service,h=void 0===v?"":v,m=e.brand,_=void 0===m?"":m,k=e.price,y=void 0===k?"":k,g=e.cid1,x=void 0===g?"":g,O=e.catid,A=void 0===O?"":O,j=e.sort,M=void 0===j?"":j;return P={},b.forEach(function(e){P[e]=t(e,d,f)}),S.forEach(function(e){P[e]=a(e,s)}),P.sort_type=c,E.ENV.isXcx&&((_=_.split(",").filter(function(e){return e})).forEach(function(e){return u("brand",e,"check")}),(h=h.split(",").filter(function(e){return e})).forEach(function(e){var r=w[e];r&&u(r.key,r.value,"check")}),(y=y.match(/L(\d+)M(\d+)/i))&&u("dredisprice",[y[2],y[1]]||[],"check"),(A=A.split("|")).length&&u("catid",A[0],"check"),x&&u("cid1",x,"check"),(M=C[M])&&u("sort_type",M,"check")),1==i&&u("redisstore","1","check"),console.log("%c-> ","color: #dd4a68",P),P},_initFilterPanel:function(e,r){N.init(e,r)},_renderFilterPanel:function(){var e=this;this.$setTimeout(function(){e.filterPanel=N.partial()},50)},_updateFilterPanel:function(e,r){this.filterPanel=N.update(e,r)},_partialFilterPanel:function(e){this.filterPanel=N.partial(e)},_hasServiceFilter:function(e){return!!(N.prop("service").list||[]).find(function(r){return r.name===e})},_getFilterItem:function(e,r){function t(e,r){return e.toString()===r.toString()}if(e){var i=null;return(N.prop(e).list||[]).find(function(e){if(t(e.value,r))return i=e,!0;if(e.children){var n=e.children.find(function(e){return t(e.value,r)});if(n)return i=n,!0}}),i}},_setFilter:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.cmd,t=e.type,i=e.id,n=e.key,a=e.value,c=e.name,o=e.view,s=N.full(),l=void 0;switch(r){case"confirm":return F.clear();case"cancel":case"snapshot-pop":if(!(l="cancel"===r?F.restore():F.pop()))return;return P=l.filter,void(this.filterPanel=N.reset(l.panel));case"snapshot-drop":return F.pop();case"snapshot-save":return F.save(P,s);default:F.exist()||F.save(P,s)}if(t){var d=t.split("/"),p=s[t];switch(d[0]){case"sort":case"category":case"packstate":case"price":"edit"===r?I.edit(p,n,a,c,"single"):I.single(p,i,r);break;case"service":case"brand":case"exp_color":case"exp_size":case"expand_name":case"publishers":case"package":case"dregion":case"media":case"quick":-1!=["check","uncheck"].indexOf(r)?I.multiple(p,i,r):"reset"===r?I.reset(p,o):"edit"===r&&I.edit(p,n,a,c,"multiple");break;case"all":if("reset"===r)for(var f in s)if(s.hasOwnProperty(f)){var v=s[f];v&&v.list&&I.reset(v,"service"===f?"panel":"")}break;default:"edit"===r&&n&&u(n,a)}this.filterPanel=N.partial(t)}},_saveFilterState:function(){D.pushState(P,N.full())},_restoreFilterState:function(){var e=D.popState();return!!e&&(P=e.filter,this.filterPanel=N.reset(e.panel),!0)}}};exports.getFilter=s,exports.genExpressionKey=i,exports.isMultiSelect=n,exports.genFilterType=c,exports.genSortType=o,exports.getFilterParams=function(){var e={};e.sort_type=o(),e.filt_type=c(),e.expression_key=i(),e.multi_select=n(e.expression_key)?"yes":"";var r=s("car_model_id");return r&&(e.car_model_id=r),e.ev=x(),e},exports.genMeridianReportParams=function(){var e=N.full(),r={sort:"排序",service:"服务",category:"分类",price:"价格"},t=[];return["sort","service","category","price"].concat(e.orderView||[]).forEach(function(i){var n=e[i]||{},a=(n.title||r[i])+"^"+i,c=void 0;c="sort"===i||"service"===i?(n.list||[]).filter(function(e){return e.checked}).map(function(e){return e.name}):Array.isArray(n.current)?n.current:[n.current+""],t.push(a+":"+(c.join("|")||-1))}),t.join("#")};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/filter.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/header.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.store=void 0,exports.initHeader=function(e,t){e?(c=s,o=t?a+r:a):c=i};var e=require("../../common/js/utils.js"),t=require("../managers/report.manager.js"),r=44,a=38,s=a+44,i=r+s,c=i,o=a,h=0,n=0;exports.store={state:{header:{fixed:!1,prelude:!0,height:i,style:""},extraTabs:[],activeExtraTab:""},actions:{_calcHeader:function(){var t=this;if(e.ENV.isXcx){var r=this.createSelectorQuery();r.select("#search-header").boundingClientRect(function(e){e=e||{},t.header.height=e.height||c}),r.exec()}else{var a=document.querySelector("#search-header").getBoundingClientRect();this.header.height=a.height||c}},_scrollHeader:function(e){var t=this.header;if(h>e)e>t.height-c+2?2!=n&&(t.style="transition: transform .3s ease;",n=2):3!=n&&(t.fixed=!1,t.prelude=!0,t.style="",n=3);else if(e>t.height-44&&1!=n){t.fixed=!0,t.prelude=!1;var r=this.openSilverHair?"":"transform: translateZ(0) translateY(-"+o+"px);";t.style=r+(2==n?" transition: transform .3s ease;":""),n=1}h=e},_initExtraTabs:function(e){var r=e.hourReachTab,a=[];void 0!==r&&r&&(a.push({type:"hour-reach",text:"",checked:!1,className:"hour-reach"}),(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListXSDTabexpo",{},{eparam:{SubPage:"ProductList",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"}),(0,t.reportExposure)("EXPOSE_HOURREACH_TAB")),this.extraTabs=a},_toggleExtraTab:function(e){var r=e.cmd,a=void 0===r?"check":r,s=e.type,i="";switch(this.extraTabs.forEach(function(e){e.checked=e.type===s&&"check"===a,e.checked&&(i=e.type)}),this.activeExtraTab=i,i){case"hour-reach":(0,t.reportClick)("CLICK_HOURREACH_TAB")}},_resetExtraTab:function(){this.activeExtraTab=""}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/header.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/hour_reach.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var s=(0,i.getLocationSync)();return(e||[]).map(function(e,n){if(e){var c=e.NearbyStoreInfo||{};c.isFendan=0!=(65536&e.sku_mark),c.isYiyao=-1!=["9192","13314"].indexOf(""+e.cid1),c.isYaojisong=-1!=["4","9"].indexOf(c.store_type),c.isNewYaojisong=-1!=p.DRUG_DELIVERY.indexOf(c.daojia_store_type),c.isPreCang=c.store_type==p.STORE_PRE_HOUSE,c.store_logo_url=c.store_logo_url?"https://img12.360buyimg.com/"+c.store_logo_url:"";var d=(0,u.getProp)(c,"store_agingres.agingtype")||"";c.store_agingtype=d>0&&d<240?d+"分钟达":"";var m=a(c.gis_distance);c.distance=m?"距您"+m:"",c.store_timeliness=r(c.store_timeliness),c.tags=o(c);var l=(c.shop_item_cate_cd||"").split(" ")[0]||"",g=(c.sku_info||[])[0]||{},f="",h="",_=(0,i.getLocationSync)(),v=_.latitude,b=_.longitude;return c.isFendan&&!c.isPreCang&&(h="https://md-mobile.jd.com/store/storeinfoview2?storeId="+c.store_id+"&venderId="+c.vender_id+"&lat="+s.latitude+"&lng="+s.longitude+"&skuId="+(g.wareid||"")+"&tssp="+(g.tssp||"")+"&fdms="+(g.fdms||0)+"&skumark="+(g.sku_mark||"")),(c.isYaojisong||c.isNewYaojisong)&&(f="toMiniProgram",h="https://diansong.jkcsjd.com/store/"+c.store_id+"?venderid="+c.vender_id+"&skuid="+(g.wareid||"")+"&shopcategoryid="+l+"lng="+b+"&lat="+v+"&source=wq"),c.jumpMethod=f,c.url=h,c.sku_info=(c.sku_info||[]).filter(function(e){return e.imageurl&&e.warename&&e.store_price}).map(function(e){return{wareid:e.wareid,warename:e.warename,imageurl:(0,u.getImg)(e.imageurl),price:{type:"store",_value:parseFloat(e.store_price),value:t(e.store_price)},store_price_l:parseFloat(e.store_price_l)>parseFloat(e.store_price)?e.store_price_l:"",tssp:e.tssp||"",fdms:e.fdms||"",sku_mark:e.sku_mark||"",jumpMethod:c.isYaojisong||c.isNewYaojisong?"toMiniProgram":c.isFendan&&!c.isPreCang?"gotoItem":""}}),c}}).filter(function(e){return e&&e.store_id&&e.sku_info&&e.sku_info.length})}function t(e){if(!(e&&parseFloat(e)>0))return[];var t=e.toString().split(".").filter(function(e){return e}),a=parseInt(t[0]);return a>=1e4?t[1]="":a>0&&(t[1]=((t[1]||"")+"00").slice(0,2)),t}function a(e){var t="";return(e=parseFloat(e))>0&&e<1e3?t=parseInt(e)+"米":e>=1e3&&e<=5e3?t=(e/1e3).toFixed(1)+"千米":e>5e3&&(t="大于5千米"),t}function r(e){var t="";switch(parseInt(e)){case 0:t="30分钟达";break;case 1:t="1小时达";break;case 2:t="2小时达";break;case 3:t="3小时达";break;case 4:t="4小时达";break;case 5:t="5小时达";break;case 100:t="当日达";break;case 200:t="次日达";break;case 300:t="隔日达"}return t}function o(e){var t={title_bottom:[],bottom:[]},a=e.store_agingres||{};if(a.etime&&a.stime){var r=Date.parse(a.fd_date.replace(/-/g,"/")),o=(0,u.formatDate)(r,"yyyy-MM-dd"),s=Date.now(),i=(0,u.formatDate)(s,"yyyy-MM-dd"),n=(0,u.formatDate)(s+864e5,"yyyy-MM-dd"),c=Date.parse((i+" "+a.etime).replace(/-/g,"/")),d=Date.parse((i+" "+a.stime).replace(/-/g,"/"));if(r&&d&&c&&(s>c||s<d)){var m="";m+=o===i?"今天":o===n?"明天":(0,u.formatDate)(r,"MM-dd")+" ",m+=(a.batch||"").split("-")[0]||"",m+="开始配送",t.title_bottom.push({name:"门店预约配送",type:"delivery",text:m})}}e.isPreCang&&t.bottom.push({name:"自营",type:"image",image:"//img12.360buyimg.com/img/s51x28_jfs/t1/143350/34/8653/1458/5f6428bcEe195b725/cb06e55bffb17531.png",width:22}),e.isPreCang&&t.bottom.push({name:"小时达",type:"image",image:"https://img11.360buyimg.com/img/jfs/t1/190452/37/35541/1232/64c094faF63da50f0/edeae14ec796ed49.png",width:38}),1==e.store_ddelivery&&t.bottom.push({name:"达达快递",type:"image",image:"//img12.360buyimg.com/img/s80x24_jfs/t1/131754/29/18862/2117/5fcf6befEb2efb5c4/c0ac0296e41927bc.png",width:40}),(e.store_pfdts||[]).slice(0,2).forEach(function(e,a){if(e&&e.t){var r="";switch(e.t){case"1":r="每满"+e.m+"减"+e.j;break;case"2":case"25":r="满"+e.m+"减"+e.j;break;case"3":case"26":r=e.m+"免"+e.j;break;case"4":r=e.m+"元"+e.j+"件";break;case"5":case"27":r=e.m+"件"+e.j+"折"}r&&t.bottom.push({name:"满减详细"+a,type:"text",text:r})}}),(e.store_coupon||[]).slice(0,2).forEach(function(e,a){if(e){var r=e.t,o=e.j,s=e.m,i=e.d,n=(0,u.convertToPriceFormat)(o)||o,c=(0,u.convertToPriceFormat)(s)||s;if(0==r)o>0&&t.bottom.push({name:"券促销"+a,type:"text",text:n+"元京券",class:"coupon"});else if(1==r)s>0&&o>0&&t.bottom.push({name:"券促销"+a,type:"text",text:"领券满"+c+"减"+n,class:"coupon"});else if(2==r)0==s&&o>0&&t.bottom.push({name:"运费券"+a,type:"text",text:"立减"+n,class:"coupon-freight"});else if(3==r){var d=i&&i.info||[];if(1==d.length){var m=d[0],p=((10*m.discount).toFixed(1)+"").replace(/\.0$/,""),l=(0,u.convertToPriceFormat)(m.quota)||m.quota;t.bottom.push({name:"券促销"+a,type:"text",text:"领券满"+l+"享"+p+"折",class:"coupon"})}else if(d.length>1){var g=d.map(function(e){return((10*e.discount).toFixed(1)+"").replace(/\.0$/,"")});g=g.sort(function(e,t){return e-t}).slice(0,3),t.bottom.push({name:"券促销"+a,type:"text",text:"领券"+g.join("/")+"折",class:"coupon"})}}else 4==r&&s>0&&o>0&&t.bottom.push({name:"券促销"+a,type:"text",text:"领券每满"+c+"减"+n,class:"coupon"})}});var p=e.store_freight||{};return e.isFendan&&(0==p.t?p.m>0&&t.bottom.push({name:"运费促销",type:"text",text:"满"+p.m+"免运费"}):1==p.t&&p.m>0&&p.j>0&&t.bottom.push({name:"运费促销",type:"text",text:"满"+p.m+"减"+p.j+"元运费"})),t}function s(e){var t=0,a=(e||[]).map(function(e){var a=(e.sku_info||[]).map(function(e){return e.wareid});return t+=a.length,e.store_id+"|"+e.vender_id+":"+a.join(",")});(0,d.reportExposure)("EXPOSE_HOURREACH_STORE",{store_list:a.join("_"),sku_count:t})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.store=void 0;var i=require("../../address/api"),n=require("../../../../common/userinfo_wqvue"),c=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../../model/search-index.js")),u=require("../../common/js/utils.js"),d=require("../managers/report.manager.js"),m=require("../../common/js/base.js"),p=require("../../constants/constant.js");exports.store={state:{hourReach:{list:[],page:1,pageSize:10,pageCount:1,loading:!1,loaded:!1,address:{visible:!1,longitude:"",latitude:"",addressId:"",addressName:"",areaId:"",areaName:"",name:"",token:p.ADDRESS_TOEKN}}},actions:{_getStores:function(t,a){var r=this;if(!this.hourReach.loading){var o=(0,i.getLocationSync)(),n={key:t,pagesize:this.hourReach.pageSize,page:a||1,jddjtab:1,longitude:o.longitude,latitude:o.latitude};return 1==n.page&&(this.hourReach.list=[]),this.hourReach.loading=!0,c.doSearch(n).then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(0!=t.retcode)return Promise.reject();r.hourReach.loading=!1,r.hourReach.loaded=!0,r.hourReach.page=n.page;var a=(t.data||{}).searchm||{};if(!n.page||1==n.page){var o=((0,u.getProp)(a,"Head.Summary")||{}).Page||{};r.hourReach.pageCount=parseInt(o.PageCount)||1}var i=e(a.Paragraph||[]);r.hourReach.list=r.hourReach.list.concat(i),s(i),(0,d.reportStoreItemExposureToMeridian)();var c=function e(){e.exec||(e.exec=!0,m.event.emit("store-rendered",r.hourReach.list))};r.$nextTick(c),r.$setTimeout(c,500)}).catch(function(e){r.hourReach.loading=!1,console.log(e)})}},_resetStores:function(){this.hourReach.list=[]},_initHourReachAddress:function(){var e=(0,i.getLocationSync)();this._setHourReachAddress(e)},_setHourReachAddress:function(e){(0,i.setLocation)(e),Object.assign(this.hourReach.address,{longitude:e.longitude,latitude:e.latitude,addressId:e.addressId,addressName:e.addressName,areaId:e.areaId,areaName:e.areaName,name:e.addressName||(e.areaName||"").split("_").slice(0,4).filter(function(e){return e}).join("-")||""})},_isHourReachAddressChanged:function(){var e=(0,n.getAddress)(),t=this.hourReach.address;return e.longitude!=t.longitude||e.latitude!=t.latitude||e.addressId!=t.addressId||e.areaId!=t.areaId}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/hour_reach.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/interlude.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(Array.isArray(e)){for(var r=0,t=Array(e.length);r<e.length;r++)t[r]=e[r];return t}return Array.from(e)}function r(){var e={},r=0;return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).forEach(function(t){if(1==t.floor_type||4==t.floor_type){var i=1==t.floor_type,n=i?4:3,o=i?8:6,a=Array.isArray(t.tag_list)?t.tag_list.length:0;if(!(a<n)){t.tag_list=t.tag_list.slice(0,a<o&&a>=n?n:o);var l=parseInt(t.floor_position);t.iType="tags",t.order=l,t.index=r,e[l]=(e[l]||[]).concat(t),r+=1}}}),a.default.resolve(e)}function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r={};return e.adPicUrl&&e.toUrl&&(e.iType="banner",e.order=10,e.adPicUrl=e.adPicUrl.replace(/^https?:/,""),r[10]=(r[10]||[]).concat(e)),a.default.resolve(r)}function i(e){if(!e||!e.shop_name||!e.child_link||e.child_link.length<3)return a.default.resolve();if(e.child_link=e.child_link.filter(function(e){return e.image_url&&e.sku_price}).map(function(e){return e.image_url=(0,l.getImg)(e.image_url,230,230),e}).slice(0,3),e.child_link.length<3)return a.default.resolve();var r={};return e.iType="adshop",e.order=20,r[20]=(r[20]||[]).concat(e),a.default.resolve(r)}function n(e){var r={};if(e&&e.products&&e.products.length>0){var t=e.products.map(function(e){return{skuId:e.skuId,pPrice:e.pPrice.indexOf(".")>-1?e.pPrice.substr(0,e.pPrice.indexOf(".")):e.pPrice,image:e.image,dPrice:e.pPrice.indexOf(".")>-1?e.pPrice.substr(e.pPrice.indexOf(".")):".00"}}),i=parseInt(e.floorNum),n={iType:e.iType,index:0,order:i,title:e.floorName,subTitle:e.floorSmallName,products:t,h5JumpUrl:e.link,tagName:e.tagName,backgroundImage:e.backgroundImg};return r[i]=(r[i]||[]).concat(n),a.default.resolve(r)}if(e&&e.categoryId&&e.floorNum&&"supplyNew"==e.iType){var o=parseInt(e.floorNum),l={iType:e.iType,index:0,order:o,categoryId:e.categoryId,littleHornData:{pageKey:"search_list2",isHideLittleHorn:!1,floatingZIndex:9,marketType:"6",categoryId:e.categoryId,goodsBannerMargin:2==e.listMode?"2rpx 0rpx 2rpx 6rpx":"10rpx 20rpx"}};return r[o]=(r[o]||[]).concat(l),a.default.resolve(r)}return a.default.resolve()}function o(e){for(var r=arguments.length,t=Array(r>1?r-1:0),i=1;i<r;i++)t[i-1]=arguments[i];return t.forEach(function(r){if(r)for(var t in r)r.hasOwnProperty(t)&&r[t]&&(e[t]=(e[t]||[]).concat(r[t]))}),e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.store=void 0;var a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/promise.min")),l=require("../../common/js/utils.js");exports.store={state:{interlude:{}},actions:{_initInterlude:function(){var i=this,l=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},u=l.supplies,d=void 0===u?{}:u,c=l.tags,s=void 0===c?[]:c,p=l.banner,f=void 0===p?{}:p;this.interlude={},a.default.all([n(d),r(s),t(f)]).then(function(r){i.interlude=o.apply(void 0,[{},i.interlude].concat(e(r)))})},_updateInterlude:function(r){var t=this,n=r.adshop,l=void 0===n?{}:n;a.default.all([i(l)]).then(function(r){r.find(function(e){return e&&Object.keys(e).length})&&(t.interlude=o.apply(void 0,[{},t.interlude].concat(e(r))))})},_updateLittleHorn:function(e){var r=this;Object.keys(this.interlude).map(function(t){var i=r.interlude[t];i&&i.length>0&&"supplyNew"==i[0].iType&&i[0].littleHornData&&(i[0].listMode=e,i[0].littleHornData.goodsBannerMargin&&(i[0].littleHornData.goodsBannerMargin=2==e?"2rpx 0rpx 2rpx 6rpx":"10rpx 20rpx")),r.interlude[t]=i})}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/interlude.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/prelude.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e.forEach(function(e){e.PicTagItems=e.PicTagItems.map(function(e){return e.image=(0,f.getImg)(e.imgurl,130,130),e})}),e.length&&{type:"category",data:e}}function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.name&&e.toUrl&&e.adPicUrl)return e.adPicUrl=(0,f.getImg)(e.adPicUrl,60,60),e.toUrl=e.toUrl.replace("{#keyword#}",e.keyword?encodeURIComponent(e.keyword):""),{type:"portal",data:e}}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.id&&e.name&&e.photo&&e.brief)return{type:"writer",data:e}}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.venderId&&e.name)return{type:"shop_plain",data:[{venderId:e.venderId,name:e.name,desc:e.inShort,logo:(0,f.getImg)(e.shopLogoUrl,420,170),isSquareLogo:!1}]}}function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.shop_list,r=void 0===t?[]:t,n=e.vender_id,o=void 0===n?0:n,i=e.isCarousel,a=void 0===i||i,p=r.map(function(e){return e.vender_id});return(p=p.length&&p||0!=o&&[o])?c.default.all([(0,g.getShopByVenderId)(p),(0,g.getShopIsShieldZY)(p)]).then(function(e){var t=l(e,2),r=t[0],n=void 0===r?[]:r,o=t[1],i=void 0===o?{}:o,p=[];if(n.forEach(function(e){if(0!=e.shopId){var t=e.shopInfo;if(t.shopName&&t.venderId){(-1!=t.fPicUrl.indexOf("/cube_template/template2/img/")||-1!=t.fPicUrl.indexOf("//img11.360buyimg.com/jshopm/jfs/t1198/177/246925151/74805/ab73d78b/550ffd76Nf0a0bb07.png"))&&(t.fPicUrl="");var r=!(0!=e.isDefaultSquareLogo||!e.squareLogo),n=1==t.isZy,o=parseInt(t.shopFansNum,10);o=o?(o>=1e4?(o/1e4).toFixed(1)+"万":o)+"人关注":"暂无人关注";var a=[],s=i[t.venderId]||"N";n&&"1000353065"!=t.venderId&&"N"==s&&a.push({name:"自营",type:"image",image:"//img12.360buyimg.com/img/s51x28_jfs/t1/143350/34/8653/1458/5f6428bcEe195b725/cb06e55bffb17531.png",width:21.85});var d=[];if(!n)if(1==e.commonGoodShopCode)d.push({name:"京东好店",type:"image",width:48,image:"https://img12.360buyimg.com/img/s100x32_jfs/t1/204818/15/27511/3439/633554c8Eba30486f/99bf200e4df64281.png"});else if(1002==e.categoryGoodShopCode)d.push({name:"YOHOME",type:"image",width:48,image:"https://img11.360buyimg.com/jdphoto/s112x28_jfs/t15673/79/1640911352/5197/3171e6ff/5a5c7076N82df55a4.png"});else if(e.scoreRankRateGrade){var u=parseInt(100*e.scoreRankRateGrade);if(-1!=[250,300,350,400,450,490].indexOf(u)){for(var l=[],c=0;c<5;c++)l.push(u>=100&&100||(90==u||50==u)&&u||0),u-=100;d.push({name:"星级",type:"stars",stars:l})}}p.push({venderId:t.venderId,name:t.shopName,desc:"",tags:a,logo:(0,f.getImg)(r?e.squareLogo:e.rectLogo),isSquareLogo:r,isZy:n,banner:(0,f.getImg)(t.fPicUrl),fans:o,brief:t.brief,evaluate:d,moreTags:[]})}}}),p.length){var s=p.filter(function(e){return e.banner});return p=a?s.length?s:p.slice(0,1):s.length?s.slice(0,1):p.slice(0,1),(0,h.reportExposure)("EXPOSE_TOP_LOOP_SHOP",{scroll:p.length,venderid:p.map(function(e){return e.venderId}).join(",")}),{type:"shop_loop",data:p}}}).catch(function(){return{type:"shop_loop",data:[]}}):c.default.resolve()}function i(e){if(e&&!/^\s*$/.test(e.shop_name)){var t=void 0;switch(parseInt(e.style_type,10)){case 1:case 2:t=a(e)}if(t){var r=parseInt(t.follow_count,10)||0;t.inShort=0===r?"":r>=1e4?(r/1e4).toFixed(1)+"万人关注":r+"人关注",t.toShopLink=e.toShopLink||"";var n=[];return 1==t.vender_type&&"1000353065"!=t.vender_id&&n.push({name:"自营",type:"image",image:"//img12.360buyimg.com/img/s51x28_jfs/t1/143350/34/8653/1458/5f6428bcEe195b725/cb06e55bffb17531.png",width:21.85}),1==t.has_newware&&n.push({name:"上新",type:"text",text:"上新"}),1==t.has_promotion&&n.push({name:"满减",type:"text",text:"满减"}),1==t.has_coupon&&n.push({name:"优惠券",type:"text",text:"优惠券"}),t.tags=n,{type:"shop_ad",data:t}}}}function a(e){if(-1!=[1,2].indexOf(parseInt(e.style_type))&&e.image_url){e.image_url=(0,f.getImg)(e.image_url,710,334);var t=1;if(1==e.style_type&&e.child_link){if(e.child_link=e.child_link.filter(function(t){return 2==t.link_type&&t.anchor_text&&(t.link_url="//shop.m.jd.com/shop/search?searchType=4&keyword="+encodeURIComponent(t.anchor_text)+"&shopId="+e.shop_id+"&venderId="+e.vender_id),t.anchor_text&&t.link_url&&t.click_url}).slice(0,4),e.child_link.length<4)return;t=2}return(0,h.reportExposure)("EXPOSE_TOP_AD_SHOP_JINGXUAN",{stype:t}),(0,h.reportAd)(e.exposal_url,{},{bizId:759,opId:38,draOpId:8}),e}}function p(e){if(e&&e.adPicUrl&&e.toUrl)return{type:"banner_jingang",data:{type:"banner_jingang",image:e.adPicUrl,url:e.toUrl}}}function s(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=[];return _.forEach(function(r){var n=e.find(function(e){return e&&e.type==r.type});n&&(n.coexist=r.coexist||[],n.order=r.order,t.push(n))}),t}function d(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];if(!t||!t.length)return!0;var r=t[0],n=_.find(function(t){return t.type==e});return n.order<=r.order||-1!=(r.coexist||[]).indexOf(n.type)}function u(e){if(!Array.isArray(e)||!e.length)return[];var t=e.shift(),r=e.filter(function(e){return-1!=(t.coexist||[]).indexOf(e.type)}).slice(0,1);return[t].concat(r)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.store=void 0;var l=function(){function e(e,t){var r=[],n=!0,o=!1,i=void 0;try{for(var a,p=e[Symbol.iterator]();!(n=(a=p.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&p.return&&p.return()}finally{if(o)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),c=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/promise.min")),f=require("../../common/js/utils.js"),h=require("../managers/report.manager.js"),g=require("../../model/search-index.js"),_=[{type:"shop_ad"},{type:"shop_loop"},{type:"writer"},{type:"category",coexist:["shop_plain","portal","banner_jingang","banner_188"]},{type:"shop_plain",coexist:["portal","banner_jingang"]},{type:"portal"},{type:"banner_jingang"}].map(function(e,t){return e.coexist=e.coexist||[],e.order=t,e});exports.store={state:{prelude1:{},prelude2:{}},actions:{_initPrelude:function(a){var l=this,f=a.shop_ad,g=void 0===f?{}:f,_=a.shop_loop,m=void 0===_?{}:_,y=a.shop_plain,v=void 0===y?{}:y,x=a.writer,b=void 0===x?{}:x,I=a.categoryNew,P=void 0===I?[]:I,O=a.portal,j=void 0===O?{}:O,E=a.banner_jingang,w=void 0===E?{}:E,S={};[e(P)].forEach(function(e){e&&e.type&&e.data&&(S[e.type]=e.data,S.categoryType=P.length?"cateGoryNew":"")}),this.prelude2=S;var k=s([i(g),r(b),n(v),t(j),p(w)]);return c.default.all([d("shop_loop",k)?o(m):c.default.resolve()]).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=[],r={};return u(k=s(k.concat(e))).forEach(function(e){if(e&&e.type&&e.data){if(r[e.type]=e.data,"writer"===e.type)(0,h.reportExposure)("EXPOSE_TOP_WRITER");else if("portal"==e.type)(0,h.reportExposure)("EXPOSE_TOP_PORTAL");else if("shop_ad"==e.type){var n=e.data,o=n.extension_id_json&&JSON.parse(n.extension_id_json).uniqid||{};try{(0,h.reportExposure)("W_jdgwxcx_searchresult_ProductListTopShopCardexpo",{},{eparam:{SubPage:"ProductList",shop_type:n.tags&&n.tags.some(function(e){return"自营"==e.name})?0:1,type:!n.style_type||1!=n.style_type&&2!=n.style_type?0:1,keyWord:l.keyword,shopid:n.shop_id,shop_name:n.shop_name,sid:o&&JSON.parse(o).sid||""},ext:{extension_id:n.extension_id_json},pageId:"W_jdgwxcx_searchresult"})}catch(e){console.error(e)}}t.push(e.type)}}),l.prelude1=r,t.length&&(0,h.reportExposure)("EXPOSE_TOP",{},{eparam:l.keyword+"-"+t.join("#")}),{prelude1:l.prelude1,prelude2:l.prelude2}})},_resetPrelude:function(){this.prelude1={},this.prelude2={}}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/prelude.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/pseudo_item.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return(e||[]).filter(function(e){return e.skuInfoList&&e.skuInfoList.length>=3&&e.h5JumpUrl}).map(function(e,t){var n=(e.skuInfoList||[]).map(function(e){return{img:decodeURIComponent(e.img),name:e.name,buyedStr:e.buyedStr}}).slice(0,3);return{iType:"rank",index:t,order:parseInt(e.pos),title:e.title,skus:n,rankId:e.rankId,h5JumpUrl:e.h5JumpUrl}})}Object.defineProperty(exports,"__esModule",{value:!0});exports.store={state:{pseudoItem:[]},actions:{_initPseudoItem:function(t){var n=t.rank,r=e(void 0===n?[]:n)||[];this.pseudoItem=[].concat(r)}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/pseudo_item.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/search.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(Array.isArray(e)){for(var t=0,i=Array(e.length);t<e.length;t++)i[t]=e[t];return i}return Array.from(e)}function t(e,t){var i={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(i[a]=e[a]);return i}function i(){var e="",t=(0,J.getFilter)("brand")||[];return le.ExpressionKey&&0==t.length&&(e=31),e}function a(e,t){var i=e.data||{},a=(0,q.getProp)(i,"rewrite.hasSkuTop"),r=(0,q.getProp)(i,"searchm.Head.Summary")||{},o=(0,q.getProp)(i,"searchm.Paragraph")||[];if(o.length>0&&1==a){var s=o[0];s.wareid==t&&(s.isFsku=!0),0==(0,q.getProp)(r,"Page.PageSize")&&(r.Page={PageCount:"1",PageIndex:"1",PageSize:"10"}),r.OrgSkuCount=parseInt(r.OrgSkuCount,10)+1,r.ResultCount=parseInt(r.ResultCount,10)+1}return e}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(arguments[1])return(0,X.reportExposure)("EXPOSE_NORESULT_FALLBACK"),{type:"fallback"};var t={type:"",key:"",others:[]},i=(0,X.getReportInfo)(),a=e.QueryProcessor||{},r=a.ExpandQueryStatus,o=a.ExpandQuery;"replace"==r?(t.type="replace",t.key=o,(0,X.reportExposure)("EXPOSE_NORESULT_AUTOFIX",{eq_type:1,eq_key:i.keyword,eq_tar:t.key})):"suggest"==r?(t.type="suggest",t.key=o,(0,X.reportExposure)("EXPOSE_NORESULT_AUTOFIX",{eq_type:2,eq_key:i.keyword,eq_tar:t.key})):"hidden"==r&&1==a.ShowHiddenInfo&&(t.type="hidden",t.key=o);var s=e.WordSearchInfo||{};if("true"==e.isWordSearch&&s.showWordOne){t.type="recommend",t.key=s.showWordOne;var n=(s.showWordOther||"").split(";").filter(function(e){return e});if(n.length){var c=n.indexOf(t.key);-1!=c&&n.splice(c,1),t.others=n,(0,X.reportExposure)("EXPOSE_NORESULT_RECOMMAND",{ss_reqsea:e.requerySearch||"",ss_key:i.keyword,ss_onkey:t.key,ss_otherkey:t.others.join(";")})}}return t}function o(e){var t=[];return(e||[]).forEach(function(e){var i=0!=(4096&e.flags3),a=0!=(65536&e.sku_mark),r=-1!=["9192","13314"].indexOf(""+e.cid1),o=-1!=["4","9"].indexOf(e.store_type),c=e.yao_ji_song_sku_flag,p=e.store_price||"",d=e.store_type==$.STORE_PRE_HOUSE;if(e.isBuyDoublePay=e.mgsbp&&e.mgsbp.type&&2==e.mgsbp.type,(i||a||d&&e.v_venderid)&&e.store_id&&p){var m=e.store_agingres||{},u=m.agingtype||"";m&&m.etime&&m.stime&&(m.fd_date=Date.parse(m.fd_date.replace(/-/g,"/")),m.fdDateStr=(0,q.formatDate)(m.fd_date,"yyyy-MM-dd"),m.now=Date.now(),m.todayStr=(0,q.formatDate)(m.now,"yyyy-MM-dd"),m.tomorrowStr=(0,q.formatDate)(m.now+864e5,"yyyy-MM-dd"),m.etime=Date.parse((m.todayStr+" "+m.etime).replace(/-/g,"/")),m.stime=Date.parse((m.todayStr+" "+m.stime).replace(/-/g,"/"))),t.push(Object.assign({},{isStore:!0,isFendan:a,isYiyao:r,isPreCang:d,isYaojisong:o,isNewYaojisong:c,Content:{imageurl:e.Content.imageurl,long_image_url:e.Content.long_image_url,warename:e.Content.warename,shortWarename:e.Content.shortWarename},jdPrice:e.jdPrice,shop_name:e.shop_name,dredisprice:p,store_id:e.store_id,store_name:e.store_name,store_name1:e.store_name&&e.store_name.length>12?e.store_name.slice(0,12)+"...":e.store_name,store_name2:e.store_name&&e.store_name.length>8?e.store_name.slice(0,8)+"...":e.store_name,store_agingres:m,store_agingtype_old:u,store_agingtype:!a&&u>0&&u<240?u+"分钟达":"",distance:s(e.gis_distance),gis_distance:e.gis_distance,store_ddelivery:e.store_ddelivery,store_timeliness:n(m,e.store_timeliness),store_freight:e.store_freight,pfdt:e.store_pfdts&&e.store_pfdts[0]||{},coupon:e.store_coupon&&e.store_coupon[0]||{},ncoupon:e.ncoupon||[],wareid:e.wareid,product_id:e.product_id,cid1:e.cid1,cid2:e.cid2,catid:e.catid,vender_id:e.vender_id,v_venderid:e.v_venderid,shop_id:e.vender_id,shop_item_cate_cd:e.shop_item_cate_cd,store_type:e.store_type,bybtTitle:e.bybtTitle,commentInfo:e.commentInfo,preSaleInfo:e.preSaleInfo,bandInfo:e.bandInfo,hidePresalePrice:e.hidePresalePrice,auctionInfo:e.auctionInfo,baitiaoInfo:e.baitiaoInfo,priceInfo:e.priceInfo,stockInfo:e.stockInfo,daojia_store_type:e.daojia_store_type}))}else t.push(e)}),t}function s(e){var t="";return(e=parseFloat(e))>0&&e<1e3?t=parseInt(e)+"m":e>=1e3&&e<=5e3?t=(e/1e3).toFixed(1)+"km":e>5e3&&(t="大于5km"),t}function n(e,t){var i="";if(e&&e.stime&&e.etime){var a=e||{},r=a.now,o=a.stime,s=a.etime,n=a.agingtype;if(r>=o&&r<=s)switch(Math.ceil(n/30)){case 0:case 1:i="30分钟达";break;case 2:i="1小时达";break;case 3:case 4:i="2小时达";break;case 5:case 6:i="3小时达";break;case 7:case 8:i="4小时达"}else r<o?i="当日达":r>s&&r<(new Date).setHours(23,49)&&(i="次日达")}else if(t)switch(parseInt(t)){case 0:i="30分钟达";break;case 1:i="1小时达";break;case 2:i="2小时达";break;case 3:i="3小时达";break;case 4:i="4小时达";break;case 5:i="5小时达";break;case 100:i="当日达";break;case 200:i="次日达";break;case 300:i="隔日达"}return i}function c(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],i=e.csid||"",a=e.PosAdInfo&&e.PosAdInfo.event_id||"0",r=0,o=0;0!=(a&ne.events.eff)&&(o=1,0!=(a&ne.events.gray)&&(o=2),0!=(a&ne.events.ads)&&(r=1)),ne.ver="ad-"+o,ne.verval=o,ne.ifad=r,ne.eventid=a,ne.csid=i,ne.session_id=e.session_id,t&&(ne.t1=i.split("_")[1]||"")}function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];return e.filter(function(e){return e}).forEach(function(e){e.isAd=!0;var i=e.compensation_purchase||{};e.isBuyDoublePay=i.enable&&1==i.enable&&i.type&&2==i.type,e.wareid=e.sku_id,e.product_id=e.spu_id,e.catid=e.sku_cid3,e.dredisprice=e.strSku_price||e.ad_price,e.commentcount=e.comment_num,e.good=e.good_rate;var a=e.shop_link||{};e.shop_name=a.shop_name||"",e.good_shop=a.good_shop||"",e.Content={imageurl:e.image_url,long_image_url:e.long_image_url||e.image_url,warename:e.ad_title,shortWarename:e.strAsg_title||e.ad_smart_title,extname:e.strAsg_highlight||e.ad_highlight,CustomAttrList:(e.strAsg_attribute||e.ad_attribute||"").replace("|","^")},e.Content.gaiyawarename=e.Content.extname?e.Content.shortWarename||e.Content.warename:"",2==e.presell&&(e.sku_mark|=4096),1==e.presell&&(e.productext|=2),1==e.self_run&&(e.flags|=4096),1==e.factory_ship&&(e.productext|=4096);var r=e.sku_benefit||{};r.b2097152&&r.b2097152.length>0&&(e.pfc=d(r.b2097152[0])),e.pf=(0,q.getProp)(r,"b4.0.desc")?["5"]:[],e.pfex=(0,q.getProp)(r,"b2048.0.desc")?{plus95:"1"}:{plus95:""},e.jxLive=(0,q.getProp)(r,"b131072.0.desc")?{showLabel:"1"}:{showLabel:""},e.ico=(0,q.getProp)(r,"b256.0.icon_id")||"";var o=((0,q.getProp)(r,"b262144")||[]).find(function(e){return e&&5==e.ico_style})||{};e.IconIdsInfo={before_title_url:o.ico_url||""},e.icon_ids=o.ico_id||"";var s=t.find(function(t){return t.wareid==e.wareid});s&&(e.userPsnProductNew=s.userPsnProductNew),e.hide_ad_subscript=e.hide_ad_subscript||"0"}),e}function d(e){var t={};return e&&"跨店满减"==e.desc&&e.need_money&&e.reward_money&&(t={t:1,m:e.need_money,j:e.reward_money,s:e.period+1}),t}function m(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=[],a=1,r={};return e.forEach(function(e){e&&e.wareid&&(t.forEach(function(e){e&&e.wareid&&(r[e.wareid]||parseInt(e.flow_order,10)!=a||(r[e.wareid]=2,i.push(e)))}),r[e.wareid]||(r[e.wareid]=1,i.push(e),a+=1))}),i}function u(e,t){var i=[],a=1,r={};return t.forEach(function(t){t&&t.wareid&&(Object.keys(e).forEach(function(t){t&&(r[t]||parseInt(e[t].insertOrder,10)!=a||(r[t]=2,e[t].isSupport=!0,e[t].type&&1==e[t].type&&(e[t].isSupportSign=!0),!e[t].Content&&(e[t].Content=e[t].content||{}),i.push(e[t])))}),r[t.wareid]||(r[t.wareid]=1,i.push(t),a+=1))}),i}function g(e){var t=e||{},i=t.list,a=void 0===i?[]:i,r=t.startPoint,o=void 0===r?0:r,s=t.page,n=void 0===s?1:s,c=t.keyword,p=t.tfs_info,d=t.Mtest,m=t.kw,u=t.abTest,g=t.topicParams,f=void 0===g?{}:g,l=t.openSilverHair;return a.forEach(function(e,t){e.id=n+"-"+t+"-"+e.wareid,e.ind=t+1,e.page=n,e.cgind=o+t+1,e.ifad=ne.ifad,e.ver=ne.verval,e.eventid=ne.eventid,e.csid=ne.csid,e.session_id=ne.session_id,e.as=ge.as||"0",e.tline=2,e.tlineimg=2,e.nowLive=!1,e.hcCid3s=se[0],e.Mtest=d,e.query=c;var i=(0,J.genSortType)();e.adHotIconImg=i===J.SORT_TYPE.SALE_DESC&&e.isAd?"https://m.360buyimg.com/mobilecal/jfs/t1/99204/23/43552/4552/64e74743F6bbeae6a/30f1c8d04f1e70a3.png":null,e.adSaleCopyWriting=i===J.SORT_TYPE.SALE_DESC&&e.isAd&&e.sales_copywriting?e.sales_copywriting:null,e.Content.imageurl=(0,q.getImg)(e.Content.imageurl||e.Content.imageurl,372,372);var a=e.Content.long_image_url||e.Content.imageurl;e.Content.long_image_url=(0,q.getImg)(a,372,478).replace(/(\.(jpg|jpeg))/,"$1!cc_372x478");try{if(u){e.touchstone_expids=[];for(var r in u)if(Object.hasOwnProperty.call(u,r)){var s=u[r];"hit"===s.label&&s.buriedStr&&e.touchstone_expids.push(s.buriedStr)}}}catch(e){console.log(e)}((0,G.inCategory)(Y.PPMS_CATEGORY_MAP.SHORT_TITLE,[re[0],oe[0],se[0]])||e.Content.shortWarename&&e.Content.CustomAttrList)&&(e.tlineimg=1),e.Content.gaiyawarename&&e.Content.extname&&(e.isGaiya=!0,e.tline=1,e.Content.gaiyaAttrs=e.Content.extname.split(/[|丨｜︱]/).filter(function(e){return e.trim()}).slice(0,3));var g=[];1==e.carTag&&g.push({type:"tag",name:"原配"}),1==e.isbjp&&g.push("保健食品"),e.sxzz?g=g.concat(e.sxzz.split("^").filter(function(e){return e.trim()})):e.Content.CustomAttrList&&(g=g.concat(e.Content.CustomAttrList.split("^").filter(function(e){return e.trim()}))),e.attrs=g.slice(0,3),K.cid1s.indexOf(e.cid1)>-1&&(e.tline=1,e.isBook=!0,e.isOverseaBook=K.cid2s.indexOf(e.cid2)>-1,e.book={ad:(e.booksAdWord||"").replace(/<[^>].*?>/g,""),author:e.Content.author,award:e.isAd&&l?"":k(e.award)});var _=e.MultiSuppliers;0!=e.shop_id&&_&&_.supplier_count&&_.min_price&&(_.min_price_text=(_.min_price/100).toFixed(2)),(0,G.inCategory)(Y.PPMS_CATEGORY_MAP.AUCTION,[e.cid1,e.cid2,e.catid])&&(e.isPaimai=!0),(0,G.inCategory)(Y.PPMS_CATEGORY_MAP.ESTATE,[e.cid1,e.cid2,e.catid])&&(e.isEstate=!0,e.customJumpUrl?e.tourl=e.customJumpUrl+"&omitH5Params=1":e.tourl="//realestate.m.jd.com/singlePage?skuId="+e.wareid),1==e.usedSPLX&&(e.isQiyeyanji=!0,e.tourl="//paipai.m.jd.com/direct/goodsDetail?skuId="+e.wareid+"&entryid=p005ppyj0jdwq7"),e.isJx=0!=(8388608&e.productext),e.isYushou=0!=(4096&e.sku_mark),e.isYushou||0==(2048&e.productext2)||(e.isPingou=!0),e.isAd&&e.pinGou&&e.pinGou.bp&&(e.isPingou=!0),e.pinGou&&"9"==e.pinGou.tuan_type&&(e.isTuan=!0),e.isAd||e.isStore?e.price={type:"jd",_value:parseFloat(e.dredisprice),value:(0,q.formatPrice)(e.dredisprice)}:e.price={},e._comment=h(e.commentcount),e._goodrate=e._comment&&parseInt(e.good)>0?e.good:"",e.comment="",e.goodrate="",e.tags={},e.video=e.jxLive&&1==e.jxLive.showLabel,e.isAd||e.isStore||(e.showSkuSwitch=-1!=ee.cid1s.indexOf(re[0])||-1!=ee.cid2s.indexOf(oe[0])||-1!=ee.cid3s.indexOf(se[0])),e.keyword=m,e.tfs_info=p,e.extension_id=e.extension_id_json||e.extension_id;try{!function(){if(e.isAd)e.userlabel&&"203"==e.userlabel&&e.par_value&&(e.threeSc=!0,e.threeScValue=parseFloat(parseFloat(e.par_value).toFixed(2)));else{var t=e.coupon||{};"203"==t.ul&&t.j&&(e.threeSc=!0,e.threeScValue=parseFloat(parseFloat(t.j).toFixed(2)))}}()}catch(e){console.log("三单礼",e)}if(e.isAd?e.sku_tag_info&&e.sku_tag_info.basic&&e.sku_tag_info.basic.OffcialDiscount&&(e.officialDiscount=e.sku_tag_info.basic.OffcialDiscount):e.sku_tag_info&&e.sku_tag_info.OffcialDiscount&&(e.officialDiscount=e.sku_tag_info.OffcialDiscount),e.sku_tag_info&&e.sku_tag_info.jingXiZhiYing&&e.sku_tag_info.jingXiZiYingIconUrl&&(e.jingXiZiYingIconUrl=e.sku_tag_info.jingXiZiYingIconUrl),e.sku_tag_info&&(e.sku_tag_info.jingXiZiYing||e.sku_tag_info.jingXiZhiYing)&&(e.isfkgz="1"),e.doctorInfo&&"1"===e.isDoctor){var y=e.doctorInfo,b=y.plusBeneficialRemainCount,x=y.diagNum,v=y.virtualSkuFlag,j=y.topThreeHosDesc,P=y.operationalOpenRxStatusDesc;if("0"===v){e.shop_name=e.doctorInfo.tenantType||"",e.tline=1,e.tlineimg=1;var I=[];j&&I.push({text:j,class:"doctorLabel"}),P&&I.push({text:P,class:"doctorLabel"}),e.doctorInfo.labels=I,e.doctorInfo.labelsTxt=I.map(function(e){return e.text}).join(" | ")}"1"===v&&(b>0&&(e.doctorInfo.plusRemain="PLUS享免费问诊"+(b||0)+"次"),x>0&&(e.doctorInfo.diagPeopleNum="昨日"+(x||0)+"人问诊"))}e.price_labels&&(e.priceLabels={text:te[""+e.price_labels],class:"price-labels"}),e.baiBuBeautyUrl=(0,q.getImg)(e.baiBuBeautyUrl);try{e.aihotspot_id="1104"==f.entrance?f.customId||"":"",e.resourceid=f.resourceid||""}catch(e){console.log(e)}}),a}function f(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=0,a=1==(0,J.getFilter)("redisstore");return(e||[]).filter(function(e){return!(a&&((0,q.getProp)(e,"tags.picture")||[]).find(function(e){return e&&"无货"===e.name})&&i<3)||(i+=1,!1)}).map(function(e,i){return e.id=e.page+"-"+i+"-"+e.wareid,e.ind=i+1,e.cgind=t+i+1,e})}function l(){var e=["id","wareid","product_id","cid1","cid2","catid","vender_id","shop_id","shop_name","v_venderid","lowestbuy","showlog_new","wareInStock","isAd","isSupport","isSupportSign","exposal_url","click_url","flow_order","extension_id","ind","page","cgind","as","pps","ifad","ver","eventid","csid","tline","tlineimg","Content","attrs","tags","isBook","book","MultiSuppliers","tourl","isGaiya","isPaimai","isEstate","isQiyeyanji","isJx","isYushou","isPingou","isTuan","price","comment","goodrate","video","isStore","isFendan","isYiyao","isYaojisong","isNewYaojisong","isPreCang","store_id","store_name","store_agingtype","store_agingtype_old","gis_distance","distance","store_type","ncoupon","showSimilar","showSkuSwitch","showCart","openEmbedded","type","rankInfo","isTopSku","imageText","isPgTopSku","businessPriceValue","businessPrice","newUserPrice","keyword","tfs_info","shop_item_cate_cd","nowLive","pfgift","session_id","Mtest","hcCid3s","jdprice","originprice","query","threeSc","adHotIconImg","adSaleCopyWriting","mainImageInfo","touchstone_expids","doctorInfo","isDoctor","priceLabels","toShopLink","baiBuBeautyUrl","resourceid","aihotspot_id","extension_id_json","priceInfo","daojia_store_type","salesWholeDesc","hide_ad_subscript"];return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).map(function(t){var i={};return e.forEach(function(e){return void 0!==t[e]&&(i[e]=t[e])}),i})}function h(e,t){var i="";return(e=parseInt(e))>0&&(i=e>=1e8?parseInt(e/1e8)+"亿":e>=1e5?parseInt(e/1e4)+"万":e>=1e4?(e/1e4).toFixed(1)+"万":e+"",t&&(i+=i.length>1?"+":""),i+="条评价"),i}function _(e,t){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=arguments[3];if(e&&t)if(1!=a)if(i.error||2!=i.type||!i.ret){var r=t.gp?t.gp:t.p;e.isDoctor&&e.doctorInfo&&"1"===e.doctorInfo.virtualSkuFlag&&(e.doctorInfo.isNewUser||parseInt(e.doctorInfo.plusBeneficialRemainCount)>0)?e.price={type:"jd",_value:parseFloat(r),value:["0","00"]}:e.price={type:"jd",_value:parseFloat(r),value:(0,q.formatPrice)(r)},e.jdprice=r,e.originprice=t.op}else 1==i.ret.hideRealPrice?e.price={type:"hide",value:"待发布"}:i.ret.cp>0&&(e.price={type:"yushou",_value:parseFloat(i.ret.cp),value:(0,q.formatPrice)(i.ret.cp)});else e.price={type:"hide",value:"待发布"}}function y(e,t,i,a){if(e&&t&&1!=i&&!(e.isDoctor&&e.doctorInfo&&"1"===e.doctorInfo.virtualSkuFlag&&(e.doctorInfo.isNewUser||parseInt(e.doctorInfo.plusBeneficialRemainCount)>0))){var r=[],o=[],s=t.up&&t.up.split(",")[0];"tkp"===s&&t.tkp>0?r.push({name:"专属价",text:t.tkp}):"sp"===s&&t.sp>0&&-1!=Q.indexOf(e.shop_id)?r.push({name:"山姆价",text:t.sp}):"nup"===s&&t.nup>0?(e.newUserPrice=!0,a&&a.newUser?r.push({name:"新人价new",text:t.nup}):r.push({name:"新人价",text:t.nup})):"stp"===s&&t.stp>0?r.push({name:"学生价",text:t.stp}):"pp"===s&&t.pp>0||"tpp"===s&&t.tpp>0?r.push({name:"PLUS价",text:t.pp>0?t.pp:t.tpp}):e.isBook&&!e.isOverseaBook&&t.m>0?r.push({name:"划线价",text:t.m}):"fmp"===s&&t.fmp>0?r.push({name:"家庭价",text:t.fmp}):"rp"===s&&t.rp>0?r.push({name:"重逢价",text:t.rp}):"fnup"===s&&t.fnup>0?(e.newUserPrice=!0,a&&a.newUser?r.push({name:"首单新人价new",text:t.fnup}):r.push({name:"首单新人价",text:t.fnup})):"emp"===s&&t.emp>0?r.push({name:"企业价",text:t.emp}):"enup"===s&&t.enup>0&&r.push({name:"企业新人价",text:t.enup}),e&&e.isDoctor&&e.doctorInfo&&e.doctorInfo.skuTypeDesc&&r.push({name:"问诊",text:e.doctorInfo.skuTypeDesc});var n=Date.now(),c=t.np||{};return(1==c.type||2==c.type)&&c.s<n&&c.e>n&&(1==c.type&&c.m>0?o.push({name:"限时限量抢购",text:"限"+c.m+"件"}):2==c.type&&c.s>0&&c.e>c.s&&o.push({name:"限时限量抢购",text:"限"+((c.e-c.s)/36e5).toFixed(1)+"小时"})),{price:r,price_bottom:o}}}function b(e,t){if(e&&t){var i=[];if(34==t.a)i.push({name:"无货"});else if(36==t.a)i.push({name:"预订"});else{var a=parseInt(t.c)||0,r=parseInt(e.lowestbuy)||0;r>1?a>0&&a<r?i.push({name:"库存不足"}):i.push({name:"x件起售",text:r+"件起售"}):a>0&&a<=5&&i.push({name:"仅剩x件",text:"仅剩"+a+"件"})}return{picture:i}}}function x(e,t){if(e&&!e.error){var i=[];if(1==e.state||2==e.state){i.push({name:"预约"});var a=t&&t.np||{};if(1==e.showPromoPrice&&3==a.type&&1==a.t){var r=I(t);r&&i.push(r)}}else 3==e.state||4==e.state?i.push({name:"抢购"}):i.push({name:"预售"});return{picture:i}}}function v(e){var t=e.item,i=void 0===t?{}:t,a=e.comment,r=void 0===a?{}:a,o=(e.isBlur,e.openSilverHair),s=void 0!==o&&o;return void 0===r.SkuId?(i.comment=i._comment,void(i.goodrate=i._goodrate)):1==r.SensitiveBook?(i.comment="",void(i.goodrate="")):(r.CommentCountStr&&0!=r.CommentCountStr?(i.comment=r.CommentCountStr+"条评价",i.isDoctor&&i.doctorInfo&&i.doctorInfo.goodEvaluateRate?i.goodrate=i.doctorInfo.goodEvaluateRate:i.goodrate=r.GoodRateShow>0?r.GoodRateShow:""):(i.comment="暂无评论",i.goodrate=""),void(s&&i.isAd&&(i.goodrate="")))}function j(e,t,i){return(t-e)/{second:1e3,minute:6e4,hour:36e5,day:864e5,month:2592e6,year:31104e6}[i]}function P(e,t){if(e){var i=null;if(e&&e.startDate&&e.endDate){var a=j(e.startDate,e.endDate,"hour"),r={};if(e.startDate<=(new Date).getTime()&&e.endDate>=(new Date).getTime()){if(a<24){var o=(0,q.formatDate)(e.endDate,"hh");o="00"==o?"24":o,r.top="今日"+o+"点结束"}24==a&&(r.top="仅限今日"),a>24&&(r.top=(0,q.formatDate)(e.endDate,"MM月dd日")+"结束")}else a<24&&(r.top=(0,q.formatDate)(e.startDate,"MM月dd日")),24==a&&(r.top=(0,q.formatDate)(e.startDate,"MM月dd日")+"当天"),a>24&&(r.top=(0,q.formatDate)(e.startDate,"MM月dd日")+"-"+(0,q.formatDate)(e.endDate,"dd日"));var s=(0,q.formatDate)(e.startDate,"yyyy.MM.dd"),n=(0,q.formatDate)(e.endDate-1e3,"yyyy.MM.dd"),c=(e.waistBandContent||"").trim(),p=(e.waistBandUrl||"").split(",");i={name:"腰带",text:c,dateTextObj:r,startDate:s,endDate:n,bgImgs:p,bigImg:(0,q.getImg)(p[3])||"https://img10.360buyimg.com/ling/jfs/t1/207753/29/13575/19639/61c18ed1E073b4a1c/16084f4798bc31a9.png",smallImg:(0,q.getImg)(p[3])||"https://img10.360buyimg.com/ling/jfs/t1/207753/29/13575/19639/61c18ed1E073b4a1c/16084f4798bc31a9.png"}}var d=[];return i&&d.push(i),{picture:d}}}function I(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.np||{};if(t.s>0&&t.e>0){var i=null,a=(0,q.formatDate)(t.s,"yyyy.MM.dd"),r=(0,q.formatDate)(t.e-1e3,"yyyy.MM.dd");return i=a==r?(0,q.formatDate)(t.s,"MM月dd日"):(0,q.formatDate)(t.s,"MM.dd")+"-"+(0,q.formatDate)(t.e,"MM.dd"),{name:0==t.type?"预告价":"预约期可抢购",price:(1==t.t?t.p:e.p).replace(/(\d{4,})\.\d*/,"$1").replace(/\.0+$/,""),date:i,text:t.c.slice(0,3),image:"https://img11.360buyimg.com/jdphoto/s102x108_jfs/t19636/82/591116592/3613/b726a458/5a97a5ffNe1113ec5.png",startDate:a,endDate:r}}}function k(e){var t=["一","二","三","四","五","六","七","八","九"],i="";if(e){var a=parseInt(e.substr(0,1))-1,r=e.substr(1,3);a>=0&&r&&(i="第"+t[a]+"届京东文学奖"+("st"==r?"获奖作品":"入围作品"))}return i}function S(e,t){e&&t&&(t.price>0&&(e.price={type:"paimai",_value:t.price/100,value:(0,q.formatPrice)(t.price/100)}),9==t.paimaitype?e.tourl="//wqs.jd.com/order/auction_detail.shtml?login=1&auction="+t.paimaiid+"&r="+Math.random():6==t.paimaitype||7==t.paimaitype?e.tourl="//mpaimai.jd.com/man/"+t.skuid:5==t.paimaitype&&(e.tourl="//mpaimai.jd.com/"+t.paimaiid))}function w(e){if(e)return{price_bottom:["分期免息"]}}function E(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(e.pinGou&&e.pinGou.bp>0&&e.pinGou.count>0&&t.p){var i=e.pinGou.count+"人拼",a="单买 ¥"+t.p;e.price={type:"pingou",_value:e.pinGou.bp,value:(0,q.formatPrice)(e.pinGou.bp),condition:i,original:a}}}function C(e){if(e){var t=[];return e.find(function(e){return 1==e.flag})&&t.push("本地仓"),{price_bottom:t}}}function T(e){var t=[];e.bybtTitle&&t.push({name:"百亿补贴",image:(0,q.getImg)(e.bybtTitle),width:38}),e.sku_tag_info&&e.sku_tag_info.cheapFreeShipping&&e.sku_tag_info.cheapFreeShippingIconUrl&&t.push({name:"便宜包邮",image:(0,q.getImg)(e.sku_tag_info.cheapFreeShippingIconUrl),width:42});var i=(0,q.getProp)(e,"IconIdsInfo.before_title_url");return i&&t.push({name:"活动",image:(0,q.getImg)(i),width:30}),{title:t}}function O(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=[],a=0!=(4096&e.productext),r=1==e.isnoZY,o=0!=(4096&e.flags),s=100==e.venderType,n=110==e.venderType,c="1000353065"==e.vender_id,p=e.store_type==$.STORE_PRE_HOUSE,d=e.jingXiZiYingIconUrl,m=!c&&!(a&&r)&&(o||s||n)||p;e.isBuyDoublePay&&i.push({name:"买贵赔",text:"买贵双倍赔"}),m&&!(e.isfkgz&&"1"==e.isfkgz)&&i.push("自营"),d&&i.push({name:"京喜直营",image:(0,q.getImg)(e.jingXiZiYingIconUrl),width:42.8}),e.promiseTag&&i.push({name:"履约",text:e.promiseTag}),!e.isBuyDoublePay&&0!=(1&e.property_flag)&&i.push("京东物流"),!e.isBuyDoublePay&&e.isStore&&e.isFendan&&e.store_timeliness&&i.push({name:"X时达",text:e.store_timeliness});var u=e.pfc?e.pfc:"",g=u&&u.t&&1==u.t;if(g){var f="";u.m&&u.j&&(f="跨店每满"+u.m+"减"+u.j,i.push({name:"跨店满减",text:f}))}if(e.isFsku&&i.push("sku直搜"),1==e.isPlusLimit&&i.push("PLUS专享购"),0!=(8388608&e.productext)&&i.push("精选"),"10123029"==e.vender_id&&i.push("FARFETCH"),0!=(e.productext2&Math.pow(2,30))&&i.push("京品家电"),"computer"==e.jpLabel&&i.push("京品电脑"),"digital"==e.jpLabel&&i.push("京品数码"),"stationery"==e.jpLabel&&i.push("京品文具"),"phone"==e.jpLabel&&i.push("京品手机"),"13765"==e.cid1&&i.push("二手拍拍"),0!=(16&e.productext2)&&i.push("艺术品"),0!=(1024&e.productext)&&i.push("京东国际"),0!=(262144&e.productext)&&i.push("京东超市"),"299330"==e.brand_id&&i.push("京造"),1==e.jzfp&&i.push("扶贫特产"),3==e.isNSNGgoods&&i.push("京鱼智能"),1==e.isStoreOnSale&&i.push("门店有售"),1==e.isfanbox&&i.push("FANBOX"),1==e.xxtk&&i.push("线下同款"),1==e.fxg&&i.push("放心购"),0!=(4&e.productext2)&&i.push("到店自取"),(0!=(33554432&e.productext)||0!=(512&e.productext))&&i.push("新品"),!!!(t.price||[]).find(function(e){return"PLUS价"===e.name})&&Z&&e.pfex&&1==e.pfex.plus95&&i.push("PLUS95折("+(m?"自营":"POP")+")"),0!=(1024&e.productext)&&0!=(4096&e.flags)&&1==e.isOverSea&&i.push("全球购自营包税"),e.ncoupon&&e.ncoupon[0]&&2==e.ncoupon[0].t){var l=e.ncoupon[0].text||"";i.push({name:"小时购新人券",text:l})}var h=e.pfdt,_=e.pf;if(h&&h.t&&!g){var y="";switch(h.t){case"1":y="每满"+h.m+"减"+h.j;break;case"2":case"25":y="满"+h.m+"减"+h.j;break;case"3":case"26":y=h.m+"免"+h.j;break;case"4":y=h.m+"元"+h.j+"件";break;case"5":case"27":y=h.m+"件"+h.j+"折"}y&&i.push({name:"促销",text:y})}else _&&_.length>0&&_.forEach(function(e){var t="";switch(e){case"4":t="赠豆";break;case"5":t="赠品";break;case"58":t="满赠"}t&&-1==i.indexOf(t)&&i.push(t)});var b=e.coupon||{},x=b.t,v=b.m,j=b.j,P=b.d,I=(0,q.convertToPriceFormat)(v)||v,k=(0,q.convertToPriceFormat)(j)||j;if(0==x)j>0&&i.push({name:"优惠券",text:k+"元京券"});else if(1==x)v>0&&j>0&&i.push({name:"优惠券",text:"领券满"+I+"减"+k});else if(2==x&&e.isStore)0==v&&j>0&&i.push({name:"运费券",text:"立减"+k});else if(3==x){var S=P&&P.info||[];if(1==S.length){var w=S[0],E=((10*w.discount).toFixed(1)+"").replace(/\.0$/,""),C=(0,q.convertToPriceFormat)(w.quota)||w.quota;i.push({name:"优惠券",text:"领券满"+C+"享"+E+"折"})}else if(S.length>1){var T=S.map(function(e){return((10*e.discount).toFixed(1)+"").replace(/\.0$/,"")});T=T.sort(function(e,t){return e-t}).slice(0,3),i.push({name:"优惠券",text:"领券"+T.join("/")+"折"})}}else 4==x&&v>0&&j>0&&i.push({name:"优惠券",text:"领券每满"+I+"减"+k});if(e.subsidyInfo&&e.subsidyInfo.hasGovRebate){var O=e.subsidyInfo.govRebateUrl||"//img11.360buyimg.com/imagetools/jfs/t1/179129/33/48295/3600/66f22b6bF0bd7bc31/6fcabd986fa28da6.png";i.push({name:"政府补贴",image:(0,q.getImg)(O),width:45})}e.officialDiscount&&i.push({name:"官方立减",text:"官方立减",desc:e.officialDiscount}),e.threeSc&&i.push({name:"京超新人三单礼",text:"超市新人礼",price:e.threeScValue});var D=e.pfgift||{};if(D&&D.t&&D.cash){var F="",N="";1==D.t?F="首购礼金":2==D.t?F="重逢礼金":3==D.t&&(F="新人礼金"),N=D.cash.includes(".")?Number(D.cash).toFixed(2).replace(".00",""):D.cash,i.push({name:"促销礼金",text:F,price:N})}var M=e.store_freight||{};return e.isStore&&e.isFendan&&(0==M.t?M.m>0&&i.push({name:"运费促销",text:"满"+M.m+"免运费"}):1==M.t&&M.m>0&&M.j>0&&i.push({name:"运费促销",text:"满"+M.m+"减"+M.j+"元运费"})),o&&0==(32&e.sku_mark)&&a&&i.push("厂商配送"),3==e.freeMark&&i.push("商家免邮"),1==e.sendService&&i.push("京尊达"),"1000076153"==e.shop_id&&0!=(131072&e.productext2)&&i.push("京瞬达"),1==e.bjssy&&i.push("价保"),1==e.freeMark&&i.push("免费送装"),2==e.freeMark&&i.push("送货上门"),1==e.isFreeServ?i.push("免费安装"):(1==e.isActualServ||2==e.isFreeLoad)&&i.push("安装服务"),0!=(8&e.productext)&&i.push("到店服务"),e.doctorInfo&&e.doctorInfo.virtualSkuFlag&&"1"===e.doctorInfo.virtualSkuFlag&&(e.doctorInfo.isNewUser&&i.push({name:"新人专享权益",text:"新人专享权益"}),e.doctorInfo.plusRemain&&i.push({name:"PLUS享免费问诊",text:e.doctorInfo.plusRemain})),{price_bottom:i}}function D(e){var t=[];return 1==e.plusVender&&t.push("PLUS会员店"),110!=e.venderType&&(1==e.decoration&&t.push("装修联盟"),1==e.good_shop&&t.push("京东好店"),2==e.good_shop&&t.push("海囤优选店")),{shop:t}}function F(e){var t=[],i=Number(e.userPsnProductNew).toString(2);return 0!=(32&e.userPsnProductNew)?t.push("已买过"):0!=(64&e.userPsnProductNew)?t.push("已关注"):i.length>=33&&1==i.substr(-33,1)?t.push("最近常看"):i.length>=34&&1==i.substr(-34,1)?t.push("近期加车"):i.length>=35&&1==i.substr(-35,1)&&t.push("经常购买"),{bottom:t}}function N(e){var t=[],i=e.store_agingres||{},a=i.stime,r=i.etime,o=i.now,s=i.fd_date,n=i.fdDateStr,c=i.todayStr,p=i.tomorrowStr,d=i.batch,m=i.agingtype;if(e.isStore&&r&&a&&s&&(o>r||o<a)){var u="",g="";n===c?u+="今天":n===p?u+="明天":g+=(0,q.formatDate)(s,"MM-dd")+" ",g+=(d||"").split("-")[0]||"";var f="";f+="开始配送",t.push({name:"门店预约配送",text:g,leftText:u,rightText:f})}return e.isStore&&m>0&&m<240&&t.push({name:"小时达",text:m}),{price_bottom_hour:t}}function M(e){if(e.rankInfo&&0!==Object.keys(e.rankInfo).length&&e.rankInfo.rankName){var t=e.rankInfo.rankName.split("第");if(t.length>1){t[t.length-1]="・第"+t[t.length-1];var i=t.join("").split("・第");i[0].length>9?e.rankInfo.rankName2=i[0].substr(0,3)+"..."+i[0].substr(i[0].length-3,3)+"・第"+i[1]:e.rankInfo.rankName2=i.join("・第"),i[0].length>13?e.rankInfo.rankName1=i[0].substr(0,9)+"..."+i[0].substr(i[0].length-3,3)+"・第"+i[1]:e.rankInfo.rankName1=i.join("・第")}else{var a=e.rankInfo.rankName;e.rankInfo.rankName.length>12?e.rankInfo.rankName2=a.substr(0,8)+"..."+a.substr(a.length-3,3):e.rankInfo.rankName2=a,e.rankInfo.rankName.length>16?e.rankInfo.rankName1=a.substr(0,12)+"..."+a.substr(a.length-3,3):e.rankInfo.rankName1=a}e.rankInfo.rankName&&e.rankInfo.rankLink&&(e.tline=1,e.tlineimg=1)}else e.rankInfo=null}function R(e,t,i){if(e&&e.wareInfo&&e.wareInfo.length>2){var a=1==e.type;try{A(e,t,i)}catch(e){console.log(e)}return e.randomMath=Math.floor(89*Math.random()+10),e.isTopic=a,e.wareInfo.map(function(t){return t.dPrice&&(t.dPrice>=999&&(t.smallSize=!0),t.dPrice=L(String(t.dPrice),2),t.dPriceText=2==e.type?"立省":"直降"),t.price&&(t.dealPrice=L(String(t.price),1)),t.priceText=2==e.type?"拼购":"仅售",t.img=(0,q.getImg)(t.img),t}),e}return e}function A(e,t,i){var a=t||{},r=a.entrance,o=a.customId,s=a.resourceid,n=a.topicCids;e.wareInfo.map(function(t){var a={clerk:e.title||"",cid3:n,skuid:t.wareId||"",page_type:"ProductList",type:3==e.type?"ai":"",keyword:i};"1104"==r&&(a.aihotspot_id=o),a.resourceid=s,(0,X.reportExposure)("W_jdgwxcx_searchresult_TopicSkuExpo",{},{eparam:a,pageId:"W_jdgwxcx_searchresult"})})}function L(e,t){if(1==t){var i={};if(e>99999)return i.fontPrice="10",i.behindPrice="W+",i;if(e>9999)return e.includes(".")?(i.fontPrice=e.split(".")[0],i.behindPrice="",i.smallSize=!0,i):(i.fontPrice=e,i.behindPrice="",i);var a=B(e);return i.fontPrice=a.fontPrice||"",i.behindPrice=a.behindPrice||"",i}if(2==t){if(e>=1e3)return">￥999";var r=B(e).fontPrice||"";return r&&0==r||!r?"":"￥"+r}}function B(e){var t={};if(e.includes(".")){var i=e.split(".")||"0",a=i[0]?i[0]:"0",r=i[1]&&i[1]>0?i[1]:"";if(r>0){var o="",s=r.split("");s[1]&&s[1]>0?o=""+s[0]+s[1]:s[0]>0&&(o=""+s[0]),r=o,t.behindPrice="."+r}else t.behindPrice=r;t.fontPrice=a}else t.fontPrice=e,t.behindPrice="";return t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.store=void 0;var U=function(){function e(e,t){var i=[],a=!0,r=!1,o=void 0;try{for(var s,n=e[Symbol.iterator]();!(a=(s=n.next()).done)&&(i.push(s.value),!t||i.length!==t);a=!0);}catch(e){r=!0,o=e}finally{try{!a&&n.return&&n.return()}finally{if(r)throw o}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),H=require("../../address/api"),z=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../model/search-index.js")),W=require("../../common/js/base.js"),q=require("../../common/js/utils.js"),Y=require("../../constants/ppms.js"),G=require("../managers/ppms.manager.js"),X=require("../managers/report.manager.js"),J=require("./filter.store.js"),$=require("../../constants/constant.js"),V=require("../../../../common/fe_report/drasdk.js"),K={cid1s:["1713"],cid2s:["4855","6929"]},Q=["598847","680887"],Z=!1,ee={cid1s:["1315"],cid2s:["11842","14941"],cid3s:["4999","12199","7062","5001","4998"]},te={3:"低于同款均价50%",4:"低于同款均价40%",5:"低于同款均价30%",6:"低于同款均价20%",7:"低于同款均价10%",8:"降价幅度大于50%",9:"降价幅度大于40%",10:"降价幅度大于30%",11:"降价幅度大于20%",12:"近360天最低价",13:"近270天最低价",14:"近180天最低价",15:"近90天最低价",16:"近60天最低价",17:"近45天最低价",18:"近30天最低价"},ie=[],ae=!1,re=void 0,oe=void 0,se=void 0,ne={events:{eff:"1",ads:"2",gray:"4"},ifad:"0",ver:"ad-0",verval:"0",eventid:"0",csid:"",session_id:"",t1:""},ce=function(){function e(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments[1]||12;return e.map(function(e){if(e.image){var i=e.image.match(/\/s(\d+)x(\d+)_jfs\//);if(!e.width&&i&&i[1]&&i[2]){var a=i[2]/t,r=i[1]/a;e.width=r}e.image=e.image.replace(/^\/\//,"https://")}return e})}function t(e,t){var i=[];return e.forEach(function(e){var a=t.find(function(t){return"string"==typeof t?e.name===t:t&&e.name===t.name});a&&(a="string"==typeof a?{name:a}:a,i.push(Object.assign({},e,a)))}),i}var i=[{name:"预售",type:"normal",class:"red",text:"预售"},{name:"抢购",type:"normal",class:"red",text:"抢购"},{name:"预约",type:"normal",class:"red",text:"预约",coexist:["预约期可抢购"]},{name:"预约期可抢购",type:"special-price"},{name:"预订",type:"normal",class:"red",text:"预订"},{name:"无货",type:"normal",text:"无货"},{name:"腰带",type:"special-belt",coexist:["预告价"]},{name:"预告价",type:"special-price"},{name:"仅剩x件",type:"normal",text:""},{name:"x件起售",type:"normal",text:""},{name:"库存不足",type:"normal",text:"库存不足"}],a=e([{name:"视频",image:""}]),r=e([{name:"百亿补贴",image:""},{name:"便宜包邮",image:""},{name:"活动",image:""}]),o=e([{name:"专属价",type:"complex",class:"price-token",text:"",image:"//img11.360buyimg.com/jdphoto/s59x22_jfs/t5812/358/4307623656/1656/b618d6ef/594a3b93N00874224.png"},{name:"山姆价",type:"complex",class:"price-sams",text:"",image:"//img11.360buyimg.com/jdphoto/s56x28_jfs/t7711/149/2077694997/15813/ed60c12c/59a784b3N9089ca4d.png"},{name:"新人价",type:"complex",class:"price-newcomer",text:"",image:"//img11.360buyimg.com/jdphoto/s60x28_jfs/t27901/66/265530648/1420/692fd3e3/5b8ce64aNf6f71e9b.png"},{name:"新人价new",type:"complex2",class:"price-newcomer-new",text:"",image:"https://img12.360buyimg.com/img/s86x28_jfs/t1/172338/39/35928/2869/642e9abbFb7027b96/270b8be5bdfa76ae.png",width:43,height:14},{name:"学生价",type:"complex",class:"price-student",text:"",image:"//img11.360buyimg.com/jdphoto/s60x28_jfs/t1/28916/11/8483/1391/5c762b79E99def58d/fc187d0de0f92504.png"},{name:"PLUS价",type:"complex",class:"price-plus",text:"",image:"//img11.360buyimg.com/jdphoto/s58x28_jfs/t9451/359/415622649/15318/b0943e5d/59a78495N3bd2a9f8.png"},{name:"划线价",type:"special-lineation",text:""},{name:"家庭价",type:"complex",class:"price-family",text:"",image:"//img12.360buyimg.com/img/s84x28_jfs/t1/149730/25/277/6045/5edf2496E25028ca1/f03dd1565e2e8317.png",width:36,height:12},{name:"重逢价",type:"complex",class:"price-meet",text:"",image:"//m.360buyimg.com/cc/s101x36_jfs/t1/134997/9/6859/4358/5f339606E0dd4f283/016c073eb7f07437.png",width:34,height:12},{name:"首单新人价new",type:"complex2",class:"price-newcomer-new",text:"",image:"https://img12.360buyimg.com/img/s86x28_jfs/t1/172338/39/35928/2869/642e9abbFb7027b96/270b8be5bdfa76ae.png",width:43,height:14},{name:"首单新人价",type:"complex",class:"price-newcomer",text:"",image:"//img11.360buyimg.com/jdphoto/s60x28_jfs/t27901/66/265530648/1420/692fd3e3/5b8ce64aNf6f71e9b.png"},{name:"企业价",type:"complex",class:"price-enterprise",text:"",image:"//img12.360buyimg.com/img/s90x30_jfs/t1/153472/7/15230/3212/6009788dEbe4d3951/d1e0500d78146b0c.png"},{name:"企业新人价",type:"complex",class:"price-enterprise",text:"",image:"//img12.360buyimg.com/img/s138x30_jfs/t1/162889/12/3411/5120/6009788cEb4c352a2/1c2d3e1fb572af5d.png"},{name:"问诊",type:"imageTxt",class:"",text:"",image:"//m.360buyimg.com/mobilecal/s86x23_jfs/t1/234073/26/7055/2410/65756fe3Ffe81f675/0d03ecfc14db54b8.png"}]),s=[{priority:e([{name:"自营",type:"image",image:"//img12.360buyimg.com/img/s51x28_jfs/t1/143350/34/8653/1458/5f6428bcEe195b725/cb06e55bffb17531.png"},{name:"京喜直营",type:"image",image:""},{name:"履约",type:"text",class:"performance",text:""},{name:"京东物流",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/15952/7/2003/5832/5c185dd7E3a752a62/00dfa8da23f5a1fd.png"},{name:"X时达",type:"text",class:"timeliness",text:""}]),limit:1},{priority:e([{name:"买贵赔",type:"text",text:"",class:"bugandpay"}]),limit:1},{priority:e([{name:"小区团",type:"combination",class:"tuan-tag",text:"",desc:""}]),limit:1},{priority:e([{name:"sku直搜",type:"image",image:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t5734/347/3788600457/2211/93387e46/59423aeeN58b9ce25.png"},{name:"PLUS专享购",type:"image",image:"//img11.360buyimg.com/jdphoto/s107x28_jfs/t1/110556/14/832/6729/5df87e02E37ad3e0e/d29f42393e157f7e.png"},{name:"精选",type:"image",image:"//img12.360buyimg.com/img/s103x28_jfs/t1/151486/35/220/2355/5f6428bcE71573aea/e476e1856b13b946.png"},{name:"FARFETCH",type:"image",image:"//img11.360buyimg.com/jdphoto/s114x28_jfs/t1/41343/24/1504/775/5cc69fe3E9bd162d8/337aa4419111166d.png"},{name:"京品家电",type:"image",image:"//img12.360buyimg.com/img/s93x28_jfs/t1/119451/31/16552/2609/5f6428bcE622d92dc/8a39b1171ea9c30c.png"},{name:"京品电脑",type:"image",image:"//img12.360buyimg.com/img/s93x28_jfs/t1/154076/16/198/2492/5f6428bcE5d7624ca/9baf50dfc0d4cd3b.png"},{name:"京品数码",type:"image",image:"//img12.360buyimg.com/img/s93x28_jfs/t1/134687/6/10201/2691/5f6428bcEb94b1901/ff1c4d22cc61a2e7.png"},{name:"京品文具",type:"image",image:"//img12.360buyimg.com/img/s93x28_jfs/t1/120224/22/13000/2394/5f6428bcEd1969c62/31822680d2c316b6.png"},{name:"京品手机",type:"image",image:"//img12.360buyimg.com/img/s96x28_jfs/t1/138867/12/8464/6150/5f6428bcE8e2d57e7/7fff20604b92742f.png"},{name:"二手拍拍",type:"image",image:"//img12.360buyimg.com/img/s51x28_jfs/t1/134613/6/10434/1559/5f6428bcE1bdf7430/73228ecdb1831a4d.png"},{name:"艺术品",type:"image",image:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t10540/240/2161662372/1576/bf008be1/59eff91eNf0ba4ba6.png"},{name:"京东国际",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/66045/37/15279/2314/5dca584eEebf2921b/22ae3979a32c3834.png"},{name:"京东超市",type:"image",image:"//img11.360buyimg.com/img/s93x28_jfs/t1/239770/11/928/594/65893913F6609e10f/f737e948410c9421.png"},{name:"京造",type:"image",image:"//img12.360buyimg.com/img/s93x28_jfs/t1/152913/7/205/2649/5f6428bcE8dc7f49d/95d52812348e65e1.png"},{name:"扶贫特产",type:"image",image:"//img12.360buyimg.com/img/s93x28_jfs/t1/154495/20/174/2741/5f6428bdEf3059473/93b233aae011df26.png"},{name:"京鱼智能",type:"image",image:"//img12.360buyimg.com/img/s88x28_jfs/t1/185703/26/1633/3674/608bdd6eE918fe2cf/f3316dd6d4dc960f.png"},{name:"拍卖",type:"image",image:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7426/125/1486234607/1414/b8ce405e/599cf0e6N0b9f60af.png"},{name:"门店有售",type:"image",image:"//img11.360buyimg.com/jdphoto/s115x28_jfs/t1/31201/10/3489/2187/5c7502a0E717299d6/d3d1a72108fd9c2e.png"},{name:"FANBOX",type:"image",image:"//img11.360buyimg.com/jdphoto/s91x28_jfs/t1/30141/7/2413/2381/5c6a54cfE42fed22f/3e3cc92acb4cbf0b.png"},{name:"线下同款",type:"image",image:"//img12.360buyimg.com/img/s94x28_jfs/t1/103690/4/16665/5579/5e7da94fE121bf2cc/46fec299c7e8db8b.png"}]),limit:1},{priority:e([{name:"放心购",type:"image",image:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t28474/79/699858248/2214/bced3f94/5bfb58faNfdbaaf9e.png"},{name:"到店自取",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t8227/250/760846646/2232/aff6a742/59ae3ca2N71dc8645.png"},{name:"新品",type:"image",image:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7378/78/1450098580/1414/a8e80023/599cf490N8eaf23f7.png"}]),limit:2},{priority:e([{name:"政府补贴",type:"image",image:"//img11.360buyimg.com/imagetools/jfs/t1/179129/33/48295/3600/66f22b6bF0bd7bc31/6fcabd986fa28da6.png"},{name:"官方立减",type:"combination",class:"tuan-tag",text:"",desc:""},{name:"跨店满减",type:"text",text:"",class:"cross-store"},{name:"PLUS95折(POP)",type:"image",image:"//img11.360buyimg.com/jdphoto/s106x28_jfs/t30550/48/1317820002/2737/f89267f5/5cdcfc02Na7d8136e.png"},{name:"PLUS95折(自营)",type:"image",image:"//img11.360buyimg.com/jdphoto/s106x28_jfs/t30550/48/1317820002/2737/f89267f5/5cdcfc02Na7d8136e.png"},{name:"限时限量抢购",type:"text",text:""},{name:"京超新人三单礼",type:"proGift",text:"",class:"pro-gift"},{name:"小时购新人券",type:"newUserCoupon",text:"",class:"new-user-coupon",image:"https://img12.360buyimg.com/img/s70x24_jfs/t1/184542/37/30900/1984/637dc44bE831a6f0d/17d4757e5b8d2f44.png"},{name:"促销",type:"text",text:"",class:"reduction"},{name:"优惠券",type:"text",text:"",class:"coupon"},{name:"运费券",type:"text",text:"",class:"coupon-freight"},{name:"运费促销",type:"text",text:"",class:""},{name:"全球购自营包税",type:"image",image:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t12559/358/5333293/1594/c1d92f2f/5a0174ccN4a86d74d.png"},{name:"分期免息",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7702/51/1390972217/2695/d56f9fc/599cf425Ne2ced732.png"},{name:"赠品",type:"image",image:"//img11.360buyimg.com/jdphoto/s28x28_jfs/t13501/220/748441324/1050/f2add5a2/5a128a72N857b1c57.png"},{name:"满赠",type:"image",image:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t14293/213/327359722/1869/c992a068/5a2a340aNb1e0aa8f.png"},{name:"赠豆",type:"image",image:"//img11.360buyimg.com/jdphoto/s28x28_jfs/t12904/231/705484511/705/5ad9e04c/5a128a62Nd05d709b.png"},{name:"促销礼金",type:"proGift",text:"",class:"pro-gift"},{name:"PLUS享免费问诊",type:"text",text:"",class:"freeConsultation"},{name:"新人专享权益",type:"text",text:"",class:"bugandpay"}]),limit:2},{priority:e([{name:"厂商配送",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7891/226/1723911960/2312/c37c6a26/599fdc0eNe3e4977d.png"},{name:"本地仓",type:"image",image:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t7507/91/1460204614/1824/e64a9c4b/599cf570Ncd27b2f9.png"},{name:"商家免邮",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7318/163/1463112656/2654/47848ed8/599cf40eN04d1e4f1.png"},{name:"京尊达",type:"image",image:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t7276/241/1505050742/1966/f1337e08/599cf586Ne5cb3dd6.png"},{name:"京瞬达",type:"image",image:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t22360/254/2192420554/2143/df52c275/5b4c3d8cN6b0e7b3a.png"}]),limit:2},{priority:e([{name:"价保",type:"image",image:"//img11.360buyimg.com/jdphoto/s86x28_jfs/t10087/205/1719717382/1704/5cce1bf0/59e566f0Nfcb46a11.png"},{name:"免费送装",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7969/213/1437419868/2878/5de8c14b/599cf4f9N1e125e9a.png"},{name:"送货上门",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7681/173/1432154683/2027/cf5d60d8/599cf4d1N7f441fb1.png"},{name:"免费安装",type:"image",image:"//img12.360buyimg.com/img/s88x28_jfs/t1/109196/10/8275/2778/5e6767e8E8746c2d2/c7ac7add9197bf65.png"},{name:"安装服务",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7066/233/2178766698/2704/e4a77d51/5992b593N7a4cda24.png"},{name:"到店服务",type:"image",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/83937/20/6664/3749/5d4a9f49Eca02f127/19e871ac77922bf2.png"}]),limit:1}],n=e([{name:"门店预约配送",type:"delivery",text:"",image:"https://m.360buyimg.com/mobilecal/jfs/t1/59293/29/24443/2926/6696314cF80543ee4/666eb34c764de8e5.png",width:24},{name:"小时达",type:"hourIcon",text:"",image:"https://m.360buyimg.com/mobilecal/jfs/t1/59293/29/24443/2926/6696314cF80543ee4/666eb34c764de8e5.png",width:24}]),c=e([{name:"已看过",type:"text",text:"你看过的商品",class:"personalize"},{name:"已买过",type:"text",text:"你买过的商品",class:"personalize"},{name:"已关注",type:"text",text:"你关注的商品",class:"personalize"},{name:"最近常看",type:"text",text:"你最近经常浏览",class:"personalize"},{name:"近期加车",type:"text",text:"近期加车商品",class:"personalize"},{name:"经常购买",type:"text",text:"经常购买商品",class:"personalize"}]),p=e([{name:"PLUS会员店",class:"icon-plus-shop"},{name:"装修联盟",image:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/24919/12/3295/2568/5c25d067Ea0f4e690/9e94e17f36f626d9.png"},{name:"京东好店",class:"icon-good-shop"},{name:"海囤优选店",image:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t1/38357/5/9891/1684/5d118f8aE058324aa/41ad2127f9e45057.png"}]),d=e([{name:"已看过",image:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t12106/279/1935318217/2914/3852d57b/5a2e281cNce54829f.png"},{name:"已买过",image:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t16111/321/257108586/2906/71d79d89/5a2e282eN1153a330.png"},{name:"已关注",image:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t16186/178/326016442/2909/4c8c0be7/5a2e282eN83fcafb8.png"},{name:"最近常看",image:"//img11.360buyimg.com/jdphoto/s148x28_jfs/t14152/70/1924097622/3758/671576e3/5a2e282fN2e35172e.png"},{name:"近期加车",image:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t13570/114/1947915845/2815/bd22145d/5a2e282fNafa8838d.png"},{name:"经常购买",image:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t15436/327/473650211/3067/5a88ddba/5a2e282fN90b2b7e5.png"}]);return{sortPicture:function(e){var a=[],r=t(i,e),o=r[0];if(o){a.push(o);for(var s=1;s<r.length;s++)-1!=(o.coexist||[]).indexOf(r[s].name)&&a.push(r[s])}return a},sortPictureUpper:function(e){return t(a,e).slice(0,1)},sortTitle:function(e){return t(r,e).slice(0,1)},sortPrice:function(e){return t(o,e).slice(0,2)},sortPriceBottomHour:function(e){return t(n,e).slice(0,1)},sortPriceBottom:function(e){return s.reduce(function(i,a){return i.concat(t(a.priority,e).slice(0,a.limit))},[])},sortComment:function(e){return t(c,e).slice(0,1)},sortShop:function(e){return t(p,e).slice(0,1)},sortBottom:function(e){return t(d,e).slice(0,1)},merge:function(e){var t={picture:[],picture_upper:[],title:[],price:[],price_bottom_hour:[],price_bottom:[],comment:[],shop:[],bottom:[]};return Object.keys(t).forEach(function(i){(e||[]).forEach(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e[i]&&t[i]&&(t[i]=t[i].concat(e[i]))});var a=ce["sort"+i.replace(/(?:^|_)(\w)/g,function(e,t){return t.toUpperCase()})];"function"==typeof a&&(t[i]=a.call(ce,t[i]))}),t}}}(),pe={data:null,isFallback:!1,check:function(e){return pe.isFallback=(e.filt_type||e.expression_key)&&pe.data,pe.isFallback},save:function(e){pe.data=e,pe.isFallback=!1}},de="",me=!1,ue=null,ge={qp_disable:"",qp_exclude:""},fe={sf:"",as:"",version:"",pvid:"",enkwd:""},le={ExpressionKey:""},he={state:{searchTips:{type:"",key:"",others:[]},pageInfo:{page:1,pageSize:20,pageCount:1,resultCount:0,bigPageSize:200,span:20},head:{},isMedicineSearch:!1,searchError:{status:!1,reqParams:{}},isNewSearch:!1,loading:!1,loaded:!1,listMode:1,longImgMode:!1,list:[],relatedKeys:[],resultTopicData:{},isPriceFilter:0,bbtf:"",priceStockSwitch:0,topicParams:{hotWare:"",tagId:"",topicCids:"",customId:"",entrance:"",advertId:"",resourceid:""},carInfo:{jdCarIds:"",car_model_id:"",qp_exclude:""},carMtaInfo:{mtest:"",logid:"",pvid:"",hcCid3s:[]}},actions:{_updateSelectCar:function(e){if(console.log("~~~~~~updateSelectCar~~~~~~~~~",e),e){var t=e.jdCarIds,i=e.car_model_id,a=e.qp_exclude;this.carInfo.jdCarIds=t,this.carInfo.car_model_id=i,this.carInfo.qp_exclude=a}},_refresh:function(e,i,a){var r=(0,X.getReportInfo)(),o=e||{},s=o.qp_disable,n=void 0===s?"":s,c=o.qp_exclude,p=void 0===c?"":c,d=o.sf,m=void 0===d?r.sf:d,u=o.as,g=void 0===u?r.as:u,f=o.version,l=void 0===f?r.version:f,h=o.pvid,_=void 0===h?r.pvid:h,y=o.enkwd,b=void 0===y?r.enkwd:y,x=o.entrance,v=o.hotWare,j=o.tagId,P=o.topicCids,I=o.customId,k=o.advertId,S=t(o,["qp_disable","qp_exclude","sf","as","version","pvid","enkwd","entrance","hotWare","tagId","topicCids","customId","advertId"]);le={},this.topicParams={hotWare:v,tagId:j,topicCids:P,customId:I,advertId:k,entrance:x,resourceid:m?$.RESOURCEMAP[m]||"":""},Object.assign(ge,{qp_disable:n,qp_exclude:p}),Object.assign(fe,{sf:m,as:g,version:l,pvid:_,enkwd:b}),S.yhyx=1,"1"==this.isBybtFilter&&(S.filt_type?S.filt_type+=";bybt,M1":S.filt_type="bybt,M1"),S.filt_type?S.filt_type+=";mycar,1":S.filt_type="mycar,1",this._initFilter(S);var w=!!["cid1","cid2","catid"].find(function(e){return(0,J.getFilter)(e)});return S.key||w?(this._resetExtraTab(),this._resetStores(),this._resetPrelude(),this.resetSupermaketFloat(),this._search({key:S.key,isRefresh:!0,ppmsPromise:a,entrance:x,hotWare:v,advertId:k,unitEntrance:S.unitEntrance,tagId:j,topicCids:P,customId:I})):Promise.resolve()},_search:function(){var t=this,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=s.key,d=s.isRefresh,h=s.page,j=s.isReset,I=s.isFallback,k=s.ppmsPromise,A=s.entrance,L=s.hotWare,B=s.advertId,$=s.unitEntrance,K=s.activitySort,Q=s.tagId,ee=s.topicCids,te=s.customId,he=d||!h||1==h;if(this.isNewSearch=he,this.loading&&!he&&!I)return Promise.resolve();var _e=!!["cid1","cid2","catid"].find(function(e){return(0,J.getFilter)(e)});if(!n&&!_e)return Promise.resolve();h&&1!=h&&h%2!=0||(0,X.reportItemExposureToMeridian)();var ye=(0,H.getLocationSync)(),be={key:n,entrance:A,sku:L,yhyx:1==(0,J.getFilter)("redisstore")?1:0,t1:h>=2?ne.t1:"",pagesize:this.pageInfo.pageSize,longitude:ye.longitude,latitude:ye.latitude,unitEntrance:$,oldVersion:this.openSilverHair?"1":""};ee&&(Q||"0"===Q)&&(be.tagId=Q,be.topicCids=ee),A&&(be.customId=te,be.advertId=B),d||(this.pageInfo.page=h||this.pageInfo.page,be.page=this.pageInfo.page),this.carInfo.jdCarIds&&(be.jdCarIds=this.carInfo.jdCarIds),this.carInfo.car_model_id&&(be.car_model_id=this.carInfo.car_model_id);var xe=(0,J.getFilterParams)(),ve=i();this.carInfo.qp_exclude&&(ve|=this.carInfo.qp_exclude),ge.qp_exclude=ve,Object.assign(be,ge,xe),console.log("%c-> ","color: #dd4a68",be),ue=be,be.page&&1!=be.page&&!j||(this.list=[],this.searchTips={},this.relatedKeys=[],this.resultTopicData={},this.littleHornData.isHideLittleHorn=!0,this.showBackToTop=!1,be.page&&1!=be.page||(this.cartInfo.canShow=!1)),this.loading=!0;var je=function(){t.loading=!1,t.loaded=!0};this.searchError.status=!1;var Pe={},Ie="",ke="",Se="",we="";return Promise.all([z.doSearch(be),k]).then(function(i){var s=U(i,1)[0],f=void 0===s?{}:s;if(ue!==be)return Promise.reject({isInvalid:!0});if(0!=f.retcode)return Promise.reject({code:f.code,retcode:f.retcode,message:f.errmsg||f.echo||f.message||"",detail:200,params:be});/^\d{5,}$/.test(n)&&(f=a(f,n));var l=f.data||{},_=l.degradeSet||{},y=l.searchm||{},b=l.hotTag||{wareInfo:[]};if(t.isPriceFilter=l.isPriceFilter||0,t.bbtf=y.bbtf,t.hitGraySubscribe="1"==l.subscribeSwitch,t.priceStockSwitch=l.priceStockSwitch||0,"1"==_.oldVersionDegrade&&(t.openSilverHair=!1),l.oneboxurl&&(!be.page||1==be.page)&&d){var x=l.oneboxurl.match(/^https?:\/\/wq.jd.com\/wxapp(\/pages\/.*)$/);x&&x[1]?(0,W.xgoto)({xcx:{url:x[1],method:"redirectTo"}}):(0,W.xgoto)({h5:{url:l.oneboxurl,method:"redirectTo"}}),(0,X.reportClick)("W_jdgwxcx_searchresult_SmartboxToActivity",{},{eparam:{SubPage:"Smartbox",activityurl:l.oneboxurl,keyWord:n},pageId:"W_jdgwxcx_searchresult"})}Pe.beltShop=l.beltAdpos&&l.beltAdpos[0],Pe.tfs_info=(0,q.getProp)(y,"Head.Query.Sort.tfs_info")||"",Ie=l.adPosId||"",ke=l.adpos&&l.adpos.session_id||"",we=l.adpos&&l.adpos.csid||"";var v=(0,q.getProp)(y,"Head.Query")||{};se=(v.HcCid3s||"").split(";").filter(function(e){return e}),t.carMtaInfo={logid:we,mtest:v.Mtest||"",pvid:ke,hcCid3s:se};var j=y.ObjExist_Statistic||{},P={};if(j&&j.myCar){j.myCar.list&&j.myCar.list.length&&j.myCar.list.map(function(e){e&&e.selected&&(P=e)});try{var I={SubPage:"ProductList",keyWord:t.keyword||"",button_name:P.shortText||"我的爱车",logid:we||"",mtest:v.Mtest||"",pvid:ke||"",opt:"true",categoryId:se||"",cartype_id:P.jdCarIds||"",pos:1,bindStatus:j.myCar.status||"0"};(0,X.reportExposure)("W_jdgwxcx_searchresult_ProductListFilterOutButton_Expo",{},{eparam:I,pageId:"W_jdgwxcx_searchresult_views"})}catch(e){console.log("W_jdgwxcx_searchresult_ProductListFilterOutButton_Expo",e)}}if(t.carInfo={jdCarIds:P.jdCarIds||"",car_model_id:P.modelId||""},Se=v.Mtest||"",be.page&&1!=be.page)W.JD.report.umpBiz({bizid:759,operation:8,result:0,message:"search json success"});else{var k=(0,q.getProp)(y,"Head.Query")||{};if(re=(k.HcCid1s||"").split(";").filter(function(e){return e}),oe=(k.HcCid2s||"").split(";").filter(function(e){return e}),se=(k.HcCid3s||"").split(";").filter(function(e){return e}),Z=1==l.plusMemberType,t.head=(0,q.getProp)(y,"Head")||{},(0,X.initReportInfo)({keyword:t._getCategoryName()||be.key,sf:fe.sf,as:fe.as,pvid:fe.pvid,version:fe.version,enkwd:fe.enkwd,mtest:k.Mtest,upf:(0,q.getProp)(k,"Sort.UPF")||"",act:(0,q.getProp)(k,"Sort.ACT")||"",tfs_info:(0,q.getProp)(k,"Sort.tfs_info")||"",hcCid1s:k.HcCid1s||"",hcCid2s:k.HcCid2s||"",hcCid3s:k.HcCid3s||"",rewrite:l.rewrite||{},requerySearch:k.requerySearch}),Pe.category=y.ObjPicTag,Pe.midTags=y.ObjMidTag,(0,X.reportPtagPv)((0,q.getProp)(y,"Head.Summary.ResultCount"),be.filt_type,be.sort_type,(0,q.getProp)(y,"Head.Query.Sort.tfs_info")),!t.isReportedPv)try{(0,X.reportMeridianPv)({pageId:"W_jdgwxcx_searchresult_views",pparam:{keyWord:be.key||"",SubPage:"ProductList",resourceid:""+(t.topicParams.resourceid||""),aihotspot_id:"1104"==t.topicParams.entrance?t.topicParams.customId:""}}),t.isReportedPv=!0}catch(e){console.log(e)}W.JD.report.umpBiz({bizid:759,operation:1,result:0,message:"search api success"}),(be.topicCids||be.entrance)&&(t.resultTopicData=R(b,t.topicParams,t.keyword)),d?(t._setCategoryName(y.ObjCollection),ie=(0,q.getProp)(y,"ObjNumericalFieldCollection.icon_ids")||[],me=1==(0,q.getProp)(y,"ObjB_TextCollection.hour_reach_tab_new"),ae=(0,G.inCategory)(Y.PPMS_CATEGORY_MAP.ART,[re[0],oe[0],se[0]]),t._initFilterPanel(y,{activity:ie[0],hasArt:ae,yhyx:l.yhyx}),de=(0,q.getProp)(y,"ObjExist_Statistic.HasSecondware")||"",t.listMode=(0,G.getListDefaultMode)(re[0],oe[0],se[0]),t.cartInfo.count=0,W.event.emit("search-refresh")):t._updateFilterPanel("service",{ObjExist_Statistic:Object.assign({},y.ObjExist_Statistic,{HasSecondware:de}),activity:ie[0],hasArt:ae,yhyx:l.yhyx}),le={ExpressionKey:(0,q.getProp)(k,"QueryProcessor.ExpressionKey")},((t.filterPanel.service||{}).list||[]).forEach(function(e){if(-1!=(e.view||"").indexOf("quick"))switch(e.name){case"京东物流":(0,X.reportExposure)("EXPOSE_BAR_SERVICE_JINGDONGWULIU");break;case"新品":(0,X.reportExposure)("EXPOSE_BAR_SERVICE_XINPIN");break;case"拼购商品":(0,X.reportExposure)("EXPOSE_BAR_SERVICE_PINGOU");break;case"拍拍二手":(0,X.reportExposure)("EXPOSE_BAR_PAIPAI_SECOND_HAND")}-1!=(e.view||"").indexOf("banner")&&("ico"!==e.key&&"icon_ids"!==e.key||(0,X.reportExposure)("EXPOSE_BAR_FILTER_BANNER_ACT"))}),t._initExtraTabs({hourReachTab:me});var S=(0,q.getProp)(l,"keyad.data")||[];t._initPrelude({shop_ad:l.shopadpos&&l.shopadpos.length?l.shopadpos[0]:null,shop_loop:Object.assign({},y.ObjC_NumberCollection,{isCarousel:1==k.shopShowCarousel}),shop_plain:S.find(function(e){return 1==e.type}),writer:l.writerBrief||{},car:{hcCid1s:re,keyword:be.key},categoryNew:y.NewObjPicTagMultiTab||[],portal:Object.assign({},S.find(function(e){return 5==e.type}),{keyword:be.key}),banner_jingang:S.find(function(e){return 2==e.type&&1==e.isTop})}).then(function(e){var i=e.prelude1,a=void 0===i?{}:i,r=e.prelude2,o=void 0===r?{}:r,s=a.car;s&&s.info&&s.list&&s.list.length&&t._updateFilterPanel("quick",{car_model_id:s.info.modelId});var n=a.shop_ad,c=n&&-1!=[6,7,8,9,10].indexOf(parseInt(n.style_type))?"immersive":"";t._setSmartboxStyle(c),t.$nextTick(function(){t.$setTimeout(function(){t._calcHeader(),W.event.emit("top-categroy-rendered",o)},50)})}),((0,q.getProp)(y,"supplyLayer")||{}).listMode=t.listMode,t._initInterlude({supplies:(0,q.getProp)(y,"supplyLayer")||{},tags:y.ObjMidTag||[],banner:S.find(function(e){return 2==e.type&&1!=e.isTop}),coupon:S.filter(function(e){return 3==e.type})}),t.searchTips=r(k,pe.isFallback),t.searchTips&&"recommend"===t.searchTips.type&&(Pe.isRecommend=1);var w=(0,q.getProp)(y,"Head.Summary")||{},E=w.Page||{};if(t.pageInfo=Object.assign({},t.pageInfo,{page:parseInt(E.PageIndex)||1,pageSize:parseInt(E.PageSize)||10,pageCount:parseInt(E.PageCount)||1,resultCount:parseInt(w.ResultCount)||0}),t.pageInfo.span=parseInt(t.pageInfo.bigPageSize/t.pageInfo.pageSize),void 0==w.ResultCount||0==w.ResultCount||w.ResultCount<=t.pageInfo.pageSize?z.relationalSearch(be.key).then(function(e){t.relatedKeys=e||[]}):t.relatedKeys=[],void 0==w.ResultCount||0==w.ResultCount){if(pe.check(be)){var C=void 0;return t._restoreFilterState()?(t._search(Object.assign({isFallback:!0},pe.data)),C={isFallback:!0}):(pe.isFallback=!1,t.searchTips={}),Promise.reject(C)}var T=(0,G.getKeywords)(Y.PPMS_KEYWORDS_MAP.MEDICINE);t.isMedicineSearch=-1!=T.indexOf(be.key),t.isMedicineSearch&&(0,X.reportExposure)("EXPOSE_NORESULT_TO_YIYAO"),t.searchTips={},t.list=[],d&&t._renderFilterPanel(),t._saveFilterState(),pe.save({key:n,page:h});var O=(0,q.objectTostring)(be);W.JD.report.umpBiz({bizid:759,operation:9,result:1,message:encodeURIComponent(O)});try{(0,V.draCustomErrorReport)({opId:2,message:"ResultCount=0;",params:O})}catch(e){console.log("【烛笼异常上报失败】",e)}return Promise.reject()}W.JD.report.umpBiz({bizid:759,operation:9,result:0,message:"search no empty"}),t._saveFilterState(),pe.save({key:n,page:h}),t._initPseudoItem({rank:(0,q.getProp)(y,"oIntersectionObj.data")||[]});var D="1"==y.showCart;t.cartInfo.canShow=D,t.cartInfo&&t.cartInfo.count>0&&t.cartInfo.canShow&&(0,X.reportExposure)(" W_jdgwxcx_searchresult_ProductListCartexpo",{},{eparam:{SubPage:"ProductList",keyWord:be.key},pageId:"W_jdgwxcx_searchresult"}),t.littleHornData.isHideLittleHorn=!1,t.initSupermaketFloat((0,q.getProp)(y,"RedPacketv2")||{})}t._updateInterlude({adshop:l.beltAdpos&&l.beltAdpos[0]||{}});var F=l.adpos||{};c(F,!be.page||1==be.page);var N=l.supportWares||{},M=l.hotRankWare||[],A=o(y.Paragraph||[]),L=p(F.data,A),B=u(N,A);return M=Array.isArray(M)&&M.map(function(e){if(e.isTopSku=-1!=["4"].indexOf(e.type),e.businessPrice&&e.businessPrice>0&&(e.isPgTopSku=-1!=["5"].indexOf(e.type),e.businessPriceValue=(0,q.formatPrice)(e.businessPrice)),4==e.type){var t=e.price&&e.price.value;(0,X.reportExposure)("W_jdgwxcx_searchresult_MainSkuExpo",{},{eparam:{skuid:e.wareid,cid3:e.catid,sku_price:t},pageId:"W_jdgwxcx_searchresult_views"})}return e.Content=e.Content||e.content,e}).slice(0,2),{list:B=g({list:B=m(B=[].concat(e(M),e(B)),L),startPoint:t.list.length,page:t.pageInfo.page,keyword:be.key,tfs_info:(0,q.getProp)(y,"Head.Query.Sort.tfs_info"),Mtest:Se,kw:l.kw,abTest:l.abData,topicParams:t.topicParams,openSilverHair:t.openSilverHair}),tuanText:y.tuanText,priceTags:y.priceTag,degradeSet:_}}).then(function(i){var a=i.list,r=void 0===a?[]:a,o=i.tuanText,s=i.priceTags,n=i.degradeSet,c=[],p=[],m=[],u=[],g=[],h=[],I=[],k=[],R=[],A=t._hasServiceFilter("211限时达");r.forEach(function(e){p.push(e.wareid),e.isStore||(c.push(e.wareid),(0!=(2&e.productext)||e.isYushou)&&m.push(e.wareid),0!=(2&e.productext)&&g.push(e.wareid),e.isYushou&&u.push(e.wareid),h.push([e.wareid,0!=(8192&e.productext)?1:0,0!=(16384&e.productext)?1:0,0!=(1024&e.productext)?1:0,e.catid,e.vender_id||0,parseInt(e.ico)||0].join("_")),e.isPaimai&&I.push(e.wareid),e.cid2&&e.catid&&e.vender_id&&k.push([e.wareid,e.cid2,e.catid,e.vender_id,0!=(1024&e.productext)?1:0].join(",")))});var L=n||{},B=L.comment_degrade,H=void 0===B?"0":B,q=L.waistband_degrade,Y=void 0===q?"0":q,G=L.auction_degrade,J=void 0===G?"0":G,$=L.presale_degrade,V=void 0===$?"0":$,K=L.baitiao_degrade,Q="0"===H,Z="0"===V,ee="0"===Y,te="0"===J,ie="0"===(void 0===K?"0":K);return Promise.all([z.getPriceAndStock(t.priceStockSwitch?[]:c,3,t.isPriceFilter),z.getComments(Q?[]:p,!0),z.getYuyueOrYushou(m,g,u,Z),z.getHidePrice(Z?[]:m),z.getBeltInfo(ee?[]:h),z.getPaimaiInfo(te?[]:I),z.getBaitiaoInfo(ie?[]:k)]).then(function(e){var i=U(e,7),a=i[0],n=(a=void 0===a?{}:a).price,c=void 0===n?{}:n,p=a.stock,d=void 0===p?{}:p,m=a.priceTag,u=void 0===m?{}:m,g=i[1],h=void 0===g?{}:g,j=i[2],I=void 0===j?{}:j,k=i[3],C=void 0===k?{}:k,L=i[4],B=void 0===L?{}:L,H=i[5],z=void 0===H?{}:H,q=i[6],Y=void 0===q?{}:q;return W.JD.report.umpBiz({bizid:759,operation:18,result:0,message:"search product attr success"}),r.forEach(function(e){var i=void 0,a=t.priceStockSwitch?e.priceInfo:c[e.wareid],r=t.priceStockSwitch?e.stockInfo:d[e.wareid],n=t.priceStockSwitch?s:u,p=Q?e.commentInfo:h[e.wareid],m=Z?e.preSaleInfo:I[e.wareid],g=Z?e.hidePresalePrice:C[e.wareid],f=ee?e.bandInfo:B[e.wareid],l=te?e.auctionInfo:z[e.wareid],j=ie?e.baitiaoInfo:Y[e.wareid],k=ce.merge([e.tags,i=y(e,a,g,n),b(e,r),x(m,a),P(f),w(j),{picture_upper:[]},T(e),O(e,i),D(e),F(e),N(e)]);if(_(e,a,m,g),v({item:e,comment:p,isBlur:!0,openSilverHair:t.openSilverHair}),M(e),["hide","yushou"].indexOf(e.price.type)>-1?k.price=[]:e.isPaimai?(k.price=[],k.price_bottom=ce.sortPriceBottom(["拍卖"]),e.comment="",e.goodrate="",S(e,l)):e.isPingou&&(k.price=[],E(e,a)),e.isTuan){var L=[{name:"小区团",text:"小区团",desc:o}];k.price_bottom.some(function(e){return"自营"==e.name})&&L.push("自营"),k.price_bottom=ce.sortPriceBottom(L)}if(e.tags=k,A){var U=r||{};R.push([e.wareid,e.wareWeight||0,U.d||"-1",U.e||"-1"].join("|"))}}),l(f(r,t.list.length))}).then(function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!be.page||1==be.page||j)t.list=i.slice(0,6),t.$nextTick(function(){var a;(a=t.list).push.apply(a,e(i.slice(6)))});else{var a;(a=t.list).push.apply(a,e(i))}var r=function e(){e.exec||(e.exec=!0,be.page&&1!=be.page||!d||(t._renderFilterPanel(),t.renderSupermaketFloat()),W.event.emit("list-rendered",i),t.$setTimeout(function(){je(),!t.loaded||t.isNewSearch&&t.loading||t.activeExtraTab||!t.isSupportNav||(0,X.reportExposure)("W_jdgwxcx_searchresult_ProductListViewHistoryexpo",{},{eparam:{SubPage:"ProductList",keyWord:t.keyword},pageId:"W_jdgwxcx_searchresult"})},300))};return t.$nextTick(r),t.$setTimeout(r,500),R.length&&z.getBendicang(R).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};i.forEach(function(t){if(e[t.wareid]){var i=C(e[t.wareid]);t.tags.price_bottom=ce.sortPriceBottom([].concat(t.tags.price_bottom,i.price_bottom))}})}),i})}).catch(function(e){if(e&&(e.isInvalid||e.isFallback))return Promise.reject();if(je(),e&&(e.code||e.retcode)){var i=e.retcode||e.code;e.error?"number"==typeof e.detail&&(i=e.detail):e.code&&W.JD.report.umpBiz({bizid:759,operation:40,result:e.code,message:e.message});var a=i||1,r=(0,q.objectTostring)(e.params||{}),o=e.errmsg||e.echo||e.message,s="code="+e.code+"&subcode="+e.retcode+"&httpCode="+e.detail+"&message="+o+"&params="+r;be.page&&1!=be.page?W.JD.report.umpBiz({bizid:759,operation:8,result:a,message:s}):W.JD.report.umpBiz({bizid:759,operation:1,result:a,message:s});try{(0,V.draCustomErrorReport)({opId:2,message:s})}catch(e){console.log("【烛笼异常上报失败】",e)}}if(t.isPriceFilter=0,e&&e.error){t.searchError={status:!0,reqParams:{key:n,isRefresh:d,page:h,isReset:j,isFallback:I}};var c="code="+e.code+"&httpCode="+JSON.stringify(e.detail),p=e.code;return"number"==typeof e.detail&&(p=e.detail),W.JD.report.umpBiz({bizid:759,operation:39,result:p,errMassage:c}),Promise.reject()}var m=[TypeError,RangeError,SyntaxError,ReferenceError];if(e&&m.filter(function(t){return e instanceof t}).length){W.JD.report.umpBiz({bizid:759,operation:9,result:2,message:e});try{(0,V.draCustomErrorReport)({opId:2,message:"代码逻辑报错"})}catch(e){console.log("【烛笼异常上报失败】",e)}}}).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];(0,X.reportItemExposure)(e,be.page,Pe.beltShop,Pe.midTags,Pe.category,Pe.isRecommend,ge,xe,ne,Pe.tfs_info),(0,X.reportNewItemExposureToMeridian)(e,{keyWord:t.keyWord,sortType:t.sortType,activitySort:K,head:t.head}),(0,X.reportItemToAd)(e,be.page,be.key,Ie,ke,ne.csid)}).catch(function(e){console.error(e)})}}};exports.store=he;
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/search.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/smartbox.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.store=void 0;var e=require("./filter.store.js"),r=require("../managers/report.manager.js");exports.store={state:{searchbar:{isActive:!1,darkList:[],extraKeys:[],specialStyle:"",category:{id:"",name:""},version:""}},actions:{_initSmartbox:function(e){if(!e&&!this.searchbar.category.id)return this._showSmartbox(),!0},_updateCategory:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";this.searchbar.category.id=e,this.searchbar.category.name=r},_setCategoryName:function(e){var r=this.searchbar.category.id;if(r&&e)for(var t="",a=[e.cid1||[],e.cid2||[],e.catid||[]],i=0;i<a.length;i++)if(t=a[i].find(function(e){return e.Classification==r}))return void(this.searchbar.category.name=t.Name)},_getCategoryName:function(){var e=this.searchbar.category||{};if(e.id)return e.name},_handleDarkText:function(e){if(e&&"string"==typeof e)return this.searchbar.darkList=e.split("||").map(function(e){var r=(e||"").split("^");return{searchKey:(r[0]||"").trim(),showKey:(r[1]||r[0]||"").trim(),config:(r[2]||"").trim(),url:(r[3]||"").trim(),entrance:(r[4]||"").trim(),customId:(r[5]||"").trim(),advertId:(r[6]||"").trim()}}).filter(function(e){return e.searchKey&&e.showKey}),(0,r.reportExposure)("EXPOSE_SMARTBOX_DARKTEXT"),(0,r.reportExposure)("W_jdgwxcx_searchresult_SmartboxCiphertextexpo",{},{eparam:{SubPage:"Smartbox",keyWord:this.searchbar.darkList&&this.searchbar.darkList[0]&&this.searchbar.darkList[0].searchKey,source:"",positionid:1},pageId:"W_jdgwxcx_searchresult"}),this.searchbar.darkList},_addExtraKey:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.type,t=e.key,a=e.value,i=e.name,s=e.tagname;r&&t&&a&&s&&this.searchbar.extraKeys.push({type:r,key:t,value:a,name:i,tagname:s})},_delExtraKey:function(e){return this.searchbar.extraKeys.splice(e,1)[0]},_clearExtraKeys:function(){this.searchbar.extraKeys=[]},_reviewExtraKeys:function(){var r=this.searchbar.extraKeys;if(r&&r.length){var t=[];r.forEach(function(r){(0,e.getFilter)(r.key).toString().indexOf(r.value)>-1&&t.push(r)}),this.searchbar.extraKeys=t}},_showSmartbox:function(){this.searchbar.category.id&&(this.keyword=""),this.searchbar.isActive=!0,this.$nextTick(function(){(0,r.reportMeridianPv)({pageId:"W_jdgwxcx_searchmiddle_views"})})},_hideSmartbox:function(){this.searchbar.isActive=!1},_setSmartboxStyle:function(e){this.searchbar.specialStyle=e}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/smartbox.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list/stores/supermarket.store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.store=void 0;var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},t=require("../../model/search-index.js");exports.store={state:{hideSupermaket:!0,supermarketConponInfo:{}},actions:{closeSupermaketFloat:function(){this.hideSupermaket=!0},initSupermaketFloat:function(t){if(t&&"object"===(void 0===t?"undefined":e(t))&&Object.values(t).length){var o=!1;void 0!==t.rewardIdent&&null!=t.rewardIdent&&""!==t.rewardIdent||(o=!0),"0"==t.rewardIdent?t.discount&&t.quota&&t.displayText||(o=!0):t.totalMoney&&t.displayText||(o=!0),o||(t.discount&&(t.discount=parseFloat(parseFloat(t.discount).toFixed(2))),t.quota&&(t.quota=parseFloat(parseFloat(t.quota).toFixed(2))),t.totalMoney&&(t.totalMoney=parseFloat(parseFloat(t.totalMoney).toFixed(2))),this.supermarketConponInfo=t)}},renderSupermaketFloat:function(){var e=this,o=this.supermarketConponInfo;o&&o.receiveKey&&(0,t.drawSupermarketCoupon)(o.receiveKey).then(function(t){1==t&&(e.hideSupermaket=!1)})},resetSupermaketFloat:function(){var e=this.supermarketConponInfo;(0==this.hideSupermaket||e&&Object.values(e).length)&&(this.hideSupermaket=!0,this.supermarketConponInfo={})}}};
},{isPage:false,isComponent:false,currentFile:'pages/search/list/stores/supermarket.store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/list_old/sopMark.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var s=/s\d+x\d+_jfs/.exec(e),i=[];return s&&s[0].replace(/s(\d+)x(\d+)_jfs/,function(e,s,c){i=[s/2,c/2]}),i}function s(e,s){var i=e.pfdt,c=e.pf;if(i&&i.t){var a="";switch(i.t){case"1":a="每满"+i.m+"减"+i.j;break;case"2":a="满"+i.m+"减"+i.j;break;case"3":a=i.m+"免"+i.j;break;case"4":a=i.m+"元"+i.j+"件";break;case"5":a=i.m+"件"+i.j+"折"}a&&(s["满减详细"].items.push(a),s["满减详细"].flag=!0)}else if(c&&c.length>0)for(var t=(c=c.filter(function(e){return 4==e||5==e||58==e})).length-1;t>=0;--t)switch(c[t]){case"4":s["赠豆"].flag=!0;break;case"5":s["赠品"].flag=!0;break;case"58":s["满赠"].flag=!0}}function i(e,s){var i=e.coupon;if(i){var a=i.t,t=i.m,o=i.j,p=i.d,f=(0,c.convertToPriceFormat)(t)||t,m=(0,c.convertToPriceFormat)(o)||o,d=s["券促销"];if(0==a)o>0&&(d.items.push(m+"元京券"),d.flag=!0);else if(1==a)t>0&&o>0&&(d.items.push("领券满"+f+"减"+m),d.flag=!0);else if(3==a){var r=p&&p.info||[];if(1==r.length){var g=r[0],u=((10*g.discount).toFixed(1)+"").replace(/\.0$/,""),n=(0,c.convertToPriceFormat)(g.quota)||g.quota;d.items.push("领券满"+n+"享"+u+"折"),d.flag=!0}else if(r.length>1){var b=r.map(function(e){return((10*e.discount).toFixed(1)+"").replace(/\.0$/,"")}).sort(function(e,s){return e-s}).slice(0,3);d.items.push("领券"+b.join("/")+"折"),d.flag=!0}}else 4==a&&t>0&&o>0&&(d.items.push("领券每满"+f+"减"+m),d.flag=!0)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.priceTagHandle=exports.initActInfoPre=exports.getJfsImgSize=exports.sopMark=void 0;var c=require("../common/js/utils"),a={bigPicModeCids:"|1315|1316|1319|1672|1318|6144|11729|",findSimilarCid1s:"|1315|1318|1672|11729|",samShopids:"|598847|680887|",samCardShopids:"|141955|"},t=[],o={};exports.sopMark=function(c,t,p){var f=[],m=[],d=[],r=void 0,g=void 0,u=void 0;(2&c.productext||4096&c.sku_mark||c.isFsku)&&(r=!0),0!=(2&c.productext)&&(g=!0),0!=(4096&c.sku_mark)&&(u=!0);var n=0;if((0==(4096&c.flags)&&100!=c.venderType&&110!=c.venderType||0!=(4096&c.productext)&&1==c.isnoZY||"1000353065"==c.vender_id)&&1!=c.self_run){if(0!=(1&c.property_flag)){var b="//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/15952/7/2003/5832/5c185dd7E3a752a62/00dfa8da23f5a1fd.png",j=e(b);m.push({src:b,size:j})}}else{var h="//img11.360buyimg.com/jdphoto/s48x28_jfs/t1/12264/37/1979/1085/5c185d6dEba7743da/c5ab4d78f8bf4d90.png",x=e(h);m.push({src:h,size:x}),n=1}var y=function(){if(c.pfex&&1==c.pfex.plus95&&1==p){var s="//img11.360buyimg.com/jdphoto/s106x28_jfs/t30550/48/1317820002/2737/f89267f5/5cdcfc02Na7d8136e.png",i=e(s);m.push({src:s,size:i,name:"plus专属95折"})}};if(1!==n&&y(),1==c.fxg){var l="//img11.360buyimg.com/jdphoto/s68x28_jfs/t1/20597/24/8/837/5c064d64E0bcfa199/f77e134f6616182c.png",_=e(l);m.push({src:l,size:_})}if(1==c.axg){var v="//img11.360buyimg.com/jdphoto/s68x28_jfs/t1/67443/8/1207/2047/5cf7593dE0e649309/fe036f976c4fcd7b.png",N=e(v);m.push({src:v,size:N})}if(1===n&&y(),1==c.sendService){var z="//img11.360buyimg.com/jdphoto/s68x28_jfs/t7276/241/1505050742/1966/f1337e08/599cf586Ne5cb3dd6.png",k=e(z);m.push({src:z,size:k})}if(0!=(4096&c.flags)&&0==(32&c.sku_mark)&&0!=(4096&c.productext)){var P="//img11.360buyimg.com/jdphoto/s88x28_jfs/t7891/226/1723911960/2312/c37c6a26/599fdc0eNe3e4977d.png",E=e(P);m.push({src:P,size:E})}if("1000076153"==c.shop_id&&0!=(131072&c.productext2)){var w="//img11.360buyimg.com/jdphoto/s68x28_jfs/t22360/254/2192420554/2143/df52c275/5b4c3d8cN6b0e7b3a.png",S=e(w);m.push({src:w,size:S})}var T=0;if(t){var M=o[c.ico];if(M){var F=t[M];if(T<2&&F){var q=void 0,I=e(q=F.logo2?F.logo2:F.cname);f.push({src:q,size:I}),T++}}}if(T<2&&0!=(8388608&c.productext)){var L="//img11.360buyimg.com/jdphoto/s100x28_jfs/t7597/78/1439801434/2667/5d29b409/599cf128N4a0d891e.png",U=e(L);f.push({src:L,size:U}),T++}if(T<2&&"10123029"==c.vender_id){var A="//img11.360buyimg.com/jdphoto/s114x28_jfs/t1/41343/24/1504/775/5cc69fe3E9bd162d8/337aa4419111166d.png",C=e(A);f.push({src:A,size:C}),T++}if(T<2&&c.jpLabel){var O=void 0;switch(c.jpLabel){case"stationery":O="//img11.360buyimg.com/jdphoto/s88x28_jfs/t28012/170/1498540272/2023/186f2658/5ce24705Nb0711465.png";break;case"computer":O="//img11.360buyimg.com/jdphoto/s88x28_jfs/t28402/133/1181098409/2147/8fbd61fa/5ce24709Nfc8c3b24.png";break;case"digital":O="//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/53625/20/595/2529/5ce24700E1c3c7127/19b0623cc6a7b5da.png";break;case"phone":O="//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/66511/3/2872/1955/5d118f22Edc5c0ea0/dd426d77193773bc.png";break;default:O=""}if(O){var D=e(O);f.push({src:O,size:D}),T++}}if(T<2&&0!=(16&c.productext2)){var H="//img11.360buyimg.com/jdphoto/s68x28_jfs/t10540/240/2161662372/1576/bf008be1/59eff91eNf0ba4ba6.png",J=e(H);f.push({src:H,size:J}),T++}if(T<2&&"13765"==c.cid1){var $="//img11.360buyimg.com/jdphoto/s48x28_jfs/t27154/326/2525821085/883/401fa607/5c04f3acN34087c51.png",G=e($);f.push({src:$,size:G}),T++}if(T<2&&0!=(1024&c.productext)){var Y="//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/86034/31/2611/755/5dd20a29Ea1281eee/72ed62f404d433e7.png",Z=e(Y);f.push({src:Y,size:Z}),T++}if(c.worldwide&&2==c.worldwide){var B="//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/86034/31/2611/755/5dd20a29Ea1281eee/72ed62f404d433e7.png",K=e(B);f.push({src:B,size:K}),T++}if(T<2&&0!=(1073741824&c.productext2)){var Q="//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/17614/7/11567/855/5c9054f5E476f96ed/a47f42e498f5d6ba.png",R=e(Q);f.push({src:Q,size:R}),T++}if(T<2&&0!=(262144&c.productext)){var V="//img11.360buyimg.com/img/jfs/t1/239770/11/928/594/65893913F6609e10f/f737e948410c9421.png",W=e(V);f.push({src:V,size:W}),T++}if(T<2&&3==c.isNSNGgoods){var X="//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/15798/3/2236/912/5c1b4d16Efb81ec7c/a280c671eda26a8d.png",ee=e(X);f.push({src:X,size:ee}),T++}if(T<2&&"1"==c.jzfp){var se="//img11.360buyimg.com/jdphoto/s88x28_jfs/t15094/106/2539531431/2519/73b32d3f/5aa74c0bN677991b0.png",ie=e(se);f.push({src:se,size:ie}),T++}if(T<2&&"299330"==c.brand_id){var ce="//img11.360buyimg.com/jdphoto/s61x35_jfs/t11623/159/1253379604/2040/77aae356/5a41b795N0be954ef.png",ae=e(ce);f.push({src:ce,size:ae}),T++}if(T<2&&~a.samShopids.indexOf("|"+c.shop_id+"|")){var te="//img11.360buyimg.com/jdphoto/s56x18_jfs/t1/9726/39/10090/1364/5c1cb3e3E5b91a8be/3fa2d1cde70c7fcc.png",oe=e(te);f.push({src:te,size:oe}),T++}if(T<2&&"663284"==c.vender_id){var pe="//img11.360buyimg.com/jdphoto/s90x28_jfs/t7945/259/1414728762/2793/9402ea84/599cf0fdNd5cb04aa.png",fe=e(pe);f.push({src:pe,size:fe}),T++}if(T<2&&1==c.isStoreOnSale){var me="//img11.360buyimg.com/jdphoto/s115x28_jfs/t1/14943/2/13774/852/5ca1ae72Eb787a259/99fd54e8761f2eac.png",de=e(me);f.push({src:me,size:de}),T++}if(T<2&&1==c.fqy&&"13765"!=c.cid1){var re="//img11.360buyimg.com/jdphoto/s48x28_jfs/t27154/326/2525821085/883/401fa607/5c04f3acN34087c51.png",ge=e(re);f.push({src:re,size:ge}),T++}if(T<2&&1==c.isfanbox){var ue="//img11.360buyimg.com/jdphoto/s91x28_jfs/t1/20788/33/7727/1023/5c6e1369E8176d900/8b9506885739bb10.png",ne=e(ue);f.push({src:ue,size:ne}),T++}var be={};if([{type:"image",name:"sku直搜",src:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t5734/347/3788600457/2211/93387e46/59423aeeN58b9ce25.png"},{type:"dom",name:"分期用",src:""},{type:"dom",name:"专属价",src:"//img11.360buyimg.com/jdphoto/s59x22_jfs/t5812/358/4307623656/1656/b618d6ef/594a3b93N00874224.png"},{type:"dom",name:"山姆价",src:"//img11.360buyimg.com/jdphoto/s56x28_jfs/t7711/149/2077694997/15813/ed60c12c/59a784b3N9089ca4d.png"},{type:"dom",name:"学生价",src:"//img11.360buyimg.com/jdphoto/s60x22_jfs/t1/32026/2/2776/998/5c6e950aE1e2b1aa9/fdae324dc26fbd9f.png"},{type:"dom",name:"新人价",src:"//img11.360buyimg.com/jdphoto/s60x28_jfs/t27901/66/265530648/1420/692fd3e3/5b8ce64aNf6f71e9b.png"},{type:"dom",name:"PLUS价",src:"//img11.360buyimg.com/jdphoto/s58x28_jfs/t9451/359/415622649/15318/b0943e5d/59a78495N3bd2a9f8.png"},{type:"image",name:"价保",src:"//img11.360buyimg.com/jdphoto/s86x28_jfs/t10087/205/1719717382/1704/5cce1bf0/59e566f0Nfcb46a11.png"},{type:"image",name:"安装服务",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7066/233/2178766698/2704/e4a77d51/5992b593N7a4cda24.png"},{type:"image",name:"免费送装",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7969/213/1437419868/2878/5de8c14b/599cf4f9N1e125e9a.png"},{type:"image",name:"送货上门",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7681/173/1432154683/2027/cf5d60d8/599cf4d1N7f441fb1.png"},{type:"image",name:"商家免邮",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7318/163/1463112656/2654/47848ed8/599cf40eN04d1e4f1.png"},{type:"dom",name:"券促销",src:"",items:[]},{type:"dom",name:"满减详细",src:"",items:[]},{type:"dom",name:"商品限时限量抢购",src:"",items:[]},{type:"image",name:"秒杀",src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7867/19/1452018090/1756/1c57bcf8/599cf3f5N7dbe95e5.png"},{type:"image",name:"赠品",src:"//img11.360buyimg.com/jdphoto/s28x28_jfs/t13501/220/748441324/1050/f2add5a2/5a128a72N857b1c57.png"},{type:"image",name:"满赠",src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t14293/213/327359722/1869/c992a068/5a2a340aNb1e0aa8f.png"},{type:"image",name:"赠豆",src:"//img11.360buyimg.com/jdphoto/s28x28_jfs/t12904/231/705484511/705/5ad9e04c/5a128a62Nd05d709b.png"},{type:"image",name:"全球购自营包税",src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t12559/358/5333293/1594/c1d92f2f/5a0174ccN4a86d74d.png"},{type:"image",name:"分期免息",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7702/51/1390972217/2695/d56f9fc/599cf425Ne2ced732.png"},{type:"image",name:"到店自取",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t8227/250/760846646/2232/aff6a742/59ae3ca2N71dc8645.png"},{type:"image",name:"商场同款",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7711/124/1421338369/2548/ac71213f/599cf47eN55c9cbb5.png"},{type:"image",name:"新品",src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7378/78/1450098580/1414/a8e80023/599cf490N8eaf23f7.png"},{type:"image",name:"安装服务",src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t7066/233/2178766698/2704/e4a77d51/5992b593N7a4cda24.png"}].map(function(s){if(s.flag=!1,s.src){var i=e(s.src);s.size=i}be[""+s.name]=s}),"1"!=c.isActualServ&&2!=c.isFreeLoad||(be["安装服务"].flag=!0),1==c.freeMark?be["免费送装"].flag=!0:2==c.freeMark&&(be["送货上门"].flag=!0),3==c.freeMark&&(be["商家免邮"].flag=!0),i(c,be),s(c,be),0!=(33554432&c.productext)||0!=(512&c.productext)){var je="//img11.360buyimg.com/jdphoto/s48x28_jfs/t7378/78/1450098580/1414/a8e80023/599cf490N8eaf23f7.png",he=e(je);d.push({src:je,size:he}),be["新品"].flag=!0}if(0!=(4&c.productext2)&&(be["到店自取"].flag=!0),c.isFsku){var xe="//img11.360buyimg.com/jdphoto/s128x28_jfs/t5734/347/3788600457/2211/93387e46/59423aeeN58b9ce25.png";d=[{src:xe,size:e(xe)}],be["sku直搜"].flag=!0}var ye=[],le=Number(c.userPsnProductNew).toString(2);0!=(16&c.userPsnProductNew)?ye.push({src:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t12106/279/1935318217/2914/3852d57b/5a2e281cNce54829f.png",width:"64"}):0!=(32&c.userPsnProductNew)?ye.push({src:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t16111/321/257108586/2906/71d79d89/5a2e282eN1153a330.png",width:"64"}):0!=(64&c.userPsnProductNew)?ye.push({src:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t16186/178/326016442/2909/4c8c0be7/5a2e282eN83fcafb8.png",width:"64"}):le.length>=33&&"1"===le.substr(-33,1)?ye.push({src:"//img11.360buyimg.com/jdphoto/s148x28_jfs/t14152/70/1924097622/3758/671576e3/5a2e282fN2e35172e.png",width:"74"}):le.length>=34&&"1"===le.substr(-34,1)?ye.push({src:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t13570/114/1947915845/2815/bd22145d/5a2e282fNafa8838d.png",width:"64"}):le.length>=35&&"1"===le.substr(-35,1)&&ye.push({src:"//img11.360buyimg.com/jdphoto/s128x28_jfs/t15436/327/473650211/3067/5a88ddba/5a2e282fN90b2b7e5.png",width:"64"});var _e=[];return 1==c.decoration&&_e.push({src:"//img11.360buyimg.com/jdphoto/s88x28_jfs/t1/24919/12/3295/2568/5c25d067Ea0f4e690/9e94e17f36f626d9.png",size:[44,14]}),_e.length<1&&1==c.good_shop?_e.push({src:"//img11.360buyimg.com/jdphoto/s115x28_jfs/t1/8474/1/14098/983/5c6272baE9587a9fc/550b9688103af3c4.png",bsrc:"//img11.360buyimg.com/jdphoto/s75x28_jfs/t1/17780/15/6750/751/5c6272baEdd6a2ac4/fa14d0eabf2bbafe.png",size:[57.5,14],bsize:[37.5,14]}):_e.length<1&&2==c.good_shop&&_e.push({src:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t1/38357/5/9891/1684/5d118f8aE058324aa/41ad2127f9e45057.png",bsrc:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t1/38357/5/9891/1684/5d118f8aE058324aa/41ad2127f9e45057.png",size:[34,14],bsize:[34,14]}),{commentPrefix:m.slice(0,3),titlePrefix:f,priceAffix:d,priceTags:be,yuyue:r,uniqueMark:ye,shopPrefixTag:_e,yuyueSkus:g,yushouSkus:u}},exports.getJfsImgSize=e,exports.initActInfoPre=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if((t=e)&&0!=t.length){for(var s=0,i=t.length;s<i;++s){var c=t[s],a=c.actid.split("|");c.actMark=parseInt(a[0],10),c.beginTime=c.startTime?Date.parse(c.startTime):0,c.endTime=c.endTime?Date.parse(c.endTime):0,c.cid2s=c.cid2s?c.cid2s.split("|"):[],c.catids=c.catids?c.catids.split("|"):[],c.qt=parseInt(c.qt||"1",10),s<7?(c.rd="0-3-"+(2*s+9),c.crd="0-3-"+(2*s+10),c.mrd="0-9-"+(2*s+39),c.mcrd="0-9-"+(2*s+40)):(c.rd="0-3-23",c.crd="0-3-24",c.mrd="0-9-53",c.mcrd="0-9-54");for(var p=0,f=a.length;p<f;++p)o[a[p]]=c.actMark}return o}},exports.priceTagHandle=function(e){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=s.up&&s.up.split(",")[0];if("tkp"===i&&s.tkp>0)e["专属价"].flag=!0,e["专属价"].price=s.tkp;else if("sp"===i&&s.sp>0)e["山姆价"].flag=!0,e["山姆价"].price=s.sp;else if("stp"===i&&s.stp)e["学生价"].flag=!0,e["学生价"].price=s.stp;else if(s.newUser)e["新人价"].flag=!0,e["新人价"].price=s.newUser.price;else if("pp"===i&&s.pp>0||"tpp"===i&&s.tpp>0){var c=s.pp&&s.pp>0?s.pp:s.tpp;e["PLUS价"].flag=!0,e["PLUS价"].price=c}return e};
},{isPage:false,isComponent:false,currentFile:'pages/search/list_old/sopMark.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/model/search-index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!e||!e.length)return o.default.resolve([]);var t={source:c.ENV.isM&&3||c.ENV.isSq&&4||5,search:e.join(",")};return(0,u.default)({data:t,timeout:2500,functionId:"searchWaistBandApplet"}).then(function(e){var t=e.body,r=void 0===t?{}:t,n=[];return 0==r.retCode&&(n=r.data),n}).catch(function(e){return[]})}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!e||!e.length)return o.default.resolve({});var t={clientType:1,version:"v2",skuids:e.join(","),source:c.ENV.isXcx?"wxapp_search":""};return(0,u.default)({data:t,timeout:3e3,functionId:"searchWareCommentApplet"}).then(function(e){var t=e.body,r=void 0===t?{}:t,n={},o=[];return 0==r.errcode&&(o=(0,c.getProp)(r,"result.commentSummaries")||[]).forEach(function(e){n[e.SkuId]=e}),a.JD.report.umpBiz({bizid:f,operation:6,result:0,message:"comment success"}),0===o.length&&a.JD.report.umpBiz({bizid:f,operation:7,result:0,message:"comment empty"}),n}).catch(function(e){a.JD.report.umpBiz({bizid:f,operation:6,result:1,message:"comment fail"})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.drawSupermarketCoupon=exports.getShopIsShieldZY=exports.delFavorite=exports.addFavorite=exports.getSwitchSkus=exports.getShopByVenderId=exports.relationalSearch=exports.addCart=exports.getBendicang=exports.getBaitiaoInfo=exports.getPaimaiInfo=exports.getBeltInfo=exports.getHidePrice=exports.getYuyueOrYushou=exports.getComments=exports.getPriceAndStock=exports.getFilterAttr=exports.doSearch=void 0;var o=e(require("../../../libs/promise.min")),i=require("../../../common/userinfo_wqvue"),a=require("../common/js/base.js"),u=e(require("../common/js/fetchNew.js")),c=require("../common/js/utils.js"),s=require("../../../common/request/request"),d=require("../constants/constant.js"),f=759;exports.doSearch=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t={datatype:c.ENV.isXcx?4:1,pageId:"W_jdgwxcx_searchresult"};if(c.ENV.isXcx){var r="function"==typeof getApp?getApp():{scene:"",systemInfo:{platform:""}};t.scene=r.scene,t.platform=r.systemInfo.platform}for(var n in e){var i=e[n];void 0!==i&&null!==i&&""!==i&&(t[n]=i)}return t.filt_type&&t.filt_type.indexOf("bybt")>-1&&(t.isBybtFilter=1),t.key&&t.key.length>100&&(t.key=t.key.slice(0,100)),(0,u.default)({data:t,functionId:"searchWareJGM",eidReport:!0,verifyCode:"1b680"}).then(function(e){return e.body}).catch(function(e){return console.warn(e),o.default.reject(Object.assign({},e,{error:!0}))})},exports.getFilterAttr=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t={datatype:c.ENV.isXcx?4:""};for(var r in e)e[r]&&(t[r]=e[r]);return(0,u.default)({data:t,functionId:"searchSearchAttrApplet"}).then(function(e){return e.body}).catch(function(){})},exports.getPriceAndStock=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:3,r=arguments[2];if(!e||!e.length)return o.default.resolve({price:{},stock:{}});var n=(0,i.getAddress)(),s=n.coordinate&&n.coordinate.split(",").slice(-2).map(function(e){return parseInt(100*e)}).join(","),d=new Array(e.length).join("1,")+"1",l={command:t,priceinfo:1,source:c.ENV.isXcx?"wxapp_search":"wqm_search",skus:e.join(","),buynums:d,area:n.areaId,coord:s?"1,"+s:"",app:c.ENV.isXcx?"search_wx":"",isPriceFilter:r||0,pageEntrance:"keyword",pageId:"W_jdgwxcx_searchresult"};return(0,u.default)({data:l,functionId:"searchStockPriceJGM",eidReport:!0,verifyCode:"834c0",timeout:3e3}).then(function(e){var t=e.body,r=void 0===t?{}:t;if(0!=r.errcode)return o.default.reject();var n={},i={},u={};return r.priceinfo&&(0==r.priceinfo.errcode?(n=r.priceinfo.data||{},u=r.priceTag||{},a.JD.report.umpBiz({bizid:f,operation:3,result:0,message:"price success"}),0===Object.keys(n).length&&a.JD.report.umpBiz({bizid:f,operation:5,result:0,message:"price empty"})):a.JD.report.umpBiz({bizid:f,operation:3,result:-1,message:"price fail"})),r.stockstate&&(0==r.stockstate.errcode?(i=r.stockstate.data||{},a.JD.report.umpBiz({bizid:f,operation:2,result:0,message:"stock success"}),0===Object.keys(i).length&&a.JD.report.umpBiz({bizid:f,operation:4,result:0,message:"stock empty"})):a.JD.report.umpBiz({bizid:f,operation:2,result:-1,message:"stock fail"})),{price:n,stock:i,priceTag:u}}).catch(function(){return 1!=t&&3!=t||a.JD.report.umpBiz({bizid:f,operation:2,result:-1,message:"stock fail"}),2!=t&&3!=t||a.JD.report.umpBiz({bizid:f,operation:3,result:-1,message:"price fail"}),{price:{},stock:{},priceTag:{}}})},exports.getComments=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return n(e)},exports.getYuyueOrYushou=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[],n=arguments[3];if(!e||!e.length||n)return o.default.resolve({});var i={search:e.join(","),yuYueSku:t.join(","),yuShouSku:r.join(",")};return(0,u.default)({data:i,timeout:2500,functionId:"searchYuYueApplet",verifyCode:"a2b0e",eidReport:!0}).then(function(e){var t=e.body,r={};for(var n in t)t.hasOwnProperty(n)&&(r[n]="string"==typeof t[n]?JSON.parse(t[n]):t[n]);return r}).catch(function(e){return{}})},exports.getHidePrice=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!e||!e.length)return o.default.resolve({});var t={sku:e.join(",")};return(0,u.default)({data:t,functionId:"searchAttributesApplet",timeout:3e3}).then(function(e){var t=e.body,r={};return 0==t.errcode&&(r=t.data),r}).catch(function(e){return{}})},exports.getBeltInfo=function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],n=[];e.length>0;){var i=e.slice(0,10);n.push(r(i)),e=e.slice(10)}return o.default.all(n).then(function(e){var r,n={};return(r=[]).concat.apply(r,t(e)).forEach(function(e){n[e.skuId]=e}),n})},exports.getPaimaiInfo=function(e){if(!e||!e.length)return o.default.resolve({});var t={skuinfo:e.join("-")};return(0,u.default)({data:t,functionId:"searchAuctionApplet",timeout:3e3,verifyCode:"a2b0e",eidReport:!0}).then(function(e){var t=e.body,r=void 0===t?{}:t,n={};return 0==r.retcode&&(r.skuinfolist||[]).forEach(function(e){n[e.skuid]=e}),n}).catch(function(e){return{}})},exports.getBaitiaoInfo=function(e){if(!e||!e.length)return o.default.resolve({});var t={skuinfo:e.join("-")};return(0,u.default)({data:t,functionId:"searchBaitiaoApplet",timeout:2e3}).then(function(e){var t=e.body,r=void 0===t?{}:t,n={};return 0==r.retcode&&(r.skuinfolist||[]).forEach(function(e){n[e.skuid]=e}),n}).catch(function(e){return{}})},exports.getBendicang=function(e){if(!e||!e.length)return o.default.resolve({});var t={skuinfo:e.join(",")};return(0,u.default)({data:t,functionId:"searchPromiseRealtime",eidReport:!0,verifyCode:"6f291",timeout:2e3}).then(function(e){var t=e.body,r=void 0===t?{}:t,n={};return 0==r.retcode&&r.skuinfolist&&r.skuinfolist.forEach(function(e){n[e.skuid]=e.flaglist||[]}),n}).catch(function(){return{}})},exports.addCart=function(e,t,r){if(!e)return o.default.resolve();var n={scene:2,type:0,commlist:[e,"",t>1?t:1,e,1,0,0].join(","),locationid:(0,i.getAddress)().areaId.replace(/_/g,"-"),t:Date.now()};return r&&(n.dist="jd"),(0,u.default)({data:n,verifyCode:"b8307",eidReport:!0,sourceType:d.SOURCE_TYPE,functionId:"deal_mshopcart_addCmdy"}).then(function(e){var t=e.body;return t&&0==t.errId&&(a.JD.cookie.set("cartNum",t.cart.mainSkuNum,43200),c.ENV.isXcx&&"function"==typeof getApp&&getApp().event.emit("cartrefresh")),t}).catch(function(e){console.log(e)})},exports.relationalSearch=function(e){if(!e)return o.default.resolve([]);var t={client:c.ENV.isXcx&&"sp"||c.ENV.isWx&&"wx"||c.ENV.isSq&&"qq"||"app",ver:"auto",keyword:e,pvid:a.JD.cookie.get("visitkey")};return(0,s.request)({url:"//qpsearch.jd.com/relationalSearch",data:t,dataType:c.ENV.isXcx?"text":"jsonp",channel:"http-direct"}).then(function(e){var t=e.body,r=(void 0===t?"":t).split("^^");if(r[1])return r[1].replace(/\*+$/,"").split("*")}).catch(function(){return[]})},exports.getShopByVenderId=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!e||!e.length)return o.default.resolve([]);var t={venderIds:e.join(","),source:"wx-search"};return(0,u.default)({eidReport:!0,verifyCode:"50842",functionId:"batchGetShopInfoByVenderId",data:t}).then(function(e){var t=e.body,r=void 0===t?{}:t,n=[];return 0==r.errcode&&(n=r.data||[]),n}).catch(function(){return[]})},exports.getSwitchSkus=function(e){if(!e)return o.default.resolve();var t={skuid:e};return(0,u.default)({data:t,functionId:"searchSearchColorApplet",verifyCode:"b5486",eidReport:!0}).then(function(e){var t=e.body,r=void 0===t?{}:t,n=[];if(0==r.errcode){var o=r.images||[],i=r.prices||[];o.forEach(function(e){var t=i.find(function(t){return t[e.sku]});t&&e.imagePath&&(e.price=t[e.sku],e.shopName=r.vender||"",1==e.select?n.unshift(e):n.push(e))})}return n}).catch(function(){})},exports.addFavorite=function(e){if(!e)return o.default.resolve();var t={wareId:e,channel:"wx-search"};return(0,u.default)({data:t,functionId:"external_addFavorite"}).then(function(e){var t=e.body,r=void 0===t?{}:t,n=r.flag,o=r.favoriteCode;return"true"==n&&("1"==o||"2"==o)}).catch(function(){})},exports.delFavorite=function(e){if(!e)return o.default.resolve();var t={wareId:e,channel:"wx-search"};return(0,u.default)({data:t,functionId:"external_cancelFavorite"}).then(function(e){var t=e.body;return"true"==(void 0===t?{}:t).flag}).catch(function(){})},exports.getShopIsShieldZY=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(!e||!e.length)return o.default.resolve({});var t={venderIdList:e};return(0,u.default)({functionId:"wx_venderFollowList",data:t}).then(function(e){var t=e.body,r=void 0===t?{}:t,n={};return 0==r.errorCode&&(n=r.venderInfoMap||{}),n}).catch(function(){})},exports.drawSupermarketCoupon=function(e){if(!e)return o.default.resolve();var t={receiveKey:e};return(0,u.default)({data:t,functionId:"receiveCouponJGM",eidReport:!0,verifyCode:"eca9e"}).then(function(e){var t=e.body,r=void 0===t?{}:t;return 0==r.retcode&&r.data&&r.data.sendStatus?r.data.sendStatus:null}).catch(function(){return null})};
},{isPage:false,isComponent:false,currentFile:'pages/search/model/search-index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/model/search-model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSilverHairPromise=function(){return new Promise(function(r){try{var t=getApp().silverHairInfo||{};(0,e.globalConfigGet)("elderly").then(function(e){r(!!(e&&e.switchs&&e.switchs.search&&"1"==t.oldVersion))}).catch(function(){r(!1)})}catch(e){r(!1)}})};var e=require("../../../common/global_config.js");
},{isPage:false,isComponent:false,currentFile:'pages/search/model/search-model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/model/smartbox.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getFloor=exports.getSmartList=exports.getHotWords=exports.clearHistoryWords=exports.setHistoryWords=exports.getHistoryWords=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../common/js/fetchNew.js")),t=require("../common/js/utils.js"),r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../common/localStorage.js"));exports.getHistoryWords=function(){return r.get("search_kw_history",[]).then(function(e){return e.forEach(function(e){switch(parseInt(e.type)){case 0:e.text=e.key+"（店铺）";break;case 1:e.text=e.key+"（京东国际）";break;case 2:e.text=e.key+"（"+e.desc+"）";break;default:e.text=e.key}}),e.reverse()}).catch(function(e){return console.warn(e),[]})},exports.setHistoryWords=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";2!=t&&(o="",n="");var s={key:e,type:t,ico:o,desc:n};r.get("search_kw_history",[]).then(function(o){var n=o||[],i=n.findIndex(function(r){return r.key==e&&r.type==t});i>-1&&n.splice(i,1),n.length>=20&&n.shift(),n.push(s),r.set("search_kw_history",n)}).catch(function(e){console.warn(e),r.set("search_kw_history",[s])})},exports.clearHistoryWords=function(){return r.remove("search_kw_history")},exports.getHotWords=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:20,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return(0,e.default)({data:{num:t,israndom:r},functionId:"searchHotWordsApplet"}).then(function(e){return e.body}).catch(function(){})},exports.getSmartList=function(){var r={key:arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",pvid:arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",terminal:t.ENV.isXcx?"wxmina":t.ENV.isSq?"qq":"weixin",ver:2,zip:1,newjson:1};return r.key&&r.key.length>30&&(r.key=r.key.slice(0,30)),(0,e.default)({data:r,functionId:"searchDropDownApplet"}).then(function(e){return e.body}).catch(function(){})},exports.getFloor=function(){var t={pageId:"W_jdgwxcx_searchresult"};return(0,e.default)({data:t,functionId:"searchMiddlePageJGM",verifyCode:"b1541",eidReport:!0}).then(function(e){return e.body}).catch(function(){})};
},{isPage:false,isComponent:false,currentFile:'pages/search/model/smartbox.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/models_old/search_coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],r=e.csid||"",o=e.PosAdInfo&&e.PosAdInfo.event_id||"0";z.eventid=o,z.csid=r,z.session_id=e.session_id,t&&(z.t1=r.split("_")[1]||"")}function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments[1],o=arguments[2],i=arguments[3],n=arguments[4],s=arguments[5],c=arguments[6],d=arguments[7],l=arguments[8];this.success=function(p){if(console.log("result",p),"string"==typeof p)try{p=p.replace(/(:\s*".*?)(")(?=.*")/g,"$1\\$2"),p=JSON.parse(p)}catch(e){var f={errCode:m.default.RET_HTTP_RESPONSE_ERROR,errMsg:u(m.default.RET_HTTP_RESPONSE_ERROR)};l(f)}if(0!=p.retcode)return p.errCode=m.default.RET_HTTP_RESPONSE_ERROR,p.errMsg=u(p.errCode),void l(p);var h=p.data||{};r(h&&h.adpos||{},o);var _=h.hourCoupon||{};if(_&&_.jumpUrl)l("",{hourCoupon:_});else{for(var v=h.searchm.Paragraph||[],g=(h.searchm.Head||{}).Query||{},y=h.searchm.PromotionInfo||{},b=h.searchm.Promotion||{},T=[],R=0,E=v.length;R<E;++R){var O=v[R];O.ind=R+1,O.Content.warename=O.Content.warename.replace(/<[^>]*>/g,""),O.imageurl="http://img1"+O.wareid%5+".360buyimg.com/n2/"+O.Content.imageurl,O.eventid=z.eventid,O.csid=z.csid,O.session_id=z.session_id,O.adHotIconImg=O.isAd&&"https://m.360buyimg.com/mobilecal/jfs/t1/99204/23/43552/4552/64e74743F6bbeae6a/30f1c8d04f1e70a3.png",O.adSaleCopyWriting=n===w.sales&&O.isAd&&O.sales_copywriting?O.sales_copywriting:null,T.push(O)}var S={};if(S.itemList=T,S.promotion=y,S.truePromotion=b,o){var j=g.HcCid1s,I=void 0===j?"":j,P=g.HcCid2s,k=void 0===P?"":P,H=g.HcCid3s,N=void 0===H?"":H,B=g.Mtest,U=void 0===B?"":B;C.ReportManager.addSearchPagePv(t,{kwd:e,kwd_result:S.itemList.length>0?"1":"0",ss_hccid1s:I,ss_hccid2s:k,ss_hccid3s:N,ss_mtest:U});var J=[],q=[];if(h&&h.searchm&&"ObjExtAttrCollection"in h.searchm&&(""!=h.searchm.ObjExtAttrCollection&&(q=h.searchm.ObjExtAttrCollection),["品牌","价格","颜色","价位","颜色分类"].forEach(function(e){q.map(function(t,r){t.expandsortname==e&&q.splice(r,1)})}),q=q.map(function(e){var t=e.valueid.split(";").filter(function(e){return e}),r=e.valuename.split(";").filter(function(e){return e}),o=[];return t.forEach(function(e,t){o.push({valueid:e,valuename:r[t]})}),{expandsortname:e.expandsortname,expandsortid:e.expandsortid,sortorder:e.sortorder,selected:[],valueitem:o,type:"ext",isTap:!0}})),h&&h.searchm&&h.searchm.ObjB_TextCollection){if("brand"in h.searchm.ObjB_TextCollection&&""!=h.searchm.ObjB_TextCollection.brand.value){J=h.searchm.ObjB_TextCollection.brand.value.split("|=|");var L=h.searchm.ObjB_TextCollection.brand.pinyin.split(";"),G=[];J.filter(function(e){return e}).forEach(function(e,t){G.push({valueid:"0000",valuename:e,letter:L[t]})}),q.push({expandsortname:"品牌",expandsortid:"brand_0001",sortorder:h.searchm.ObjB_TextCollection.brand.sortorder,selected:[],valueitem:G,type:"brand",isTap:!0})}if("exp_size"in h.searchm.ObjB_TextCollection&&""!=h.searchm.ObjB_TextCollection.exp_size.value){var $=[];h.searchm.ObjB_TextCollection.exp_size.value.split(";").filter(function(e){return e}).forEach(function(e,t){$.push({valueid:"0000",valuename:e})}),q.push({expandsortname:"尺码/尺寸",expandsortid:"exp_size_0001",sortorder:h.searchm.ObjB_TextCollection.exp_size.sortorder,selected:[],valueitem:$,type:"exp_size",isTap:!0})}if("exp_color"in h.searchm.ObjB_TextCollection&&""!=h.searchm.ObjB_TextCollection.exp_color.value){var F=[];h.searchm.ObjB_TextCollection.exp_color.value.split(";").filter(function(e){return e}).forEach(function(e,t){F.push({valueid:"0000",valuename:e})}),q.push({expandsortname:"颜色",expandsortid:"exp_color_0001",sortorder:h.searchm.ObjB_TextCollection.exp_color.sortorder,selected:[],valueitem:F,type:"exp_color",isTap:!0})}}q.sort(function(e,t){return e.sortorder-t.sortorder});var D=[],Q=[],Y=[],W={},V={};h.searchm&&h.searchm.ObjCollection&&(D=h.searchm.ObjCollection.cid2||[],Q=h.searchm.ObjCollection.catid||[]);for(var K=0,X=D.length;K<X;++K){var Z=D[K];W[Z.Classification]={id:Z.Classification,name:Z.Name,childs:[]}}for(var ee=0,te=Q.length;ee<te;++ee){var re=Q[ee],oe=re.Name;W[re.FClassification]&&W[re.FClassification].childs.push({id:re.Classification,name:re.Name}),V[oe]||(V[oe]=re.Classification)}for(var ae=0,ie=D.length;ae<ie;++ae){var ne=W[D[ae].Classification];ne&&Y.push(ne)}S.comonList=q,S.cid2List=Y,S.HcCid1s=I.split(";"),S.HcCid2s=k.split(";"),S.HcCid3s=N.split(";"),S.mtest=U,M=h.searchm.ObjC_NumberCollection.vender_id,A="201"==h.plusMemberType||"101"==h.plusMemberType}h.searchm.Head.Summary.Page&&(S.pageIndex=h.searchm.Head.Summary.Page.PageIndex||"",S.pageCount=h.searchm.Head.Summary.Page.PageCount||""),S.resultCount=h.searchm.Head.Summary.OrgSkuCount||"";var se={"京东物流":!0,"有货优先":!0,"货到付款":!0,"京东国际":!0,"促销商品":!0};S.filter=se,S.pageIndex=h.searchm.Head.Summary.Page.PageIndex,S.pageCount=h.searchm.Head.Summary.Page.PageCount,S.resultCount=h.searchm.Head.Summary.OrgSkuCount,S.isStock="true",S.isPlusMember=A,S.priceStockSwitch=h.priceStockSwitch||0,S.degradeSet=h.degradeSet||{},a(i,S.itemList,S.pageIndex,e,p.data);try{var ce=h.adPosId,de=h.session_id,le=h.adpos;if(T&&T.length>0&&ce&&de&&le&&le.csid){var ue=c||d||"";(0,x.reportItemToAd)(T,s,e,ce,de,le.csid,ue)}}catch(e){console.log("[上报xlog异常]",e)}l("",S)}},this.fail=function(e){try{var t=e||{},r=t.code,o=void 0===r?"-1":r,a=t.message,i=void 0===a?"":a;(0,E.draCustomErrorReport)({opId:2,code:o,message:i})}catch(e){console.log("【烛笼异常上报失败】",e)}l(p(e))}}function a(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],r=arguments[2],o=arguments[3],a=arguments[4],i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:0;if(0!=t.length){var n=[],s=[];t.forEach(function(e){n.push(e),s.push(e.wareid)});var c={sf:i,actid:11===i?1:0,ss_exp_type:1,search_kwd:encodeURIComponent(o),intenid:n[0].catid,exp_sku_list:s.join("_"),exp_sku_qtty:s.length,ss_page:r,ss_mtest:"",event_id:"",ss_hccid1s:"",ss_hccid2s:"",ss_hccid3s:""};if(e.coupon_batch){var d=e.coupon_batch,l=void 0===d?"":d,u=e.coupon_kind,p=void 0===u?"":u,f=e.coupon_shopid,h=void 0===f?"":f;c.coupon_batch=l,c.coupon_kind=p,c.coupon_shopid=h}else{var _=e.activity_id,m=void 0===_?"":_;c.activity_id=m}if(a.adpos&&"[object Object]"===Object.prototype.toString.call(a.adpos)){c.csid=a.adpos.csid||"";try{c.event_id=a.adpos.PosAdInfo.event_id||""}catch(e){console.log(e)}}try{a.searchm.Head.Query&&"[object Object]"===Object.prototype.toString.call(a.searchm.Head.Query)&&(c.ss_mtest=a.searchm.Head.Query.Mtest||"",c.ss_hccid1s=a.searchm.Head.Query.HcCid1s||"",c.ss_hccid2s=a.searchm.Head.Query.HcCid2s||"",c.ss_hccid3s=a.searchm.Head.Query.HcCid3s||"")}catch(e){console.log(e)}n.length>0&&C.ReportManager.addSearchPageExposure(c)}}function i(e){this.success=function(t){if("string"==typeof t)try{t=t.replace(/(:\s*".*?)(")(?=.*")/g,"$1\\$2"),t=JSON.parse(t)}catch(t){var r={errCode:m.default.RET_HTTP_RESPONSE_ERROR,errMsg:u(m.default.RET_HTTP_RESPONSE_ERROR)};e(r)}if(0!=t.retcode)return t.errCode=m.default.RET_HTTP_RESPONSE_ERROR,t.errMsg=u(t.errCode),void e(t);var o={},a=t.data;console.log("=============",a);var i=[],n=[];if(a&&a.searchm&&"ObjExtAttrCollection"in a.searchm&&(""!=a.searchm.ObjExtAttrCollection&&(n=a.searchm.ObjExtAttrCollection),["品牌","价格","颜色","价位","颜色分类"].forEach(function(e){n.map(function(t,r){t.expandsortname==e&&n.splice(r,1)})}),n=n.map(function(e){var t=e.valueid.split(";").filter(function(e){return e}),r=e.valuename.split(";").filter(function(e){return e}),o=[];return t.forEach(function(e,t){o.push({valueid:e,valuename:r[t]})}),{expandsortname:e.expandsortname,expandsortid:e.expandsortid,sortorder:e.sortorder,selected:[],valueitem:o,type:"ext",isTap:!0}})),a&&a.searchm&&a.searchm.ObjB_TextCollection){if("brand"in a.searchm.ObjB_TextCollection&&""!=a.searchm.ObjB_TextCollection.brand.value){i=a.searchm.ObjB_TextCollection.brand.value.split("|=|");var s=a.searchm.ObjB_TextCollection.brand.pinyin.split(";"),c=[];i.filter(function(e){return e}).forEach(function(e,t){c.push({valueid:"0000",valuename:e,letter:s[t]})}),n.push({expandsortname:"品牌",expandsortid:"brand_0001",sortorder:a.searchm.ObjB_TextCollection.brand.sortorder,selected:[],valueitem:c,type:"brand",isTap:!0})}if("exp_size"in a.searchm.ObjB_TextCollection&&""!=a.searchm.ObjB_TextCollection.exp_size.value){var d=[];a.searchm.ObjB_TextCollection.exp_size.value.split(";").filter(function(e){return e}).forEach(function(e,t){d.push({valueid:"0000",valuename:e})}),n.push({expandsortname:"尺码/尺寸",expandsortid:"exp_size_0001",sortorder:a.searchm.ObjB_TextCollection.exp_size.sortorder,selected:[],valueitem:d,type:"exp_size",isTap:!0})}if("exp_color"in a.searchm.ObjB_TextCollection&&""!=a.searchm.ObjB_TextCollection.exp_color.value){var l=[];a.searchm.ObjB_TextCollection.exp_color.value.split(";").filter(function(e){return e}).forEach(function(e,t){l.push({valueid:"0000",valuename:e})}),n.push({expandsortname:"颜色",expandsortid:"exp_color_0001",sortorder:a.searchm.ObjB_TextCollection.exp_color.sortorder,selected:[],valueitem:l,type:"exp_color",isTap:!0})}}n.sort(function(e,t){return e.sortorder-t.sortorder});var p=[],f=[],h=[],_={},v={};a.searchm&&a.searchm.ObjCollection&&(p=a.searchm.ObjCollection.cid2||[],f=a.searchm.ObjCollection.catid||[]);for(var g=0,y=p.length;g<y;++g){var C=p[g];_[C.Classification]={id:C.Classification,name:C.Name,childs:[]}}for(var x=0,b=f.length;x<b;++x){var T=f[x],R=T.Name;_[T.FClassification]&&_[T.FClassification].childs.push({id:T.Classification,name:T.Name}),v[R]||(v[R]=T.Classification)}for(var E=0,O=p.length;E<O;++E){var S=_[p[E].Classification];S&&h.push(S)}var j=a.searchm&&a.searchm.ObjA_Price||[];o.comonList=n,o.cid2List=h,o.price=j,o.isStock="true",e("",o)},this.fail=function(t){try{var r=t||{},o=r.code,a=void 0===o?"-1":o,i=r.message,n=void 0===i?"":i;(0,E.draCustomErrorReport)({opId:2,code:a,message:n})}catch(e){console.log("【烛笼异常上报失败】",e)}e(p(t))}}function n(e,t,r){this.success=function(o){var a=this;if("string"==typeof o)try{o=o.replace(/(:\s*".*?)(")(?=.*")/g,"$1\\$2"),o=JSON.parse(o)}catch(e){var i={errCode:m.default.RET_HTTP_RESPONSE_ERROR,errMsg:u(m.default.RET_HTTP_RESPONSE_ERROR)};r(i)}if("13"===o.errId)g.doLogin().then(function(){n(e,r)}).catch(function(e,t){a.fail(t)});else if(0!=o.errId)return o.errCode=m.default.RET_HTTP_RESPONSE_ERROR,o.errMsg=u(o.errId),void r(o);if(o.cart&&o.cart.venderCart){for(var s,c=o.cart.venderCart||[],d="",l=[],p={},f=!1,h=0,_=c.length;h<_;h++){if("1"==(s=c[h]).hasCoupon&&s.sortedItems&&s.sortedItems.length>0)for(var v=0;v<s.sortedItems.length;v++){var y=s.sortedItems[v];if("4"==y.polyType){var C=y.polyItem;!d&&C.promotion&&C.promotion.pid==t&&(d=C,f=function(t){var r=!1;if(t.products&&t.products.length)for(var o=0,a=t.products.length;o<a;o++)if(t.products[o].mainSku.id===e){r=!0;break}return r}(C))}}if(d)break}d&&(l=(d.manGiftSkus||[]).filter(function(e){return e&&"2"===e.giftSelectState})),p.giftSkus=l,p.isInCart=f,r("",p)}else r({errCode:1,errMsg:"数据返回不完整"})},this.fail=function(e){r(p(e))}}function s(e){this.success=function(t){if("string"==typeof t)try{t=t.replace(/(:\s*".*?)(")(?=.*")/g,"$1\\$2"),t=JSON.parse(t)}catch(t){var r={errCode:m.default.RET_HTTP_RESPONSE_ERROR,errMsg:u(m.default.RET_HTTP_RESPONSE_ERROR)};e(r)}if(0!=t.errId)return t.errCode=m.default.RET_HTTP_RESPONSE_ERROR,t.errMsg=u(t.errId),void e(t);var o=t.cart;e("",o)},this.fail=function(t){e(p(t))}}function c(e,t,r){e=e||"",t=t||[];var o=[],a=v.getUserAddressID(),i={};e?(o=[e,"","1",e,"13,"+P+",0","","","",t.join("_")],i={type:0,scene:8,reg:1,commlist:o.join(","),locationid:a}):(t.forEach(function(e){o.push([e,"0","1",e,"15,"+P+",0"].join(","))}),i={type:1,scene:0,action:0,commlist:o.join("$"),locationid:a}),y.get("3c_shop","").then(function(e){var o=e.id||"";o&&(i.shopid=o);var a=new d(t,r),n=a.success,s=a.fail;(0,T.default)({data:i,verifyCode:"b8307",eidReport:!0,functionId:"deal_mshopcart_addCmdy",sourceType:R.SOURCE_TYPE}).then(function(e){var t=e.body;getApp().event.emit("cartrefresh"),(0,b.notifyCartRefresh)(),n(t)}).catch(s)})}function d(e,t){this.success=function(r){var o=this;if("string"==typeof r)try{r=r.replace(/(:\s*".*?)(")(?=.*")/g,"$1\\$2"),r=JSON.parse(r)}catch(e){var a={errCode:m.default.RET_HTTP_RESPONSE_ERROR,errMsg:u(m.default.RET_HTTP_RESPONSE_ERROR)};t(a)}var i=r.errId;"13"===i?g.doLogin().then(function(){c(e,t)}).catch(function(e,t){o.fail(t)}):"0"===i?t(null,!0):t({errCode:i,errMsg:r.errMsg})},this.fail=function(e){t(p(e))}}function l(e){this.success=function(t){0==t.errcode&&0!=t.data.length||e("getShopInfo error or no datas");var r=t.data[0];"0"==r.shopId?e("default shop"):(r.venderId=M,e("",r))},this.fail=function(t){e(p(t))}}function u(e){var t="";switch(e){case m.default.RET_HTTP_RESPONSE_ERROR:t=m.default.Text_RET_HTTP_RESPONSE_ERROR;break;case m.default.RET_WS_CONNECT_ERROR:t=m.default.Text_RET_WS_CONNECT_ERROR;break;case m.default.RET_WS_REQUEST_TIMEOUT:t=m.default.Text_RET_WS_REQUEST_TIMEOUT}return t}function p(e){return"string"==typeof e?{errCode:e,errMsg:u(e)}:e}function f(e,t,r,o){var a={batchId:e,source:"mergecoupon",venderid:t,couponkind:r,t:Math.random()};(0,T.default)({data:a,functionId:"deal_mshopcart_couponcoudan",isColor:!0,verifyCode:"aaa80",eidReport:!0,sourceType:R.SOURCE_TYPE}).then(function(a){var i=a.body;"13"===i.errId?g.doLogin().then(function(){f(e,t,r,o)}).catch(function(e){o(p(e))}):o("",i)}).catch(function(e){o(p(e))})}function h(e,t,r){var o=[],a=v.getUserAddressID();e.map(function(e){o.push([e,0,1,e,16,t,0].join(","))});var i={commlist:o.join("$"),type:1,checked:0,locationid:a.replace(/_/g,"-")};(0,T.default)({data:i,functionId:"deal_mshopcart_rmvCmdy",eidReport:!0,verifyCode:"aaa80",sourceType:R.SOURCE_TYPE}).then(function(o){var a=o.body;"13"===a.errId?g.doLogin().then(function(){h(e,t,r)}).catch(function(e){r(p(e))}):r("",a)}).catch(function(e){r(p(e))})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.couponAddCart=exports.rmvCmdy=exports.getCartData=exports.getCouponInfo=exports.getShopInfo=exports.hgAddCart=exports.addCartSpec=exports.getCartview=exports.getFilterData=exports.getSearchResult=void 0;var _=function(){function e(e,t){var r=[],o=!0,a=!1,i=void 0;try{for(var n,s=e[Symbol.iterator]();!(o=(n=s.next()).done)&&(r.push(n.value),!t||r.length!==t);o=!0);}catch(e){a=!0,i=e}finally{try{!o&&s.return&&s.return()}finally{if(a)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),m=t(require("../../../common/http_constant")),v=e(require("../../../common/user_info.js")),g=e(require("../../../common/login/login.js")),y=e(require("../../../common/localStorage.js")),C=require("../../../api/Ptag/report_manager"),x=require("../list/managers/report.manager"),b=require("../../../common/biz"),T=t(require("../common/js/fetchNew")),R=require("../constants/constant.js"),E=require("../../../common/fe_report/drasdk.js"),O=759,S=function(e){return 0==Object.keys(e).length?"":Object.entries(e).map(function(e){var t=_(e,2),r=t[0],o=t[1];return o.reduce(function(e,t,a,i){return 1==o.length?r+",,"+t:a==i.length-1?e+(r+",,")+t+"[)]":e+(r+",,")+t+"[|]"},"[(]")}).join("[+]")},j=function(e){return 0==Object.keys(e).length?"":"expand_name,"+Object.entries(e).map(function(e){var t=_(e,2),r=t[0];return t[1].join("||")+"::"+r}).join("^^")+";"},I="",P="",M="",k="",A=!1,H=!1,w={sales:"sort_totalsales15_desc",price_asc:"sort_dredisprice_asc",price_desc:"sort_dredisprice_desc",winsdate_desc:"sort_winsdate_desc",commentcount_desc:"sort_commentcount_desc"},N={brand:"brand",exp_size:"exp_size",exp_color:"exp_color"},B={"货到付款":"cod,L1M1;","促销商品":"promotion_address,b2v1||b7v1;","211限时达":"delivertime,1;","京东物流":"col_type,L0M0;","新品":"product_ext,b26v1;","京尊达":"product_ext,b3v1;","京东国际":"product_ext,b11v1;","PLUS专享促销":"plus_promotion;"},z={eventid:"0",csid:"",session_id:"",t1:""};exports.getSearchResult=function(e,t){v.initUserData();var r=e.page||1,a=e.size||10,i=e.keyword||"",n=e.isFirstLoad||!1,s=e.coupon_kind||"",c=e.coupon_shopid||"",d=e.sku||"",l="";if(I=e.coupon_batch||"",P=e.activity_id||"",I||P){var u=e.sortType?w[e.sortType]:"",p={},f={},h=void 0;Array.isArray(e.extendFields)&&e.extendFields.forEach(function(e){var t=N[e.type];if(t&&Array.isArray(e.selected)&&e.selected.length>0)return p[t]=e.selected.map(function(e){return e.valuename});if("ext"==e.type&&Array.isArray(e.selected)&&e.selected.length>0){var r=e.selected.map(function(e){return e.valueid});f[e.expandsortid]=r}});var _="";if(e.service){var m=!!Array.isArray(e.service)&&e.service.indexOf("有货优先")>-1;m&&(_=_+"redisstore,"+v.getUserAddressID().split("_")[0]+";"),m||""==k||(h="8");for(var g=0;g<e.service.length;g++){var y=e.service[g];B[y]&&(_+=B[y])}}else""!=k&&(h="8");var C="";e.catid&&e.catid.id&&(C="catid,L"+e.catid.id+"M"+e.catid.id+";");var x="";e.price&&(x="dredisprice,"+e.price+";");var b=j(f),R={key:i,page:r,datatype:4,rtapi:"no",pagesize:a,sort_type:u,size_col:"yes",neverpop:"yes",ext_attr:"no",brand_col:"yes",price_col:"yes",color_col:"yes",multi_select:"yes",ext_attr_sort:"no",qp_exclude:h,multi_suppliers:"yes",expression_key:S(p),filt_type:x+_+C+b,t1:r>=2?z.t1:"",source_sku_id:d},E="function"==typeof getApp?getApp():{systemInfo:{platform:""}};R.platform=E.systemInfo.platform;var M=void 0,A=void 0,H=void 0;R.key&&R.key.length>100&&(R.key=R.key.slice(0,100));var U="",J={searchCouponJGM:"b57a8",searchActivityJGM:"1945d"};I?(R.coupon_aggregation="yes",A="searchCouponJGM",U=J.searchCouponJGM||"b57a8",l="http://wq.jd.com/wxapp/pages/search/subPackages/coupon/coupon",R.coupon_batch=I,M=12,H=31,s&&(R.coupon_kind=s),c&&(R.coupon_shopid=c)):(R.promotion_aggregation="yes",A=e.functionId||"searchActivityJGM",U=J[e.functionId||"searchActivityJGM"]||"1945d",l=e.path||"http://wq.jd.com/wxapp/pages/search/subPackages/sales/sales",M=13,H=30,R.activity_id=P),R.from=e.from,Object.keys(R).forEach(function(e){(null==R[e]||void 0===R[e]||""==R[e])&&delete R[e]});var q=new o(i,l,n,R,u,r,P,I,t),L=q.success,G=q.fail;(0,T.default)({data:R,functionId:A,eidReport:!0,verifyCode:U,ump:{opId:M,bizId:O,errBizId:O,errOpId:H,reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return{code:e.retcode||e.code,message:e.errmsg||e.echo}}}}).then(function(e){var t=e.body;L(t)}).catch(G)}else t({errCode:1,errMsg:"缺少关键参数"})},exports.getFilterData=function(e,t){var r=e.coupon_batch||"",o=e.activity_id||"",a={},n="",s={searchCouponJGM:"b57a8",searchActivityJGM:"1945d"};a={neverpop:"yes",datatype:4,brand_col:"yes",price_col:"yes",color_col:"yes",size_col:"yes",ext_attr:"no",ext_attr_sort:"no",multi_suppliers:"yes",merge_sku:"yes",rtapi:"no"};var c="";r?(a.coupon_batch=r,a.coupon_aggregation="yes",n="searchCouponJGM",c=s.searchCouponJGM||"b57a8"):(a.activity_id=o,a.promotion_aggregation="yes",n=e.functionId||"searchActivityJGM",c=s[e.functionId||"searchActivityJGM"]||"1945d");var d=new i(t),l=d.success,u=d.fail;(0,T.default)({data:a,functionId:n,eidReport:!0,verifyCode:c}).then(function(e){var t=e.body;l(t)}).catch(u)},exports.getCartview=function(e,t,r){P=t||P;var o={reg:1,isnewyb:1,locationid:v.getUserAddressID()},a=new n(e,t,r),i=a.success,s=a.fail;(0,T.default)({data:o,functionId:"deal_mshopcart_cartview",verifyCode:"aaa80",sourceType:R.SOURCE_TYPE,eidReport:!0}).then(function(e){var t=e.body;i(t)}).catch(s)},exports.addCartSpec=function(e,t,r){var o=[e,"","1",e,"1,0,0"];H&&(o[7]="1"),t=t||[];var a={scene:0,action:0,commlist:o.join(","),locationid:t.join("-")};y.get("3c_shop","").then(function(e){var t=e.id||"";t&&(a.shopid=t);var o=new s(r),i=o.success,n=o.fail;(0,T.default)({data:a,verifyCode:"b8307",eidReport:!0,functionId:"deal_mshopcart_addCmdy",sourceType:R.SOURCE_TYPE}).then(function(e){var t=e.body;i(t)}).catch(n)})},exports.hgAddCart=c,exports.getShopInfo=function(e,t){if(e&&"0"!=e){var r=new l(t),o=r.success,a=r.fail;(0,T.default)({eidReport:!0,verifyCode:"50842",functionId:"batchGetShopInfoByVenderId",data:{venderIds:e,source:"wx-coupon-search"}}).then(function(e){var t=e.body;o(t)}).catch(a)}else t("no vender_id or vender_id eq 0")},exports.getCouponInfo=function(e){return(0,T.default)({functionId:"te_search_queryCouponBatch",eidReport:!0,verifyCode:"ca911",data:{batchIds:e}}).then(function(t){var r=t.body;return 0!=r.errorCode?Promise.reject({code:r.errorCode,message:r.errMsg}):r.batch[e]&&r.batch[e].length?r.batch[e][0]:{}})},exports.getCartData=f,exports.rmvCmdy=h,exports.couponAddCart=function(e,t){var r=[e.skuId,"",e.buyNum||1,e.skuId,"1,0,0"],o=(0,b.getAddressInfo)().jdaddrid.split("_").slice(0,3).join("-"),a={scene:2,reg:1,type:0,commlist:r.join(","),areaid:o,t:Math.random()};y.get("3c_shop","").then(function(e){var r=e.id||"";r&&(a.shopid=r);var o=new s(t),i=o.success,n=o.fail;(0,T.default)({verifyCode:"b8307",data:a,eidReport:!0,functionId:"deal_mshopcart_addCmdy",sourceType:R.SOURCE_TYPE}).then(function(e){var t=e.body;i(t)}).catch(n)})};
},{isPage:false,isComponent:false,currentFile:'pages/search/models_old/search_coupon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/models_old/search_result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function r(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";"object"==(void 0===r?"undefined":a(r))&&(r=r.code+" - "+r.message),l.umpBiz({bizid:f,operation:e,result:~~t,message:r})}function o(e,t){this.success=function(e){if("string"==typeof e)try{e=e.replace(/(:\s*".*?)(")(?=.*")/g,"$1\\$2"),e=JSON.parse(e)}catch(e){var r={errCode:u.default.RET_HTTP_RESPONSE_ERROR,errMsg:n(u.default.RET_HTTP_RESPONSE_ERROR)};return t(r)}if(0!=e.retcode)return e.errCode=u.default.RET_HTTP_RESPONSE_ERROR,e.errMsg=n(e.errCode),void t(e);var o={},i=e.data||{};if(!i.searchm||"[object Object]"!=Object.prototype.toString.call(i.searchm))return t(p);var a=[],c=[];if("ObjExtAttrCollection"in i.searchm&&Array.isArray(i.searchm.ObjExtAttrCollection)&&i.searchm.ObjExtAttrCollection.length>0&&(c=i.searchm.ObjExtAttrCollection,["品牌","价格","颜色","价位","颜色分类"].forEach(function(e){c.map(function(t,r){t.expandsortname==e&&c.splice(r,1)})}),c=c.map(function(e){var t=e.valueid.split(";").filter(function(e){return e}),r=e.valuename.split(";").filter(function(e){return e}),o=[];return t.forEach(function(e,t){o.push({valueid:e,valuename:r[t]})}),{expandsortname:e.expandsortname,expandsortid:e.expandsortid,sortorder:e.sortorder,selected:[],valueitem:o,type:"ext",isTap:!1}})),i.searchm.ObjB_TextCollection){if("brand"in i.searchm.ObjB_TextCollection&&""!=i.searchm.ObjB_TextCollection.brand.value){a=i.searchm.ObjB_TextCollection.brand.value.split("|=|");var s=i.searchm.ObjB_TextCollection.brand.pinyin.split(";"),l=[];a.filter(function(e){return e}).forEach(function(e,t){l.push({valueid:"0000",valuename:e,letter:s[t]})}),c.push({expandsortname:"品牌",expandsortid:"brand_0001",sortorder:i.searchm.ObjB_TextCollection.brand.sortorder,selected:[],valueitem:l,type:"brand",isTap:!1})}if("exp_size"in i.searchm.ObjB_TextCollection&&""!=i.searchm.ObjB_TextCollection.exp_size.value){var d=[];i.searchm.ObjB_TextCollection.exp_size.value.split(";").filter(function(e){return e}).forEach(function(e,t){d.push({valueid:"0000",valuename:e})}),c.push({expandsortname:"尺码/尺寸",expandsortid:"exp_size_0001",sortorder:i.searchm.ObjB_TextCollection.exp_size.sortorder,selected:[],valueitem:d,type:"exp_size",isTap:!1})}if("exp_color"in i.searchm.ObjB_TextCollection&&""!=i.searchm.ObjB_TextCollection.exp_color.value){var f=[];i.searchm.ObjB_TextCollection.exp_color.value.split(";").filter(function(e){return e}).forEach(function(e,t){f.push({valueid:"0000",valuename:e})}),c.push({expandsortname:"颜色",expandsortid:"exp_color_0001",sortorder:i.searchm.ObjB_TextCollection.exp_color.sortorder,selected:[],valueitem:f,type:"exp_color",isTap:!1})}}c.sort(function(e,t){return e.sortorder-t.sortorder});var v=[],m=[];i.searchm.ObjCollection&&"[object Object]"===Object.prototype.toString.call(i.searchm.ObjCollection)&&(Array.isArray(i.searchm.ObjCollection.cid2)&&(v=i.searchm.ObjCollection.cid2),Array.isArray(i.searchm.ObjCollection.catid)&&(m=i.searchm.ObjCollection.catid));for(var h=[],_={},y={},b=0,x=v.length;b<x;++b){var g=v[b];_[g.Classification]={id:g.Classification,name:g.Name,childs:[]}}for(var O=0,T=m.length;O<T;++O){var j=m[O],E=j.Name;_[j.FClassification]&&_[j.FClassification].childs.push({id:j.Classification,name:j.Name}),y[E]||(y[E]=j.Classification)}for(var C=0,R=v.length;C<R;++C){var S=_[v[C].Classification];S&&h.push(S)}o.cid2List=h,o.comonList=c;try{o.total=i.searchm.Head.Summary.ResultCount}catch(e){console.error("未能获取到数量字段 searchm.Head.Summary.ResultCount",e)}t("",o)},this.fail=function(e){t(i(e))}}function n(e){var t="";switch(e){case u.default.RET_HTTP_RESPONSE_ERROR:t=u.default.Text_RET_HTTP_RESPONSE_ERROR;break;case u.default.RET_WS_CONNECT_ERROR:t=u.default.Text_RET_WS_CONNECT_ERROR;break;case u.default.RET_WS_REQUEST_TIMEOUT:t=u.default.Text_RET_WS_REQUEST_TIMEOUT}return t}function i(e){return"string"==typeof e?{errCode:e,errMsg:n(e)}:e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.dealYuYueTag=exports.getYuYueHiddenPirce=exports.getErrmsg=exports.getNewYuYueTag=exports.getLocalStore=exports.getSearchLinkage=exports.getComments=exports.getStockPrice=void 0;var a="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},c=function(){function e(e,t){var r=[],o=!0,n=!1,i=void 0;try{for(var a,c=e[Symbol.iterator]();!(o=(a=c.next()).done)&&(r.push(a.value),!t||r.length!==t);o=!0);}catch(e){n=!0,i=e}finally{try{!o&&c.return&&c.return()}finally{if(n)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),s=t(require("../../../common/user_info.js")),u=e(require("../../../common/http_constant")),l=t(require("../../../common/fe_report/usability.js")),d=e(require("../common/js/fetchNew.js")),f=759,p={errCode:u.default.RET_HTTP_RESPONSE_ERROR,errMsg:n("系统错误，接口返回不规范提醒")},v=function(e){return 0==Object.keys(e).length?"":Object.entries(e).map(function(e){var t=c(e,2),r=t[0],o=t[1];return o.reduce(function(e,t,n,i){return 1==o.length?r+",,"+t:n==i.length-1?e+(r+",,")+t+"[)]":e+(r+",,")+t+"[|]"},"[(]")}).join("[+]")},m=function(e){return 0==Object.keys(e).length?"":"expand_name,"+Object.entries(e).map(function(e){var t=c(e,2),r=t[0];return t[1].join("||")+"::"+r}).join("^^")+";"},h="",_=void 0,y=void 0,b={sales:"sort_totalsales15_desc",price_asc:"sort_dredisprice_asc",price_desc:"sort_dredisprice_desc",winsdate_desc:"sort_winsdate_desc",commentcount_desc:"sort_commentcount_desc"},x={brand:"brand",exp_size:"exp_size",exp_color:"exp_color"},g={"货到付款":"cod,L1M1;","促销商品":"promotion_address,b2v1||b7v1;","211限时达":"delivertime,1;","京东物流":"col_type,L0M0;","新品":"product_ext,b26v1;","京尊达":"product_ext,b3v1;","京东国际":"product_ext,b11v1;","PLUS专享促销":"plus_promotion;","艺术品":"productext2,b5v1;","拼购商品":"productext2,b12v1;","拍拍二手":"cid1,L13765M13765;"},O=function(e){if(!e.error){var t="";t=1==e.state||2==e.state?"预约":3==e.state||4==e.state?"抢购":"预售";try{1==e.ret.hideRealPrice&&2==e.type&&(t+="|待发布")}catch(e){console.log("")}return t}};exports.getStockPrice=function(e,t){if(e){var o=e.map(function(e){return 1}).join(","),n=s.getUserAddressID().split("_"),a=n.length;if(a>4)n=n.slice(0,4);else if(a<4)for(var u=0;u<4-a;u++)n.push(0);var l={command:3,skus:e.join(","),area:n.join("_"),source:"wxapp_search",app:"search_wx",priceinfo:1,buynums:o,format:1,callback:"skudescribeCB"},p=s.getAddress().coordinateWithType;p&&(l.coord=p),(0,d.default)({data:l,functionId:"searchStockPriceJGM",verifyCode:"834c0",eidReport:!0,ump:{opId:2,bizId:f,reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return{code:Object.keys(e).length>0?0:-1}}}}).then(function(e){var o=e.body,n=o,i=o.priceinfo,a=void 0===i?{}:i,s=o.stockstate,u=void 0===s?{}:s;0==n.errcode&&(0==a.errcode?(a=a.data,0===Object.keys(a).length&&r(5,0)):r(3,-1),0==u.errcode?u=u.data:r(4,-1));var l={},d=new Map([[34,"无货"],[36,"预订"]]),f=!0,p=!1,v=void 0;try{for(var m,h=Object.entries(u)[Symbol.iterator]();!(f=(m=h.next()).done);f=!0){var _=c(m.value,2),y=_[0],b=_[1],x=d.get(+b.a)||b.c;l[y]={status:x,d:b.d,e:b.e}}}catch(e){p=!0,v=e}finally{try{!f&&h.return&&h.return()}finally{if(p)throw v}}t("",{stock:l,price:a})}).catch(function(e){t(i(e))})}},exports.getComments=function(e,t){e&&e.length&&(0,d.default)({data:{clientType:1,version:"v2",skuids:e.join(","),source:"wxapp_search"},functionId:"searchWareCommentApplet",ump:{opId:6,bizId:f,reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return{code:e&&e.result&&e.result.commentSummaries?0:-1}}}}).then(function(e){var o=e.body,n=void 0===o?{}:o,i={},a=[];0==n.errcode&&(a=n.result&&n.result.commentSummaries||[]).forEach(function(e){i[e.SkuId]=0==e.SensitiveBook?e.CommentCountStr+"_"+e.GoodRateShow+"%":""}),0==a.length&&r(7,0),t("",i)}).catch(function(e){t(i(e))})},exports.getSearchLinkage=function(e,t,r){var n=e,i={},c={},u=t.sortType?b[t.sortType]||"":"";Array.isArray(t.extendFields)&&t.extendFields.forEach(function(e){var t=x[e.type];if(t&&Array.isArray(e.selected)&&e.selected.length>0)return i[t]=e.selected.map(function(e){return e.valuename});if("ext"==e.type&&Array.isArray(e.selected)&&e.selected.length>0){var r=e.selected.map(function(e){return e.valueid});c[e.expandsortid]=r}});var l="";if(t.service){var f=!!Array.isArray(t.service)&&t.service.indexOf("有货优先")>-1;f&&(l=l+"redisstore,"+s.getUserAddressID().split("_")[0]+";","8"==_&&(_=null)),!f&&h&&(_="8");for(var p=0;p<t.service.length;p++){var O=t.service[p];if(g[O]&&(l+=g[O]),"object"==(void 0===y?"undefined":a(y))&&t.service[p]==y.actname){var T=y.actid;l+="ico,L"+T+"M"+T+";"}}}var j="";t.catid&&t.catid.id&&(j="catid,L"+t.catid.id+"M"+t.catid.id+";"),t.virtual&&t.virtual.length>0&&(j+=t.virtual.join(";")+";");var E="";t.price&&(E="dredisprice,"+t.price+";");var C=m(c),R={key:n,datatype:4,sort_type:u,expression_key:v(i),filt_type:E+l+j+C,qp_exclude:_};Object.keys(R).forEach(function(e){(null==R[e]||void 0===R[e]||""==R[e])&&delete R[e]});var S=new o(e,r),A=S.success,k=S.fail;(0,d.default)({data:R,functionId:"searchSearchAttrApplet"}).then(function(e){var t=e.body;A(t)}).catch(k)},exports.getLocalStore=function(e,t){var r={skuinfo:e.join(",")};(0,d.default)({data:r,functionId:"searchPromiseRealtime",eidReport:!0,verifyCode:"6f291"}).then(function(e){var r=[];e.body.skuinfolist.forEach(function(e,t){if(Array.isArray(e.flaglist)){var o=e.skuid;e.flaglist.forEach(function(e){1==e.flag&&r.push(o)})}}),t("",r)}).catch(function(e){t(i(e))})},exports.getNewYuYueTag=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=arguments[2],o={yuYueSku:e.join(","),yuShouSku:t.join(",")};(0,d.default)({functionId:"searchYuYueApplet",data:o,verifyCode:"a2b0e",eidReport:!0}).then(function(e){var t=e.body,o={};for(var n in t){var i=t[n];o[n]=O(i)}r("",o)}).catch(function(e){r(i(e))})},exports.getErrmsg=n,exports.getYuYueHiddenPirce=function(e){var t={sku:e.join(",")};return new Promise(function(e,r){(0,d.default)({data:t,functionId:"searchAttributesApplet"}).then(function(t){var r=t.body,o={};0==r.errcode&&(o=r.data),e(o)}).catch(function(e){r(e)})})},exports.dealYuYueTag=O;
},{isPage:false,isComponent:false,currentFile:'pages/search/models_old/search_result.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/models_old/search_sales.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}function e(t){return 0==t?t:(t/100).toFixed(2)}function o(t,e,o,a){var c=d.getUserAddressID(),m={reg:"1",isnewyb:"1",callback:"mzCartCA",locationid:c,locationId:c,promoId:t,promoid:t,sip:e||"",t:Math.random()};return o&&(m.needMoney=o),a&&(m.promotionTag=a),new Promise(function(o,a){(0,f.default)({data:m,verifyCode:"aaa80",eidReport:!0,functionId:"deal_mshopcart_promotioncoudan",sourceType:s.SOURCE_TYPE}).then(function(c){var d=c.body;console.log("get result ====>",d),"13"===d.errId?u.doLogin().then(function(){i(t,e)}).catch(function(t){a(t)}):"0"===d.errId?o(d&&d.cartJson?n(d):r(d&&d.coudanSuit)):a()}).catch(function(t){a()})})}function n(t){return{factPrice:e(t.coudanSuit.factPrice),totalPrice:e(t.coudanSuit.totalPrice),promoTitle:t.coudanSuit.promoTitle,manGiftSkus:t.coudanSuit.manGiftSkus,mzsuit:t.coudanSuit}}function r(t){var e=t.promoTitle,o="",n="";e||(o="0.00");var r=e.indexOf("<F¥")+3,i=e.indexOf("F>");return o=e.substring(r,i),n=e.substring(i+2),{factPrice:o,totalPrice:"0.00",promoTitle:n,manGiftSkus:t.manGiftSkus,mzsuit:t}}function i(t,e,o,n,r){var a=d.getUserAddressID(),c={callback:"addCartCB",commlist:e,scene:"0",action:"0",locationid:a,promoid:t,type:13,t:Math.random(),sip:o||"",promotionTag:n||"",addGift:r};return new Promise(function(a,d){(0,f.default)({data:c,verifyCode:"b8307",functionId:"deal_mshopcart_addCmdy",eidReport:!0,sourceType:s.SOURCE_TYPE,cthr:1}).then(function(c){var f=c.body;"13"===f.errId?u.doLogin().then(function(){i(t,e,o,n,r)}).catch(function(t){d(t)}):"0"===f.errId?(getApp().event.emit("cartrefresh"),a()):d(f)}).catch(function(t){d(t)})})}function a(t,e,n,r,i,c){var m=d.getUserAddressID(),p={callback:"addRemoveCmdyD",commlist:e,type:"1",scene:"0",action:"0",locationid:m,promoid:t,t:Math.random(),sip:n||"",addGift:c};return r&&(p.needMoney=r),i&&(p.promotionTag=i),new Promise(function(d,m){(0,f.default)({data:p,verifyCode:"b8307",functionId:"deal_mshopcart_addCmdy",eidReport:!0,sourceType:s.SOURCE_TYPE,cthr:1}).then(function(f){"13"===f.body.errId?u.doLogin().then(function(){a(t,e,n,r,i,c)}).catch(function(t){m(t)}):(getApp().event.emit("cartrefresh"),o(t,n,r,i).then(function(t){d(t)}).catch(function(t){m(t)}))}).catch(function(t){m(t)})})}function c(t,e,n,r,i,a,m){var p=d.getUserAddressID(),l={callback:"addRemoveCmdyD",commlist:e,type:"1",checked:"0",locationid:p,promoid:t,t:Math.random(),sip:n||"",assembleGiftStatus:r||"",addGift:m};return i&&(l.needMoney=i),a&&(l.promotionTag=a),new Promise(function(d,p){(0,f.default)({functionId:"deal_mshopcart_rmvCmdy",eidReport:!0,verifyCode:"aaa80",data:l,sourceType:s.SOURCE_TYPE}).then(function(f){"13"===f.body.errId?u.doLogin().then(function(){c(t,e,n,r,i,a,m)}).catch(function(t){p(t)}):(getApp().event.emit("cartrefresh"),o(t,n,i,a).then(function(t){d(t)}).catch(function(t){p(t)}))}).catch(function(t){p(t)})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.rmGiftToCart=exports.addGiftToCart=exports.getGiftData=exports.getGiftInit=void 0;var d=t(require("../../../common/user_info.js")),u=t(require("../../../common/login/login.js")),f=function(t){return t&&t.__esModule?t:{default:t}}(require("../common/js/fetchNew.js")),s=require("../constants/constant.js");exports.getGiftInit=o,exports.getGiftData=i,exports.addGiftToCart=a,exports.rmGiftToCart=c;
},{isPage:false,isComponent:false,currentFile:'pages/search/models_old/search_sales.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/path.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&(r[s]=e[s]);return r.default=e,r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.toast=exports.Modal=exports.helper=exports.searchSales=exports.searchResult=exports.searchCoupon=exports.PtagManager=exports.PtagUtils=exports.Ptag=exports.JDPage=void 0;var r=e(require("./api_old/Ptag_constants.js")),s=require("../../api/Ptag/Ptag_utils.js"),t=require("../../api/Ptag/report_manager.js"),o=require("../../bases/page.js"),a=e(require("../../common/fe_helper.js")),p=e(require("./models_old/search_coupon.js")),l=e(require("./models_old/search_result.js")),u=e(require("./models_old/search_sales.js")),i=e(require("../../common/modal/modal")),x=e(require("../../common/toast/toast"));exports.JDPage=o.JDPage,exports.Ptag=r,exports.PtagUtils=s.PtagUtils,exports.PtagManager=t.ReportManager,exports.searchCoupon=p,exports.searchResult=l,exports.searchSales=u,exports.helper=a,exports.Modal=i,exports.toast=x;
},{isPage:false,isComponent:false,currentFile:'pages/search/path.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/subPackages/coupon/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getStockPriceList=function(t){return new Promise(function(n,r){if(t&&0==t.length)return n({});e.searchResult.getStockPrice(t,function(e,t){return e&&n({}),n(t)})})},exports.getLocalStoreList=function(t){return new Promise(function(n,r){t&&0==t.length?n([]):e.searchResult.getLocalStore(t,function(e,t){return e&&n([]),n(t)})})},exports.getFilterItem=function(t){return new Promise(function(n,r){e.searchCoupon.getFilterData({coupon_batch:t},function(e,t){return e?r(e):n(t)})})},exports.getSearchData=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments[1],r=arguments[2],o=arguments[3],u=Object.assign({coupon_kind:r,coupon_batch:n},o,{keyword:t});return new Promise(function(t,n){e.searchCoupon.getSearchResult(u,function(e,r){return e?n(e):t(r)})})},exports.getYuYueTag=function(t,n,r,o){return new Promise(function(u,c){t&&0==t.length||o?u({}):e.searchResult.getNewYuYueTag(n,r,function(e,t){return u(e?{}:t)})})},exports.getYuYueHiddenPrice=function(t){return t&&0!=t.length?new Promise(function(n,r){e.searchResult.getYuYueHiddenPirce(t).then(function(e){n(e)}).catch(function(e){n({})})}):{}},exports.getCommentsList=function(t){return new Promise(function(n,r){t&&0==t.length?n([]):e.searchResult.getComments(t,function(e,t){return n(e?[]:t)})})};var e=require("../../path.js");
},{isPage:false,isComponent:false,currentFile:'pages/search/subPackages/coupon/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/subPackages/coupon/compute.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function e(e,t){var i=[],o=!0,r=!1,n=void 0;try{for(var u,s=e[Symbol.iterator]();!(o=(u=s.next()).done)&&(i.push(u.value),!t||i.length!==t);o=!0);}catch(e){r=!0,n=e}finally{try{!o&&s.return&&s.return()}finally{if(r)throw n}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.handleExtraSkuInfo=function(e,t){var o=(arguments.length>2&&void 0!==arguments[2]?arguments[2]:{}).priceTagObj,r=[],u=t.price,s=t.stock,a=t.comments,c=t.yuyue,d=t.yuyueHiddenList,l=t.priceStockSwitch,f=t.degradeSet||{},p="0"===f.comment_degrade,m="0"===f.presale_degrade;return e.map(function(e){var t=l?e.priceInfo:u[e.id],f=l?e.stockInfo:s[e.id];if(f){var y=f.status;/无货/.test(y)?e.stock="无货":/预订/.test(y)?c[e.id]||(c[e.id]="预订"):e.lowestbuy>1&&!e.isFsku?y>0&&y<e.lowestbuy?e.stock="库存不足":e.stock=e.lowestbuy+"件起售":y>0&&y<=5&&(e.stock="仅剩"+y+"件")}var h=(0,i.priceTagHandle)(o[e.id],t);if(h["PLUS价"].flag&&(e.tempCommentPrefix=e.tempCommentPrefix.filter(function(e){return"plus专属95折"!=e.name})),e.commentPrefix=e.tempCommentPrefix.slice(0,2),delete e.tempCommentPrefix,e.secKill&&1==e.secKill&&(h["秒杀"].flag=!0),h["sku直搜"].flag?e.priceAffix=[h["sku直搜"]]:e.priceAffix=Object.values(h).filter(function(e){return e.flag}).slice(0,2),t&&(t.p||t.gp)){var I=t.gp?t.gp:t.p;e.price=I.split(".")}if(m&&e.preSaleInfo){var g=(0,n.dealYuYueTag)(e.preSaleInfo);e.yuyue=g&&g.split("|")}else c[e.id]&&(e.yuyue=c[e.id].split("|"));if(m&&c[e.id]&&(e.yuyue=c[e.id].split("|")),(m&&e.hidePresalePrice||d[e.id])&&(e.yuyueHiddenPrice=!0,e.yuyueHiddenPriceText="待发布"),p&&e.commentInfo)e.comments=e.commentInfo.CommentCountStr?e.commentInfo.CommentCountStr+"条评价":"暂无评论",e.favourable=e.commentInfo.GoodRateShow?e.commentInfo.GoodRateShow+"%好评":"";else if(a[e.id]){var v=a[e.id].split("_");e.comments=v[0]&&0!=v[0]?v[0]+"条评论":"暂无评论",e.favourable=v[0]&&0!=v[0]?v[1]+"好评":""}return e.wareWeight&&f&&r.push(e.id+"|"+e.wareWeight+"|"+f.d+"|"+f.e),e}),{list:e,skuInfo:r,priceTagObj:o}},exports.handleSkuList=function(o,r){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},u=n.priceTagObj,s=n.isPlusMember,a=[],c=[],d=[],l=[],f=o.map(function(o,n){a.push(o.wareid);var f=(0,i.sopMark)(o),p=f.commentPrefix,m=f.titlePrefix,y=f.priceAffix,h=f.yuyue,I=f.priceTags,g=void 0===I?[]:I,v=f.yuyueSkus,k=f.yushouSkus;h&&c.push(o.wareid),v&&d.push(o.wareid),k&&l.push(o.wareid),u[o.wareid]=g;var b=!(0==r&&n<6),x=o.productext,w=o.wareid,S=o.imageurl,P=o.wareWeight,C=o.lowestbuy,j=o.isFsku,_=o.Content,T=o.isbjp,q=void 0===T?0:T,O=o.type,A=o.openEmbedded,F=o.catid,H=!(1==o.isPlusLimit&&!s||1==o.plusVender&&!s),K={isFsku:j,comments:"",lazyLoad:b,id:w,priceAffix:y,titlePrefix:m,tempCommentPrefix:p,lowestbuy:C,wareWeight:P,title:_.warename,price:"",img:(0,t.getImg)(S,240),isjx:x&&0!=(8388608&x),showCart:H,type:O,openEmbedded:A,catid:F,isAd:o.isAd||!1,exposal_url:o.exposal_url,click_url:o.click_url,eventid:o.eventid,csid:o.csid,session_id:o.session_id,adHotIconImg:o.adHotIconImg,adSaleCopyWriting:o.adSaleCopyWriting,adExpoOpId:33,adClickOpId:32,priceInfo:o.priceInfo,stockInfo:o.stockInfo,commentInfo:o.commentInfo,preSaleInfo:o.preSaleInfo,hidePresalePrice:o.hidePresalePrice},L=!0,W=!1,E=void 0;try{for(var M,Y=Object.entries(K)[Symbol.iterator]();!(L=(M=Y.next()).done);L=!0){var z=e(M.value,2),G=z[0];z[1]||delete K[G]}}catch(e){W=!0,E=e}finally{try{!L&&Y.return&&Y.return()}finally{if(W)throw E}}return o.secKill&&(K.secKill=o.secKill.status),1==q&&(K.attrs=["保健食品"]),K});return{skuIds:a,yuYueSkuIds:c,priceTagObj:u,list:f,yuyueSkusIds:d,yushouSkusIds:l}},exports.handleCoupon=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],i=e||{},n=i.quota,u=i.discount,s=i.couponType,a=i.couponStyle,c=i.couponKind,d=i.popId,l=i.venderName,f=i.bussinessLabel,p=(0,r.convertToPriceFormat)(n)||n,m=(0,r.convertToPriceFormat)(u)||u,y=e[54]||{},h={newQuota:p,newDiscount:m,high:y.high>0?y.high:"",type:""},I=!1,g=[],v="";f&&"240"===f&&e&&e.discountInfo&&e.discountInfo.info&&e.discountInfo.info[0]&&e.discountInfo.info[0].discount?v="无门槛享"+10*parseFloat(e.discountInfo.info[0].discount)+"折优惠券":1==s&&3==a?(I=!0,(g=(e.discountInfo.info||[]).map(function(e){return e.discount=(0,o.multiply)(parseFloat(e.discount),10),e.quota=parseFloat(e.quota),e}).sort(function(e,t){return e.quota>t.quota?1:-1})).length>0&&(v=(v=g.map(function(e){return"满"+e.quota+"享"+e.discount+"折"}).join("，"))?v+"的优惠券":"")):28==a?(h.type=28,v="每满"+p+"减"+m,v+=y.high>0?"（最高可减"+y.high+"）":"",v+="的优惠券"):v="满"+p+"减"+m+"的优惠券";var k="";return 2!=c&&3!=c||(k="仅可用于"+l+(3==c?"部分":"")+"商品"),k&&(v=v+"，"+k),v="以下商品可使用"+(t?"实付":"")+(v||"优惠券"),{tips:v,isInitCart:{status:!0,exec:!0},venderId:d&&0!=d?d:"",isZhekou:I,zhekouInfo:g,discountInfo:h}};var t=require("../../../../common/utils"),i=require("../../list_old/sopMark.js"),o=require("@base/number"),r=require("../../common/js/utils"),n=require("../../models_old/search_result.js");
},{isPage:false,isComponent:false,currentFile:'pages/search/subPackages/coupon/compute.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/subPackages/sales/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSearchData=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments[1],o=arguments[2],c=Object.assign({},o,{keyword:t,activity_id:r});return c.functionId=n?"searchCouponJGM":"searchActivityJGM",new Promise(function(t,n){e.searchCoupon.getSearchResult(c,function(e,r){return e?n(e):t(r)})})},exports.getFilterItem=function(t){var r=void 0;return r=n?"searchCouponJGM":"searchActivityJGM",new Promise(function(n,o){e.searchCoupon.getFilterData({activity_id:t,functionId:r},function(e,t){return e?o(e):n(t)})})},exports.getStockPriceList=function(t){return new Promise(function(n,r){if(t&&0==t.length)return n({});e.searchResult.getStockPrice(t,function(e,t){return e&&n({}),n(t)})})},exports.getCommentsList=function(t){return new Promise(function(n,r){t&&0==t.length?n([]):e.searchResult.getComments(t,function(e,t){return n(e?[]:t)})})},exports.getYuYueTag=function(t,n,r,o){return new Promise(function(c,u){t&&0==t.length||o?c({}):e.searchResult.getNewYuYueTag(n,r,function(e,t){return c(e?{}:t)})})},exports.getYuYueHiddenPrice=function(t){return t&&0!=t.length?new Promise(function(n,r){e.searchResult.getYuYueHiddenPirce(t).then(function(e){n(e)}).catch(function(e){n({})})}):{}},exports.getLocalStoreList=function(t){return new Promise(function(n,r){t&&0==t.length?n([]):e.searchResult.getLocalStore(t,function(e,t){return e&&n([]),n(t)})})};var e=require("../../path.js"),t=require("../../../../common/global_config.js"),n=!1;!function(){try{(0,t.globalConfigGet)("search").then(function(e){n=!!(e&&e.couponInterfaceMerge&&e.couponInterfaceMerge.gray)})}catch(e){n=!1}}();
},{isPage:false,isComponent:false,currentFile:'pages/search/subPackages/sales/api.js'});$gwx29_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_0 || [];
function gz$gwx29_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'act']],[[6],[[7],[3,'act']],[3,'logo']]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_0=true;
var x=['./pages/search/components/filter-act/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_0_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
}
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/filter-act/index.wxml'] = [$gwx29_XC_0, './pages/search/components/filter-act/index.wxml'];else __wxAppCode__['pages/search/components/filter-act/index.wxml'] = $gwx29_XC_0( './pages/search/components/filter-act/index.wxml' );
	;__wxRoute = "pages/search/components/filter-act/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/filter-act/index.js";define("pages/search/components/filter-act/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../list/managers/report.manager"),r={props:{filterPanel:{type:Object,value:{}},keyword:{type:String,value:""},openSilverHair:{type:Boolean,value:!1}},computed:{act:function(){var e=((this.filterPanel.service||{}).list||[]).find(function(e){return-1!=(e.view||"").indexOf("banner")&&("ico"===e.key||"icon_ids"===e.key)});return e&&e.logo&&(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListSpecialActivityexpo",{},{eparam:{SubPage:"ProductList",url:e.logo,ActivityName:e.name,keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"}),e||null}},methods:{onToggleAct:function(){var e=this.act||{},r=e.checked,i=e.id,c=e.value;this.$emit("filter",{cmd:r?"uncheck":"check",type:"service",id:i}),this.$emit("filter",{cmd:"confirm"});var a=r?"CLICK_BAR_FILTER_BANNER_ACT_UNCHECK":"CLICK_BAR_FILTER_BANNER_ACT_CHECK";(0,t.reportClick)(a,{},{eparam:c&&c.join(",")||""}),(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListSpecialActiviy",{},{eparam:{SubPage:"ProductList",keyWord:this.$root.keyword,url:this.act.logo,activity_name:this.act.name},pageId:"W_jdgwxcx_searchresult"})}}};new e.WqComponent(r,"filter-act");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/filter-act/index.js'});require("pages/search/components/filter-act/index.js");$gwx29_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_1 || [];
function gz$gwx29_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'openSilverHair']],[1,'filterbar-silverhair'],[1,'']])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'52px'],[1,'82px']]])
Z([3,'filterbar'])
Z([3,'bar-tabs'])
Z([[7],[3,'openSilverHair']])
Z([[7],[3,'showQuickBar']])
Z([[7],[3,'quickView']])
Z([3,''])
Z([3,'onToggleQuick'])
Z([a,[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'mycar']],[1,'caritem'],[1,'']],[3,' item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'list']],[1,'collapsible'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'list']],[[6],[[7],[3,'dropdown']],[3,'visible']]],[[2,'=='],[[6],[[7],[3,'dropdown']],[3,'type']],[[6],[[7],[3,'item']],[3,'type']]]],[1,'open'],[1,'']],[3,' '],[[2,'?:'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'list']],[[6],[[7],[3,'item']],[3,'currentStr']],[[6],[[7],[3,'item']],[3,'checked']]],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'mycar']],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([3,'capsule'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'mycar']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'0']],[[6],[[7],[3,'item']],[3,'filterText']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'list']]],[[6],[[7],[3,'item']],[3,'logo']]])
Z([[6],[[7],[3,'dropdown']],[3,'visible']])
Z([3,'onCancel'])
Z([3,'filter-dropdown'])
Z([[6],[[7],[3,'dropdown']],[3,'style']])
Z([[2,'=='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'mycar']])
Z([3,'dropdown-list'])
Z([[2,'&&'],[[6],[[7],[3,'carInfo']],[3,'floatText']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'carInfo']],[3,'list']]],[[2,'<='],[[6],[[6],[[7],[3,'carInfo']],[3,'list']],[3,'length']],[1,0]]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'carInfo']],[[6],[[7],[3,'carInfo']],[3,'list']]],[[2,'>'],[[6],[[6],[[7],[3,'carInfo']],[3,'list']],[3,'length']],[1,0]]])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'carInfo']]],[[2,'!'],[[6],[[7],[3,'carInfo']],[3,'list']]]],[[2,'<'],[[6],[[6],[[7],[3,'carInfo']],[3,'list']],[3,'length']],[[6],[[7],[3,'carInfo']],[3,'limitNum']]]])
Z([[2,'=='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'sort']])
Z([[2,'!='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'sort']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_1=true;
var x=['./pages/search/components/filter-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_1_1()
var hG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',3,e,s,gg)
var tM=_n('slot')
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,4,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,5,e,s,gg)){oJ.wxVkey=1
var eN=_v()
_(oJ,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'view',['bindtap',8,'class',1,'data-index',2],[],xQ,oP,gg)
var hU=_n('view')
_rz(z,hU,'class',11,xQ,oP,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,12,xQ,oP,gg)){oV.wxVkey=1
var cW=_v()
_(oV,cW)
if(_oz(z,13,xQ,oP,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
else if(_oz(z,14,xQ,oP,gg)){oV.wxVkey=2
}
else{oV.wxVkey=3
}
oV.wxXCkey=1
_(cT,hU)
_(oR,cT)
return oR
}
eN.wxXCkey=2
_2z(z,6,bO,e,s,gg,eN,'item','index','')
}
oJ.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,15,e,s,gg)){oH.wxVkey=1
var oX=_mz(z,'view',['bindtap',16,'class',1,'style',2],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,19,e,s,gg)){lY.wxVkey=1
var t1=_n('view')
_rz(z,t1,'class',20,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,21,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,22,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,23,e,s,gg)){o4.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(lY,t1)
}
else if(_oz(z,24,e,s,gg)){lY.wxVkey=2
}
else{lY.wxVkey=3
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,25,e,s,gg)){aZ.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
_(oH,oX)
}
oH.wxXCkey=1
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/filter-bar/index.wxml'] = [$gwx29_XC_1, './pages/search/components/filter-bar/index.wxml'];else __wxAppCode__['pages/search/components/filter-bar/index.wxml'] = $gwx29_XC_1( './pages/search/components/filter-bar/index.wxml' );
	;__wxRoute = "pages/search/components/filter-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/filter-bar/index.js";define("pages/search/components/filter-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){var t=(0,a.genExpressionKey)(),e=(0,a.genFilterType)();return e=e.replace(/(ico|icon_ids),L\d+M\d+;?/,""),!(!t&&!e)}var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../common/js/base.js"),i=require("../../common/js/utils.js"),s=require("../../components/modal/modal.js"),a=require("../../list/stores/filter.store.js"),o=require("../../list/managers/report.manager"),n="https://img11.360buyimg.com/img/jfs/t1/72958/1/27669/3120/66ab341fF261a4013/3849e3a488826ee1.png",c="https://img10.360buyimg.com/img/jfs/t1/231286/18/24213/3016/66ab33fdFc2f34228/5ab287f5024f191f.png",d=667,l={props:{filterPanel:{type:Object,value:{}},extraTabs:{type:Array,value:[]},openSilverHair:{type:Boolean,value:!1},keyword:{type:String,value:""},mtaInfo:{type:Object,value:{}}},data:{activeMoreFilter:!1,quickBarItemsCount:8,quickBarHidden:!1,dropdown:{type:"",list:[],visible:!1,style:""},carInfo:{},selectCarId:"",selectCarName:"我的爱车",selectCarLogo:n,jdCarIds:"",isFirstInit:!1},watch:{filterPanel:function(){this.activeMoreFilter=t(),this.isFirstInit=!1}},computed:{sortList:function(){var t=["销量","价格最高","价格最低"];return((this.filterPanel.sort||{}).list||[]).filter(function(e){return-1==t.indexOf(e.name)})},selectedSortName:function(){return(this.sortList.find(function(t){return t.checked})||{}).name||""},currentSort:function(){return((this.filterPanel.sort||{}).list||[]).find(function(t){return t.checked})||{}},quickView:function(){var t=this;if(this.quickBarHidden)return[];var e=this.quickBarItemsCount,r=void 0,s=3,a=[];((this.filterPanel.service||{}).list||[]).forEach(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};-1!=(e.view||"").indexOf("quick")&&("拍拍二手"===e.name?r=e:a.push(e),"ico"!==e.key&&"icon_ids"!==e.key||(s=4)),"mycar"===e.key&&e.show&&!t.isFirstInit&&(t.isFirstInit=!0,e.list&&e.list.map(function(e){e&&e.selected&&(t.selectCarId=e.modelId,t.selectCarName=e.shortText||"",t.selectCarLogo=(0,i.getImg)(e.logoUrl),t.jdCarIds=e.jdCarIds),e.logoUrl=(0,i.getImg)(e.logoUrl)}),(!t.selectCarId||0===e.status||!e.list||e.list.length<=0)&&(t.selectCarName="我的爱车",t.selectCarLogo=e&&e.checked&&!t.dropdown.visible?c:n,t.jdCarIds=""))});var o=(this.filterPanel.quick||{}).list||[],d=[].concat(a,o).sort(function(t,e){return t.order<e.order?-1:1}),l=(this.filterPanel.orderView||[]).map(function(e){var r=t.filterPanel[e];return r.currentStr=Array.isArray(r.current)?r.current.join("、"):"",r}),h=1,u=[].concat(d,l.slice(0,e-d.length-(r?1:0)));return r&&u.splice(s,0,r),u.forEach(function(t,e){t.index=e,t.view||(t.dropIndex=h,h+=1)}),u},quickList:function(){return(this.filterPanel[this.dropdown.type]||{}).list||[]},activeTab:function(){return this.extraTabs.find(function(t){return t.checked})||null},showQuickBar:function(){return!this.openSilverHair&&!this.activeTab}},methods:{onTab:function(t){var e=t.currentTarget.dataset.type;if((this.activeTab||{}).type!=e)switch(this._hideDropdown(),this.$emit("tab",{cmd:"check",type:e}),e){case"shop":(0,o.reportClick)("CLICK_BAR_TAB_SHOP",{},{eparam:"店铺_3_"+(5+this.extraTabs.length)});break;case"hour-reach":(0,o.reportClick)("W_jdgwxcx_searchresult_ProductListXSDTab",{},{eparam:{SubPage:"ProductList",keyWord:this.$root.keyword},pageId:"W_jdgwxcx_searchresult"})}},onOutsideSort:function(t){var e=(this.filterPanel.sort||{}).list||[],r=t.currentTarget.dataset,i=r.sortType,s=r.name,a=void 0,n=void 0;if(this.activeTab){this.$emit("tab",{cmd:"uncheck"});var c=e.find(function(t){return t.checked})||{};if(-1!=["销量","价格最高","价格最低"].indexOf(c.name)&&c.name===s)return this.$emit("filter",{cmd:"check",type:"sort",id:c.id}),void this.$emit("filter",{cmd:"confirm"})}if("sort"!==this.dropdown.type&&this.dropdown.visible&&this.$emit("filter",{cmd:"cancel"}),"sale"===i){var d=e.find(function(t){return t.name===s});this._sort(d),a=4,n="价格最低"===s?0:1,(0,o.reportClick)("CLICK_BAR_SORT_SALE",{},{})}else if("price"===i){var l="价格最低"===s?"价格最高":"价格最低",h=e.find(function(t){return t.name===l});switch(this._sort(h),a=3,n="价格最低"===s?0:1,l){case"价格最低":(0,o.reportClick)("CLICK_BAR_SORT_PRICE_ASC",{},{});break;case"价格最高":(0,o.reportClick)("CLICK_BAR_SORT_PRICE_DESC",{},{})}}(0,o.reportClick)("W_jdgwxcx_searchresult_ProductListSortbykeyword",{},{eparam:{SubPage:"ProductList",Sortby:a,keyWord:this.$root.keyword,positionsort:n},pageId:"W_jdgwxcx_searchresult"})},onSort:function(t){var e=t.currentTarget.dataset||{},r=e.name,i=e.index;this._sort(t.currentTarget.dataset);var s={eparam:r+"_"+i},a=void 0;switch(r){case"综合":(0,o.reportClick)("CLICK_DROP_SORT_COMPREHENSIVE",{},s),a=0;break;case"最新上架":(0,o.reportClick)("CLICK_DROP_SORT_WINSDATE_DESC",{},s),a=2;break;case"评价最多":(0,o.reportClick)("CLICK_DROP_SORT_COMMENT_DESC",{},s),a=1}(0,o.reportClick)("W_jdgwxcx_searchresult_ProductListSortbykeyword",{},{eparam:{SubPage:"ProductList",Sortby:a,keyWord:this.$root.keyword,positionsort:""},pageId:"W_jdgwxcx_searchresult"})},_sort:function(t){if(r.event.emit("overflow-visible"),this.dropdown.visible=!1,t){var e=t||{},i=e.id;e.checked||(this.$emit("filter",{cmd:"check",type:"sort",id:i}),this.$emit("filter",{cmd:"confirm"}))}},onToggle:function(t){var e=t.currentTarget.dataset,r=e.id,i=e.checked,a=e.type,n=this.filterPanel[a]||{};if(-1==["service","packstate"].indexOf(a)&&Array.isArray(n.current)&&n.current.length>=6&&!i)(0,s.toast)("最多可选6个");else{this.$emit("filter",{cmd:i?"uncheck":"check",type:a,id:r});var c=void 0;c="service"===a?i?"CLICK_DROP_SERVICE_UNCHECKED":"CLICK_DROP_SERVICE_CHECKED":i?"CLICK_DROP_FILTER_QUICK_"+n.dropIndex+"_UNCHECK":"CLICK_DROP_FILTER_QUICK_"+n.dropIndex+"_CHECK",(0,o.reportClick)(c)}},onToggleFixed:function(t){var e=t.currentTarget.dataset.type;if("sort"==e&&(0,o.reportClick)("CLICK_BAR_SORT",{},{eparam:"综合_0_"+(5+this.extraTabs.length)}),this.activeTab){this.$emit("tab",{cmd:"uncheck"});var r=this.sortList.find(function(t){return t.checked});return r||(r=this.sortList[0]||{id:0}),this.$emit("filter",{cmd:"check",type:"sort",id:r.id}),void this.$emit("filter",{cmd:"confirm"})}var i=this.openSilverHair?0:-40;this._toggleDropdown(e,"top: "+i+"px;")},onResetDefaultCar:function(t){var e=this.quickView.find(function(e){return e.type===t})||{};if(e){var r={};e.list&&e.list.map(function(t){t&&t.selected&&(r=t)}),this.selectCarId=r.modelId||"",this.selectCarName=r.shortText||"我的爱车",this.selectCarLogo=(0,i.getImg)(r.logoUrl||""),this.jdCarIds=r.jdCarIds||""}},onCarLayer:function(t){var e=this.dropdown;e.visible?(r.event.emit("overflow-visible"),e.visible=!1,this.onResetDefaultCar(e.type),(!this.selectCarId||"string"==typeof this.selectCarId&&this.selectCarId.length<=0||"number"==typeof this.selectCarId&&this.selectCarId<=0)&&(this.selectCarLogo=c)):(e.visible=!0,r.event.emit("overflow-hidden",{hideTopArea:!0}),(!this.selectCarId||"string"==typeof this.selectCarId&&this.selectCarId.length<=0||"number"==typeof this.selectCarId&&this.selectCarId<=0)&&(this.selectCarLogo=n)),e.type="mycar",e.style="height: "+(d-40)+"px; top: 0;";try{var i={SubPage:"ProductList",keyWord:this.keyword||"",button_name:this.selectCarName||"我的爱车",logid:this.mtaInfo&&this.mtaInfo.logid||"",mtest:this.mtaInfo&&this.mtaInfo.mtest||"",pvid:this.mtaInfo&&this.mtaInfo.pvid||"",opt:"true",categoryId:this.mtaInfo&&this.mtaInfo.hcCid3s||"",cartype_id:this.selectCarId,pos:1,bindStatus:t.status};(0,o.reportClick)("W_jdgwxcx_searchresult_ProductListFilterOutButton",{},{eparam:i,pageId:"W_jdgwxcx_searchresult"})}catch(t){console.log("W_jdgwxcx_searchresult_ProductListFilterOutButton",t)}},onToggleQuick:function(t){var e=t.currentTarget.dataset.index,r=this.quickView.find(function(t){return t.index==e});if(r){if("mycar"===r.key)return this.carInfo=r,void this.onCarLayer(r);if(r.list){var i=this._toggleDropdown(r.type,"top: 0;")?"CLICK_BAR_FILTER_QUICK_"+r.dropIndex+"_UNFLOD":"CLICK_BAR_FILTER_QUICK_"+r.dropIndex+"_FLOD";(0,o.reportClick)(i)}else{this._hideDropdown();var s="quick"===r.type?"quick":"service";switch(this.$emit("filter",{cmd:r.checked?"uncheck":"check",type:s,id:r.id}),this.$emit("filter",{cmd:"confirm"}),r.name){case"京东物流":(0,o.reportClick)("CLICK_BAR_SERVICE_JINGDONGWULIU");break;case"新品":(0,o.reportClick)("CLICK_BAR_SERVICE_XINPIN");break;case"拼购商品":(0,o.reportClick)("CLICK_BAR_SERVICE_PINGOU");break;case"拍拍二手":(0,o.reportClick)("CLICK_BAR_PAIPAI_SECOND_HAND")}}(0,o.reportClick)("CLICK_BAR_QUICK",{},{eparam:(r.name||r.title)+"_"+e+"_"+this.quickView.length}),(0,o.reportClick)("W_jdgwxcx_searchresult_ProductListFilterOutButton",{},{eparam:{buttonname:r.name,SubPage:"ProductList",keyWord:this.$root.keyword},page_id:"W_jdgwxcx_searchresult"})}},_toggleDropdown:function(t,e){var i=this.dropdown;if(i.visible){if(this.$emit("filter",{cmd:"cancel"}),!t||i.type==t)return r.event.emit("overflow-visible"),i.visible=!1,!1}else i.visible=!0,r.event.emit("overflow-hidden",{hideTopArea:!0});return this.$emit("partial-panel",t),i.type=t,i.style="height: "+(d-40)+"px; "+e,!0},_hideDropdown:function(){this.dropdown.visible&&(this.$emit("filter",{cmd:"cancel"}),r.event.emit("overflow-visible"),this.dropdown.visible=!1,"mycar"===this.dropdown.type&&(this.onResetDefaultCar(this.dropdown.type),(!this.selectCarId||"string"==typeof this.selectCarId&&this.selectCarId.length<=0||"number"==typeof this.selectCarId&&this.selectCarId<=0)&&(this.selectCarLogo=c)))},onCancel:function(){this._hideDropdown()},onCarReset:function(){try{var t={keyWord:this.keyword||"",tab_name:this.selectCarName||"我的爱车",logid:this.mtaInfo&&this.mtaInfo.logid||"",mtest:this.mtaInfo&&this.mtaInfo.mtest||"",pvid:this.mtaInfo&&this.mtaInfo.pvid||"",button_name:"重置",categoryId:this.mtaInfo&&this.mtaInfo.hcCid3s||"",cartype_id:this.selectCarId};(0,o.reportClick)("W_jdgwxcx_searchresult_MyIDPlus_btn",{},{eparam:t,pageId:"W_jdgwxcx_searchresult_views"})}catch(t){console.log("W_jdgwxcx_searchresult_MyIDPlus_btn",t)}this.selectCarId="",this.jdCarIds="",this.selectCarName="我的爱车",this.dropdown.visible?this.selectCarLogo=n:this.selectCarLogo=c},onReset:function(){var t=this.dropdown.type;if("mycar"!==t){var e="service"===t?"fixed":"";if(this.$emit("filter",{cmd:"reset",type:t,view:e}),"service"===t)(0,o.reportClick)("CLICK_DROP_SERVICE_RESET",{},{eparam:"服务"});else{var r=this.quickView.find(function(e){return e.type===t})||{};(0,o.reportClick)("CLICK_DROP_FILTER_QUICK_RESET",{},{eparam:""+r.title})}}else this.onCarReset()},onCarConfim:function(){(!this.selectCarId||"string"==typeof this.selectCarId&&this.selectCarId.length<=0||"number"==typeof this.selectCarId&&this.selectCarId<=0)&&(this.selectCarLogo=c);var t="";this.selectCarId||(t=32),this.$emit("filter",{cmd:"confirm",data:{jdCarIds:this.jdCarIds,car_model_id:this.selectCarId,qp_exclude:t}});try{var e={keyWord:this.keyword||"",tab_name:this.selectCarName||"我的爱车",logid:this.mtaInfo&&this.mtaInfo.logid||"",mtest:this.mtaInfo&&this.mtaInfo.mtest||"",pvid:this.mtaInfo&&this.mtaInfo.pvid||"",button_name:"确认",categoryId:this.mtaInfo&&this.mtaInfo.hcCid3s||"",cartype_id:this.selectCarId};(0,o.reportClick)("W_jdgwxcx_searchresult_MyIDPlus_btn",{},{eparam:e,pageId:"W_jdgwxcx_searchresult_views"})}catch(t){console.log("W_jdgwxcx_searchresult_MyIDPlus_btn",t)}},onConfirm:function(){r.event.emit("overflow-visible"),this.dropdown.visible=!1;var t=this.dropdown.type;if("mycar"!==t)if(this.$emit("filter",{cmd:"confirm"}),"service"===t)(0,o.reportClick)("CLICK_DROP_SERVICE_CONFIRM",{},{eparam:"服务_"+(this.selectedServiceName||"").replace(/,/g,"#")});else{var e=this.quickView.find(function(e){return e.type===t})||{};(0,o.reportClick)("CLICK_DROP_FILTER_QUICK_COMFRIM",{},{eparam:e.title+"_"+(e.currentStr||"").replace(/、/g,"#")})}else this.onCarConfim()},onMoreFilter:function(){this.activeTab||(this._hideDropdown(),this.$emit("more-filter"),r.event.emit("overflow-hidden"),(0,o.reportClick)("CLICK_BAR_FILTER",{},{eparam:"筛选_"+(4+this.extraTabs.length)+"_"+(5+this.extraTabs.length)}),(0,o.reportClick)("W_jdgwxcx_searchresult_ProductListSearchfilter",{},{eparam:{SubPage:"ProductList",keyWord:this.$root.keyword,buttonstate:"1"},page_id:"W_jdgwxcx_searchresult"}))},onAddCar:function(t){var e=t.currentTarget.dataset.url;try{var r={keyword:this.keyword||"",tabName:this.selectCarName||"我的爱车",logid:this.mtaInfo&&this.mtaInfo.logid||"",mtest:this.mtaInfo&&this.mtaInfo.mtest||"",pvid:this.mtaInfo&&this.mtaInfo.pvid||""};(0,o.reportClick)("W_jdgwxcx_searchresult_MyIDPlus_Add",{},{eparam:r,page_id:"W_jdgwxcx_searchresult"})}catch(t){console.log("W_jdgwxcx_searchresult_MyIDPlus_Add",t)}e&&this.triggerEvent("onAddCar",{url:e}),this._hideDropdown()},onManageCar:function(t){var e=t.currentTarget.dataset.url;try{var r={keyword:this.keyword||"",tabName:this.selectCarName||"我的爱车",logid:this.mtaInfo&&this.mtaInfo.logid||"",mtest:this.mtaInfo&&this.mtaInfo.mtest||"",pvid:this.mtaInfo&&this.mtaInfo.pvid||""};(0,o.reportClick)("W_jdgwxcx_searchresult_MyIDPlus_Management",{},{eparam:r,page_id:"W_jdgwxcx_searchresult"})}catch(t){console.log("W_jdgwxcx_searchresult_MyIDPlus_Management",t)}e&&this.triggerEvent("onManageCar",{url:e}),this._hideDropdown()},onSelectCar:function(t){var e=t.currentTarget.dataset.item;e&&(this.selectCarId=e.modelId,this.selectCarName=e.shortText||"",this.selectCarLogo=(0,i.getImg)(e.logoUrl),this.jdCarIds=e.jdCarIds)}},created:function(){var t=this;if(r.event.on("search-bar-active",function(){t._hideDropdown(),t.quickBarHidden=!0}),r.event.on("search-refresh",function(){t.quickBarHidden=!1}),i.ENV.isXcx){var e=this.createSelectorQuery();e.selectViewport().boundingClientRect(function(t){d=(t=t||{}).height||d}),e.exec()}else d=window.innerHeight||document.documentElement.clientHeight}};new e.WqComponent(l,"filter-bar");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/filter-bar/index.js'});require("pages/search/components/filter-bar/index.js");$gwx29_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_2 || [];
function gz$gwx29_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'visible']],[[7],[3,'hideDelay']]])
Z([3,'panel-main'])
Z([[7],[3,'orderView']])
Z([3,'title'])
Z([3,'panel-section'])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'currentNum']],[1,3]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'list']],[3,'length']],[1,9]])
Z([[6],[[7],[3,'morePanel']],[3,'visible']])
Z([a,[3,'panel-page level2 '],[[6],[[7],[3,'morePanel']],[3,'type']]])
Z([[2,'>='],[[6],[[7],[3,'moreHead']],[3,'count']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'morePanel']],[3,'type']],[1,'brand']])
Z([[2,'=='],[[6],[[7],[3,'morePanel']],[3,'tab']],[1,'abcList']])
Z(z[11])
Z([3,'onLv2Scroll'])
Z([3,'panel-list'])
Z([[6],[[7],[3,'morePanel']],[3,'scrollTop']])
Z([[2,'=='],[[6],[[7],[3,'morePanel']],[3,'type']],[1,'category']])
Z([[7],[3,'moreList']])
Z([3,'id'])
Z([[2,'=='],[[6],[[7],[3,'morePanel']],[3,'cid2']],[[6],[[7],[3,'item']],[3,'id']]])
Z(z[10])
Z([3,'panel-btns'])
Z([[2,'!'],[[6],[[7],[3,'morePanel']],[3,'visible']]])
Z([[2,'!='],[[6],[[7],[3,'morePanel']],[3,'type']],[1,'category']])
Z([[6],[[7],[3,'addressPanel']],[3,'visible']])
Z([[6],[[7],[3,'addressPanel']],[3,'addressId']])
Z([[6],[[7],[3,'addressPanel']],[3,'areaId']])
Z([3,'onHideAddress'])
Z([3,'onSwitchAddress'])
Z([1,true])
Z(z[29])
Z([1,false])
Z(z[29])
Z([[6],[[7],[3,'addressPanel']],[3,'token']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_2=true;
var x=['./pages/search/components/filter-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_2_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',1,e,s,gg)
var o0=_v()
_(f7,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_n('view')
_rz(z,eFB,'class',4,lCB,oBB,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,5,lCB,oBB,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,6,lCB,oBB,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(aDB,eFB)
return aDB
}
o0.wxXCkey=2
_2z(z,2,cAB,e,s,gg,o0,'item','index','title')
var c8=_v()
_(f7,c8)
if(_oz(z,7,e,s,gg)){c8.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',8,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,9,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,10,e,s,gg)){fKB.wxVkey=1
var cLB=_v()
_(fKB,cLB)
if(_oz(z,11,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,12,e,s,gg)){hMB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
}
var oNB=_mz(z,'scroll-view',['scrollY',-1,'catchscroll',13,'class',1,'scrollTop',2],[],e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,16,e,s,gg)){cOB.wxVkey=1
var oPB=_v()
_(cOB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_v()
_(eTB,oVB)
if(_oz(z,19,tSB,aRB,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
return eTB
}
oPB.wxXCkey=2
_2z(z,17,lQB,e,s,gg,oPB,'item','index','id')
}
else if(_oz(z,20,e,s,gg)){cOB.wxVkey=2
}
else{cOB.wxVkey=3
}
cOB.wxXCkey=1
_(xIB,oNB)
oJB.wxXCkey=1
fKB.wxXCkey=1
_(c8,xIB)
}
var xWB=_n('view')
_rz(z,xWB,'class',21,e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,22,e,s,gg)){oXB.wxVkey=1
}
else{oXB.wxVkey=2
var fYB=_v()
_(oXB,fYB)
if(_oz(z,23,e,s,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
}
oXB.wxXCkey=1
_(f7,xWB)
var h9=_v()
_(f7,h9)
if(_oz(z,24,e,s,gg)){h9.wxVkey=1
var cZB=_mz(z,'address-layer',['isDIYLayout',-1,'loadAddressList',-1,'adid',25,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'showAddressLayerFlag',4,'showBack',5,'showClose',6,'showOverseaTabBar',7,'token',8],[],e,s,gg)
_(h9,cZB)
}
c8.wxXCkey=1
h9.wxXCkey=1
h9.wxXCkey=3
_(o6,f7)
}
o6.wxXCkey=1
o6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/filter-panel/index.wxml'] = [$gwx29_XC_2, './pages/search/components/filter-panel/index.wxml'];else __wxAppCode__['pages/search/components/filter-panel/index.wxml'] = $gwx29_XC_2( './pages/search/components/filter-panel/index.wxml' );
	;__wxRoute = "pages/search/components/filter-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/filter-panel/index.js";define("pages/search/components/filter-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){function e(e,t){var r=[],i=!0,a=!1,n=void 0;try{for(var s,o=e[Symbol.iterator]();!(i=(s=o.next()).done)&&(r.push(s.value),!t||r.length!==t);i=!0);}catch(e){a=!0,n=e}finally{try{!i&&o.return&&o.return()}finally{if(a)throw n}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t=require("../../../../common/wqvue/indexv1.2"),r=require("../../../../common/userinfo_wqvue"),i=require("../../address/api"),a=require("../../common/js/utils"),n=require("../../components/modal/modal.js"),s=require("../../list/managers/report.manager"),o=require("../../model/search-index.js"),c=require("../../list/stores/filter.store.js"),l=require("../../constants/constant.js"),u=[],d={props:{filterPanel:{type:Object,value:{}},visible:{type:Boolean,value:!1},keyword:{type:String,value:""},navHeight:{type:Number,value:0},openSilverHair:{type:Boolean,value:!1}},data:{hideDelay:!1,total:"",morePanel:{visible:!1,type:"",cid2:"",tab:"abcList",letter:"A",scrollTop:0},addressPanel:{visible:!1,name:"",areaId:"",addressId:"",token:l.ADDRESS_TOEKN}},watch:{visible:function(t,r){var i=this;if(this.$clearTimeout(this._visibleTimeout),t){var a=((this.filterPanel.price||{}).current||"").split("-"),n=e(a,2),o=n[0],c=n[1];if(o>=0&&c>=0&&parseInt(o)>parseInt(c)){var l=[c,o];this.$emit("filter",{cmd:"edit",type:"price",key:"dredisprice",value:l,name:l.join("-")})}this._initUpdateAddress(),this.hideDelay=!0,this._calSkuCount(!0),this.serviceList.find(function(e){return"拼购商品"===e.name})&&(0,s.reportExposure)("EXPOSE_FILTER_SERVICE_PINGOU")}else this._visibleTimeout=this.$setTimeout(function(){i.hideDelay=!1},1e3),this._hideAddress()}},computed:{serviceList:function(){return((this.filterPanel.service||{}).list||[]).filter(function(e){return-1!=(e.view||"").indexOf("panel")})},categoryList:function(){return(this.filterPanel.category||{}).list||[]},category:function(){var e=this.filterPanel.category||{};return e.current||"全部分类"},priceList:function(){return(this.filterPanel.price||{}).list||[]},price:function(){var t=this.filterPanel.price||{},r=(t.current||"").split("-"),i=e(r,2);return{min:i[0],max:i[1]}},orderView:function(){var e=this;return(this.filterPanel.orderView||[]).map(function(t){var r=e.filterPanel[t];return r.currentStr=Array.isArray(r.current)?r.current.join("、"):"",r.currentNum=Array.isArray(r.current)?r.current.length:0,r.sList=r.list.length>9?r.list.slice(0,8):r.list.slice(0,9),r})},moreList:function(){var e=this.morePanel.type,t=this.filterPanel[e]||{};if("brand"===e){var r=[],i=t.alphabet||[],a=t.list||[];i.sort().forEach(function(e){r.push({letter:e}),r=r.concat(a.filter(function(t){return t.pinyin==e}))}),t.abcList=r}return t["brand"===e&&this.morePanel.tab||"list"]||[]},moreHead:function(){var e=this.morePanel.type,t=this.filterPanel[e]||{};return"category"==e?{title:t.current||"全部分类",count:0}:{title:(Array.isArray(t.current)?t.current.join("、"):t.current)||"",count:Array.isArray(t.current)?t.current.length:0}},alphabet:function(){return(this.filterPanel.brand||{}).alphabet||[]}},methods:{onShowAddress:function(){this.addressPanel.visible=!0},onSwitchAddress:function(){var e=(0,r.getAddress)();(0,i.setLocation)(e)},onHideAddress:function(){this._hideAddress(),this._updateAddress()},_hideAddress:function(){this.addressPanel.visible=!1},_initUpdateAddress:function(){var e=this;(0,i.getBusinessAddress)().then(function(t){e.addressPanel.areaId=t.areaId,e.addressPanel.addressId=t.addressId,e.addressPanel.name=t.addressName||(t.areaName||"").split("_").slice(0,4).filter(function(e){return e}).join("-")||""})},_updateAddress:function(){var e=(0,r.getAddress)();this.addressPanel.areaId=e.areaId,this.addressPanel.addressId=e.addressId,this.addressPanel.name=e.addressName||(e.areaName||"").split("_").slice(0,4).filter(function(e){return e}).join("-")||""},onChangePrice:function(e){var t=this,r=e.detail.value;r=parseInt(r)||"";var i="min"==e.currentTarget.dataset.type?[r,this.price.max]:[this.price.min,r];this.$clearTimeout(this.priceTimeout),this.priceTimeout=this.$setTimeout(function(){t.$emit("filter",{cmd:"edit",type:"price",key:"dredisprice",value:i,name:i.join("-")})},500)},onPriceFocus:function(e){var t="min"==e.currentTarget.dataset.type?"CLICK_FILTER_PRICE_INPUT_MIN":"CLICK_FILTER_PRICE_INPUT_MAX";(0,s.reportClick)(t)},onToggle:function(e){var t=e.currentTarget.dataset,r=t.type,i=t.id,a=t.checked;if(-1==["service","category","price","packstate"].indexOf(r)){var o=this.filterPanel[r]||{};if(Array.isArray(o.current)&&o.current.length>=6&&!a)return void(0,n.toast)("最多可选6个")}if(this.$emit("filter",{cmd:a?"uncheck":"check",type:r,id:i}),"category"===r&&this.onSelect(),this._calSkuCount(),"service"===r)switch(e.currentTarget.dataset.name){case"京东物流":(0,s.reportClick)("CLICK_FILTER_SERVICE_JINGDONGWULIU");break;case"京尊达":(0,s.reportClick)("CLICKFILTER_SERVICE_JINGZUNDAO");break;case"有货优先":(0,s.reportClick)("CLICK_FILTER_SERVICE_YOUHUOYOUXIAN");break;case"货到付款":(0,s.reportClick)("CLICK_FILTER_SERVICE_HUODAOFUKUAN");break;case"211限时达":(0,s.reportClick)("CLICK_FILTER_SERVICE_211");break;case"新品":(0,s.reportClick)("CLICK_FILTER_SERVICE_XINPIN");break;case"京东国际":(0,s.reportClick)("CLICK_FILTER_SERVICE_GLOBAL");break;case"PLUS专享":(0,s.reportClick)("CLICK_FILTER_SERVICE_PLUS");break;case"促销商品":(0,s.reportClick)("CLICK_FILTER_SERVICE_SALESGOODS");break;case"艺术品":(0,s.reportClick)(a?"CLICK_FILTER_SERVICE_ART_UNCHECK":"CLICK_FILTER_SERVICE_ART");break;case"拼购商品":(0,s.reportClick)("CLICK_FILTER_SERVICE_PINGGOU")}else if("category"===r)(0,s.reportClick)("CLICK_FILTER_CATEGORY_CHECK");else if("price"===r){var c=e.currentTarget.dataset.index,l=a?"CLICK_FILTER_PRICE_"+(c+1)+"_INACTIVE":"CLICK_FILTER_PRICE_"+(c+1)+"_ACTIVE";(0,s.reportClick)(l)}},_calSkuCount:function(e){var t=this,r=Object.assign({key:this.keyword},(0,c.getFilterParams)());(0,o.getFilterAttr)(r).then(function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i="";if(0==r.retcode){var s=r.data||{};switch((i=(0,a.getProp)(s,"searchm.Head.Summary.ResultCount")||"0").length){case 1:break;case 2:i=i.replace(/\d$/,"0+");break;case 3:case 4:i=i.replace(/\d{2}$/,"00+");break;case 5:i=(i/1e4).toFixed(1)+"万+";break;default:i=parseInt(i/1e4)+"万+"}}t.total=i||"",0!=t.total||e||(0,n.toast)("抱歉，暂无合适结果，请适当缩少筛选项再尝试")})},onMore:function(e){var t=e.currentTarget.dataset.type;this.$emit("partial-panel",t),this._showMorePanel(t),this.$emit("filter",{cmd:"snapshot-save"})},onToggleCatidList:function(e){var t=e.currentTarget.dataset.id;this.morePanel.cid2=this.morePanel.cid2==t?"":t},_setCatidListStatus:function(){for(var e=0;e<this.categoryList.length;e++){var t=this.categoryList[e];if(t.checked)return void(this.morePanel.cid2=t.id);if(t.children)for(var r=0;r<t.children.length;r++)if(t.children[r].checked)return void(this.morePanel.cid2=t.id)}},onChangeBrandTab:function(e){var t=e.currentTarget.dataset.tab;this.morePanel.tab=t||"abcList",this.morePanel.scrollTop=0,this.morePanel.letter=this.alphabet[0]},onJumpToLetter:function(e){var t=e.currentTarget.dataset.letter,r=u.find(function(e){return e.letter==t});this.morePanel.scrollTop=r.top},onLv2Scroll:function(e){var t=this;"brand"==this.morePanel.type&&(this.$clearTimeout(this.morePanel._scrollTimeout),this.morePanel._scrollTimeout=this.$setTimeout(function(){t.morePanel.scrollTop=e.detail.scrollTop},500),"abcList"==this.morePanel.tab&&(this.$clearTimeout(this._abcTimeout),this._abcTimeout=this.$setTimeout(function(){for(var r=u.length;r-- >0;){var i=u[r];if(i.top<=e.detail.scrollTop){t.morePanel.letter=i.letter;break}}},200)))},_hideMorePanel:function(){this.morePanel.visible=!1,this.morePanel.type="",this.morePanel.scrollTop=0},_showMorePanel:function(e){function t(e,t){e&&!isNaN(t)&&u.push({letter:e,top:t})}var r=this;this.morePanel.visible=!0,this.morePanel.type=e,"category"===e?(!this.morePanel.cid2&&this._setCatidListStatus(),(0,s.reportClick)("CLICK_FILTER_CATEGORY_ENTER")):"brand"===e&&(this.morePanel.tab="abcList",this.morePanel.letter=this.alphabet[0],u=[],this.$nextTick(function(){if(a.ENV.isXcx){var e=r.createSelectorQuery();e.selectAll(".panel-list .group-title").boundingClientRect(function(e){var i=90+r.navHeight;(e||[]).forEach(function(e){return t(e.dataset.letter,parseInt(e.top)-i)})}),e.exec()}else{var i=document.querySelectorAll(".panel-list .group-title");Array.from(i).forEach(function(e){return t(e.dataset.letter,e.offsetTop)})}}))},onCancel:function(e){this.$emit("filter",{cmd:"cancel"}),this.$emit("hide"),this._hideMorePanel();var t=(e.currentTarget.dataset||{}).source;(0,s.reportClick)("background"===t?"CLICK_FILTER_CANCEL_BG":"CLICK_FILTER_CANCEL")},onReset:function(){this.$emit("filter",{cmd:"reset",type:"all"}),this._calSkuCount(),(0,s.reportClick)("CLICK_FILTER_RESET")},onConfirm:function(){this.$emit("filter",{cmd:"confirm"}),this.$emit("hide"),(0,s.reportClick)("CLICK_FILTER_CONFIRM",{},{eparam:(0,c.genMeridianReportParams)()})},onBack:function(){this.$emit("filter",{cmd:"snapshot-pop"}),this._hideMorePanel()},onSelect:function(){this.$emit("filter",{cmd:"snapshot-drop"}),this._hideMorePanel()}}};new t.WqComponent(d,"filter-panel");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/filter-panel/index.js'});require("pages/search/components/filter-panel/index.js");$gwx29_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_3 || [];
function gz$gwx29_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[7],[3,'list']])
Z([3,''])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'rank']])
Z([[7],[3,'item']])
Z([[7],[3,'listMode']])
Z([[7],[3,'openSilverHair']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'listMode']],[1,1]],[[7],[3,'hasInterlude']]],[[6],[[7],[3,'interlude']],[[2,'+'],[[7],[3,'order']],[1,1]]]])
Z([[6],[[7],[3,'interlude']],[[2,'+'],[[7],[3,'order']],[1,1]]])
Z([3,'iType'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'supply']],[[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'supplyNew']]])
Z(z[4])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'littleHornData']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'id']],[3,'length']],[1,0]])
Z([3,'onToItem'])
Z([a,[3,'goods-item '],[[2,'?:'],[[7],[3,'longImgMode']],[1,'goods-item-long-cover'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'activeItem']],[[6],[[7],[3,'item']],[3,'id']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'+'],[1,'goods-item-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([a,[3,'goods-item-bg '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isTopSku']],[[6],[[7],[3,'item']],[3,'imageText']]],[1,'activeRed'],[1,'']],z[16][3],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isPgTopSku']],[[6],[[7],[3,'item']],[3,'imageText']]],[1,'activeTop'],[1,'']],z[16][3]])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'item']],[3,'isTopSku']],[[6],[[7],[3,'item']],[3,'isPgTopSku']]],[[6],[[7],[3,'item']],[3,'imageText']]])
Z([3,'goods-item-cover bg-placeholder'])
Z([[6],[[7],[3,'item']],[3,'mainImageInfo']])
Z(z[22])
Z([[7],[3,'mainLayerSize']])
Z([[6],[[7],[3,'item']],[3,'adHotIconImg']])
Z([[6],[[7],[3,'item']],[3,'nowLive']])
Z([3,'tag'])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'picture']])
Z([3,'name'])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'normal']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'special-belt']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'special-price']])
Z([[6],[[7],[3,'tag']],[3,'image']])
Z([[6],[[7],[3,'item']],[3,'baiBuBeautyUrl']])
Z([3,'goods-item-info'])
Z([3,'goods-item-flex'])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'title']])
Z(z[29])
Z(z[33])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isDoctor']],[[6],[[7],[3,'item']],[3,'doctorInfo']]],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'hospitalName']]])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'labels']])
Z([3,'text'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'listMode']],[1,1]],[[6],[[7],[3,'tag']],[3,'text']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isDoctor']],[[6],[[7],[3,'item']],[3,'doctorInfo']]],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'virtualSkuFlag']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'virtualSkuFlag']],[1,'0']]],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'docGoodat']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'listMode']],[1,2]],[[6],[[7],[3,'item']],[3,'isDoctor']]],[[6],[[7],[3,'item']],[3,'doctorInfo']]],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'labelsTxt']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isStore']],[[6],[[7],[3,'item']],[3,'priceInfo']]],[[6],[[6],[[7],[3,'item']],[3,'priceInfo']],[3,'baseInitialDeliveryPrice']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isGaiya']],[[2,'=='],[[7],[3,'listMode']],[1,1]]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankName']]]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankLink']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'attrs']],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']]],[[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'listMode']],[1,2]],[[2,'=='],[[6],[[7],[3,'item']],[3,'tlineimg']],[1,1]]],[[2,'!='],[[7],[3,'listMode']],[1,2]]]],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'listMode']],[1,2]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankName']]]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankLink']]]],[[2,'!='],[[7],[3,'listMode']],[1,2]]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankName']],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankLink']]],[[2,'=='],[[7],[3,'listMode']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankName']],[[6],[[6],[[7],[3,'item']],[3,'rankInfo']],[3,'rankLink']]],[[2,'=='],[[7],[3,'listMode']],[1,2]]])
Z([[6],[[7],[3,'item']],[3,'book']])
Z([[6],[[6],[[7],[3,'item']],[3,'book']],[3,'ad']])
Z([[6],[[6],[[7],[3,'item']],[3,'book']],[3,'author']])
Z([3,'goods-item-area-price'])
Z([[6],[[7],[3,'item']],[3,'isPgTopSku']])
Z([3,'item-price'])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'price']],[3,'type']],[1,'hide']])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'price']],[3,'type']],[1,'pingou']])
Z([[6],[[6],[[7],[3,'item']],[3,'price']],[3,'condition']])
Z([[6],[[6],[[7],[3,'item']],[3,'price']],[3,'original']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'price']],[3,'_value']],[1,0]])
Z([3,'item-price-tags'])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'price']])
Z(z[29])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'complex']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'complex2']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'special-lineation']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'text']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'image']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'imageTxt']])
Z([[6],[[7],[3,'item']],[3,'priceLabels']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isStore']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'price_bottom_hour']],[3,'length']],[1,0]]])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'price_bottom_hour']])
Z(z[29])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'delivery']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'hourIcon']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'price_bottom']],[[6],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'price_bottom']],[3,'length']]])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'price_bottom']])
Z(z[29])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'proGift']])
Z([[6],[[7],[3,'tag']],[3,'price']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'newUserCoupon']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'combination']])
Z([[6],[[7],[3,'tag']],[3,'desc']])
Z(z[71])
Z(z[72])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isStore']],[[2,'!'],[[6],[[7],[3,'item']],[3,'isFendan']]]]],[[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'adSaleCopyWriting']],[[6],[[7],[3,'item']],[3,'comment']]],[[6],[[7],[3,'item']],[3,'goodrate']]]])
Z([a,[3,'goods-item-area-aside '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'video']],[1,'with-video'],[1,'']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'comment']],[[6],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'comment']],[3,'length']]])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'comment']])
Z(z[29])
Z(z[71])
Z(z[33])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isAd']],[[7],[3,'openSilverHair']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'hide_ad_subscript']],[1,'0']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'video']],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isAd']],[[7],[3,'openSilverHair']]]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'isStore']]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'item']],[3,'shop_id']],[1,0]],[[6],[[7],[3,'item']],[3,'MultiSuppliers']]],[[6],[[6],[[7],[3,'item']],[3,'MultiSuppliers']],[3,'supplier_count']]],[[6],[[6],[[7],[3,'item']],[3,'MultiSuppliers']],[3,'min_price']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'openSilverHair']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'isStore']]]],[[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isDoctor']],[[6],[[7],[3,'item']],[3,'doctorInfo']]],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'virtualSkuFlag']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'virtualSkuFlag']],[1,'1']]]]])
Z([3,'goods-item-area-shop'])
Z([[6],[[7],[3,'item']],[3,'shop_name']])
Z(z[105])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isStore']],[[6],[[7],[3,'item']],[3,'store_name']]])
Z([3,'onToStore'])
Z([3,'goods-item-area-store'])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z(z[27])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'bottom']])
Z(z[29])
Z(z[33])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isDoctor']],[[6],[[7],[3,'item']],[3,'doctorInfo']]],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'virtualSkuFlag']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'doctorInfo']],[3,'virtualSkuFlag']],[1,'1']]])
Z([[2,'&&'],[[7],[3,'hasInterlude']],[[6],[[7],[3,'interlude']],[[2,'+'],[[7],[3,'order']],[1,1]]]])
Z(z[8])
Z(z[9])
Z([[2,'&&'],[[2,'=='],[[7],[3,'listMode']],[1,2]],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'supply']],[[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'supplyNew']]]])
Z(z[4])
Z(z[5])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'tags']])
Z([3,'bubble'])
Z(z[125])
Z(z[4])
Z([[7],[3,'keyword']])
Z(z[5])
Z(z[6])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'banner']])
Z(z[4])
Z(z[5])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'adshop']])
Z(z[4])
Z([[7],[3,'bbtf']])
Z(z[128])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_3=true;
var x=['./pages/search/components/goods-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_3_1()
var o2B=_v()
_(r,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_v()
_(a6B,e8B)
if(_oz(z,3,l5B,o4B,gg)){e8B.wxVkey=1
var xAC=_mz(z,'item-rank',['item',4,'listMode',1,'openSilverHair',2],[],l5B,o4B,gg)
_(e8B,xAC)
}
else if(_oz(z,7,l5B,o4B,gg)){e8B.wxVkey=2
var oBC=_v()
_(e8B,oBC)
var fCC=function(hEC,cDC,oFC,gg){
var oHC=_v()
_(oFC,oHC)
if(_oz(z,10,hEC,cDC,gg)){oHC.wxVkey=1
var lIC=_mz(z,'item-supply',['item',11,'listMode',1,'littleHornData',2],[],hEC,cDC,gg)
_(oHC,lIC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
return oFC
}
oBC.wxXCkey=4
_2z(z,8,fCC,l5B,o4B,gg,oBC,'item','index','iType')
}
var b9B=_v()
_(a6B,b9B)
if(_oz(z,14,l5B,o4B,gg)){b9B.wxVkey=1
var aJC=_mz(z,'view',['bindtap',15,'class',1,'data-id',2,'id',3],[],l5B,o4B,gg)
var tKC=_n('view')
_rz(z,tKC,'class',19,l5B,o4B,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,20,l5B,o4B,gg)){eLC.wxVkey=1
}
var bMC=_n('view')
_rz(z,bMC,'class',21,l5B,o4B,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,22,l5B,o4B,gg)){oNC.wxVkey=1
var cRC=_mz(z,'mainLayer',['mainLayerInfo',23,'size',1],[],l5B,o4B,gg)
_(oNC,cRC)
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,25,l5B,o4B,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(bMC,oPC)
if(_oz(z,26,l5B,o4B,gg)){oPC.wxVkey=1
}
var hSC=_v()
_(bMC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
if(_oz(z,30,oVC,cUC,gg)){tYC.wxVkey=1
}
else if(_oz(z,31,oVC,cUC,gg)){tYC.wxVkey=2
}
else if(_oz(z,32,oVC,cUC,gg)){tYC.wxVkey=3
var eZC=_v()
_(tYC,eZC)
if(_oz(z,33,oVC,cUC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
tYC.wxXCkey=1
return lWC
}
hSC.wxXCkey=2
_2z(z,28,oTC,l5B,o4B,gg,hSC,'tag','index','name')
var fQC=_v()
_(bMC,fQC)
if(_oz(z,34,l5B,o4B,gg)){fQC.wxVkey=1
}
oNC.wxXCkey=1
oNC.wxXCkey=3
xOC.wxXCkey=1
oPC.wxXCkey=1
fQC.wxXCkey=1
_(tKC,bMC)
var b1C=_n('view')
_rz(z,b1C,'class',35,l5B,o4B,gg)
var c9C=_n('view')
_rz(z,c9C,'class',36,l5B,o4B,gg)
var fID=_v()
_(c9C,fID)
var cJD=function(oLD,hKD,cMD,gg){
var lOD=_v()
_(cMD,lOD)
if(_oz(z,40,oLD,hKD,gg)){lOD.wxVkey=1
}
lOD.wxXCkey=1
return cMD
}
fID.wxXCkey=2
_2z(z,38,cJD,l5B,o4B,gg,fID,'tag','index','name')
var o0C=_v()
_(c9C,o0C)
if(_oz(z,41,l5B,o4B,gg)){o0C.wxVkey=1
var aPD=_v()
_(o0C,aPD)
var tQD=function(bSD,eRD,oTD,gg){
var oVD=_v()
_(oTD,oVD)
if(_oz(z,45,bSD,eRD,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
return oTD
}
aPD.wxXCkey=2
_2z(z,43,tQD,l5B,o4B,gg,aPD,'tag','index','text')
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,46,l5B,o4B,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(c9C,aBD)
if(_oz(z,47,l5B,o4B,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(c9C,tCD)
if(_oz(z,48,l5B,o4B,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(c9C,eDD)
if(_oz(z,49,l5B,o4B,gg)){eDD.wxVkey=1
}
var bED=_v()
_(c9C,bED)
if(_oz(z,50,l5B,o4B,gg)){bED.wxVkey=1
}
var oFD=_v()
_(c9C,oFD)
if(_oz(z,51,l5B,o4B,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(c9C,xGD)
if(_oz(z,52,l5B,o4B,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(c9C,oHD)
if(_oz(z,53,l5B,o4B,gg)){oHD.wxVkey=1
var fWD=_v()
_(oHD,fWD)
if(_oz(z,54,l5B,o4B,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oHD,cXD)
if(_oz(z,55,l5B,o4B,gg)){cXD.wxVkey=1
}
fWD.wxXCkey=1
cXD.wxXCkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
aBD.wxXCkey=1
tCD.wxXCkey=1
eDD.wxXCkey=1
bED.wxXCkey=1
oFD.wxXCkey=1
xGD.wxXCkey=1
oHD.wxXCkey=1
_(b1C,c9C)
var hYD=_n('view')
_rz(z,hYD,'class',56,l5B,o4B,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,57,l5B,o4B,gg)){oZD.wxVkey=1
}
else{oZD.wxVkey=2
var c1D=_n('view')
_rz(z,c1D,'class',58,l5B,o4B,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,59,l5B,o4B,gg)){o2D.wxVkey=1
}
else if(_oz(z,60,l5B,o4B,gg)){o2D.wxVkey=2
var l3D=_v()
_(o2D,l3D)
if(_oz(z,61,l5B,o4B,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,62,l5B,o4B,gg)){a4D.wxVkey=1
}
l3D.wxXCkey=1
a4D.wxXCkey=1
}
else if(_oz(z,63,l5B,o4B,gg)){o2D.wxVkey=3
}
else{o2D.wxVkey=4
}
o2D.wxXCkey=1
_(oZD,c1D)
}
var t5D=_n('view')
_rz(z,t5D,'class',64,l5B,o4B,gg)
var b7D=_v()
_(t5D,b7D)
var o8D=function(o0D,x9D,fAE,gg){
var hCE=_v()
_(fAE,hCE)
if(_oz(z,68,o0D,x9D,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(fAE,oDE)
if(_oz(z,69,o0D,x9D,gg)){oDE.wxVkey=1
}
var cEE=_v()
_(fAE,cEE)
if(_oz(z,70,o0D,x9D,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(fAE,oFE)
if(_oz(z,71,o0D,x9D,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(fAE,lGE)
if(_oz(z,72,o0D,x9D,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(fAE,aHE)
if(_oz(z,73,o0D,x9D,gg)){aHE.wxVkey=1
}
hCE.wxXCkey=1
oDE.wxXCkey=1
cEE.wxXCkey=1
oFE.wxXCkey=1
lGE.wxXCkey=1
aHE.wxXCkey=1
return fAE
}
b7D.wxXCkey=2
_2z(z,66,o8D,l5B,o4B,gg,b7D,'tag','index','name')
var e6D=_v()
_(t5D,e6D)
if(_oz(z,74,l5B,o4B,gg)){e6D.wxVkey=1
}
e6D.wxXCkey=1
_(hYD,t5D)
oZD.wxXCkey=1
_(b1C,hYD)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,75,l5B,o4B,gg)){o2C.wxVkey=1
var tIE=_v()
_(o2C,tIE)
var eJE=function(oLE,bKE,xME,gg){
var fOE=_v()
_(xME,fOE)
if(_oz(z,79,oLE,bKE,gg)){fOE.wxVkey=1
}
var cPE=_v()
_(xME,cPE)
if(_oz(z,80,oLE,bKE,gg)){cPE.wxVkey=1
}
fOE.wxXCkey=1
cPE.wxXCkey=1
return xME
}
tIE.wxXCkey=2
_2z(z,77,eJE,l5B,o4B,gg,tIE,'tag','index','name')
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,81,l5B,o4B,gg)){x3C.wxVkey=1
var hQE=_v()
_(x3C,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_v()
_(lUE,tWE)
if(_oz(z,85,oTE,cSE,gg)){tWE.wxVkey=1
var o2E=_v()
_(tWE,o2E)
if(_oz(z,86,oTE,cSE,gg)){o2E.wxVkey=1
}
o2E.wxXCkey=1
}
var eXE=_v()
_(lUE,eXE)
if(_oz(z,87,oTE,cSE,gg)){eXE.wxVkey=1
}
var bYE=_v()
_(lUE,bYE)
if(_oz(z,88,oTE,cSE,gg)){bYE.wxVkey=1
var f3E=_v()
_(bYE,f3E)
if(_oz(z,89,oTE,cSE,gg)){f3E.wxVkey=1
}
f3E.wxXCkey=1
}
var oZE=_v()
_(lUE,oZE)
if(_oz(z,90,oTE,cSE,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(lUE,x1E)
if(_oz(z,91,oTE,cSE,gg)){x1E.wxVkey=1
}
tWE.wxXCkey=1
eXE.wxXCkey=1
bYE.wxXCkey=1
oZE.wxXCkey=1
x1E.wxXCkey=1
return lUE
}
hQE.wxXCkey=2
_2z(z,83,oRE,l5B,o4B,gg,hQE,'tag','index','name')
}
var o4C=_v()
_(b1C,o4C)
if(_oz(z,92,l5B,o4B,gg)){o4C.wxVkey=1
var c4E=_n('view')
_rz(z,c4E,'class',93,l5B,o4B,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,94,l5B,o4B,gg)){h5E.wxVkey=1
var o8E=_v()
_(h5E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_v()
_(eBF,oDF)
if(_oz(z,98,tAF,a0E,gg)){oDF.wxVkey=1
}
var xEF=_v()
_(eBF,xEF)
if(_oz(z,99,tAF,a0E,gg)){xEF.wxVkey=1
}
oDF.wxXCkey=1
xEF.wxXCkey=1
return eBF
}
o8E.wxXCkey=2
_2z(z,96,l9E,l5B,o4B,gg,o8E,'tag','index','name')
}
var o6E=_v()
_(c4E,o6E)
if(_oz(z,100,l5B,o4B,gg)){o6E.wxVkey=1
}
var c7E=_v()
_(c4E,c7E)
if(_oz(z,101,l5B,o4B,gg)){c7E.wxVkey=1
}
h5E.wxXCkey=1
o6E.wxXCkey=1
c7E.wxXCkey=1
_(o4C,c4E)
}
var f5C=_v()
_(b1C,f5C)
if(_oz(z,102,l5B,o4B,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(b1C,c6C)
if(_oz(z,103,l5B,o4B,gg)){c6C.wxVkey=1
var oFF=_n('view')
_rz(z,oFF,'class',104,l5B,o4B,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,105,l5B,o4B,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,106,l5B,o4B,gg)){cHF.wxVkey=1
}
fGF.wxXCkey=1
cHF.wxXCkey=1
_(c6C,oFF)
}
var h7C=_v()
_(b1C,h7C)
if(_oz(z,107,l5B,o4B,gg)){h7C.wxVkey=1
var hIF=_mz(z,'view',['catch:tap',108,'class',1,'data-id',2],[],l5B,o4B,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,111,l5B,o4B,gg)){oJF.wxVkey=1
}
oJF.wxXCkey=1
_(h7C,hIF)
}
var cKF=_v()
_(b1C,cKF)
var oLF=function(aNF,lMF,tOF,gg){
var bQF=_v()
_(tOF,bQF)
if(_oz(z,115,aNF,lMF,gg)){bQF.wxVkey=1
}
bQF.wxXCkey=1
return tOF
}
cKF.wxXCkey=2
_2z(z,113,oLF,l5B,o4B,gg,cKF,'tag','index','name')
var o8C=_v()
_(b1C,o8C)
if(_oz(z,116,l5B,o4B,gg)){o8C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
c6C.wxXCkey=1
h7C.wxXCkey=1
o8C.wxXCkey=1
_(tKC,b1C)
eLC.wxXCkey=1
_(aJC,tKC)
_(b9B,aJC)
}
var o0B=_v()
_(a6B,o0B)
if(_oz(z,117,l5B,o4B,gg)){o0B.wxVkey=1
var oRF=_v()
_(o0B,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_v()
_(cVF,oXF)
if(_oz(z,120,fUF,oTF,gg)){oXF.wxVkey=1
var oZF=_mz(z,'item-supply',['item',121,'listMode',1,'littleHornData',2],[],fUF,oTF,gg)
_(oXF,oZF)
}
var cYF=_v()
_(cVF,cYF)
if(_oz(z,124,fUF,oTF,gg)){cYF.wxVkey=1
var l1F=_mz(z,'mid-tags',['bind:mid-filter',125,'bind:mid-search',1,'floor',2,'keyword',3,'listMode',4,'openSilverHair',5],[],fUF,oTF,gg)
_(cYF,l1F)
}
else if(_oz(z,131,fUF,oTF,gg)){cYF.wxVkey=2
var a2F=_mz(z,'mid-banner',['banner',132,'listMode',1],[],fUF,oTF,gg)
_(cYF,a2F)
}
else if(_oz(z,134,fUF,oTF,gg)){cYF.wxVkey=3
var t3F=_mz(z,'mid-adshop',['adshop',135,'bbtf',1,'keyword',2,'listMode',3,'openSilverHair',4],[],fUF,oTF,gg)
_(cYF,t3F)
}
oXF.wxXCkey=1
oXF.wxXCkey=3
cYF.wxXCkey=1
cYF.wxXCkey=3
cYF.wxXCkey=3
cYF.wxXCkey=3
return cVF
}
oRF.wxXCkey=4
_2z(z,118,xSF,l5B,o4B,gg,oRF,'item','index','iType')
}
e8B.wxXCkey=1
e8B.wxXCkey=3
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
o0B.wxXCkey=1
o0B.wxXCkey=3
return a6B
}
o2B.wxXCkey=4
_2z(z,1,c3B,e,s,gg,o2B,'item','order','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/goods-list/index.wxml'] = [$gwx29_XC_3, './pages/search/components/goods-list/index.wxml'];else __wxAppCode__['pages/search/components/goods-list/index.wxml'] = $gwx29_XC_3( './pages/search/components/goods-list/index.wxml' );
	;__wxRoute = "pages/search/components/goods-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/goods-list/index.js";define("pages/search/components/goods-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},r=require("../../../../common/wqvue/indexv1.2"),i=require("../../../../common/login/loginv1.js"),o=require("../../common/js/helper.js"),a=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../constants/ptag")),s=require("../../common/js/base.js"),n=require("../../model/search-index.js"),d=require("../../list/stores/filter.store.js"),c=require("../modal/modal.js"),u=require("../../address/api"),p=require("../../constants/constant.js"),l=require("../../list/managers/report.manager.js"),h=getApp().systemInfo,f={options:{multipleSlots:!0},data:{similar:"",activeItem:{},showGiftIds:[],mainLayerSize:{width:132,height:132}},props:{filterPanel:{type:Object,value:{}},list:{type:Array,value:[]},listMode:{type:Number,value:1},longImgMode:{type:Boolean,value:!1},pseudoItem:{type:Array,value:[]},supplyItem:{type:Array,value:[]},interlude:{type:Object,value:{}},hasInterlude:{type:Boolean,value:!0},keyword:{type:String,value:""},sortType:{type:String,value:""},activitySort:{type:String,value:""},head:{type:Object,value:{}},bbtf:{type:String,value:""},openSilverHair:{type:Boolean,value:!1},carInfo:{type:Object,value:{}}},computed:{quickViewName:function(){var e=this,t=((this.filterPanel.service||{}).list||[]).filter(function(e){return-1!=(e.view||"").indexOf("quick")}),r=(this.filterPanel.quick||{}).list||[],i=[].concat(t,r),o=(this.filterPanel.orderView||[]).map(function(t){var r=e.filterPanel[t];return r.currentStr=Array.isArray(r.current)?r.current.join("、"):"",r});return[].concat(i,o.slice(0,8-i.length)).reduce(function(e,t){return t.checked&&t.name?(e.push(t.name),e):t.currentStr?(e.push(t.currentStr),e):e},[])},imgScale:function(){return this.openSilverHair?1.5:1}},watch:{list:function(e){e.length||(this.similar="",this.activeItem={})},listMode:function(e){if(1==e){var t=this.openSilverHair?165:132;this.setData({mainLayerSize:{width:t,height:t}})}else if(h&&h.screenWidth){var r=(h.screenWidth-20)/2;this.setData({mainLayerSize:{width:r,height:r}})}else this.observerImageSizeChange()}},methods:{observerImageSizeChange:function(){var e=this;try{var t=this.createSelectorQuery();t.select(".item-img").boundingClientRect(),t.exec(function(t){if(t&&t[0]){var r=t[0],i=r.width,o=r.height;e.setData({mainLayerSize:{width:i,height:o}})}})}catch(e){console.log("~~~~~~~~~",e)}},onRank:function(e){var t=e.currentTarget.dataset.id,r=this.list.find(function(e){return e.id==t});r&&((0,s.xgoto)({xcx:s.JD.url.addUrlParam(r.rankInfo.rankLink,{ptag:a.CLICK_RANK_INFO})}),(0,l.reportClick)("CLICK_RANK",{},{eparam:{skuId:r.wareid,sku_price:r.price.value[0]+"."+r.price.value[1]}}))},onImageError:function(t){var r;if(!(((t.detail||{}).errMsg||"").indexOf("retry=")>-1)){var i=t.currentTarget.dataset.order,o=this.list[i];o&&o.Content&&o.Content.imageurl&&this.setData((r={},e(r,"list["+i+"].Content.imageurl",s.JD.url.addUrlParam(o.Content.imageurl,{retry:Date.now()})),e(r,"list["+i+"].Content.long_image_url",s.JD.url.addUrlParam(o.Content.long_image_url,{retry:Date.now()})),r))}},onToItem:function(r){var i=this,n=r.currentTarget.dataset.id,d=this.list.find(function(e){return e.id==n});if(d){this.$setTimeout(function(){i.$setData(e({},"activeItem."+n,!0))},1e3),(0,l.reportItemClick)({item:d,keyword:this.keyword,sortType:this.sortType,activitySort:this.activitySort,head:this.head,secfilter:this.quickViewName});var c=d||{},u=c.daojia_store_type;if(5==c.store_type&&["2","3"].includes(u))this.toStoreFn(d);else if(!d.isStore||d.isFendan&&!d.isPreCang)if(d.isYaojisong)this.toHealthApp(d);else{if("embedded"==d.type){var p=d.openEmbedded&&d.openEmbedded.jumpUrl||"https://m.healthjd.com/s/EvaluationManage/DoctorDetail?hy_entry=MiniJD_Search&skuId=";return(0,l.reportClick)("CLICK_WENZHEN",{skuid:d.wareid}),void(0,s.toHalfProgram)({appId:d.openEmbedded&&d.openEmbedded.appId||"wx86d0797d34f56442",path:"/pages/login/wv-common/wv-common?h5_url="+encodeURIComponent(p)+d.wareid,errorMsg:"当前微信版本过低，无法支持跳转，请在微信搜索“京东互联网医院”进入小程序购买"})}if(d.nowLive&&(0,l.reportClick)("CLICK_LIVE_ITEM"),"{}"!==JSON.stringify(d.rankInfo)&&(0,l.reportClick)("CLICK_RANKINFO"),d.imageText){var h=d.price&&d.price.value;(0,l.reportClick)("W_jdgwxcx_searchresult_MainSku",{},{eparam:{skuid:d.wareid,cid3:d.catid,sku_price:h},pageId:"W_jdgwxcx_searchresult_views"})}d.pfgift&&d.pfgift.t&&this.showGiftIds.includes(d.wareid)&&(0,l.reportClick)("CLICK_PFGIFT",{gift_type:d.pfgift.t});var f={pageId:"W_jdgwxcx_searchresult"},g=this.bbtf,m=s.cookie.getCookie("wxapp_version"),_=m?(0,s.compareVersion)(m,s.tokenVersion):1;(!m||(1==_||0==_))&&(f.sourceType="wx-search"),g&&(f.bbtf=g),this.carInfo&&(d.carInfo=this.carInfo),d.nowLive?this.$goto("/pages/gold/item/pages/detail/index",t({sku:d.wareid,ptag:a.CLICK_IN_LIVE_ITEM},f)):d.pfgift&&d.pfgift.t&&this.showGiftIds.includes(d.wareid)?this.$goto("/pages/gold/item/pages/detail/index",t({sku:d.wareid,ptag:a.CLICK_PFGIFT_INNER,gift_type:d.pfgift.t},f)):d.isSupport?this.$goto("/pages/gold/item/pages/detail/index",t({sku:d.wareid,ptag:a.CLICK_IN_SUPPORT_ITEM},f)):(d.bbtf=this.bbtf,(0,o.gotoItem)(d))}else d.isNewYaojisong?this.toHealthApp(d):this.toStoreFn(d)}},onToStore:function(e){var t=e.currentTarget.dataset.id,r=this.list.find(function(e){return e.id==t}),i=r||{},o=i.daojia_store_type;5==i.store_type&&["2","3"].includes(o)?this.toStoreFn(r):r&&r.isNewYaojisong?this.toHealthApp(r):this.toStoreFn(r)},toHealthApp:function(e){if(e){var t=(0,u.getLocationSync)(),r=t.latitude,i=t.longitude;if(e.store_id&&e.vender_id&&e.wareid&&e.shop_item_cate_cd){var o=(e.shop_item_cate_cd||"").split(" ")[0]||"",a="https://diansong.jkcsjd.com/store/"+e.store_id+"?venderid="+e.vender_id+"&skuid="+(e.wareid||"")+"&shopcategoryid="+o+"&lng="+i+"&lat="+r+"&source=wq";(0,s.toMiniProgram)({appId:"wx862d8e26109609cb",path:"pages/login/wv-common/wv-common?h5_url="+encodeURIComponent(a)})}}},toStoreFn:function(e){if(e){var t={storeId:e.store_id,venderId:e.vender_id,skuId:e.wareid},r=p.STORE_LINK_OLD;e.store_type==p.STORE_PRE_HOUSE&&(t.bizType=3,t.venderId=e.v_venderid),"1000458822"===e.v_venderid&&(r=p.STORE_LINK_NEW);var i=e||{},o=i.daojia_store_type;5==i.store_type&&["2","3"].includes(o)&&(t.source="wx_jg_yjs_jump_storehome"),(0,s.xgoto)({xcx:{url:r,params:t}}),(0,l.reportClick)("CLICK_ITEM_DAOJIA",{storeId:e.store_id,venderId:e.vender_id,skuId:e.wareid}),(0,l.reportShopClick)(e)}},onToShop:function(e){var t=e.currentTarget.dataset.id,r=this.list.find(function(e){return e.id==t});if(r){var i=r.vender_id,o={sceneId:1002,skuId:r.wareid,shopName:r.shop_name,keywords:r.keyword},a={url:r.toShopLink},n={url:"/pages/shopx/pages/index/index",params:Object.assign({venderId:i},o)};(0,s.xgoto)({xcx:r.toShopLink?a:n,h5:{url:"//shop.m.jd.com/shop/home",params:Object.assign({venderid:i},o)}}),(0,l.reportClick)("CLICK_ITEM_SHOP",{},(0,l.getItemClickMeridianParams)(r)),(0,l.reportShopClick)(r)}},onSearchMore:function(e){var t=e.currentTarget.dataset,r=t.sku,i=t.name;(0,s.xgoto)({h5:{url:"//wqs.jd.com/search/index_child.shtml",params:{sku:r,warename:encodeURIComponent(i)}}})},onShowSkuSwitch:function(e){var t=e.currentTarget.dataset,r=t.id,i=t.similar,o=this.list.find(function(e){return e.id==r});this.$emit("sku-switch",{item:o,similar:i}),(0,l.reportClick)("CLICK_SKUSWITCH_ENTER")},onAddCart:function(e){var t=this;if(!this._addingCart){this._addingCart=!0;var r=e.currentTarget.dataset,o=r.sku,a=r.lowest,s=r.id,u=!!(0,d.getFilter)("col_type");(0,n.addCart)(o,a,u).then(function(r){return t._addingCart=!1,r?13!=r.errId?8968==r.errId?(0,c.toast)("商品数量最大超过200"):8969==r.errId?(0,c.toast)("添加商品失败，已超出购物车最大容量"):0==r.errId?(t.$emit("add-cart",r),(0,c.toast)("加入购物车成功")):(0,c.toast)("添加失败，请稍后再试"):void(0,i.doLogin)().then(function(){t.onAddCart(e)}):(0,c.toast)("添加失败，请稍后再试")});var p=this.list.find(function(e){return e.id==s});(0,l.reportClick)("CLICK_ITEM_ADDCART",{},(0,l.getItemClickMeridianParams)(p));var h=p.tags&&p.tags.price_bottom||[],f={SubPage:"ProductList",skuid:p.wareid,keyWord:p.keyword,sku_type:h.some(function(e){return"自营"==e.name})?0:1,shopname:p.shop_name,floorid:p.ind,thirdproductcategory:p.catid,shopid:p.shop_id,pvid:p.session_id,logid:l.getLogId&&(0,l.getLogId)(),csid:p.csid,page:p.page,sort_type:this.sortType,is_active_filt:this.activitySort,mtest:p.Mtest,query:this.keyword,hc_cid3:p.hcCid3s,expo_price:p.jdprice,ori_price:p.originprice,source:p.isAd?1:0,is_o2o:"5"==p.store_type?"1":"0",rankInfo:p.rankInfo?"1":"0"};(0,l.reportClick)("W_jdgwxcx_searchresult_ProductListAddCart",{},{eparam:f,pageId:"W_jdgwxcx_searchresult"})}},bubble:function(e){this.$emit(e.type,e.detail)}},created:function(){var e=this,t=this;this.showGiftIds=[];var r=function(){var e=[];return{add:function(t,r){var i=(r||{}).item,o=(0,s.observe)(t,"#goods-item-"+i.id,function(){(0,l.collectExposureItem)(r)});e.push(o)},clear:function(){e.forEach(function(e){e&&e.disconnect&&e.disconnect()}),e=[],t.showGiftIds=[]}}}();this._observer=r,this._realExposure=function(t){t&&t.length&&e.$setTimeout(function(){t.forEach(function(t){if(t.isAd){var i=e||{},o=i.keyword,a=i.sortType,n=i.activitySort,d=i.head,c=i.quickViewName;(0,s.observe)(e,"#goods-item-"+t.id,function(){(0,l.reportAdItemExposure)(t.exposal_url,t.csid,{item:t,keyword:o,sortType:a,activitySort:n,head:d,secfilter:c})})}else t.isSupport&&(0,s.observe)(e,"#goods-item-"+t.id,function(){(0,l.reportSupportItemExposure)(t)});t.nowLive&&(0,s.observe)(e,"#goods-item-"+t.id,function(){(0,l.reportExposure)("EXPOSE_LIVE_ITEM")}),t.rankInfo&&(0,s.observe)(e,"#goods-item-"+t.id,function(){(0,l.reportExposure)("EXPOSE_RANK_INFO")}),t.pfgift&&t.pfgift.t&&(0,s.observe)(e,"#goods-item-"+t.id+">.goods-item-info>.goods-item-area-tags>.pro-gift",function(){e.showGiftIds.includes(t.wareid)||(e.showGiftIds.push(t.wareid),(0,l.reportPfGiftExposure)(t.pfgift))}),r.add(e,{item:t,keyword:e.keyword,sortType:e.sortType,activitySort:e.activitySort,head:e.head,secfilter:e.quickViewName})})},100)},s.event.on("list-rendered",this._realExposure),this._searchRefresh=function(){r.clear()},s.event.on("search-refresh",this._searchRefresh)},detached:function(){s.event.off("list-rendered",this._realExposure),s.event.off("search-refresh",this._searchRefresh),this._observer.clear()}};new r.WqComponent(f,"goods-list");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/goods-list/index.js'});require("pages/search/components/goods-list/index.js");$gwx29_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_4 || [];
function gz$gwx29_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'showNew']],[1,'0']])
Z([[9],[[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'is_o2o',[[7],[3,'is_o2o']]]],[[8],'scene',[[7],[3,'scene']]]])
Z([[2,'==='],[[7],[3,'showNew']],[1,null]])
Z([[2,'==='],[[7],[3,'showNew']],[1,'0']])
Z([[7],[3,'is_o2o']])
Z([[7],[3,'keyword']])
Z([[7],[3,'scene']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_4=true;
var x=['./pages/search/components/hour-ab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_4_1()
var b5F=_v()
_(r,b5F)
if(_oz(z,0,e,s,gg)){b5F.wxVkey=1
var o8F=_n('yixiaoshida-new')
_rz(z,o8F,'props',1,e,s,gg)
_(b5F,o8F)
}
var o6F=_v()
_(r,o6F)
if(_oz(z,2,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(r,x7F)
if(_oz(z,3,e,s,gg)){x7F.wxVkey=1
var f9F=_mz(z,'yixiaoshida-old',['is_o2o',4,'keyword',1,'scene',2],[],e,s,gg)
_(x7F,f9F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
o6F.wxXCkey=1
x7F.wxXCkey=1
x7F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/hour-ab/index.wxml'] = [$gwx29_XC_4, './pages/search/components/hour-ab/index.wxml'];else __wxAppCode__['pages/search/components/hour-ab/index.wxml'] = $gwx29_XC_4( './pages/search/components/hour-ab/index.wxml' );
	;__wxRoute = "pages/search/components/hour-ab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/hour-ab/index.js";define("pages/search/components/hour-ab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),t=require("./services");new e.JDComponent({data:{showNew:null},properties:{keyword:{value:"",type:String},is_o2o:{value:!1,type:Boolean},scene:{value:"",type:String}},created:function(){this.initAbInfo()},methods:{initAbInfo:function(){var e=this;(0,t.getAbInfo)({}).then(function(t){var n=t&&t[0];n?e.setData({showNew:n.showNew}):e.setData({showNew:1})}).catch(function(t){e.setData({showNew:1})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components/hour-ab/index.js'});require("pages/search/components/hour-ab/index.js");$gwx29_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_5 || [];
function gz$gwx29_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_nextScrollPage'])
Z([3,'hour-reach-scroll'])
Z([3,'100'])
Z([[2,'&&'],[[6],[[7],[3,'hourReach']],[3,'address']],[[6],[[6],[[7],[3,'hourReach']],[3,'address']],[3,'name']]])
Z([[6],[[6],[[7],[3,'hourReach']],[3,'address']],[3,'addressId']])
Z([[6],[[6],[[7],[3,'hourReach']],[3,'address']],[3,'areaId']])
Z([3,'onHideAddress'])
Z([3,'onSwitchAddress'])
Z([[6],[[6],[[7],[3,'hourReach']],[3,'address']],[3,'latitude']])
Z([[6],[[6],[[7],[3,'hourReach']],[3,'address']],[3,'longitude']])
Z([3,'2'])
Z([[6],[[6],[[7],[3,'hourReach']],[3,'address']],[3,'visible']])
Z([1,true])
Z([[6],[[6],[[7],[3,'hourReach']],[3,'address']],[3,'token']])
Z([[6],[[7],[3,'hourReach']],[3,'list']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'hourReach']],[3,'loading']]],[[6],[[7],[3,'hourReach']],[3,'loaded']]],[[2,'>='],[[6],[[7],[3,'hourReach']],[3,'page']],[[6],[[7],[3,'hourReach']],[3,'pageCount']]]],[[6],[[7],[3,'hourReach']],[3,'list']]],[[6],[[6],[[7],[3,'hourReach']],[3,'list']],[3,'length']]])
Z([[6],[[7],[3,'hourReach']],[3,'loading']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'hourReach']],[3,'loading']]],[[6],[[7],[3,'hourReach']],[3,'loaded']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'hourReach']],[3,'list']]],[[2,'!'],[[6],[[6],[[7],[3,'hourReach']],[3,'list']],[3,'length']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_5=true;
var x=['./pages/search/components/hour-reach/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_5_1()
var hAG=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',0,'class',1,'lowerThreshold',1],[],e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,3,e,s,gg)){oBG.wxVkey=1
}
var aFG=_mz(z,'address-layer',['loadAddressList',-1,'adid',4,'areaid',1,'bind:closeAddress',2,'bind:switchAddress',3,'latitude',4,'longitude',5,'mode',6,'showAddressLayerFlag',7,'showOverseaTabBar',8,'token',9],[],e,s,gg)
_(hAG,aFG)
var tGG=_n('store-list')
_rz(z,tGG,'stores',14,e,s,gg)
_(hAG,tGG)
var cCG=_v()
_(hAG,cCG)
if(_oz(z,15,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(hAG,oDG)
if(_oz(z,16,e,s,gg)){oDG.wxVkey=1
}
var lEG=_v()
_(hAG,lEG)
if(_oz(z,17,e,s,gg)){lEG.wxVkey=1
}
oBG.wxXCkey=1
cCG.wxXCkey=1
oDG.wxXCkey=1
lEG.wxXCkey=1
_(r,hAG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/hour-reach/index/index.wxml'] = [$gwx29_XC_5, './pages/search/components/hour-reach/index/index.wxml'];else __wxAppCode__['pages/search/components/hour-reach/index/index.wxml'] = $gwx29_XC_5( './pages/search/components/hour-reach/index/index.wxml' );
	;__wxRoute = "pages/search/components/hour-reach/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/hour-reach/index/index.js";define("pages/search/components/hour-reach/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var s=(0,n.getLocationSync)();return(e||[]).map(function(e,i){if(e){var d=e.NearbyStoreInfo||{};d.isFendan=0!=(65536&e.sku_mark),d.isYiyao=-1!=["9192","13314"].indexOf(""+e.cid1),d.isYaojisong=-1!=["4","9"].indexOf(d.store_type),d.isNewYaojisong=-1!=p.DRUG_DELIVERY.indexOf(d.daojia_store_type),d.isPreCang=d.store_type==p.STORE_PRE_HOUSE,d.store_logo_url=d.store_logo_url?"https://img12.360buyimg.com/"+d.store_logo_url:"";var c=(0,u.getProp)(d,"store_agingres.agingtype")||"";d.store_agingtype=c>0&&c<240?c+"分钟达":"";var m=r(d.gis_distance);d.distance=m?"距您"+m:"",d.store_timeliness=o(d.store_timeliness),d.tags=a(d);var h=(d.shop_item_cate_cd||"").split(" ")[0]||"",g=(d.sku_info||[])[0]||{},l="",f="",_=(0,n.getLocationSync)(),v=_.latitude,y=_.longitude;return d.isFendan&&!d.isPreCang&&(f="https://md-mobile.jd.com/store/storeinfoview2?storeId="+d.store_id+"&venderId="+d.vender_id+"&lat="+s.latitude+"&lng="+s.longitude+"&skuId="+(g.wareid||"")+"&tssp="+(g.tssp||"")+"&fdms="+(g.fdms||0)+"&skumark="+(g.sku_mark||"")),(d.isYaojisong||d.isNewYaojisong)&&(l="toMiniProgram",f="https://diansong.jkcsjd.com/store/"+d.store_id+"?venderid="+d.vender_id+"&skuid="+(g.wareid||"")+"&shopcategoryid="+h+"lng="+y+"&lat="+v+"&source=wq"),d.jumpMethod=l,d.url=f,d.sku_info=(d.sku_info||[]).filter(function(e){return e.imageurl&&e.warename&&e.store_price}).map(function(e){return{wareid:e.wareid,warename:e.warename,imageurl:(0,u.getImg)(e.imageurl),price:{type:"store",_value:parseFloat(e.store_price),value:t(e.store_price)},store_price_l:parseFloat(e.store_price_l)>parseFloat(e.store_price)?e.store_price_l:"",tssp:e.tssp||"",fdms:e.fdms||"",sku_mark:e.sku_mark||"",jumpMethod:d.isYaojisong||d.isNewYaojisong?"toMiniProgram":d.isFendan&&!d.isPreCang?"gotoItem":""}}),d}}).filter(function(e){return e&&e.store_id&&e.sku_info&&e.sku_info.length})}function t(e){if(!(e&&parseFloat(e)>0))return[];var t=e.toString().split(".").filter(function(e){return e}),r=parseInt(t[0]);return r>=1e4?t[1]="":r>0&&(t[1]=((t[1]||"")+"00").slice(0,2)),t}function r(e){var t="";return(e=parseFloat(e))>0&&e<1e3?t=parseInt(e)+"米":e>=1e3&&e<=5e3?t=(e/1e3).toFixed(1)+"千米":e>5e3&&(t="大于5千米"),t}function o(e){var t="";switch(parseInt(e)){case 0:t="30分钟达";break;case 1:t="1小时达";break;case 2:t="2小时达";break;case 3:t="3小时达";break;case 4:t="4小时达";break;case 5:t="5小时达";break;case 100:t="当日达";break;case 200:t="次日达";break;case 300:t="隔日达"}return t}function a(e){var t={title_bottom:[],bottom:[]},r=e.store_agingres||{};if(r.etime&&r.stime){var o=Date.parse(r.fd_date.replace(/-/g,"/")),a=(0,u.formatDate)(o,"yyyy-MM-dd"),s=Date.now(),i=(0,u.formatDate)(s,"yyyy-MM-dd"),n=(0,u.formatDate)(s+864e5,"yyyy-MM-dd"),d=Date.parse((i+" "+r.etime).replace(/-/g,"/")),c=Date.parse((i+" "+r.stime).replace(/-/g,"/"));if(o&&c&&d&&(s>d||s<c)){var m="";m+=a===i?"今天":a===n?"明天":(0,u.formatDate)(o,"MM-dd")+" ",m+=(r.batch||"").split("-")[0]||"",m+="开始配送",t.title_bottom.push({name:"门店预约配送",type:"delivery",text:m})}}e.isPreCang&&t.bottom.push({name:"自营",type:"image",image:"//img12.360buyimg.com/img/s51x28_jfs/t1/143350/34/8653/1458/5f6428bcEe195b725/cb06e55bffb17531.png",width:22}),e.isPreCang&&t.bottom.push({name:"小时达",type:"image",image:"https://img11.360buyimg.com/img/jfs/t1/190452/37/35541/1232/64c094faF63da50f0/edeae14ec796ed49.png",width:38}),1==e.store_ddelivery&&t.bottom.push({name:"达达快递",type:"image",image:"//img12.360buyimg.com/img/s80x24_jfs/t1/131754/29/18862/2117/5fcf6befEb2efb5c4/c0ac0296e41927bc.png",width:40}),(e.store_pfdts||[]).slice(0,2).forEach(function(e,r){if(e&&e.t){var o="";switch(e.t){case"1":o="每满"+e.m+"减"+e.j;break;case"2":case"25":o="满"+e.m+"减"+e.j;break;case"3":case"26":o=e.m+"免"+e.j;break;case"4":o=e.m+"元"+e.j+"件";break;case"5":case"27":o=e.m+"件"+e.j+"折"}o&&t.bottom.push({name:"满减详细"+r,type:"text",text:o})}}),(e.store_coupon||[]).slice(0,2).forEach(function(e,r){if(e){var o=e.t,a=e.j,s=e.m,i=e.d,n=(0,u.convertToPriceFormat)(a)||a,d=(0,u.convertToPriceFormat)(s)||s;if(0==o)a>0&&t.bottom.push({name:"券促销"+r,type:"text",text:n+"元京券",class:"coupon"});else if(1==o)s>0&&a>0&&t.bottom.push({name:"券促销"+r,type:"text",text:"领券满"+d+"减"+n,class:"coupon"});else if(2==o)0==s&&a>0&&t.bottom.push({name:"运费券"+r,type:"text",text:"立减"+n,class:"coupon-freight"});else if(3==o){var c=i&&i.info||[];if(1==c.length){var m=c[0],h=((10*m.discount).toFixed(1)+"").replace(/\.0$/,""),p=(0,u.convertToPriceFormat)(m.quota)||m.quota;t.bottom.push({name:"券促销"+r,type:"text",text:"领券满"+p+"享"+h+"折",class:"coupon"})}else if(c.length>1){var g=c.map(function(e){return((10*e.discount).toFixed(1)+"").replace(/\.0$/,"")});g=g.sort(function(e,t){return e-t}).slice(0,3),t.bottom.push({name:"券促销"+r,type:"text",text:"领券"+g.join("/")+"折",class:"coupon"})}}else 4==o&&s>0&&a>0&&t.bottom.push({name:"券促销"+r,type:"text",text:"领券每满"+d+"减"+n,class:"coupon"})}});var h=e.store_freight||{};return e.isFendan&&(0==h.t?h.m>0&&t.bottom.push({name:"运费促销",type:"text",text:"满"+h.m+"免运费"}):1==h.t&&h.m>0&&h.j>0&&t.bottom.push({name:"运费促销",type:"text",text:"满"+h.m+"减"+h.j+"元运费"})),t}function s(e){var t=0,r=(e||[]).map(function(e){var r=(e.sku_info||[]).map(function(e){return e.wareid});return t+=r.length,e.store_id+"|"+e.vender_id+":"+r.join(",")});(0,m.reportExposure)("EXPOSE_HOURREACH_STORE",{store_list:r.join("_"),sku_count:t})}var i=require("../../../../../common/wqvue/indexv1.2.js"),n=require("../common/address.js"),d=require("../../../../../common/userinfo_wqvue.js"),c=require("../model/search-index.js"),u=require("../common/utils.js"),m=require("../common/report.manager.js"),h=require("../common/base.js"),p=require("../common/const.js"),g={sf:"",as:"",version:"",pvid:"",enkwd:""},l={props:{keyword:{value:"",type:String},is_o2o:{value:!1,type:Boolean},scene:{value:"",type:String}},data:{showBackToTop:!1,scrollTop:0,hourReach:{list:[],page:1,pageSize:10,pageCount:1,loading:!1,loaded:!1,address:{visible:!1,longitude:"",latitude:"",addressId:"",addressName:"",areaId:"",areaName:"",name:"",token:p.ADDRESS_TOEKN}}},watch:{keyword:function(e){var t=this;e&&(this.is_o2o?(0,n.gethourReachAddress)().then(function(){t._initHourReachAddress(),t._getStores(e,1)}):(0,n.getSearchHourReachAddress)().then(function(){t._initHourReachAddress(),t._getStores(e,1)}))}},methods:{_getStores:function(t,r){var o=this;if(!this.hourReach.loading){var a=(0,n.getLocationSync)(),i={key:t,pagesize:this.hourReach.pageSize,page:r||1,jddjtab:1,longitude:a.longitude,latitude:a.latitude},d=this.reportInfo||{},p=d.sf,l=d.as,f=d.version,_=d.pvid,v=d.enkwd;return Object.assign(g,{sf:p,as:l,version:f,pvid:_,enkwd:v}),1==i.page&&(this.hourReach.list=[]),this.hourReach.loading=!0,(0,c.doSearch)(i).then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(0!=t.retcode)return Promise.reject();o.hourReach.loading=!1,o.hourReach.loaded=!0,o.hourReach.page=i.page;var r=t.data||{},a=r.searchm||{};if(!i.page||1==i.page){var n=((0,u.getProp)(a,"Head.Summary")||{}).Page||{};o.hourReach.pageCount=parseInt(n.PageCount)||1;var d=(0,u.getProp)(a,"Head.Query")||{};(0,m.initReportInfo)({keyword:i.key,sf:g.sf,as:g.as,pvid:g.pvid,version:g.version,enkwd:g.enkwd,mtest:d.Mtest,upf:(0,u.getProp)(d,"Sort.UPF")||"",act:(0,u.getProp)(d,"Sort.ACT")||"",tfs_info:(0,u.getProp)(d,"Sort.tfs_info")||"",hcCid1s:d.HcCid1s||"",hcCid2s:d.HcCid2s||"",hcCid3s:d.HcCid3s||"",rewrite:r.rewrite||{},requerySearch:d.requerySearch})}var c=e(a.Paragraph||[]);o.hourReach.list=o.hourReach.list.concat(c),s(c),(0,m.reportStoreItemExposureToMeridian)();var p=function e(){e.exec||(e.exec=!0,h.event.emit("store-rendered",o.hourReach.list))};o.$nextTick(p),o.$setTimeout(p,500)}).catch(function(e){o.hourReach.loading=!1,console.log(e)})}},_nextScrollPage:function(){this.hourReach.page>=this.hourReach.pageCount||this._getStores(this.keyword,this.hourReach.page+1)},_resetStores:function(){this.hourReach.list=[]},onSwitchAddress:function(e){this._setHourReachAddress(e.detail),this._getStores(this.keyword,1)},_initHourReachAddress:function(){var e=(0,n.getLocationSync)();this._setHourReachAddress(e)},_setHourReachAddress:function(e){(0,n.setLocation)(e),Object.assign(this.hourReach.address,{longitude:e.longitude,latitude:e.latitude,addressId:e.addressId,addressName:e.addressName,areaId:e.areaId,areaName:e.areaName,name:e.addressName||(e.areaName||"").split("_").slice(0,4).filter(function(e){return e}).join("-")||""})},_isHourReachAddressChanged:function(){var e=(0,d.getAddress)(),t=this.hourReach.address;return e.longitude!=t.longitude||e.latitude!=t.latitude||e.addressId!=t.addressId||e.areaId!=t.areaId},onChangeAddress:function(){this.hourReach.address.visible=!0,(0,m.reportClick)("CLICK_HOURREACH_ADDRESS"),(0,m.reportClick)("W_jdgwxcx_NearbyLife_Search_Address")},onHideAddress:function(){this.hourReach.address.visible=!1},onBackToTop:function(){this.scrollTop=Math.random(),this.showBackToTop=!1,(0,m.reportClick)("W_jdgwxcx_searchresult_ProductListGoTOP",{},{eparam:{SubPage:"ProductList",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"})}},created:function(){}};new i.WqComponent(l,"hour-reach");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/hour-reach/index/index.js'});require("pages/search/components/hour-reach/index/index.js");$gwx29_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_6 || [];
function gz$gwx29_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'stores']])
Z([3,'store_id'])
Z([3,'store'])
Z([3,'onStore'])
Z([3,'store-info'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'jumpMethod']])
Z([[6],[[7],[3,'item']],[3,'store_id']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[6],[[7],[3,'item']],[3,'v_venderid']])
Z([[6],[[7],[3,'item']],[3,'vender_id']])
Z([[6],[[7],[3,'item']],[3,'store_logo_url']])
Z([3,'store-main'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'title_bottom']],[[6],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'title_bottom']],[3,'length']]])
Z([3,'tag'])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'title_bottom']])
Z([3,'name'])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'delivery']])
Z([3,'freight'])
Z([[6],[[7],[3,'item']],[3,'init_delivery_price']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'store_freight']],[[6],[[6],[[7],[3,'item']],[3,'store_freight']],[3,'basefreight']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'bottom']],[[6],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'bottom']],[3,'length']]])
Z(z[15])
Z([[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'bottom']])
Z(z[17])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'text']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'image']])
Z([3,'store-distance'])
Z([[6],[[7],[3,'item']],[3,'store_agingtype']])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([3,'idx'])
Z([3,'sku'])
Z([[6],[[7],[3,'item']],[3,'sku_info']])
Z([3,'onStoreItem'])
Z([3,'store-item'])
Z(z[5])
Z([[6],[[7],[3,'sku']],[3,'jumpMethod']])
Z([[6],[[7],[3,'item']],[3,'shop_item_cate_cd']])
Z([[6],[[7],[3,'sku']],[3,'wareid']])
Z([[7],[3,'idx']])
Z([[6],[[6],[[7],[3,'sku']],[3,'price']],[3,'_value']])
Z(z[7])
Z(z[8])
Z(z[10])
Z(z[11])
Z([[2,'+'],[1,'store-goods-item-'],[[6],[[7],[3,'sku']],[3,'wareid']]])
Z([[6],[[7],[3,'sku']],[3,'store_price_l']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_6=true;
var x=['./pages/search/components/hour-reach/store-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_6_1()
var bIG=_v()
_(r,bIG)
var oJG=function(oLG,xKG,fMG,gg){
var hOG=_n('view')
_rz(z,hOG,'class',2,oLG,xKG,gg)
var oPG=_mz(z,'view',['bind:tap',3,'class',1,'data-item',2,'data-jump-method',3,'data-store-id',4,'data-store-index',5,'data-url',6,'data-v_venderid',7,'data-vender-id',8],[],oLG,xKG,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,12,oLG,xKG,gg)){cQG.wxVkey=1
}
var oRG=_n('view')
_rz(z,oRG,'class',13,oLG,xKG,gg)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,14,oLG,xKG,gg)){lSG.wxVkey=1
var tUG=_v()
_(lSG,tUG)
var eVG=function(oXG,bWG,xYG,gg){
var f1G=_v()
_(xYG,f1G)
if(_oz(z,18,oXG,bWG,gg)){f1G.wxVkey=1
}
f1G.wxXCkey=1
return xYG
}
tUG.wxXCkey=2
_2z(z,16,eVG,oLG,xKG,gg,tUG,'tag','index','name')
}
var c2G=_n('view')
_rz(z,c2G,'class',19,oLG,xKG,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,20,oLG,xKG,gg)){h3G.wxVkey=1
}
var o4G=_v()
_(c2G,o4G)
if(_oz(z,21,oLG,xKG,gg)){o4G.wxVkey=1
}
h3G.wxXCkey=1
o4G.wxXCkey=1
_(oRG,c2G)
var aTG=_v()
_(oRG,aTG)
if(_oz(z,22,oLG,xKG,gg)){aTG.wxVkey=1
var c5G=_v()
_(aTG,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_v()
_(t9G,bAH)
if(_oz(z,26,a8G,l7G,gg)){bAH.wxVkey=1
}
var oBH=_v()
_(t9G,oBH)
if(_oz(z,27,a8G,l7G,gg)){oBH.wxVkey=1
}
bAH.wxXCkey=1
oBH.wxXCkey=1
return t9G
}
c5G.wxXCkey=2
_2z(z,24,o6G,oLG,xKG,gg,c5G,'tag','index','name')
}
lSG.wxXCkey=1
aTG.wxXCkey=1
_(oPG,oRG)
var xCH=_n('view')
_rz(z,xCH,'class',28,oLG,xKG,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,29,oLG,xKG,gg)){oDH.wxVkey=1
}
var fEH=_v()
_(xCH,fEH)
if(_oz(z,30,oLG,xKG,gg)){fEH.wxVkey=1
}
oDH.wxXCkey=1
fEH.wxXCkey=1
_(oPG,xCH)
cQG.wxXCkey=1
_(hOG,oPG)
var cFH=_v()
_(hOG,cFH)
var hGH=function(cIH,oHH,oJH,gg){
var aLH=_mz(z,'view',['bind:tap',34,'class',1,'data-item',2,'data-jump-method',3,'data-shop-item-cate-cd',4,'data-sku-id',5,'data-sku-index',6,'data-sku-price',7,'data-store-id',8,'data-store-index',9,'data-v_venderid',10,'data-vender-id',11,'id',12],[],cIH,oHH,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,47,cIH,oHH,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
_(oJH,aLH)
return oJH
}
cFH.wxXCkey=2
_2z(z,33,hGH,oLG,xKG,gg,cFH,'sku','idx','')
_(fMG,hOG)
return fMG
}
bIG.wxXCkey=2
_2z(z,0,oJG,e,s,gg,bIG,'item','index','store_id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/hour-reach/store-list/index.wxml'] = [$gwx29_XC_6, './pages/search/components/hour-reach/store-list/index.wxml'];else __wxAppCode__['pages/search/components/hour-reach/store-list/index.wxml'] = $gwx29_XC_6( './pages/search/components/hour-reach/store-list/index.wxml' );
	;__wxRoute = "pages/search/components/hour-reach/store-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/hour-reach/store-list/index.js";define("pages/search/components/hour-reach/store-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/wqvue/indexv1.2.js"),r=require("../common/base.js"),o=require("../common/report.manager.js"),t=require("../common/address.js"),n=require("../common/const.js"),s={props:{stores:{type:Array,value:[]}},methods:{getSaleInfo:function(e){if(!e)return"";var r="";return e.tags&&e.tags.bottom&&Array.isArray(e.tags.bottom)&&e.tags.bottom[0]&&"达达快递"==e.tags.bottom[0].name&&e.tags.bottom[1]&&"coupon"==e.tags.bottom[1].class&&(r=e.tags.bottom[1].text||""),r},onStore:function(e){var t=e.currentTarget.dataset||{},s=t.storeId,i=t.venderId,a=t.v_venderid,d=t.storeIndex,c=t.jumpMethod,u=t.url,_=t.isMore,p=t.item;if(s&&i)if("toMiniProgram"==c&&u)(0,r.toMiniProgram)({appId:"wx862d8e26109609cb",path:"pages/login/wv-common/wv-common?h5_url="+encodeURIComponent(u)});else if(u)(0,r.xgoto)({xcx:u});else{var g={storeId:s,venderId:i},m=n.STORE_LINK_OLD;p.isPreCang&&(g.bizType=3,g.venderId=a),"1000458822"===a&&(m=n.STORE_LINK_NEW),(0,r.xgoto)({xcx:{url:m,params:g}})}(0,o.reportClick)(_?"CLICK_HOURREACH_MORE":"CLICK_HOURREACH_STORE",{storeId:s,venderId:i,storeIndex:d});var I={store_type:p&&p.store_type,is_o2o:p&&"5"==p.store_type?"1":"0",saleinfo:this.getSaleInfo(p),distance:p&&p.gis_distance,time:p&&p.store_aging,venderId:i,storeId:s};(0,o.reportClick)(_?"W_jdgwxcx_NearbyLife_Search_ProdCard_Other":"W_jdgwxcx_NearbyLife_Search_ProdCard_Store",{},{eparam:I,pageId:"W_jdgwxcx_NearbyLife"})},onStoreItem:function(e){var s=e.currentTarget.dataset||{},i=s.storeId,a=s.venderId,d=s.skuId,c=s.skuPrice,u=s.storeIndex,_=s.skuIndex,p=s.jumpMethod,g=s.shopItemCateCd,m=s.item,I=s.v_venderid;if(i&&a)if("gotoItem"==p)(0,r.gotoItem)({sku:d,price:c||""});else if("toMiniProgram"==p){var v=(0,t.getLocationSync)(),l=v.latitude,f=v.longitude;if(i&&a&&d&&g){var x=(g||"").split(" ")[0]||"",h="https://diansong.jkcsjd.com/store/"+i+"?venderid="+a+"&skuid="+(d||"")+"&shopcategoryid="+x+"&lng="+f+"&lat="+l+"&source=wq";(0,r.toMiniProgram)({appId:"wx862d8e26109609cb",path:"pages/login/wv-common/wv-common?h5_url="+encodeURIComponent(h)})}else(0,r.gotoItem)({sku:d,price:c||""})}else{var y={storeId:i,venderId:a,skuId:d},C=n.STORE_LINK_OLD;m.isPreCang&&(y.bizType=3,y.venderId=I),"1000458822"===I&&(C=n.STORE_LINK_NEW),(0,r.xgoto)({xcx:{url:C,params:y}})}(0,o.reportClick)("CLICK_HOURREACH_STORE_ITEM",{storeId:i,venderId:a,skuId:d,storeIndex:u,skuIndex:_});var b={store_type:m&&m.store_type,is_o2o:m&&"5"==m.store_type?"1":"0",saleinfo:this.getSaleInfo(m),distance:m&&m.gis_distance,time:m&&m.store_aging,venderId:a,storeId:i,red_price:c,skuId:d};(0,o.reportClick)("W_jdgwxcx_NearbyLife_Search_ProdCard_Pro",{},{eparam:b,pageId:"W_jdgwxcx_NearbyLife"})},getPirce:function(e){return e.price&&e.price.value&&Array.isArray(e.price.value)?e.price.value[1]?e.price.value.join("."):e.price.value[0]:""}},created:function(){var e=this,t=function(){var e=[];return{add:function(t,n,s){var i=(0,r.observe)(t,"#store-goods-item-"+s.wareid,function(){(0,o.collectExposureStoreItem)(n,s)});e.push(i)},clear:function(){e.forEach(function(e){e&&e.disconnect&&e.disconnect()}),e=[]}}}();this._observer=t,this._realExposure=function(r){r&&r.length&&r.forEach(function(r){r.sku_info&&Array.isArray(r.sku_info)&&r.sku_info.forEach(function(o){r.saleInfo=e.getSaleInfo(r),o.red_price=e.getPirce(o),t.add(e,r,o)})})},r.event.on("store-rendered",this._realExposure)},detached:function(){r.event.off("store-rendered",this._realExposure),this._observer.clear()}};new e.WqComponent(s,"store-list");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/hour-reach/store-list/index.js'});require("pages/search/components/hour-reach/store-list/index.js");$gwx29_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_7 || [];
function gz$gwx29_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_7=true;
var x=['./pages/search/components/item-rank/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/item-rank/index.wxml'] = [$gwx29_XC_7, './pages/search/components/item-rank/index.wxml'];else __wxAppCode__['pages/search/components/item-rank/index.wxml'] = $gwx29_XC_7( './pages/search/components/item-rank/index.wxml' );
	;__wxRoute = "pages/search/components/item-rank/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/item-rank/index.js";define("pages/search/components/item-rank/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../common/js/base"),t=require("../../list/managers/report.manager"),o=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../constants/ptag")),i=require("../../list/stores/filter.store"),s={data:{},props:{item:{type:Object,value:{}},listMode:{type:Number,value:1},openSilverHair:{type:Boolean,value:!1}},methods:{onRank:function(){var e=this.item||{},s=e.h5JumpUrl,n=e.index,u=e.iType,d=e.order,a=e.rankId;(0,t.reportClick)("CLICK_PSEUDO_RANK_"+(n+1),{index:n+1,type:u,listMode:this.listMode,sort_type:(0,i.genSortType)()}),(0,t.reportClick)("CLICK_PSEUDO_RANK_I"+(n+1),{index:n+1,type:u,listMode:this.listMode,sort_type:(0,i.genSortType)()}),(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListRanklist",{},{eparam:{SubPage:"ProductList",activityurl:s,keyWord:this.$root.keyword,floorid:d,listid:a},pageId:"W_jdgwxcx_searchresult "}),(0,r.xgoto)({xcx:r.JD.url.addUrlParam(s,{ptag:o["CLICK_PSEUDO_RANK_I"+(n+1)]})})}},computed:{skuComputed:function(){return this.item.skus.map(function(e){return e.num=e.buyedStr.slice(0,e.buyedStr.length-3),e.word2=e.buyedStr.slice(e.buyedStr.length-3,e.buyedStr.length),e})}},ready:function(){var e=this,o=this.item||{},s=o.index,n=o.iType,u=o.order,d=o.h5JumpUrl;this._exposure=function(){e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,r.observe)(e,".custom-rank",function(){(0,t.reportExposure)("EXPOSE_PSEUDO_RANK_"+(s+1),{index:s+1,type:n,listMode:e.listMode,sort_type:(0,i.genSortType)()}),(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListRanklistexpo",{},{eparam:{SubPage:"ProductList",keyWord:e.$root.keyWord,activityurl:d,floorid:u,cardinfo:""},pageId:"W_jdgwxcx_searchresult"})})},this._exposure()},detached:function(){this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new e.WqComponent(s,"item-rank");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/item-rank/index.js'});require("pages/search/components/item-rank/index.js");$gwx29_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_8 || [];
function gz$gwx29_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iType']],[1,'supply']])
Z([3,'supply-container'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subTitle']],[3,'length']],[1,0]])
Z([3,'product'])
Z([[6],[[7],[3,'item']],[3,'products']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'tagName']],[3,'length']],[1,0]])
Z([3,'little-horn'])
Z([[7],[3,'littleHornData']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_8=true;
var x=['./pages/search/components/item-supply/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_8_1()
var oPH=_n('view')
var xQH=_v()
_(oPH,xQH)
if(_oz(z,0,e,s,gg)){xQH.wxVkey=1
var oRH=_n('view')
_rz(z,oRH,'class',1,e,s,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,2,e,s,gg)){fSH.wxVkey=1
}
var cTH=_v()
_(oRH,cTH)
var hUH=function(cWH,oVH,oXH,gg){
var aZH=_v()
_(oXH,aZH)
if(_oz(z,5,cWH,oVH,gg)){aZH.wxVkey=1
}
aZH.wxXCkey=1
return oXH
}
cTH.wxXCkey=2
_2z(z,4,hUH,e,s,gg,cTH,'product','index','')
fSH.wxXCkey=1
_(xQH,oRH)
}
var t1H=_mz(z,'little-horn',['id',6,'littleHornData',1],[],e,s,gg)
_(oPH,t1H)
xQH.wxXCkey=1
_(r,oPH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/item-supply/index.wxml'] = [$gwx29_XC_8, './pages/search/components/item-supply/index.wxml'];else __wxAppCode__['pages/search/components/item-supply/index.wxml'] = $gwx29_XC_8( './pages/search/components/item-supply/index.wxml' );
	;__wxRoute = "pages/search/components/item-supply/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/item-supply/index.js";define("pages/search/components/item-supply/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../common/js/base"),t=require("../../list/managers/report.manager"),s={data:{},props:{item:{type:Object,value:{}},listMode:{type:Number,value:1},littleHornData:{type:Object,value:{}}},methods:{},ready:function(){var e=this;this._exposure=function(){e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,r.observe)(e,".custom-supply",function(){(0,t.reportExposure)("EXPOSE_PSEUDO_SUPPLY_1")})},this._exposure()},detached:function(){this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new e.WqComponent(s,"item-supply");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/item-supply/index.js'});require("pages/search/components/item-supply/index.js");$gwx29_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_9 || [];
function gz$gwx29_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'pendant']],[3,'width']],[[6],[[7],[3,'pendant']],[3,'templateStyles']]],[[6],[[7],[3,'pendant']],[3,'templateBindingDatas']]])
Z([[7],[3,'pendant']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_9=true;
var x=['./pages/search/components/main-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_9_1()
var b3H=_v()
_(r,b3H)
if(_oz(z,0,e,s,gg)){b3H.wxVkey=1
var o4H=_n('pendant')
_rz(z,o4H,'props',1,e,s,gg)
_(b3H,o4H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/main-layer/index.wxml'] = [$gwx29_XC_9, './pages/search/components/main-layer/index.wxml'];else __wxAppCode__['pages/search/components/main-layer/index.wxml'] = $gwx29_XC_9( './pages/search/components/main-layer/index.wxml' );
	;__wxRoute = "pages/search/components/main-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/main-layer/index.js";define("pages/search/components/main-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../../../../common/fe_report/usability")),a={data:{pendant:null,scale:1},props:{size:{type:Object,value:{}},mainLayerInfo:{type:Object,value:{}}},watch:{size:{handler:function(e){this.updateData(e)}}},methods:{updateData:function(e){e&&e.width&&this.data.pendant&&this.setData({scale:e.width/this.data.pendant.width})},onLayerErr:function(e){console.log("~~~~errCallback~~~~",e);try{var a=e||{},i="pendant error! errorCode: "+a.code+", message: "+a.message+", skuId: "+(this.mainLayerInfo.skuId||"");t&&t.umpBiz({bizid:759,operation:46,result:1,message:i})}catch(e){console.log("~~~~errCallback~~~~",e)}},onSucces:function(e){try{t&&t.umpBiz({bizid:759,operation:46,result:0,message:"render success skuId = "+(this.mainLayerInfo.skuId||"")})}catch(e){console.log("~~~~successCallback~~~~",e)}}},attached:function(){this.size&&this.size.width&&this.mainLayerInfo&&this.mainLayerInfo.templateStyles&&this.mainLayerInfo.templateBindingDatas&&this.setData({pendant:{source:"wxappSearch",width:this.size.width,height:this.size.height,templateStyles:this.mainLayerInfo.templateStyles||[],templateBindingDatas:this.mainLayerInfo.templateBindingDatas||[],skuId:this.mainLayerInfo.skuId||""}})}};new e.WqComponent(a,"main-layer");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/main-layer/index.js'});require("pages/search/components/main-layer/index.js");$gwx29_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_10 || [];
function gz$gwx29_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_10=true;
var x=['./pages/search/components/mid-adshop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/mid-adshop/index.wxml'] = [$gwx29_XC_10, './pages/search/components/mid-adshop/index.wxml'];else __wxAppCode__['pages/search/components/mid-adshop/index.wxml'] = $gwx29_XC_10( './pages/search/components/mid-adshop/index.wxml' );
	;__wxRoute = "pages/search/components/mid-adshop/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/mid-adshop/index.js";define("pages/search/components/mid-adshop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var o=arguments[r];for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t])}return e},r=require("../../../../common/wqvue/indexv1.2"),o=require("../../common/js/base.js"),t=require("../../list/managers/report.manager.js"),s=require("../../list/stores/filter.store"),i=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../constants/ptag")),d={props:{adshop:{type:Object,value:{}},listMode:{type:Number,value:1},bbtf:{type:String,value:""},keyword:{type:String,value:""},openSilverHair:{type:Boolean,value:!1}},methods:{onToShop:function(){var e=this.adshop||{},r=e.vender_id,d=e.shop_name,n=e.shop_id,p=e.click_url,a=e.order,_=e.iType,c=e.extension_id_json,h=e.flow_order,l=e.toShopLink,u={vender_id:r,order:a,index:1,type:_,listMode:this.listMode,sort_type:(0,s.genSortType)()},v={eparam:r+"_"+a+"_"+this.listMode};(0,t.reportClick)("CLICK_MIDDLE_ADSHOP",u,v),(0,t.reportPinLikeClick)({ad_type:20,ext:{extension_id:c}}),(0,t.reportAd)(p,{},{bizId:759,opId:22,draOpId:4});var x={SubPage:"ProductList",shopid:n,keyWord:this.$root.keyword,shopname:d,floorid:h};(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListAdShop",{},{eparam:x,pageId:"W_jdgwxcx_searchresult",ext:{extension_id:c}});var y={url:l},b={url:"/pages/shopx/pages/index/index",params:{venderId:r,shopName:encodeURIComponent(d),ptag:i.CLICK_ADD_SHOP}};(0,o.xgoto)({xcx:l?y:b,h5:{url:"//shop.m.jd.com/shop/home",params:{venderid:r,ptag:i.CLICK_ADD_SHOP}}})},onToItem:function(r){var i=r.currentTarget.dataset.idx,d=this.adshop||{},n=d.child_link,p=void 0===n?[]:n,a=d.vender_id,_=d.order,c=d.iType,h=d.extension_id_json,l=p[i],u=l.sku_id,v=l.sku_price,x=l.click_url;if(u){var y={vender_id:a,order:_,sku_index:i+1,sku_id:u,sku_price:v,index:1,type:c,listMode:this.listMode,sort_type:(0,s.genSortType)()},b={eparam:a+"_"+_+"_"+this.listMode};(0,t.reportClick)("CLICK_MIDDLE_ADSHOP",y,b),(0,t.reportPinLikeClick)({ad_type:20,ext:{extension_id:h}}),(0,t.reportAd)(x,{},{bizId:759,opId:22,draOpId:4});var g={pageId:"W_jdgwxcx_searchresult"},m=this.bbtf,k=o.cookie.getCookie("wxapp_version"),f=k?(0,o.compareVersion)(k,o.tokenVersion):1;(!k||(1==f||0==f))&&(g.sourceType="wx-search"),m&&(g.bbtf=m),(0,o.gotoItem)(e({sku:u,price:v},g))}}},ready:function(){var e=this,r=this.adshop||{},i=r.exposal_url,d=r.iType,n=r.shop_id,p=r.flow_order,a=r.extension_id_json;console.log(this.adshop),this._observerForAd=(0,o.observe)(this,".mid-adshop",function(){(0,t.reportAd)(i,null,{bizId:759,opId:21,draOpId:3})}),this._exposure=function(){e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,o.observe)(e,".mid-adshop",function(){(0,t.reportExposure)("EXPOSE_MIDDLE_ADSHOP",{index:1,type:d,listMode:e.listMode,sort_type:(0,s.genSortType)()},{}),(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListAdShopExpo",{},{eparam:{pagename:"ProductList",shopid:n,keyWord:e.keyword,floorid:p},ext:{extension_id:a},pageId:"W_jdgwxcx_searchresult"})})},this._exposure()},detached:function(){this._observerForAd&&this._observerForAd.disconnect&&this._observerForAd.disconnect(),this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new r.WqComponent(d,"mid-adshop");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/mid-adshop/index.js'});require("pages/search/components/mid-adshop/index.js");$gwx29_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_11 || [];
function gz$gwx29_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_11=true;
var x=['./pages/search/components/mid-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/mid-banner/index.wxml'] = [$gwx29_XC_11, './pages/search/components/mid-banner/index.wxml'];else __wxAppCode__['pages/search/components/mid-banner/index.wxml'] = $gwx29_XC_11( './pages/search/components/mid-banner/index.wxml' );
	;__wxRoute = "pages/search/components/mid-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/mid-banner/index.js";define("pages/search/components/mid-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../common/js/base"),t=require("../../list/managers/report.manager"),o=require("../../list/stores/filter.store"),s={props:{banner:{type:Object,value:{}},listMode:{type:Number,value:1}},methods:{onTap:function(){var e=this.banner||{},s=e.toUrl,n=e.order,i=e.iType;(0,r.xgoto)({h5:s}),(0,t.reportClick)("CLICK_MIDDLE_BANNER",{index:1,type:i,listMode:this.listMode,sort_type:(0,o.genSortType)()},{eparam:s+"_"+n+"_"+this.listMode})}},ready:function(){var e=this;this._exposure=function(){var s=e.banner||{},n=s.iType,i=s.order;e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,r.observe)(e,".mid-banner",function(){(0,t.reportExposure)("EXPOSE_MIDDLE_BANNER",{index:1,type:n,listMode:e.listMode,sort_type:(0,o.genSortType)()},{eparam:n+"_"+i})})},this._exposure()},detached:function(){this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new e.WqComponent(s,"mid-banner");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/mid-banner/index.js'});require("pages/search/components/mid-banner/index.js");$gwx29_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_12 || [];
function gz$gwx29_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'floor']],[3,'floor_name']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_12=true;
var x=['./pages/search/components/mid-tags/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_12_1()
var c8H=_v()
_(r,c8H)
if(_oz(z,0,e,s,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/mid-tags/index.wxml'] = [$gwx29_XC_12, './pages/search/components/mid-tags/index.wxml'];else __wxAppCode__['pages/search/components/mid-tags/index.wxml'] = $gwx29_XC_12( './pages/search/components/mid-tags/index.wxml' );
	;__wxRoute = "pages/search/components/mid-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/mid-tags/index.js";define("pages/search/components/mid-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../common/js/base"),r=require("../../list/managers/report.manager"),i=require("../../list/stores/filter.store"),a=require("../../constants/ptag"),o={props:{floor:{type:Object,value:{}},listMode:{type:Number,value:1},keyword:{type:String,value:""},openSilverHair:{type:Boolean,value:!1}},methods:{onTap:function(e){var t=e.currentTarget.dataset.tagIndex,o=this.floor||{},s=o.tag_list,d=o.order,n=o.index,c=o.iType,m=s&&s[t],p=this.keyword||"";if(m){var l="",_=(m.tagtype||"").split("|")[0];switch(console.log("euwiiroe",_),_){case"recall_tag":this.$emit("mid-search",{cmd:"refresh",key:m.tagquery,ptag:a.CLICK_MID_TAG});break;case"brd_word":if(!(l=m.tagvalue.match(/brand,,([^;]*)/))||!l[1])break;this.$emit("mid-filter",{cmd:"edit",type:"brand",key:"brand",value:l[1],name:l[1],tagname:m.tagname}),this.$emit("mid-filter",{cmd:"confirm"});break;case"prd_word":if(!(l=m.tagvalue.match(/(cid1|cid2|catid),L(\d+)M\d+/))||!l[1]||!l[2])break;this.$emit("mid-filter",{cmd:"edit",type:"category",key:l[1],value:l[2],name:m.tagname,tagname:m.tagname}),this.$emit("mid-filter",{cmd:"confirm"});break;case"attr_word":if(!(l=m.tagvalue.match(/expand_name,([^:@^]*)(?:::|@@)([^^;]*)/))||!l[1]||!l[2])break;this.$emit("mid-filter",{cmd:"edit",type:"expand_name/"+l[2],key:"expand_name/"+l[2],value:l[1],name:m.tagname,tagname:m.tagname}),this.$emit("mid-filter",{cmd:"confirm"})}(0,r.reportClick)("CLICK_MIDDLE_TAG_"+(n+1),{index:n+1,type:c,listMode:this.listMode,sort_type:(0,i.genSortType)()},{eparam:m.tagname+"_"+d+"_"+this.listMode}),(0,r.reportClick)("W_jdgwxcx_searchresult_ProductListRecText",{},{eparam:{SubPage:"ProductList",floorid:this.floor.order,keyWord:p,showWord:m.tagname,positionid:t+1},pageId:"W_jdgwxcx_searchresult"})}}},ready:function(){var e=this;this._exposure=function(){var a=e.floor||{},o=a.floor_name,s=a.floor_position,d=a.iType,n=a.index;e._observer&&e._observer.disconnect&&e._observer.disconnect(),e._observer=(0,t.observe)(e,".mid-tags",function(){(0,r.reportExposure)("EXPOSE_MIDDLE_TAG_"+(n+1),{index:n+1,type:d,listMode:e.listMode,sort_type:(0,i.genSortType)()},{}),(0,r.reportExposure)("W_jdgwxcx_searchresult_ProductListRecTextexpo",{},{eparam:{SubPage:"ProductList",keyWord:e.keyword,AssociativeWord:o,positionid:parseInt(s)+1},pageId:"W_jdgwxcx_searchresult"})})},this._exposure()},detached:function(){this._observer&&this._observer.disconnect&&this._observer.disconnect()}};new e.WqComponent(o,"mid-tags");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/mid-tags/index.js'});require("pages/search/components/mid-tags/index.js");$gwx29_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_13 || [];
function gz$gwx29_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'modal']],[3,'visible']])
Z([[6],[[7],[3,'modal']],[3,'showCancel']])
Z([[6],[[7],[3,'toast']],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_13=true;
var x=['./pages/search/components/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_13_1()
var o0H=_n('view')
var cAI=_v()
_(o0H,cAI)
if(_oz(z,0,e,s,gg)){cAI.wxVkey=1
var lCI=_v()
_(cAI,lCI)
if(_oz(z,1,e,s,gg)){lCI.wxVkey=1
}
lCI.wxXCkey=1
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,2,e,s,gg)){oBI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
_(r,o0H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/modal/index.wxml'] = [$gwx29_XC_13, './pages/search/components/modal/index.wxml'];else __wxAppCode__['pages/search/components/modal/index.wxml'] = $gwx29_XC_13( './pages/search/components/modal/index.wxml' );
	;__wxRoute = "pages/search/components/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/modal/index.js";define("pages/search/components/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../common/wqvue/indexv1.2"),n=require("./modal.js"),t={data:{modal:{visible:!1,content:"",note:"",showCancel:!0,cancelText:"取消",confirmText:"确认",onCancel:function(){},onConfirm:function(){}},toast:{visible:!1,content:"",timeout:""}},methods:{_showToast:function(){var o=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=n.content,i=void 0===t?"":t,e=n.duration,c=void 0===e?2e3:e;clearTimeout(this.toast.timeout),this.toast={content:i,visible:!0,timeout:setTimeout(function(){return o._hideToast()},c)}},_hideToast:function(){this.toast.visible=!1},_showModal:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=o.content,t=void 0===n?"":n,i=o.note,e=void 0===i?"":i,c=o.showCancel,a=void 0===c||c,s=o.cancelText,l=void 0===s?"取消":s,d=o.confirmText,h=void 0===d?"确认":d,m=o.onCancel,u=void 0===m?function(){}:m,v=o.onConfirm,r=void 0===v?function(){}:v;this.modal={content:t,note:e,showCancel:a,cancelText:l,confirmText:h,onCancel:u,onConfirm:r,visible:!0}},_hideModal:function(){this.modal.visible=!1},onConfirm:function(){this.modal.onConfirm(),this._hideModal()},onCancel:function(){this.modal.onCancel(),this._hideModal()}},created:function(){(0,n.install)(this)}};new o.WqComponent(t,"modal");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/modal/index.js'});require("pages/search/components/modal/index.js");$gwx29_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_14 || [];
function gz$gwx29_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_14=true;
var x=['./pages/search/components/pagination/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/pagination/index.wxml'] = [$gwx29_XC_14, './pages/search/components/pagination/index.wxml'];else __wxAppCode__['pages/search/components/pagination/index.wxml'] = $gwx29_XC_14( './pages/search/components/pagination/index.wxml' );
	;__wxRoute = "pages/search/components/pagination/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/pagination/index.js";define("pages/search/components/pagination/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t={props:{page:{type:Number,value:1},pageSize:{type:Number,value:10},bigPageSize:{type:Number,value:200},resultCount:{type:Number,value:0},openSilverHair:{type:Boolean,value:!1}},computed:{current:function(){var e=this.bigPageSize||200;return Math.ceil(this.page*this.pageSize/e)},count:function(){var e=this.bigPageSize||200;return Math.ceil(this.resultCount/e)},list:function(){for(var e=[],t=0;t<this.count;t++)e.push(t+1);return e}},methods:{onChange:function(e){var t=(e.detail||{}).value,i=this.list[parseInt(t)];i!=this.current&&this.$emit("page-change",{index:i})},onPrev:function(){this.current<=1||this.$emit("page-change",{index:this.current-1})},onNext:function(){this.current>=this.count||this.$emit("page-change",{index:this.current+1})}}};new e.WqComponent(t,"pagination");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/pagination/index.js'});require("pages/search/components/pagination/index.js");$gwx29_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_15 || [];
function gz$gwx29_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'inNav']],[1,'height: 100%'],[1,'']])
Z([a,[3,'searchbar '],[[7],[3,'specialStyle']],[3,' '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'searchbar-silverhair'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'inNav']],[1,'in-nav'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'isTopicGray']],[[7],[3,'isActive']]],[[2,'&&'],[[7],[3,'isTopicListGray']],[[2,'!'],[[7],[3,'isActive']]]]],[1,'searchbar-new'],[1,'']]])
Z([3,'searchbar-extra'])
Z([[2,'?:'],[[7],[3,'inNav']],[1,'searchbar-box'],[1,'searchbar-box-old']])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'inNav']],[[7],[3,'isIOS']]],[1,'margin-top: -3px;'],[1,'']],[3,';'],[[2,'?:'],[[2,'&&'],[[7],[3,'inNav']],[[2,'!'],[[7],[3,'keyword']]]],[1,'padding-right:60px'],[1,'']]])
Z([[7],[3,'isActive']])
Z([[2,'&&'],[[7],[3,'isActive']],[[7],[3,'keyword']]])
Z([[2,'&&'],[[7],[3,'isActive']],[[7],[3,'inNav']]])
Z([[2,'!'],[[7],[3,'isActive']]])
Z([3,'searchbar-act'])
Z([[2,'&&'],[[7],[3,'isActive']],[[2,'!'],[[7],[3,'inNav']]]])
Z(z[9])
Z([3,'bubble'])
Z(z[12])
Z(z[12])
Z([[7],[3,'hadKeyWord']])
Z(z[5])
Z([[7],[3,'isO2OActive']])
Z([[7],[3,'isTopicGray']])
Z([[7],[3,'keyword']])
Z([[7],[3,'navHeight']])
Z([[7],[3,'openSilverHair']])
Z([[7],[3,'scene']])
Z([3,'onQuickInput'])
Z([3,'onPvidChange'])
Z(z[12])
Z([3,'onVersionChange'])
Z(z[5])
Z(z[19])
Z(z[21])
Z(z[22])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_15=true;
var x=['./pages/search/components/search-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_15_1()
var eFI=_n('view')
_rz(z,eFI,'style',0,e,s,gg)
var bGI=_n('view')
_rz(z,bGI,'class',1,e,s,gg)
var oHI=_n('slot')
_rz(z,oHI,'name',2,e,s,gg)
_(bGI,oHI)
var xII=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,5,e,s,gg)){oJI.wxVkey=1
}
var fKI=_v()
_(xII,fKI)
if(_oz(z,6,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(xII,cLI)
if(_oz(z,7,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(xII,hMI)
if(_oz(z,8,e,s,gg)){hMI.wxVkey=1
}
oJI.wxXCkey=1
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
_(bGI,xII)
var oNI=_n('view')
_rz(z,oNI,'class',9,e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,10,e,s,gg)){cOI.wxVkey=1
}
else{cOI.wxVkey=2
var oPI=_n('slot')
_rz(z,oPI,'name',11,e,s,gg)
_(cOI,oPI)
}
cOI.wxXCkey=1
_(bGI,oNI)
_(eFI,bGI)
var lQI=_mz(z,'smart-box',['bind:hot-word-ready',12,'bind:isMidTopicGray',1,'bind:search',2,'hadKeyWord',3,'isActive',4,'isO2o',5,'isTopicGray',6,'keyword',7,'navHeight',8,'openSilverHair',9,'scene',10],[],e,s,gg)
var aRI=_mz(z,'smart-list',['bind:keyword-change',23,'bind:pvid-change',1,'bind:search',2,'bind:version-change',3,'isActive',4,'keyword',5,'openSilverHair',6,'scene',7],[],e,s,gg)
_(lQI,aRI)
_(eFI,lQI)
_(r,eFI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/search-bar/index.wxml'] = [$gwx29_XC_15, './pages/search/components/search-bar/index.wxml'];else __wxAppCode__['pages/search/components/search-bar/index.wxml'] = $gwx29_XC_15( './pages/search/components/search-bar/index.wxml' );
	;__wxRoute = "pages/search/components/search-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/search-bar/index.js";define("pages/search/components/search-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},r=function(){function t(t,e){var r=[],i=!0,o=!1,a=void 0;try{for(var s,n=t[Symbol.iterator]();!(i=(s=n.next()).done)&&(r.push(s.value),!e||r.length!==e);i=!0);}catch(t){o=!0,a=t}finally{try{!i&&n.return&&n.return()}finally{if(o)throw a}}return r}return function(e,r){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=require("../../../../common/wqvue/indexv1.2"),o=require("../../model/smartbox.js"),a=require("../../constants/sf.js"),s=require("../../constants/ptag"),n=require("../../common/js/utils"),c=require("../../list/managers/report.manager.js"),u=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("./commands.js")),h=require("../../common/js/base"),l={options:{multipleSlots:!0},props:{scene:{type:String,value:""},isO2o:{type:Boolean,value:!1},keyword:{type:String,value:""},darkWords:{type:Object,value:{}},isActive:{type:Boolean,value:!1},darkList:{type:Array,value:""},extraKeys:{type:Array,value:[]},specialStyle:{type:String,value:""},category:{type:Object,value:{}},navHeight:{type:Number,value:0},inNav:{type:Boolean,value:!0},isTopicGray:{type:Boolean,value:!1},isTopicListGray:{type:Boolean,value:!1},openSilverHair:{type:Boolean,value:!1}},data:{isFocus:!0,cursor:0,darkItem:"",darkTimeout:"",scrollLeft:0,isIOS:"ios"===n.systemInfo.platform,hadKeyWord:!1},computed:{placeholder:function(){var t=this.darkItem&&this.darkItem.showKey||"搜索京东商品/店铺";return this.category&&this.category.id&&(t=this.category.name||""),t},isO2OActive:function(){return this.isO2o}},watch:{isActive:function(t){var e=this;if(this.$clearTimeout(this.focusTimeout),this.focusTimeout=this.$setTimeout(function(){e.isFocus=!!t},150),t){var r=this.darkList||[];if(1==r.length)this.darkItem=r[0];else if(r.length>1){!function t(i,o){e.darkItem=r[o],e.darkTimeout=e.$setTimeout(function(){t(i,(o+1)%i.length)},8e3)}(r,0)}}else this.$clearTimeout(this.darkTimeout)},keyword:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.cursor=t.length,this._scrollToRight()},extraKeys:function(){this._scrollToRight()}},detached:function(){this.$clearTimeout(this.darkTimeout)},methods:{_scrollToRight:function(){var t=this;this.isActive||(this.$clearTimeout(this._scrollTimeout),this._scrollTimeout=this.$setTimeout(function(){if(n.ENV.isXcx){var e=t.createSelectorQuery();e.select(".searchbar-tags").boundingClientRect(),e.selectAll(".searchbar-tag").boundingClientRect(),e.exec(function(e){var i=r(e,2),o=i[0],a=void 0===o?{}:o,s=i[1],n=void 0===s?[]:s;a=a||{};var c=(n=n||[]).reduce(function(t,e){return t+=e.width+3},0)-a.width;t.scrollLeft=c>0?c+30:0})}else{var i=document.querySelector(".searchbar-tags"),o=document.querySelectorAll(".searchbar-tag"),a=Array.from(o).reduce(function(t,e){return t+=e.clientWidth+3},0)-i.clientWidth;t.scrollLeft=a>0?a+30:0}},30))},_focus:function(){this.isFocus=!0},_blur:function(){this.isFocus=!1},_active:function(){this.$emit("active")},_change:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.$emit("keyword-change",{value:t})},_search:function(){var t=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=!1,l="",d="",m="";if(!(r=r.trim()||"")){if("搜索京东商品/店铺"==this.placeholder)return void this.$setTimeout(function(){return t._focus()},300);var y=(0,n.decode)(this.darkItem.url);if(y){(0,c.reportClick)("CLICK_SMARTBOX_SEARCH_DARK_URL");var f=y.match(/^https?:\/\/wq.jd.com\/wxapp(\/pages\/.*)$/);return(0,h.xgoto)({xcx:h.JD.url.addUrlParam(f&&f[1]?f[1]:y,{ptag:s.CLICK_SMARTBOX_SEARCH_DARK_URL})})}r=this.darkItem.searchKey,l=this.darkItem.customId||"",d=this.darkItem.advertId||"",m=this.darkItem.entrance||"",i=!0}"object"===(void 0===u?"undefined":e(u))&&u.isCommandCode(r)?u.cmdProcessHandle(r):(r.match(/catid_str,,(\d+)/)||(0,o.setHistoryWords)(r),this.$emit("search",{key:r,as:1,customId:l,advertId:d,entrance:m,sf:i?a.SF_SEARCH_NAME:a.SF_SEARCH_BAR,ptag:i?s.CLICK_SMARTBOX_SEARCH_DARK:s.CLICK_SMARTBOX_SEARCH}),(0,c.reportClick)(i?"CLICK_SMARTBOX_SEARCH_DARK":"CLICK_SMARTBOX_SEARCH",{ss_key:r,drop_ver:this._version,pvid:this._pvid},{eparam:r+"_"+(i?1:0)}))},onDelete:function(t){var e=t.currentTarget.dataset,r=e.type,i=e.index,o=this.extraKeys||[];if("keyword"===r){var a=o[0];a?(this._change(a.tagname),this.$emit("extra-key-remove",{index:0})):(this._change(""),this._active())}else this.$emit("extra-key-remove",{index:i});(0,c.reportClick)("CLICK_SMARTBOX_DELETE",{},{pparam:this.keyword})},onActive:function(){var t=(this.extraKeys||[]).map(function(t){return t.tagname});t.unshift(this.keyword),this._change(t.join(" ")),this._active(),(0,c.reportClick)("CLICK_SMARTBOX_ACTIVE",{},{pparam:this.keyword})},onCancel:function(){},onInput:function(t){var e=t.detail.value;this._change(e),this.hadKeyWord=!!e},onFocus:function(){(0,c.reportClick)("CLICK_SMARTBOX_FOCUS"),this.keyword?this.hadKeyWord=!0:this.hadKeyWord=!1},onBlur:function(){this._blur()},onClear:function(){var t=this;this._change(""),this.$setTimeout(function(){return t._focus()},300),(0,c.reportClick)("W_jdgwxcx_searchresult_SmartboxDeleteKey",{},{eparam:{SubPage:"SearchBox",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"})},dealExpMtaParams:function(e){var r,i="1104"==this.darkItem.entrance?this.darkItem.customId:"",o=i?"ai":this.darkItem.config?"act":"hot",a=(r={SubPage:"SearchBox"},t(r,e,this.keyword),t(r,"aihotspot_id",i),t(r,"showword",this.darkItem.showKey||this.keyword),t(r,"type",o),r),s=(this.darkWords&&this.darkWords[0]||{}).searchKey;return i&&(!this.keyword&&s&&(a=Object.assign({},a,t({},e,s))),this.keyword&&this.keyword!=s&&(a.aihotspot_id="",a.type="",a.showword="")),a},onConfrim:function(t){var e=t.detail.value;this._search(e);try{var r=this.dealExpMtaParams("keyWord");(0,c.reportClick)("W_jdgwxcx_searchresult_SmartboxSearch",{},{eparam:r,pageId:"W_jdgwxcx_searchresult"})}catch(t){console.log(t)}},onSearch:function(){this._search(this.keyword)},onBtnSearch:function(){this._search(this.keyword);try{var t=this.dealExpMtaParams("keyword");(0,c.reportClick)("CLICK_SEARCH_BUTTEN",{},{eparam:t,pageId:"W_jdgwxcx_searchresult"})}catch(t){console.log(t)}},bubble:function(t){this.$emit(t.type,t.detail)},onQuickInput:function(t){var e=this;this.$setTimeout(function(){return e._focus()},300),this.bubble(t)},onVersionChange:function(t){this._version=t.detail.version||"",this.bubble(t)},onPvidChange:function(t){this._pvid=t.detail.pvid||""}}};new i.WqComponent(l,"search-bar");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/search-bar/index.js'});require("pages/search/components/search-bar/index.js");$gwx29_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_16 || [];
function gz$gwx29_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-topic'])
Z([[6],[[7],[3,'resultTopicData']],[3,'isTopic']])
Z([3,'search-topic-top-hotbox'])
Z([[2,'?:'],[[6],[[7],[3,'resultTopicData']],[3,'remindTag']],[1,'padding:0 10px'],[1,'']])
Z([[6],[[7],[3,'resultTopicData']],[3,'remindTag']])
Z([[2,'!'],[[6],[[7],[3,'resultTopicData']],[3,'remindTag']]])
Z(z[5])
Z(z[5])
Z([[6],[[7],[3,'resultTopicData']],[3,'wareInfo']])
Z([3,''])
Z([3,'onTopicToItem'])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[[2,'>'],[[6],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[3,'length']],[1,3]]],[1,'search-topic-item search-topic-item-more'],[1,'search-topic-item']])
Z([[7],[3,'index']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'dPrice']],[[6],[[7],[3,'item']],[3,'dPrice']],[[6],[[7],[3,'item']],[3,'price']]])
Z([[6],[[7],[3,'item']],[3,'wareId']])
Z([[6],[[7],[3,'item']],[3,'dPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_16=true;
var x=['./pages/search/components/search-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_16_1()
var eTI=_n('view')
_rz(z,eTI,'class',0,e,s,gg)
var bUI=_v()
_(eTI,bUI)
if(_oz(z,1,e,s,gg)){bUI.wxVkey=1
var oVI=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,4,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(oVI,oXI)
if(_oz(z,5,e,s,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(oVI,fYI)
if(_oz(z,6,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(oVI,cZI)
if(_oz(z,7,e,s,gg)){cZI.wxVkey=1
}
xWI.wxXCkey=1
oXI.wxXCkey=1
fYI.wxXCkey=1
cZI.wxXCkey=1
_(bUI,oVI)
}
var h1I=_v()
_(eTI,h1I)
var o2I=function(o4I,c3I,l5I,gg){
var t7I=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-orprice',3,'data-sku',4],[],o4I,c3I,gg)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,15,o4I,c3I,gg)){e8I.wxVkey=1
}
e8I.wxXCkey=1
_(l5I,t7I)
return l5I
}
h1I.wxXCkey=2
_2z(z,8,o2I,e,s,gg,h1I,'item','index','')
bUI.wxXCkey=1
_(r,eTI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/search-topic/index.wxml'] = [$gwx29_XC_16, './pages/search/components/search-topic/index.wxml'];else __wxAppCode__['pages/search/components/search-topic/index.wxml'] = $gwx29_XC_16( './pages/search/components/search-topic/index.wxml' );
	;__wxRoute = "pages/search/components/search-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/search-topic/index.js";define("pages/search/components/search-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},t=require("../../../../common/wqvue/indexv1.2"),r=require("../../list/managers/report.manager"),i=require("../../common/js/base.js"),o={props:{keyword:{type:String,value:""},navHeight:{type:Number,value:0},resultTopicData:{type:Object,value:{}},topicCid3:{type:String,value:""},bbtf:{type:String,value:""},topicParams:{type:Object,value:{topicCid3:"",customId:"",resourceid:""}}},data:{},computed:{},watch:{},methods:{onTopicToItem:function(t){var o=t.currentTarget.dataset,a=o.sku,s=o.orprice,c=o.index,p={pageId:"W_jdgwxcx_searchresult"},u=this.bbtf,d=i.cookie.getCookie("wxapp_version"),n=d?(0,i.compareVersion)(d,i.tokenVersion):1;(!d||(1==n||0==n))&&(p.sourceType="wx-search"),u&&(p.bbtf=u);var l=this.topicParams||{},g=l.topicCid3,h=void 0===g?"":g,v=l.customId,m=void 0===v?"":v,y=l.resourceid,b=void 0===y?"":y;this.$goto("/pages/gold/item/pages/detail/index",e({sku:a},p));try{var k={price_tag:s,clerk:this.resultTopicData&&this.resultTopicData.title||"",cid3:h,positionid:c+1,skuid:a,page_type:"ProductList",type:3==this.resultTopicData.type?"ai":"",keyword:this.keyword,aihotspot_id:3==this.resultTopicData.type?m:"",resourceid:b};(0,r.reportClick)("W_jdgwxcx_searchresult_TopicSku",{},{eparam:k,pageId:"W_jdgwxcx_searchresult"})}catch(e){console.log(e)}}},created:function(){}};new t.WqComponent(o,"search-topic");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/search-topic/index.js'});require("pages/search/components/search-topic/index.js");$gwx29_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_17 || [];
function gz$gwx29_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'onTouchEnd'])
Z([3,'onTouchStart'])
Z([3,'onTouchMove'])
Z([a,[3,'sku-switch '],[[7],[3,'animate']]])
Z([[2,'+'],[[2,'+'],[1,'top: '],[[2,'?:'],[[2,'>'],[[7],[3,'navHeight']],[1,0]],[[7],[3,'navHeight']],[1,0]]],[1,'px;']])
Z([[7],[3,'list']])
Z([3,'sku'])
Z([3,'onAnimateEnd'])
Z([3,'switch-card'])
Z([3,'onToItem'])
Z([3,'switch-img'])
Z([[7],[3,'index']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'stockStatus']],[1,'无货']])
Z([3,'switch-ctrl'])
Z([3,'onAddCart'])
Z([a,[3,'switch-btn cart '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'stockStatus']],[1,'无货']],[[2,'>='],[[6],[[7],[3,'item']],[3,'cartNumber']],[1,200]]],[1,'disabled'],[1,'']]])
Z(z[12])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'cartNumber']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'hasSimilar']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_17=true;
var x=['./pages/search/components/sku-switch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_17_1()
var o0I=_v()
_(r,o0I)
if(_oz(z,0,e,s,gg)){o0I.wxVkey=1
var xAJ=_mz(z,'view',['bind:touchend',1,'bind:touchstart',1,'catch:touchmove',2,'class',3,'style',4],[],e,s,gg)
var oBJ=_v()
_(xAJ,oBJ)
var fCJ=function(hEJ,cDJ,oFJ,gg){
var oHJ=_mz(z,'view',['catch:transitionend',8,'class',1],[],hEJ,cDJ,gg)
var lIJ=_mz(z,'view',['catch:tap',10,'class',1,'data-index',2],[],hEJ,cDJ,gg)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,13,hEJ,cDJ,gg)){aJJ.wxVkey=1
}
aJJ.wxXCkey=1
_(oHJ,lIJ)
var tKJ=_n('view')
_rz(z,tKJ,'class',14,hEJ,cDJ,gg)
var bMJ=_mz(z,'view',['catch:tap',15,'class',1,'data-index',2],[],hEJ,cDJ,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,18,hEJ,cDJ,gg)){oNJ.wxVkey=1
}
oNJ.wxXCkey=1
_(tKJ,bMJ)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,19,hEJ,cDJ,gg)){eLJ.wxVkey=1
}
eLJ.wxXCkey=1
_(oHJ,tKJ)
_(oFJ,oHJ)
return oFJ
}
oBJ.wxXCkey=2
_2z(z,6,fCJ,e,s,gg,oBJ,'item','index','sku')
_(o0I,xAJ)
}
o0I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/sku-switch/index.wxml'] = [$gwx29_XC_17, './pages/search/components/sku-switch/index.wxml'];else __wxAppCode__['pages/search/components/sku-switch/index.wxml'] = $gwx29_XC_17( './pages/search/components/sku-switch/index.wxml' );
	;__wxRoute = "pages/search/components/sku-switch/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/sku-switch/index.js";define("pages/search/components/sku-switch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(){function t(t,i){var e=[],n=!0,r=!1,a=void 0;try{for(var s,o=t[Symbol.iterator]();!(n=(s=o.next()).done)&&(e.push(s.value),!i||e.length!==i);n=!0);}catch(t){r=!0,a=t}finally{try{!n&&o.return&&o.return()}finally{if(r)throw a}}return e}return function(i,e){if(Array.isArray(i))return i;if(Symbol.iterator in Object(i))return t(i,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=require("../../../../common/wqvue/indexv1.2"),e=require("../../../../common/login/loginv1.js"),n=require("../../model/search-index.js"),r=require("../../common/js/utils.js"),a=require("../../common/js/base.js"),s=require("../../common/js/helper.js"),o=require("../modal/modal.js"),h=require("../../list/managers/report.manager"),u=void 0,c=void 0,d={data:{list:[],isShow:!1,animate:"",isAnimating:!1},props:{visible:{type:Boolean,value:!1},keyword:{type:String,value:""},similar:{type:Boolean,value:!1},item:{type:Object,value:{}},navHeight:{type:Number,value:0}},computed:{canAnimate:function(){return this.list&&this.list.length>1}},watch:{visible:function(i,e){var a=this;i?(0,n.getSwitchSkus)(this.item.wareid).then(function(i){if(!i||!i.length)return(0,o.toast)("当前点击人数太多啦，稍后再试"),void a._hide();var e=[];i.forEach(function(t,n){t.image=(0,r.getImg)(t.imagePath),t.order=n+1,t.count=i.length,t.hasSimilar=!!a.similar,t.isFavorited=!1,t.stockStatus="",t.cartNumber=0,t.isFavorited="1"==t.select;var s=t.price.toString().split(".");t.priceShow=[s[0],((s[1]||"")+"00").slice(0,2)],e.push(t.sku)}),a.list=i,a.isShow=!0,Promise.all([(0,n.getPriceAndStock)(e,1)]).then(function(i){var e=t(i,2),n=e[0],r=(n=void 0===n?{}:n).stock,s=void 0===r?{}:r;e[1];a.list.forEach(function(t){t.stockStatus=s[t.sku]&&34==s[t.sku].a?"无货":""})})}):(this.list=[],this._hide())}},methods:{onTouchStart:function(t){if(this.canAnimate&&!this.isAnimating){var i=t.changedTouches&&t.changedTouches[0]||{};u=i.pageX,c=i.pageY}},onTouchMove:function(t){this.canAnimate&&!this.isAnimating&&t.preventDefault&&t.preventDefault()},onTouchEnd:function(t){var i=this;if(this.canAnimate&&!this.isAnimating){var e=t.changedTouches&&t.changedTouches[0]||{},n=e.pageX,r=e.pageY;if(Math.abs(r-c)<40&&u-n>40)this.animate="animate-left",this.isAnimating=!0;else if(Math.abs(r-c)<40&&n-u>40){var a=this.list.pop();this.list.unshift(a),this.animate="animate-right",this.$nextTick(function(){i.animate="",i.isAnimating=!0})}}},onAnimateEnd:function(){var t=this;if(this.isAnimating&&(this.isAnimating=!1,"animate-left"===this.animate)){this.animate="";var i=this.list.shift();this.$nextTick(function(){t.list.push(i)})}},_hide:function(){this.isShow=!1,this.$emit("hide")},onClose:function(){this._hide()},onToItem:function(t){var i=t.currentTarget.dataset.index,e=this.list[i]||{},n=e.sku,r=e.price,a=e.image;(0,h.reportClick)("CLICK_SKUSWITCH_TO_ITEM"),(0,s.gotoItem)(this.item,{sku:n,price:r,image:a})},onFavorite:function(t){var i=t.currentTarget.dataset.index,e=this.list[i]||{};e.sku&&(e.isFavorited?((0,h.reportClick)("CLICK_SKUSWITCH_FAVORITE_CANCEL"),(0,n.delFavorite)(e.sku).then(function(t){t?e.isFavorited=!1:(0,o.toast)("取消收藏失败")})):((0,h.reportClick)("CLICK_SKUSWITCH_FAVORITE"),(0,n.addFavorite)(e.sku).then(function(t){t?e.isFavorited=!0:(0,o.toast)("收藏失败")})))},onAddCart:function(t){var i=this;if(!this._addingCart){var r=t.currentTarget.dataset.index,a=this.list[r]||{};"无货"!=a.stockStatus&&((0,h.reportClick)("CLICK_SKUSWITCH_ADDCART"),this._addingCart=!0,(0,n.addCart)(a.sku).then(function(n){if(i._addingCart=!1,!n)return(0,o.toast)("添加失败，请稍后再试");if(13==n.errId)(0,e.doLogin)().then(function(){i.onAddCart(t)});else{if(8968==n.errId)return(0,o.toast)("商品数量最大超过200");if(8969==n.errId)return(0,o.toast)("添加商品失败，已超出购物车最大容量");if(0!=n.errId)return(0,o.toast)("添加失败，请稍后再试");a.cartNumber+=1}}))}},onSimilar:function(t){var i=t.currentTarget.dataset.index,e=this.list[i]||{},n=e.sku,r=e.price;n&&r&&((0,h.reportClick)("CLICK_SKUSWITCH_SIMILAR"),(0,a.xgoto)({h5:"//wqs.jd.com/search/searchsimilar.shtml?sceneid=1&sku="+n+"&jp="+r+"&key="+encodeURIComponent(this.keyword)}))}}};new i.WqComponent(d,"sku-switch");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/sku-switch/index.js'});require("pages/search/components/sku-switch/index.js");$gwx29_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_18 || [];
function gz$gwx29_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'smartbox '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'smartbox-silverhair'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isTopicGray']],[[7],[3,'isActive']]],[[2,'!'],[[7],[3,'hadKeyWord']]]],[1,'smartbox-new'],[1,'']]])
Z([[2,'!'],[[7],[3,'isActive']]])
Z([[2,'?:'],[[2,'>'],[[7],[3,'navHeight']],[1,0]],[[2,'?:'],[[2,'&&'],[[7],[3,'isTopicGray']],[[7],[3,'isActive']]],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[7],[3,'navHeight']],[1,8]]],[1,'px;']],[[2,'+'],[[2,'+'],[1,'top:'],[[7],[3,'navHeight']]],[1,'px;']]],[1,'']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'keyword']]],[[7],[3,'isTopicGray']]])
Z([3,'bubble'])
Z([[7],[3,'navHeight']])
Z([[7],[3,'smartTopicList']])
Z([[7],[3,'topicCid3']])
Z([[2,'!'],[[7],[3,'keyword']]])
Z([3,'smart-panel'])
Z([[2,'&&'],[[7],[3,'historyWords']],[[6],[[7],[3,'historyWords']],[3,'length']]])
Z([[7],[3,'historyWords']])
Z([3,'text'])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'foldIndex']],[[7],[3,'index']]],[[7],[3,'isFold']]],[[2,'&&'],[[2,'&&'],[[2,'>'],[[7],[3,'foldIndex']],[[2,'-'],[1,1]]],[[2,'=='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[7],[3,'historyWords']],[3,'length']]]],[[2,'!'],[[7],[3,'isFold']]]]])
Z([[2,'!='],[[7],[3,'scene']],[1,1]])
Z([[7],[3,'searchFind']])
Z([[2,'!'],[[7],[3,'hideRank']]])
Z([[7],[3,'smartBottomObj']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_18=true;
var x=['./pages/search/components/smart-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_18_1()
var oPJ=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,3,e,s,gg)){fQJ.wxVkey=1
var hSJ=_mz(z,'smart-topic',['bind:search',4,'navHeight',1,'smartTopicList',2,'topicCid3',3],[],e,s,gg)
_(fQJ,hSJ)
}
var cRJ=_v()
_(oPJ,cRJ)
if(_oz(z,8,e,s,gg)){cRJ.wxVkey=1
var oTJ=_n('view')
_rz(z,oTJ,'class',9,e,s,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,10,e,s,gg)){cUJ.wxVkey=1
var aXJ=_v()
_(cUJ,aXJ)
var tYJ=function(b1J,eZJ,o2J,gg){
var o4J=_v()
_(o2J,o4J)
if(_oz(z,13,b1J,eZJ,gg)){o4J.wxVkey=1
}
o4J.wxXCkey=1
return o2J
}
aXJ.wxXCkey=2
_2z(z,11,tYJ,e,s,gg,aXJ,'item','index','text')
}
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,14,e,s,gg)){oVJ.wxVkey=1
var f5J=_n('search-find')
_rz(z,f5J,'props',15,e,s,gg)
_(oVJ,f5J)
}
var lWJ=_v()
_(oTJ,lWJ)
if(_oz(z,16,e,s,gg)){lWJ.wxVkey=1
var c6J=_n('SmartBottom')
_rz(z,c6J,'props',17,e,s,gg)
_(lWJ,c6J)
}
cUJ.wxXCkey=1
oVJ.wxXCkey=1
oVJ.wxXCkey=3
lWJ.wxXCkey=1
lWJ.wxXCkey=3
_(cRJ,oTJ)
}
var h7J=_n('slot')
_(oPJ,h7J)
fQJ.wxXCkey=1
fQJ.wxXCkey=3
cRJ.wxXCkey=1
cRJ.wxXCkey=3
_(r,oPJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/smart-box/index.wxml'] = [$gwx29_XC_18, './pages/search/components/smart-box/index.wxml'];else __wxAppCode__['pages/search/components/smart-box/index.wxml'] = $gwx29_XC_18( './pages/search/components/smart-box/index.wxml' );
	;__wxRoute = "pages/search/components/smart-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/smart-box/index.js";define("pages/search/components/smart-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}var t=require("../../../../common/wqvue/indexv1.2"),o=e(require("../../../../common/localStorage.js")),r=require("../../model/smartbox.js"),i=require("../../constants/sf.js"),s=require("../../constants/ptag"),a=require("../../common/js/base"),n=require("../../common/js/utils"),d=require("../../list/managers/report.manager"),c=e(require("../../../../common/user_info")),h=require("../../constants/constant.js"),u=(require("../../common/js/runtime.js"),375),l=!1,p=!1,_=void 0,g={props:{scene:{type:String,value:""},isO2o:{type:Boolean,value:!1},keyword:{type:String,value:""},isActive:{type:Boolean,value:!1},navHeight:{type:Number,value:0},hadKeyWord:{type:Boolean,value:!1},isTopicGray:{type:Boolean,value:!1},openSilverHair:{type:Boolean,value:!1}},data:{newHotRankExposed:!1,newOftenBuyExposed:!1,newAiHotRankExposed:!1,historyWords:null,foldIndex:-1,foldLine:2,isFold:!0,historyWordsVisible:!1,showHotWords:!0,isLessI7ScreenHeight:!1,nearByprops:{bussinessKey:"searchMiddlePage",lat:"",lng:""},showNearBy:!1,_addingCart:!1,topicCid3:"",searchFind:{openSilverHair:!1,list:[],eyeStatus:"open",onClick:function(e){console.log("~~~~~~~~~~~`",e,_),e&&_.onNewHot(e)},onMore:function(){console.log("more",_),"open"===_.searchFind.eyeStatus&&((0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxHotSearchChange",{},{eparam:{SubPage:"Smartbox"},pageId:"W_jdgwxcx_searchresult"}),_._getNewHotWords(!0))},onHiden:function(e){console.log("hiden",e,_),_.searchFind.eyeStatus=e,o.set("search_tags_hotpanel","open"===e,{expire:"365d"}),_.showHotWords=!_.showHotWords,(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxHotSearchHide",{},{eparam:{SubPage:"Smartbox",buttonstate:_.showHotWords?"0":"1"},pageId:"W_jdgwxcx_searchresult"})}},smartTopicList:[],smartBottomObj:{data:[],onShow:function(){try{_.exposeNewRankGoods()}catch(e){console.log(e)}},switchRank:function(e){try{_.exposeNewRankGoods(e)}catch(e){console.log(e)}},onToggleRank:function(e){var t=e.isShow,o=e.type;if((0,d.reportClick)("W_jdgwxcx_searchresult_NewHideListButton",{},{eparam:{button_state:t?"0":"1"},pageId:"W_jdgwxcx_searchresult"}),t)try{_.exposeNewRankGoods(o)}catch(e){console.log(e)}else _.newHotRankExposed=!1,_.newOftenBuyExposed=!1,_.newAiHotRankExposed=!1},hotRank:{onToDetail:function(e,t){var o=e||{},r=o.skuId,s=o.catName,a=o.type,n=o.catId,c=o.wareName;2==a?s&&_.$emit("search",{key:s,entrance:1100,hotWare:r,sf:i.SF_SEARCH_RANK}):4==a&&s&&_.$emit("search",{key:s,entrance:1102,hotWare:r,sf:i.SF_SEARCH_RANK});var h=4==a?"0":"1",u={SubPage:"Smartbox",cid3:n,clerk:c,skuid:r,jump_type:4==a?"1":"0",skutype:h,floorid:t};(0,d.reportClick)("W_jdgwxcx_searchresult_NewHotList",{},{eparam:u,pageId:"W_jdgwxcx_searchresult_views"})}},oftenBuy:{onToDetail:function(e,t){var o=e||{},r=o.skuId,i=o.operType,s=o.recomInfo,a=o.jumpUrl,n=(t||{}).touchStoneExPid,c="1"==i?"1":"3"==i?"2":"4"==i?"3":"",h={ubb_feed_v2:{event_type:1,recom_info:s,ext_info:{sceneId:362}},skuid:r,touchstone_expids:n||"",skutag_type:c};(0,d.reportClick)("W_jdgwxcx_searchresult_NewOftenBuy",{},{eparam:h,pageId:"W_jdgwxcx_searchresult_views"}),a&&_.$goto(a)},onMore:function(e){var t=e.jumpUrl;(0,d.reportClick)("W_jdgwxcx_searchresult_NewOftenBuyMore",{},{pageId:"W_jdgwxcx_searchresult_views"}),t&&_.$goto(t)}},aiHotRank:{onToDetail:function(e,t){var o=e.hotWordsId,r=e.productId,s=e.iconWordsJd,a=e.keywordJd;a&&_.$emit("search",{key:a,entrance:1104,customId:o,advertId:r,sf:i.SF_SEARCH_RANK});try{var n={showword:s,realword:a,aihotspot_id:o,positionid:String(t+1),type:"ai"};(0,d.reportClick)("W_jdgwxcx_searchresult_AiHotspotList",{},{eparam:n,pageId:"W_jdgwxcx_searchresult_views"})}catch(e){console.log(e)}}}}},watch:{keyword:{handler:function(e,t){var o=this;e||(this._getHistoryWords(),this.searchFind.list&&!(this.searchFind.list.length<=0)&&this.smartBottomObj&&this.smartBottomObj.data&&0!==this.smartBottomObj.data.length||setTimeout(function(){o.getFloorFn()},400),this._exposure())},immediate:!0},isActive:function(e){e?this._exposure():(this.isFold=!0,this.historyWordsVisible=!1,l=!1,this.newAiHotRankExposed=!1,this.newHotRankExposed=!1,this.newOftenBuyExposed=!1)},openSilverHair:function(e){this.searchFind.openSilverHair=e}},methods:{_topicExposure:function(){this.smartTopicList.length&&this.smartTopicList.forEach(function(e,t){var o={page_type:"Smartbox",keyWord:e.tagText,positionid:t+1};(0,d.reportExposure)("W_jdgwxcx_searchresult_TopicExpo",{},{eparam:o,pageId:"W_jdgwxcx_searchresult"})})},setNearByGoodStoreInfo:function(){var e=c.getAddress();this.nearByprops.lat=e.latitude,this.nearByprops.lng=e.longitude,this.showNearBy=!0},bubble:function(e){this.$emit(e.type,e.detail)},_exposure:function(){this.keyword||!this.isActive||l||(this._historyExposure(),this.smartTopicList&&this.smartTopicList.length&&this._topicExposure(),l=!0)},onClearHistory:function(){var e=this;(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxClearLastSearch",{},{eparam:{SubPage:"Smartbox"},pageId:"W_jdgwxcx_searchresult"}),(0,d.reportClick)("CLICK_SMARTBOX_HISTORY_CLEAR",{},{}),(0,r.clearHistoryWords)().then(function(){e._getHistoryWords()})},onHistory:function(e){var t=e.currentTarget.dataset,o=t.key,a=t.type,n=t.ico,c=t.desc,h=t.index;(0,r.setHistoryWords)(o,a,n,c),"0"==a?this.$xgoto(["//so.m.jd.com/shop/index.html"],{_m2wq_searchfrom:301,key:o,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY},"navigateTo"):"1"==a?this.$emit("search",{key:o,filter:{filt_type:"product_ext,b11v1;"},projectId:-10,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY}):"2"==a?this.$emit("search",{key:o,filter:{filt_type:"ico,L"+n+"M"+n+";"},projectId:-10,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY}):this.$emit("search",{key:o,projectId:-10,as:0,sf:i.SF_HISTORY,ptag:s.CLICK_SMARTBOX_HISTORY}),(0,d.reportClick)("CLICK_SMARTBOX_HISTORY",{hist_wd:o},{eparam:o}),(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxLastSearch",{},{eparam:{SubPage:"Smartbox",keyWord:o,positionid:h+1},pageId:"W_jdgwxcx_searchresult"})},toggleHistoryFold:function(){(0,d.reportClick)(this.isFold?"CLICK_SMARTBOX_HISTORY_UNFOLD":"CLICK_SMARTBOX_HISTORY_FOLD"),(0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxUnfold",{},{eparam:{SubPage:"Smartbox",buttonstate:this.isFold?"0":"1"},pageId:"W_jdgwxcx_searchresult"}),this.isFold=!this.isFold},_getHistoryWords:function(){var e=this;(0,r.getHistoryWords)().then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];e.historyWords=t,e.foldIndex=-Date.now(),e.$nextTick(function(){if(e.isActive){var t=e.createSelectorQuery();t.selectAll("#history-tags .tag").boundingClientRect(),t.exec(function(t){if(t){var o=t[0]||[],r=0,i=0,s=o.findIndex(function(e){return e.top!=i&&(i=e.top,r++),r>2}),a=2;if(--s>-1){var n=o[s];if(n.right+42>u){var c=o[--s];n.top!=c.top&&(a=c.right+42>u?2:1)}(0,d.reportExposure)("EXPOSE_SMARTBOX_HISTORY_UNFOLD")}e.foldLine=a,e.foldIndex=s,e.historyWordsVisible=!0}}),e._historyExposure()}})})},_historyExposure:function(){if(this.isActive&&this.historyWords&&0!=this.historyWords.length){var e=[];this.historyWords.forEach(function(t,o){e.push({SubPage:"Smartbox",positionid:o+1,keyWord:t.text})}),e.length>0&&(0,d.reportExposure)("W_jdgwxcx_searchresult_SmartboxHistoryexpo",{},{eparam:e,pageId:"W_jdgwxcx_searchresult"})}},onNewHot:function(e){var t=e.key,o=e.url,n=e.index,c=e.type,h=void 0===c?"":c,u=e.productId,l=void 0===u?"":u,p=e.hotWordsId,_=void 0===p?"":p,g=e.text,x=Number(n);if((0,d.reportClick)("W_jdgwxcx_searchresult_SmartboxSearchKey",{},{eparam:{SubPage:"Smartbox",keyWord:g,realword:t,positionid:x+1,type:h,activity_url:o,aihotspot_id:_},pageId:"W_jdgwxcx_searchresult"}),o){var f=o.match(/^https?:\/\/wq.jd.com\/wxapp(\/pages\/.*)$/);f&&f[1]?(0,a.xgoto)({xcx:f[1]}):(0,a.xgoto)({h5:o})}else(0,r.setHistoryWords)(t),this.$emit("search",{key:t,as:0,sf:i.SF_HOT_WORD,ptag:s.CLICK_SMARTBOX_HOT.replace("xxx",x+1),customId:_,advertId:l,entrance:"1104"})},_getNewHotWords:function(e){var t=this,o=this.isLessI7ScreenHeight?20:30;p=e,(0,r.getHotWords)(o,e?"1":"").then(function(e){if(t.isActive&&t.$emit("hot-word-ready"),e&&0==e.code){var o=e.data||[];o=o.map(function(e,t){return{key:e.text,text:e.show||e.text,url:e.url,icon:(0,n.getImg)(e.icon,30,30),icon_width:15,type:e.config||"bi",tagStyle:e.tagStyle,index:t,productId:e.productId,hotWordsId:e.hotWordsId,keywordJd:e.keywordJd}}),t.setData({"searchFind.list":o}),t._hotwordWidExposure(o,!t.hideRank)}})},getTagLen:function(e){var t=[{reg:/[\u4e00-\u9fa5]/,name:"中文",width:24},{reg:/[0-9]/,name:"数字",width:12},{reg:/[A-Za-z]/,name:"英文",width:12},{reg:/[-_,]/,name:"符号",width:12}],o=0,r=!0,i=!1,s=void 0;try{for(var a,n=e[Symbol.iterator]();!(r=(a=n.next()).done);r=!0)for(var d=a.value,c=0;c<t.length;c++){var h=t[c];h.reg.test(d)&&(o+=h.width)}}catch(e){i=!0,s=e}finally{try{!r&&n.return&&n.return()}finally{if(i)throw s}}return o+=48},_hotwordWidExposure:function(e,t){for(var o=t?2:this.isLessI7ScreenHeight?3:5,r=e,i=0,s=[],a=[],n=0;n<r.length;n++){var c=r[n];if(i+=this.getTagLen(c.text),c.icon&&(i+=40),!((i+=24)<=730*o))break;"dark"===c.type||(s.push(c.text+"&"+c.type),a.push({SubPage:"Smartbox",positionid:n+1,keyWord:c.text,realword:c.key,type:c.type,aihotspot_id:c.hotWordsId||""}))}(0,d.reportExposure)("W_jdgwxcx_searchresult_HotWordexpo",{},{eparam:a,pageId:"W_jdgwxcx_searchresult"}),(0,d.reportExposure)("EXPOSE_SMARTBOX_HOT",{hotwords:s.join("@"),pageid:p?1:0})},dealSearchFind:function(e,t){var r=this;if(e.data&&e.data.hotWords&&e.data.hotWords.data&&e.data.hotWords.data.length>0){var i=e.data.hotWords.data;i=(i||[]).map(function(e,t){return{key:e.text,text:e.show||e.text,url:e.url,icon:(0,n.getImg)(e.icon,30,30),icon_width:15,type:e.config||"bi",tagStyle:e.tagStyle,index:t,productId:e.productId,hotWordsId:e.hotWordsId,keywordJd:e.keywordJd}}),o.get("search_tags_hotpanel",!0).then(function(e){r.searchFind.eyeStatus=e?"open":"close"}),console.log("~~~~~~~searchFind~~~~~~~~~~~~",i),this.searchFind.list=i,this.$nextTick(function(){r._hotwordWidExposure(i,t)})}},dealNewRankData:function(e){if(e.subFloors&&e.subFloors.length>0){var t=[],o=this.smartBottomObj||{},r=o.oftenBuy,i=o.hotRank,s=o.aiHotRank;e.subFloors.map(function(e,o){if("aiHotStyle"==e.styleId){var a=e.data||{},d=a&&a.selectedIcon,c=a&&a.unselectedIcon,u=a&&a.bdList||[];d&&c&&u&&u.length&&t.push({selectedIcon:d,unselectedIcon:c,list:u,type:h.AI_HOT_RANK,onToDetail:s.onToDetail})}if("hotGuideStyle"==e.styleId){var l=e.data||{},p=l.wareInfo||[];p.length&&p.length>0&&l.rankTitle&&(p=p.map(function(e){e.imageUrl=(0,n.getImg)(e.imageUrl);try{var t=(0,n.formatPrice)(e.jdPrice);e.jdPrice=t[0]?t[0]+(t[1]?"."+t[1]:""):""}catch(t){e.jdPrice="",console.log(t)}return e}),t.push({title:l.rankTitle,list:p,type:h.HOT_RANK,onToDetail:i.onToDetail}))}if("newFrequentlyPurchasedStyle"==e.styleId){var _=e.data&&e.data.oftenBuy||{},g=_.wareInfo||[];if(g.length&&g.length>=5&&_.title){var x=g.filter(function(e){return 1==e.operType})||[];g=g.slice(0,5).map(function(e,t){e.jumpUrl="/pages/gold/item/pages/detail/index?sku="+e.skuId;try{var o=(0,n.formatPrice)(e.jdPrice);e.jdPrice=o[0]?o[0]+(o[1]?"."+o[1]:""):""}catch(t){e.jdPrice="",console.log(t)}return e}),t.push({title:_.title,list:g,type:h.OFTEN_BUY,touchStoneExPid:_.touchStoneExPid,onToDetail:r.onToDetail,onMore:r.onMore,jumpUrl:_.jumpUrl,jumpText:x.length>5?_.jumpText:""})}}}),this.smartBottomObj.data=t}},exposeNewRankGoods:function(e){var t=(this.smartBottomObj||{}).data,o=void 0===t?[]:t,r=e||o[0]&&o[0].type;if(r){if(r===h.AI_HOT_RANK&&!this.newAiHotRankExposed){var i=(o.filter(function(e){return e.type===h.AI_HOT_RANK})[0]||{}).list.map(function(e,t){var o=e.hotWordsId;return{showword:e.iconWordsJd,realword:e.keywordJd,aihotspot_id:o,positionid:t+1,type:"ai"}});(0,d.reportExposure)("W_jdgwxcx_searchresult_AiHotspotListExpo",{},{eparam:i,pageId:"W_jdgwxcx_searchresult_views"}),this.newAiHotRankExposed=!0}if(r===h.HOT_RANK&&!this.newHotRankExposed){var s=o.filter(function(e){return e.type===h.HOT_RANK})[0]||{},a=s.list&&s.list.map(function(e,t){var o={},r=4==e.type?"0":"1",i=4==e.type?"1":"0";return o.page_id="W_jdgwxcx_searchresult_views",o.floorid=t+1,o.skutype=r,o.jump_type=i,o.skuid=e.skuId,o.cid3=e.catName,o.clerk=e.wareName,o});(0,d.reportExposure)("W_jdgwxcx_searchresult_NewHotListExpo",{},{eparam:a,pageId:"W_jdgwxcx_searchresult_views"}),this.newHotRankExposed=!0}if(r===h.OFTEN_BUY&&!this.newOftenBuyExposed){var n=o.filter(function(e){return e.type===h.OFTEN_BUY})[0]||{},c=n.list&&n.list.map(function(e){var t=e.operType,o="1"==t?"1":"3"==t?"2":"4"==t?"3":"";return{ubb_feed_v2:{event_type:2,recom_info:e.recomInfo,ext_info:{sceneId:362}},touchstone_expids:n.touchStoneExPid,skuid:e.skuId,skutag_type:o}});(0,d.reportExposure)("W_jdgwxcx_searchresult_NewOftenBuyExpo",{},{eparam:c,pageId:"W_jdgwxcx_searchresult_views"}),this.newOftenBuyExposed=!0}}},getFloorFn:function(){var e=this;(0,r.getFloor)().then(function(t){if(t&&0==t.code){if(t.data&&t.data.floors&&Array.isArray(t.data.floors)&&t.data.floors.map(function(t){"searchDiscoveryStyle"==t.styleId?e.dealSearchFind(t,!e.hideRank):"newRecommendedListStyle"!=t.styleId||e.openSilverHair||e.dealNewRankData(t)}),!e.openSilverHair&&t.data&&t.data.middleHeadVo&&t.data.middleHeadVo.hotTags&&t.data.middleHeadVo.hotTags.length){var o=t.data.middleHeadVo;e.smartTopicList=o.hotTags,e.topicCid3=o.relatedCat||"",e.smartTopicList.length&&e.$emit("isMidTopicGray",o),setTimeout(function(){e._topicExposure()},200)}}}).catch(function(){})}},computed:{hideRank:function(){return!!this.isO2o},isO2oActive:function(){return!!this.isO2o&&(this.setNearByGoodStoreInfo(),!0)}},created:function(){var e=this;_=this;n.ENV.isXcx?this.createSelectorQuery().selectViewport().boundingClientRect(function(t){t&&(u=t.width,e.isLessI7ScreenHeight=t.height<603)}).exec():this.isLessI7ScreenHeight=window.screen.height<603,o.get("search_tags_hotpanel",!0).then(function(t){e.showHotWords=!!t}).catch(function(){e.showHotWords=!0})},detached:function(){}};new t.WqComponent(g,"smart-box");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/smart-box/index.js'});require("pages/search/components/smart-box/index.js");$gwx29_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_19 || [];
function gz$gwx29_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'keyword']])
Z([a,[3,'smart-list '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'smart-list-silverhair'],[1,'']]])
Z([[7],[3,'extList']])
Z([3,'iftp'])
Z([3,'onTapExtension'])
Z([3,'smart-item extend'])
Z([[6],[[7],[3,'item']],[3,'acq']])
Z([[6],[[7],[3,'item']],[3,'ftt']])
Z([[6],[[7],[3,'item']],[3,'ico']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'shq']])
Z([[6],[[7],[3,'item']],[3,'iftp']])
Z([[6],[[7],[3,'item']],[3,'pru']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iftp']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iftp']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iftp']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iftp']],[1,3]])
Z([[6],[[7],[3,'item']],[3,'prp']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'iftp']],[1,4]])
Z([[7],[3,'list']])
Z([3,''])
Z([3,'onTapSmartItem'])
Z([3,'smart-item'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([3,'i'])
Z([[6],[[7],[3,'item']],[3,'newkey']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'styles']],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'styles']],[3,'length']],[1,0]]])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'styles']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'styles']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_19=true;
var x=['./pages/search/components/smart-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_19_1()
var c9J=_v()
_(r,c9J)
if(_oz(z,0,e,s,gg)){c9J.wxVkey=1
var o0J=_n('view')
_rz(z,o0J,'class',1,e,s,gg)
var lAK=_v()
_(o0J,lAK)
var aBK=function(eDK,tCK,bEK,gg){
var xGK=_mz(z,'view',['bindtap',4,'class',1,'data-desc',2,'data-filter',3,'data-ico',4,'data-index',5,'data-key',6,'data-type',7,'data-url',8],[],eDK,tCK,gg)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,13,eDK,tCK,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(xGK,fIK)
if(_oz(z,14,eDK,tCK,gg)){fIK.wxVkey=1
}
var cJK=_v()
_(xGK,cJK)
if(_oz(z,15,eDK,tCK,gg)){cJK.wxVkey=1
}
var hKK=_v()
_(xGK,hKK)
if(_oz(z,16,eDK,tCK,gg)){hKK.wxVkey=1
var cMK=_v()
_(hKK,cMK)
if(_oz(z,17,eDK,tCK,gg)){cMK.wxVkey=1
}
cMK.wxXCkey=1
}
var oLK=_v()
_(xGK,oLK)
if(_oz(z,18,eDK,tCK,gg)){oLK.wxVkey=1
}
oHK.wxXCkey=1
fIK.wxXCkey=1
cJK.wxXCkey=1
hKK.wxXCkey=1
oLK.wxXCkey=1
_(bEK,xGK)
return bEK
}
lAK.wxXCkey=2
_2z(z,2,aBK,e,s,gg,lAK,'item','index','iftp')
var oNK=_v()
_(o0J,oNK)
var lOK=function(tQK,aPK,eRK,gg){
var oTK=_mz(z,'view',['bindtap',21,'class',1,'data-index',2,'data-key',3],[],tQK,aPK,gg)
var oVK=_v()
_(oTK,oVK)
var fWK=function(hYK,cXK,oZK,gg){
var o2K=_v()
_(oZK,o2K)
if(_oz(z,27,hYK,cXK,gg)){o2K.wxVkey=1
}
o2K.wxXCkey=1
return oZK
}
oVK.wxXCkey=2
_2z(z,26,fWK,tQK,aPK,gg,oVK,'i','index','')
var xUK=_v()
_(oTK,xUK)
if(_oz(z,28,tQK,aPK,gg)){xUK.wxVkey=1
}
xUK.wxXCkey=1
_(eRK,oTK)
return eRK
}
oNK.wxXCkey=2
_2z(z,19,lOK,e,s,gg,oNK,'item','index','')
_(c9J,o0J)
}
c9J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/smart-list/index.wxml'] = [$gwx29_XC_19, './pages/search/components/smart-list/index.wxml'];else __wxAppCode__['pages/search/components/smart-list/index.wxml'] = $gwx29_XC_19( './pages/search/components/smart-list/index.wxml' );
	;__wxRoute = "pages/search/components/smart-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/smart-list/index.js";define("pages/search/components/smart-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../common/js/base.js"),s=require("../../common/js/utils.js"),i=require("../../model/smartbox.js"),r=require("../../constants/sf.js"),o=require("../../list/managers/report.manager"),a=require("../../constants/ptag"),p={0:"https://img11.360buyimg.com/jdphoto/s26x26_jfs/t17389/38/1940671204/537/61e976a3/5adf177bN002f4a19.png",1:"https://img11.360buyimg.com/jdphoto/s26x26_jfs/t18544/250/1969390356/990/e085a486/5adf177bN1a2470ae.png",2:"https://img11.360buyimg.com/jdphoto/s26x26_jfs/t17209/184/1970445468/900/71ce7bab/5adf177bNee92495b.png",3:"https://img11.360buyimg.com/jdphoto/s26x26_jfs/t17209/184/1970445468/900/71ce7bab/5adf177bNee92495b.png",4:"https://img11.360buyimg.com/jdphoto/s26x26_jfs/t17209/184/1970445468/900/71ce7bab/5adf177bNee92495b.png"},n={props:{scene:{type:String,value:""},keyword:{type:String,value:""},isActive:{type:Boolean,value:!1},openSilverHair:{type:Boolean,value:!1}},data:{list:[],extList:[]},watch:{keyword:{handler:function(e){e?this._getSmartList(e):(this.list=[],this.extList=[])},immediate:!0},isActive:function(e){e||(this._pvid="")}},methods:{onTapExtension:function(e){var s=e.currentTarget.dataset,a=s.key,p=s.type,n=s.ico,_=s.desc,d=s.url,c=s.filter,h=s.index;"0"==p?((0,i.setHistoryWords)(a,p),(0,t.xgoto)({h5:{url:"//so.m.jd.com/shop/index.html",params:{key:encodeURIComponent(a),as:0,sf:r.SF_SEARCH_SHOP,_m2wq_searchfrom:301}}}),(0,o.reportClick)("W_jdgwxcx_searchresult_SmartboxAssociativeShop",{},{eparam:{SubPage:"Smartbox",positionid:h+1,keyWord:a},pageId:"W_jdgwxcx_searchresult"}),(0,o.reportClick)("CLICK_SMARTBOX_LIST_SHOP",{ss_key:this.keyword,drop_ver:this._version,pvid:this._pvid},{eparam:a+"_shop_"+h})):"1"==p?((0,i.setHistoryWords)(a,p),this.$emit("search",{key:a,filter:{filt_type:"product_ext,b11v1;"},as:0,sf:r.SF_GLOBAL}),(0,o.reportClick)("CLICK_SMARTBOX_LIST_GLOBAL",{ss_key:this.keyword,drop_ver:this._version,pvid:this._pvid},{eparam:a+"_global_"+h})):"2"==p?((0,i.setHistoryWords)(a,p,n,_),this.$emit("search",{key:a,filter:{filt_type:"ico,L"+n+"M"+n+";"},as:0,sf:r.SF_ACTIVITY}),(0,o.reportClick)("CLICK_SMARTBOX_LIST_ACT",{ss_key:this.keyword,drop_ver:this._version,pvid:this._pvid},{eparam:a+"_"+n+"_"+h})):"3"==p?((0,t.xgoto)({h5:{url:d,params:{key:encodeURIComponent(a),sourcefrom:"xiala",as:0,sf:r.SF_SEARCH_ACTURL}}}),(0,o.reportClick)("CLICK_SMARTBOX_LIST_URL",{ss_key:this.keyword,drop_ver:this._version,pvid:this._pvid},{eparam:a+"_url_"+h})):"4"==p&&(this.$emit("search",{key:a,filter:{filt_type:"&art=1"==c?"productext2,b5v1;":""},as:0,sf:r.SF_SEARCH_ART}),(0,o.reportClick)("CLICK_SMARTBOX_LIST_ART",{ss_key:this.keyword,drop_ver:this._version,pvid:this._pvid},{eparam:a+"_art_"+h}))},onTapSmartItem:function(e){var t=e.currentTarget.dataset,s=t.key,p=t.index;(0,i.setHistoryWords)(s),this.$emit("search",{key:s,as:0,sf:r.SF_LIST_TEXT,version:this._version,pvid:this._pvid,enkwd:this.keyword,ptag:a.CLICK_ITEM_KEY}),(0,o.reportClick)("CLICK_SMARTBOX_LIST",{ss_key:this.keyword,drop_wd:s,drop_rank:p+1,drop_ver:this._version,pvid:this._pvid},{eparam:s+"_"+p}),(0,o.reportClick)("W_jdgwxcx_searchresult_SmartboxAssociativeWord",{},{eparam:{AssociativeWord:s,SubPage:"Smartbox",keyWord:this.keyword,positionid:p+1},pageId:"W_jdgwxcx_searchresult"})},onTapSmartTag:function(e){var t=e.currentTarget.dataset,s=t.key,p=t.itemIndex,n=t.itemName,_=t.tagIndex,d=t.tagName;(0,i.setHistoryWords)(s),this.$emit("search",{key:s,as:0,sf:r.SF_LIST_TAG,version:this._version,pvid:this._pvid,enkwd:this.keyword,ptag:a.CLICK_ITEM_TAG}),(0,o.reportClick)("CLICK_SMARTBOX_LIST_TAG",{ss_key:this.keyword,drop_wd:s,drop_rank:p+1,drop_ver:this._version,pvid:this._pvid},{eparam:n+"_"+d+"_"+p+"_"+_}),(0,o.reportClick)("W_jdgwxcx_searchresult_SmartboxOptimizingWord",{},{eparam:{SubPage:"Smartbox",positionid:_+1,keyWord:this.keyword,AssociativeWord:n,tagWord:d},pageId:"W_jdgwxcx_searchresult"})},onQuickInput:function(e){var t=e.currentTarget.dataset,s=t.key,i=t.index;this.$emit("keyword-change",{value:s}),(0,o.reportClick)("CLICK_SMARTBOX_LIST_QUICK",{ss_key:this.keyword,drop_wd:s,drop_rank:i+1,drop_ver:this._version,pvid:this._pvid},{eparam:s+"_"+i})},_getSmartList:function(e){var t=this,s=new RegExp("("+this.keyword.trim().replace(/([+*.?|^(){}[\]/\\])/g,"\\$1")+")","g");(0,i.getSmartList)(e,this._pvid).then(function(e){if(!t.keyword.trim())return t.list=[],void(t.extList=[]);if(Array.isArray(e)&&e.length){var i=[],r=[];e.forEach(function(e){if(e.version)t._version!=e.version&&(t._version=e.version,t.$emit("version-change",{version:e.version}));else if(e.pvid)t._pvid!=e.pvid&&(t._pvid=e.pvid,t.$emit("pvid-change",{pvid:e.pvid}));else if(e.wqif){if(1==t.scene)return;i=e.wqif.map(function(e){if(e.icon=p[e.iftp]||"",2==e.iftp)e.ico=e.acu.replace(/^&icon=/,"");else if(3==e.iftp){var t=e.prt.split("&");e.preText=t[0]||"",e.sufText=t[1]||"",e.preText||(e=null)}else 4==e.iftp&&(e.icon=e.icu||e.icon);return e.icon||(e=null),e}).filter(function(e){return e}).sort(function(e,t){return e.sho-t.sho})}else if(e.key)if(1==t.scene&&(e.tag=[]),e&&e.styles&&0!==e.styles.length){var o=[],a=[],n=[],_=[],d=[];e&&e.styles&&e.styles.forEach(function(e){d.push([parseInt(e.pos),parseInt(e.pos)+parseInt(e.len)-1])}),e.key.split("").forEach(function(e,t){d.forEach(function(e,s){t>=e[0]&&t<=e[1]?a.push(s):a.push("")}),n.push(a),a=[]}),n.forEach(function(e,t){var s="";e.forEach(function(e,t,i){s=s||e},0),_.push(s||e[0])}),_.forEach(function(t,s){isNaN(parseInt(t))?o.push({key:e.key[s],size:"",color:"",style:""}):o.push({key:e.key[s],size:e.styles[t].size,color:e.styles[t].color,style:e.styles[t].style})}),e.newkey=o,e.key&&r.push(e),console.log("fhuowforw1",e)}else{e.text="";var c=(e.key||"").replace(s,function(t){return e.text=t||"","|==|"}).split("|==|");e.preText=c[0]||"",e.sufText=c[1]||"",e.key&&r.push(e)}}),t.list=r,t.extList=i}})}},created:function(){this._getSmartList=(0,s.debounce)(this._getSmartList,100)}};new e.WqComponent(n,"smart-list");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/smart-list/index.js'});require("pages/search/components/smart-list/index.js");$gwx29_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_20 || [];
function gz$gwx29_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_20=true;
var x=['./pages/search/components/smart-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/smart-topic/index.wxml'] = [$gwx29_XC_20, './pages/search/components/smart-topic/index.wxml'];else __wxAppCode__['pages/search/components/smart-topic/index.wxml'] = $gwx29_XC_20( './pages/search/components/smart-topic/index.wxml' );
	;__wxRoute = "pages/search/components/smart-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/smart-topic/index.js";define("pages/search/components/smart-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../constants/sf.js"),a=require("../../list/managers/report.manager"),r={props:{keyword:{type:String,value:""},navHeight:{type:Number,value:0},smartTopicList:{type:Array,value:[]},topicCid3:{type:String,value:""}},data:{defaultIcon:"//img12.360buyimg.com/img/s34x34_jfs/t1/88186/29/34462/2867/63a94892F9950626c/e1993dc6686febc5.png",goodIcon:"//img12.360buyimg.com/img/s22x24_jfs/t1/66549/23/24772/1256/63a94892Edc104827/a6fdc445f18c0680.png"},computed:{},watch:{},methods:{onSmartTopic:function(e){var r=e.currentTarget.dataset,i=r.searchkey,c=r.index,o=r.tagid,s={page_type:"Smartbox",keyWord:r.tagtext,positionid:c+1};this.$emit("search",{key:i,as:0,sf:t.SF_SEARCH_TOPIC,ptag:"",topicCid3:this.topicCid3,topicTagId:o,entrance:"1101"}),(0,a.reportClick)("W_jdgwxcx_searchresult_Topic",{},{eparam:s,pageId:"W_jdgwxcx_searchresult"})}},created:function(){}};new e.WqComponent(r,"smart-topic");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/smart-topic/index.js'});require("pages/search/components/smart-topic/index.js");$gwx29_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_21 || [];
function gz$gwx29_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSkip'])
Z([a,[3,'supermarket-bubble '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'supermarket-bubble-silverhair'],[1,'']]])
Z([[6],[[7],[3,'conponInfo']],[3,'displayText']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_21=true;
var x=['./pages/search/components/supermarket-bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_21_1()
var t5K=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var e6K=_v()
_(t5K,e6K)
if(_oz(z,2,e,s,gg)){e6K.wxVkey=1
}
e6K.wxXCkey=1
_(r,t5K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/supermarket-bubble/index.wxml'] = [$gwx29_XC_21, './pages/search/components/supermarket-bubble/index.wxml'];else __wxAppCode__['pages/search/components/supermarket-bubble/index.wxml'] = $gwx29_XC_21( './pages/search/components/supermarket-bubble/index.wxml' );
	;__wxRoute = "pages/search/components/supermarket-bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/supermarket-bubble/index.js";define("pages/search/components/supermarket-bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../list/managers/report.manager.js"),o=require("../../common/js/base"),t={props:{conponInfo:{type:Object,default:{}},openSilverHair:{type:Boolean,value:!1}},methods:{onClose:function(){this.$emit("close-supermarket",!0)},onSkip:function(){var e=this.conponInfo;e.url&&((0,r.reportClick)("W_jdgwxcx_searchresult_ThreeOrdFloorClick",{},{eparam:e.recomInfo,pageId:"W_jdgwxcx_searchresult_views"}),(0,o.xgoto)({xcx:{url:e.url},h5:e.url}))}},mounted:function(){var e=this,o=this.conponInfo;o&&Object.values(o).length&&(0,r.reportExposure)("W_jdgwxcx_searchresult_ThreeOrdFloorExpo",{},{eparam:o.recomInfo,pageId:"W_jdgwxcx_searchresult_views"}),setTimeout(function(){e.$emit("close-supermarket",!0)},5e3)},created:function(){}};new e.WqComponent(t,"supermarket-bubble");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/supermarket-bubble/index.js'});require("pages/search/components/supermarket-bubble/index.js");$gwx29_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_22 || [];
function gz$gwx29_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shop']],[[6],[[7],[3,'shop']],[3,'shop_name']]])
Z([a,[3,'top-adshop '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'top-adshop-silverhair'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,1]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,2]]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,5]]])
Z([3,'onToShop'])
Z([3,'shop-main'])
Z([[6],[[7],[3,'shop']],[3,'logo_url']])
Z([[2,'!'],[[7],[3,'openSilverHair']]])
Z([3,'tag'])
Z([[6],[[7],[3,'shop']],[3,'tags']])
Z([3,'name'])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'text']])
Z([[2,'=='],[[6],[[7],[3,'tag']],[3,'type']],[1,'image']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,1]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,2]]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,1]],[[6],[[7],[3,'shop']],[3,'child_link']]],[[2,'=='],[[6],[[6],[[7],[3,'shop']],[3,'child_link']],[3,'length']],[1,4]]])
Z([[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,5]])
Z([a,[3,'immersive '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,7]],[1,'with-carousel'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,8]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,10]]],[1,'with-banner'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,9]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,10]]],[1,'with-coupon'],[1,'']]])
Z([[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,7]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,8]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,10]]])
Z([3,'content'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,6]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,9]]])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,9]],[[2,'=='],[[6],[[7],[3,'shop']],[3,'style_type']],[1,10]]],[[6],[[7],[3,'shop']],[3,'coupon_info']]])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_22=true;
var x=['./pages/search/components/top-adshop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_22_1()
var o8K=_v()
_(r,o8K)
if(_oz(z,0,e,s,gg)){o8K.wxVkey=1
var x9K=_n('view')
_rz(z,x9K,'class',1,e,s,gg)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,2,e,s,gg)){o0K.wxVkey=1
var hCL=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,5,e,s,gg)){oDL.wxVkey=1
}
var cEL=_v()
_(hCL,cEL)
if(_oz(z,6,e,s,gg)){cEL.wxVkey=1
var oFL=_v()
_(cEL,oFL)
var lGL=function(tIL,aHL,eJL,gg){
var oLL=_v()
_(eJL,oLL)
if(_oz(z,10,tIL,aHL,gg)){oLL.wxVkey=1
}
var xML=_v()
_(eJL,xML)
if(_oz(z,11,tIL,aHL,gg)){xML.wxVkey=1
}
oLL.wxXCkey=1
xML.wxXCkey=1
return eJL
}
oFL.wxXCkey=2
_2z(z,8,lGL,e,s,gg,oFL,'tag','index','name')
}
oDL.wxXCkey=1
cEL.wxXCkey=1
_(o0K,hCL)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,12,e,s,gg)){fAL.wxVkey=1
var oNL=_v()
_(fAL,oNL)
if(_oz(z,13,e,s,gg)){oNL.wxVkey=1
}
oNL.wxXCkey=1
}
var cBL=_v()
_(o0K,cBL)
if(_oz(z,14,e,s,gg)){cBL.wxVkey=1
}
fAL.wxXCkey=1
cBL.wxXCkey=1
}
else{o0K.wxVkey=2
var fOL=_n('view')
_rz(z,fOL,'class',15,e,s,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,16,e,s,gg)){cPL.wxVkey=1
}
var hQL=_v()
_(fOL,hQL)
if(_oz(z,17,e,s,gg)){hQL.wxVkey=1
}
var oRL=_n('view')
_rz(z,oRL,'class',18,e,s,gg)
var cSL=_v()
_(oRL,cSL)
if(_oz(z,19,e,s,gg)){cSL.wxVkey=1
}
var oTL=_v()
_(oRL,oTL)
if(_oz(z,20,e,s,gg)){oTL.wxVkey=1
}
var lUL=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,23,e,s,gg)){aVL.wxVkey=1
}
var tWL=_v()
_(lUL,tWL)
var eXL=function(oZL,bYL,x1L,gg){
var f3L=_v()
_(x1L,f3L)
if(_oz(z,27,oZL,bYL,gg)){f3L.wxVkey=1
}
var c4L=_v()
_(x1L,c4L)
if(_oz(z,28,oZL,bYL,gg)){c4L.wxVkey=1
}
f3L.wxXCkey=1
c4L.wxXCkey=1
return x1L
}
tWL.wxXCkey=2
_2z(z,25,eXL,e,s,gg,tWL,'tag','index','name')
aVL.wxXCkey=1
_(oRL,lUL)
cSL.wxXCkey=1
oTL.wxXCkey=1
_(fOL,oRL)
cPL.wxXCkey=1
hQL.wxXCkey=1
_(o0K,fOL)
}
o0K.wxXCkey=1
_(o8K,x9K)
}
o8K.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-adshop/index.wxml'] = [$gwx29_XC_22, './pages/search/components/top-adshop/index.wxml'];else __wxAppCode__['pages/search/components/top-adshop/index.wxml'] = $gwx29_XC_22( './pages/search/components/top-adshop/index.wxml' );
	;__wxRoute = "pages/search/components/top-adshop/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/top-adshop/index.js";define("pages/search/components/top-adshop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),o=require("../../common/js/base.js"),t=require("../../list/managers/report.manager"),r={props:{shop:{type:Object,value:null},openSilverHair:{type:Boolean,value:!1}},data:{current:0,autoplay:!0},watch:{shop:function(e){e&&(this.current=0)}},methods:{_gotoShop:function(){var e=this.shop,t=e.vender_id,r=e.shop_name,i=e.link_url,n=e.toShopLink;(t||i||n)&&(0,o.xgoto)({xcx:n||i||{url:"/pages/shopx/pages/index/index",params:{venderId:t,shopName:r||""}},h5:i||{url:"//shop.m.jd.com/shop/home",params:{venderid:t}}})},onToShop:function(){var e="";switch(parseInt(this.shop.style_type)){case 1:e="CLICK_TOP_AD_SHOP_JINGXUAN_LINK";break;case 2:e="CLICK_TOP_AD_SHOP_JINGXUAN_IMAGE"}(0,t.reportClick)(e,{},{eparam:this.shop.vender_id}),(0,t.reportPinLikeClick)({ad_type:20,ext:{extension_id:this.shop.extension_id_json}}),(0,t.reportAd)(this.shop.click_url,{},{bizId:759,opId:37,draOpId:9}),(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListTopShopLink",{},this.dealReportParams()),this._gotoShop()},dealReportParams:function(){var e=parseInt(this.shop.style_type),o=this.shop,t=o.shop_id,r=o.shop_name,i=o.tags,n=o.extension_id_json,s=n?JSON.parse(n):{};return{eparam:{SubPage:"ProductList",shop_type:i.some(function(e){return"自营"==e.name})?0:1,type:1==e||2==e?1:0,keyWord:this.$root.keyword,shopid:t,shop_name:r,sid:s.uniqid&&JSON.parse(s.uniqid).sid||""},ext:{extension_id:n},pageId:"W_jdgwxcx_searchresult"}},onToLink:function(e){var r=e.currentTarget.dataset,i=r.linkUrl,n=r.clickUrl,s=r.index,a=r.text;(0,t.reportClick)("CLICK_TOP_AD_SHOP_JINGXUAN_LINK_BTN",{},{eparam:this.shop.vender_id+"_"+a+"_"+(s+1)+"_"+i}),(0,t.reportPinLikeClick)({ad_type:20,ext:{extension_id:this.shop.extension_id_json}}),(0,t.reportAd)(n,{},{bizId:759,opId:37,draOpId:9}),(0,o.xgoto)({h5:i})},onSwipe:function(e){var o=e.detail.current;this.current=o},onTabChange:function(e){var o=this;this.autoplay=!1;var t=e.currentTarget.dataset.index;this.current=t,this.$nextTick(function(){o.autoplay=!0})},onDrawCoupon:function(){var e=this.shop.coupon_info;2!=e.couponState&&(1!=e.couponState?this.$emit("draw-coupon"):this._gotoShop())}}};new e.WqComponent(r,"top-adshop");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/top-adshop/index.js'});require("pages/search/components/top-adshop/index.js");$gwx29_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_23 || [];
function gz$gwx29_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'banner']],[[6],[[7],[3,'banner']],[3,'image']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_23=true;
var x=['./pages/search/components/top-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_23_1()
var o6L=_v()
_(r,o6L)
if(_oz(z,0,e,s,gg)){o6L.wxVkey=1
}
o6L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-banner/index.wxml'] = [$gwx29_XC_23, './pages/search/components/top-banner/index.wxml'];else __wxAppCode__['pages/search/components/top-banner/index.wxml'] = $gwx29_XC_23( './pages/search/components/top-banner/index.wxml' );
	;__wxRoute = "pages/search/components/top-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/top-banner/index.js";define("pages/search/components/top-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),n=require("../../common/js/base"),o={props:{banner:{type:Object,value:null}},methods:{onTap:function(){this.banner.url&&(0,n.xgoto)({h5:this.banner.url})}}};new e.WqComponent(o,"top-banner");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/top-banner/index.js'});require("pages/search/components/top-banner/index.js");$gwx29_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_24 || [];
function gz$gwx29_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'category']],[[6],[[7],[3,'category']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_24=true;
var x=['./pages/search/components/top-category-new/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_24_1()
var o8L=_v()
_(r,o8L)
if(_oz(z,0,e,s,gg)){o8L.wxVkey=1
}
o8L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-category-new/index.wxml'] = [$gwx29_XC_24, './pages/search/components/top-category-new/index.wxml'];else __wxAppCode__['pages/search/components/top-category-new/index.wxml'] = $gwx29_XC_24( './pages/search/components/top-category-new/index.wxml' );
	;__wxRoute = "pages/search/components/top-category-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/top-category-new/index.js";define("pages/search/components/top-category-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../list/managers/report.manager"),r=require("../../common/js/base.js"),a={props:{category:{type:Array,value:[]},keyword:{type:String,value:""}},data:{current:0,scrollLeft:0},created:function(){var e=this;r.event.on("top-categroy-rendered",function(){e.reportTopCategoryExposure()})},methods:{reportTopCategoryExposure:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(this.category&&this.category.length&&this.category[r]&&this.category[r].GroupName&&this.category[r].PicTagItems&&this.category[r].PicTagItems.length){var a=[];this.category[r].PicTagItems.map(function(t,o){var i={SubPage:"ProductList",third_product_category:"",third_category_name:"",positionid:"",keyWord:e.keyword,Category_tab_name:e.category[r].GroupName},c=(t.tagvalue||"").match(/([^,]+),L(\d+)M(\d+)/);c&&c[2]&&(i.third_product_category=c[2],i.third_category_name=t.tagname,i.positionid=o+1,a.push(i))}),a.length>0&&(0,t.reportExposure)("W_jdgwxcx_searchresult_ProductListCategoryexpo",{},{eparam:a,pageId:"W_jdgwxcx_searchresult"})}},onTabTap:function(e){var t=this,r=e.currentTarget.dataset.index;this.current=r,this.scrollLeft=Math.random(),this.$nextTick(function(){t.reportTopCategoryExposure(r)})},onTap:function(e){var r=e.currentTarget.dataset.index,a=this.category[this.current]||{},o=a.PicTagItems&&a.PicTagItems[r]||{},i=this.keyword||"",c=o.mode,s=(o.tagvalue||"").match(/([^,]+),L(\d+)M(\d+)/);if(s&&s[1]&&s[2]){if(1==c)this.$emit("top-search",{cmd:"refresh",key:o.requery});else{var n=-1!=["cid1","cid2","catid"].indexOf(s[1])?"category":"virtual";this.$emit("top-filter",{cmd:"edit",type:n,key:s[1],value:s[2],name:o.tagname,tagname:o.tagname}),this.$emit("top-filter",{cmd:"confirm"})}var g={three_category:s[2],keyWord:i,SubPage:"ProductList",positionid:r+1,Category_tab_name:a.GroupName};(0,t.reportClick)("W_jdgwxcx_searchresult_ProductListCategory",{},{eparam:g,pageId:"W_jdgwxcx_searchresult"})}}}};new e.WqComponent(a,"top-category-new");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/top-category-new/index.js'});require("pages/search/components/top-category-new/index.js");$gwx29_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_25 || [];
function gz$gwx29_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'portal']],[[6],[[7],[3,'portal']],[3,'name']]],[[6],[[7],[3,'portal']],[3,'toUrl']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_25=true;
var x=['./pages/search/components/top-portal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_25_1()
var a0L=_v()
_(r,a0L)
if(_oz(z,0,e,s,gg)){a0L.wxVkey=1
}
a0L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-portal/index.wxml'] = [$gwx29_XC_25, './pages/search/components/top-portal/index.wxml'];else __wxAppCode__['pages/search/components/top-portal/index.wxml'] = $gwx29_XC_25( './pages/search/components/top-portal/index.wxml' );
	;__wxRoute = "pages/search/components/top-portal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/top-portal/index.js";define("pages/search/components/top-portal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../list/managers/report.manager"),o=require("../../common/js/base.js"),t={props:{portal:{type:Object,value:{}},openSilverHair:{type:Boolean,value:!1}},methods:{onTap:function(){var e=(this.portal||{}).toUrl;if(e){var t=/^(https?:)?\/\/jd-health\.wxapp\//;if(t.test(e)){var a=decodeURIComponent(e.replace(t,""));(0,o.toMiniProgram)({appId:"wx862d8e26109609cb",path:a})}else(0,o.xgoto)({h5:e});(0,r.reportClick)("CLICK_TOP_PORTAL",{},{eparam:e})}}}};new e.WqComponent(t,"top-portal");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/top-portal/index.js'});require("pages/search/components/top-portal/index.js");$gwx29_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_26 || [];
function gz$gwx29_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shops']],[[6],[[7],[3,'shops']],[3,'length']]])
Z([3,'onTap'])
Z([a,[3,'top-shop '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'top-shop-silverhair'],[1,'']]])
Z([[7],[3,'shops']])
Z([3,''])
Z([[2,'=='],[[6],[[7],[3,'shops']],[3,'length']],[1,1]])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'shop'])
Z([[7],[3,'item']])
Z(z[7])
Z([3,'./shop.tpl.wxml'])
Z([[2,'>'],[[6],[[7],[3,'shops']],[3,'length']],[1,1]])
Z([1,true])
Z([3,'onChange'])
Z(z[12])
Z([[7],[3,'current']])
Z([1,8000])
Z([3,'height: 140px;'])
Z(z[3])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[7])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_26=true;
var x=['./pages/search/components/top-shop/index.wxml','./shop.tpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_26_1()
var eBM=_v()
_(r,eBM)
if(_oz(z,0,e,s,gg)){eBM.wxVkey=1
var bCM=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oDM=e_[x[0]].i
_ai(oDM,x[1],e_,x[0],3,6)
var fGM=_v()
_(bCM,fGM)
var cHM=function(oJM,hIM,cKM,gg){
var lMM=_v()
_(cKM,lMM)
if(_oz(z,5,oJM,hIM,gg)){lMM.wxVkey=1
var aNM=_v()
_(lMM,aNM)
var tOM=_oz(z,7,oJM,hIM,gg)
var ePM=_gd(x[0],tOM,e_,d_)
if(ePM){
var bQM=_1z(z,6,oJM,hIM,gg) || {}
var cur_globalf=gg.f
aNM.wxXCkey=3
ePM(bQM,bQM,aNM,gg)
gg.f=cur_globalf
}
else _w(tOM,x[0],6,22)
}
lMM.wxXCkey=1
return cKM
}
fGM.wxXCkey=2
_2z(z,3,cHM,e,s,gg,fGM,'item','index','')
var xEM=_v()
_(bCM,xEM)
if(_oz(z,11,e,s,gg)){xEM.wxVkey=1
var oRM=_mz(z,'swiper',['autoplay',12,'bindchange',1,'circular',2,'current',3,'interval',4,'style',5],[],e,s,gg)
var xSM=_v()
_(oRM,xSM)
var oTM=function(cVM,fUM,hWM,gg){
var cYM=_v()
_(hWM,cYM)
var oZM=_oz(z,21,cVM,fUM,gg)
var l1M=_gd(x[0],oZM,e_,d_)
if(l1M){
var a2M=_1z(z,20,cVM,fUM,gg) || {}
var cur_globalf=gg.f
cYM.wxXCkey=3
l1M(a2M,a2M,cYM,gg)
gg.f=cur_globalf
}
else _w(oZM,x[0],12,30)
return hWM
}
xSM.wxXCkey=2
_2z(z,18,oTM,e,s,gg,xSM,'item','index','')
_(xEM,oRM)
}
var oFM=_v()
_(bCM,oFM)
if(_oz(z,25,e,s,gg)){oFM.wxVkey=1
}
xEM.wxXCkey=1
oFM.wxXCkey=1
oDM.pop()
_(eBM,bCM)
}
eBM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-shop/index.wxml'] = [$gwx29_XC_26, './pages/search/components/top-shop/index.wxml'];else __wxAppCode__['pages/search/components/top-shop/index.wxml'] = $gwx29_XC_26( './pages/search/components/top-shop/index.wxml' );
	;__wxRoute = "pages/search/components/top-shop/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/top-shop/index.js";define("pages/search/components/top-shop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../common/js/utils.js"),n=require("../../list/managers/report.manager"),t={props:{shops:{type:Array,value:[]},openSilverHair:{type:Boolean,value:!1}},data:{current:0},watch:{shops:function(){this.current=0}},methods:{onChange:function(e){var r=e.detail,t=r.current,o=r.source;if(this.current=t,"touch"==o){var s=this.shops[this.current]||{};(0,n.reportClick)("CLICK_TOP_SHOP_SLIP",{},{eparam:s.venderId+"_"+(this.current+1)})}},onTap:function(){var e=this.shops[this.current]||{};r.ENV.isXcx?this.$goto("/pages/shopx/pages/index/index",{venderId:e.venderId,shopName:e.name}):this.$xgoto(["//shop.m.jd.com/shop/home"],{venderid:e.venderId}),(0,n.reportClick)("CLICK_TOP_SHOP",{venderid:e.venderId,venderind:this.current+1},{eparam:e.venderId+"_"+(this.current+1)})}}};new e.WqComponent(t,"top-shop");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/top-shop/index.js'});require("pages/search/components/top-shop/index.js");$gwx29_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_27 || [];
function gz$gwx29_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'writer']],[[6],[[7],[3,'writer']],[3,'id']]],[[6],[[7],[3,'writer']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_27=true;
var x=['./pages/search/components/top-writer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_27_1()
var e4M=_v()
_(r,e4M)
if(_oz(z,0,e,s,gg)){e4M.wxVkey=1
}
e4M.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-writer/index.wxml'] = [$gwx29_XC_27, './pages/search/components/top-writer/index.wxml'];else __wxAppCode__['pages/search/components/top-writer/index.wxml'] = $gwx29_XC_27( './pages/search/components/top-writer/index.wxml' );
	;__wxRoute = "pages/search/components/top-writer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/top-writer/index.js";define("pages/search/components/top-writer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../list/managers/report.manager"),o={props:{writer:{type:Object,value:{}},openSilverHair:{type:Boolean,value:!1}},methods:{onTap:function(){var e=this.writer,o=e.id,i=e.yfb,t=e.origin,n=e.name;this.$xgoto(["//wqs.jd.com/wxsq_project/search/books/author/index.html"],{id:o,env:i||0,origin:t}),(0,r.reportClick)("CLICK_TOP_WRITER",{},{eparam:""+n})}}};new e.WqComponent(o,"top-writer");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/top-writer/index.js'});require("pages/search/components/top-writer/index.js");$gwx29_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_28 || [];
function gz$gwx29_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'giftLayer']],[[7],[3,'popupInitParams']]])
Z([[7],[3,'popupInitParams']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_28=true;
var x=['./pages/search/components_old/beauty-gift/index.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_28_1()
var o6M=e_[x[0]].i
var x7M=_v()
_(r,x7M)
if(_oz(z,0,e,s,gg)){x7M.wxVkey=1
var o8M=_n('beautyGifts-popup')
_rz(z,o8M,'props',1,e,s,gg)
_(x7M,o8M)
}
_ai(o6M,x[1],e_,x[0],4,2)
var f9M=_v()
_(r,f9M)
var c0M=_oz(z,3,e,s,gg)
var hAN=_gd(x[0],c0M,e_,d_)
if(hAN){
var oBN=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
f9M.wxXCkey=3
hAN(oBN,oBN,f9M,gg)
gg.f=cur_globalf
}
else _w(c0M,x[0],5,14)
x7M.wxXCkey=1
x7M.wxXCkey=3
o6M.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/beauty-gift/index.wxml'] = [$gwx29_XC_28, './pages/search/components_old/beauty-gift/index.wxml'];else __wxAppCode__['pages/search/components_old/beauty-gift/index.wxml'] = $gwx29_XC_28( './pages/search/components_old/beauty-gift/index.wxml' );
	;__wxRoute = "pages/search/components_old/beauty-gift/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/beauty-gift/index.js";define("pages/search/components_old/beauty-gift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t},a=require("../../../../common/wqvue/indexv1.2"),n=t(require("../../models_old/search_sales.js")),o=t(require("../../../../common/toast/toast.js")),r={data:{popupInitParams:null,giftLayer:!1},props:{beautyGiftInfo:{type:Object,value:{}},prevParams:{type:Object,value:{source:""}},onClose:{type:Function,value:function(){}}},watch:{beautyGiftInfo:{handler:function(t){var a=this;console.log("~~~~~~~beautyGiftInfo~~~~~~~",t),t&&t.isOpened&&this.setData({giftLayer:!0,popupInitParams:e({},t,{popupCallback:function(t){a.giftLayerClose(t)}})})}}},methods:{giftLayerClose:function(t){if(console.log("~~~~~~~giftLayerClose~~~~~~~",t),t){var a=t.type,r=t.theGifts,i=t.promotionId;if("opened"!==a){var s=function(t){return o.show({icon:o.ICON.WARNING,content:t.toString()})},p=function(t){getApp().event.emit("updataSalesSubTotalView",t)},l="cartAdd"===a?13:"cartRemove"===a?16:0,c=[];r&&r.length>0&&r.forEach(function(t){var e=(t||{}).Id,a=void 0===e?"":e;c.push([a,0,1,a,l,i,0].join(","))});var u=this.data.prevParams||{},f=u.sip,h=u.minNeedMoney,d=u.promotionTag;if("cartAdd"===a&&c.length>0&&n.addGiftToCart(i,c.join("$"),f,h,d,"1").then(p).catch(s),"cartRemove"===a&&c.length>0){var v=1===r.length&&"1"===f?"1":"";n.rmGiftToCart(i,c.join("$"),f||"",v,h,d,"1").then(p).catch(s)}getApp().event.emit("shieldPageContainerScrolling",!1),this.setData({giftLayer:!1,popupInitParams:e({},this.popupInitParams,{isOpened:!1})})}else getApp().event.emit("shieldPageContainerScrolling",!0)}}}};new a.WqComponent(r,"beauty-gift");
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/beauty-gift/index.js'});require("pages/search/components_old/beauty-gift/index.js");$gwx29_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_29 || [];
function gz$gwx29_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'subButtonShow']])
Z([[7],[3,'giftInfo']])
Z([[7],[3,'prevParams']])
Z([[7],[3,'cartTotal']])
Z(z[2])
Z([[7],[3,'unfold']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_29=true;
var x=['./pages/search/components_old/cart-subtotal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_29_1()
var oDN=_v()
_(r,oDN)
if(_oz(z,0,e,s,gg)){oDN.wxVkey=1
}
var lEN=_mz(z,'beauty-gift',['beautyGiftInfo',1,'prevParams',1],[],e,s,gg)
_(r,lEN)
var aFN=_mz(z,'gift-panel',['cartTotal',3,'prevParams',1,'unfold',2],[],e,s,gg)
_(r,aFN)
oDN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/cart-subtotal/index.wxml'] = [$gwx29_XC_29, './pages/search/components_old/cart-subtotal/index.wxml'];else __wxAppCode__['pages/search/components_old/cart-subtotal/index.wxml'] = $gwx29_XC_29( './pages/search/components_old/cart-subtotal/index.wxml' );
	;__wxRoute = "pages/search/components_old/cart-subtotal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/cart-subtotal/index.js";define("pages/search/components_old/cart-subtotal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=require("../../list/managers/report.manager.js"),a=require("../../constants/constant.js"),r=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../../../common/user_info.js"));new t.JDComponent({properties:{cartTotal:{type:Object,value:{factPrice:"0.00",totalPrice:"0.00",promoTitle:"",manGiftSkus:[],mzsuit:{}},observer:"observerCartTotalChange"},type:{type:Number,value:-1,observer:"observerTypeChange"},prevParams:{type:Object,value:{source:""}},isHiddenSubtotal:{type:Boolean,value:!0}},data:{unfold:!1,subButtonText:"去换购",subButtonShow:!1,giftInfo:{popupInitParams:{},isOpened:!1},firstShow:!0},ready:function(){this.setSubButtonStatus(this.data.prevParams.promoType)},methods:{observerCartTotalChange:function(t,e){var a=[];0!=Object.keys(t).length&&(a=t.mzsuit.manGiftSkus.filter(function(t){return 2==t.giftSelectState})),this.setData({cartTotal:t,_selectedSku:a}),this.setSubButtonStatus(this.data.type);var r=this.data.prevParams,s=r.showPopUp,i=void 0===s?"false":s,o=r.promotionTag;if(this.data.firstShow&&"true"===i&&"2"===o){var n=this.dealGiftLayerParmas();n&&this.setData({firstShow:!1,unfold:!1,giftInfo:{popupInitParams:n,isOpened:!0}})}},observerTypeChange:function(t,e){this.setSubButtonStatus(t)},setSubButtonStatus:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:-1;if(0!=Object.keys(this.data.cartTotal).length&&0==this.data.cartTotal.mzsuit.manGiftSkus.length&&(t=0,this.setData({subButtonShow:!1})),-1==t)return this.triggerEvent("updateHiddenSubtotal",{isHiddenSubtotal:!0});1==t||2==t?(this.triggerEvent("updateHiddenSubtotal",{isHiddenSubtotal:!1}),this.data._selectedSku.length>0?1==t?this.setData({subButtonText:"重新领取"}):this.setData({subButtonText:"重新换购"}):1==t?this.setData({subButtonText:"领取赠品"}):this.setData({subButtonText:"去换购"}),this.setData({subButtonShow:!0})):this.triggerEvent("updateHiddenSubtotal",{isHiddenSubtotal:!1})},onTapGoGift:function(){var t=this.data.prevParams,a=t.promotionTag,r=t.actId;if("2"===a){if(!r||!this.data.cartTotal||!this.data.cartTotal.mzsuit)return;var s=this.dealGiftLayerParmas();console.log("~~~~~~~onTapGoGift~~~~~~~~~~~~~",s),s&&this.setData({unfold:!1,giftInfo:{popupInitParams:s,isOpened:!0}})}else this.setData({unfold:!0});"去换购"==this.data.subButtonText&&(0,e.reportClick)("CLICK_SP_COUNT_EXCHANGE")},onTapGoCart:function(){this.$goto("/pages/cart/cart/index",{sourceType:a.SOURCE_TYPE}),(0,e.reportClick)("CLICK_SP_COUNT_CART"),(0,e.reportClick)("W_jdgwxcx_PromoSearch_GoToCart")},dealGiftLayerParmas:function(){var t=this.data.prevParams,e=t.minNeedMoney,a=t.actId;if(a&&this.data.cartTotal&&this.data.cartTotal.mzsuit){var s=this.data.cartTotal.mzsuit,i=s||{},o=i.checkedPrice,n=void 0===o?"0":o,u=i.selectedGiftIds,d=void 0===u?[]:u,l=i.selectedLadderPrice,c=void 0===l?"0":l,h=(s||{}).currentNeedPrice;console.log("~~~~~~~dealGiftLayerParmas~~~~~~~~~~~",this.data.cartTotal,h),(!h||h<=0||parseFloat(h)<=0)&&e&&(e>0||parseFloat(e)>0)&&(h=e),d||(d=[]),n||(n="0"),c||(c="0");var p=r.getAddress(),f=p.longitude,m=p.latitude,v=p.areaId;return{promotionId:a,checkedPrice:n,selectedGift:d.join("_")||"",selectedLadderPrice:c,currentNeedPrice:h,scenes:"2",clientSource:"3",longitude:f,latitude:m,area:v}}}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/cart-subtotal/index.js'});require("pages/search/components_old/cart-subtotal/index.js");$gwx29_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_30 || [];
function gz$gwx29_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[10],[[6],[[7],[3,'shopList']],[1,0]]],[[8],'idx',[1,0]]])
Z([3,'base__shop--short'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_30=true;
var x=['./pages/search/components_old/exhibition/index.wxml','./template/shop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_30_1()
var eHN=e_[x[0]].i
_ai(eHN,x[1],e_,x[0],2,2)
var bIN=_v()
_(r,bIN)
var oJN=_oz(z,1,e,s,gg)
var xKN=_gd(x[0],oJN,e_,d_)
if(xKN){
var oLN=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bIN.wxXCkey=3
xKN(oLN,oLN,bIN,gg)
gg.f=cur_globalf
}
else _w(oJN,x[0],6,22)
eHN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/exhibition/index.wxml'] = [$gwx29_XC_30, './pages/search/components_old/exhibition/index.wxml'];else __wxAppCode__['pages/search/components_old/exhibition/index.wxml'] = $gwx29_XC_30( './pages/search/components_old/exhibition/index.wxml' );
	;__wxRoute = "pages/search/components_old/exhibition/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/exhibition/index.js";define("pages/search/components_old/exhibition/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(Array.isArray(e)){for(var o=0,s=Array(e.length);o<e.length;o++)s[o]=e[o];return s}return Array.from(e)}var o=require("../../../../bases/component.js"),s=require("../../path.js"),t=require("../../list/managers/report.manager"),r={"自营":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7792/270/1427377021/1088/6d981d81/599cf545Na1f3ceb4.png"},"京东好店":{size:[56,14],src:"//img11.360buyimg.com/jdphoto/s112x28_jfs/t14554/205/1842763392/2625/f44cdabc/5a5c7090Ne9b78604.png"},"yohome店铺":{size:[56,14],src:"//img11.360buyimg.com/jdphoto/s112x28_jfs/t15673/79/1640911352/5197/3171e6ff/5a5c7076N82df55a4.png"},"优惠券":{size:[34,14],src:"//img11.360buyimg.com/jdphoto/s68x28_jfs/t18313/177/2646756182/2247/3a860d55/5b0260baNc465c33f.png"},"上新":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t18130/217/2434125589/1284/8812f67c/5af5645dN125bb775.png"},"秒杀":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t7867/19/1452018090/1756/1c57bcf8/599cf3f5N7dbe95e5.png"},"满减":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t18766/170/2599757442/1957/ae32b760/5b027c81N676d7b5a.png"},"促销":{size:[24,14],src:"//img11.360buyimg.com/jdphoto/s48x28_jfs/t18355/80/2601247209/1641/4af07c44/5b0260a5Nf9f47459.png"}};new o.JDComponent({properties:{venderId:{type:String,value:""},type:{type:String,value:""}},data:{shopList:[]},ready:function(){this.gotoShop=this.helper.throttle(this.gotoShop,1e3)},attached:function(){var e=this,o=this.data.venderId;s.searchCoupon.getShopInfo(o,function(o,s){if(!o){var t=Object.assign(s,{commonGoodShopCode:1}),r=e._assignShopInfo(t);e.setData({shopList:[r]})}})},methods:{formatNumbers:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return e<1e4?e:(e/=1e4)<1e3?e.toFixed(1)+"万":"999万+"},_assignShopInfo:function(o){var s,t=o.shopInfo,i=o.commonGoodShopCode,a=void 0===i?0:i,n=o.categoryGoodShopCode,g=void 0===n?0:n,d=o.scoreRankRateGrade,c=o.squareLogo,p=o.rectLogo,h=[],m=!1;p?h=[p,180,60]:(m=!0,h=[c,60,60]);var f={isSquare:m,tags:[],shopTags:[],titleTags:[],brief:t.brief,id:t.venderId,name:t.shopName,rate:d||0,score:t.totalScore,goods:this.formatNumbers(t.goodsNum),fans:this.formatNumbers(t.shopFansNum),brand:(s=this.helper).getImg.apply(s,e(h)),banner:t.fPicUrl?this.helper.getImg(t.fPicUrl,446,184):""};return"1"==t.isZy?f=Object.assign(f,{isZy:!0,titleTags:"1000353065"!=t.venderId?[r["自营"]]:[]}):1==a?f.shopTags.push(r["京东好店"]):1002==g&&f.shopTags.push(r["yohome店铺"]),f},gotoShop:function(e){var o=e.currentTarget.dataset,s=o.id,r=o.name,i=o.index;this.$goto("/pages/shop/index/index",{venderId:s,shopName:r}),(0,t.reportClick)("CLICK_SC_TOP_SHOP",{venderid:s,venderind:i+1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/exhibition/index.js'});require("pages/search/components_old/exhibition/index.js");$gwx29_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_31 || [];
function gz$gwx29_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'filter-panel'])
Z([3,'onChangeFold'])
Z([a,[3,'panel_title '],[[2,'?:'],[[2,'!'],[[7],[3,'overview_hide']]],[1,'has_fold'],[1,'']]])
Z([[2,'!'],[[7],[3,'overview_hide']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'overview_hide']]],[[2,'>'],[[6],[[7],[3,'checked_list']],[3,'length']],[1,2]]])
Z(z[3])
Z([[2,'||'],[[7],[3,'overview_hide']],[[7],[3,'fold_status']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_31=true;
var x=['./pages/search/components_old/filter-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_31_1()
var cNN=_n('view')
_rz(z,cNN,'class',0,e,s,gg)
var oPN=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,3,e,s,gg)){cQN.wxVkey=1
}
var oRN=_v()
_(oPN,oRN)
if(_oz(z,4,e,s,gg)){oRN.wxVkey=1
}
var lSN=_v()
_(oPN,lSN)
if(_oz(z,5,e,s,gg)){lSN.wxVkey=1
}
cQN.wxXCkey=1
oRN.wxXCkey=1
lSN.wxXCkey=1
_(cNN,oPN)
var hON=_v()
_(cNN,hON)
if(_oz(z,6,e,s,gg)){hON.wxVkey=1
}
hON.wxXCkey=1
_(r,cNN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/filter-panel/index.wxml'] = [$gwx29_XC_31, './pages/search/components_old/filter-panel/index.wxml'];else __wxAppCode__['pages/search/components_old/filter-panel/index.wxml'] = $gwx29_XC_31( './pages/search/components_old/filter-panel/index.wxml' );
	;__wxRoute = "pages/search/components_old/filter-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/filter-panel/index.js";define("pages/search/components_old/filter-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=require("../../path.js"),s=require("../filter_status_ptag.js"),a=e.Ptag.FILTER_SERVICE_DEFAULT_PINGGOU,i=e.Ptag.EXP_FILTER_SERVICE_DEFAULT_PINGGOU,r=e.Ptag.FILTER_ART_UNCHECK,n=e.Ptag.FILTER_USED_UNCHECK,c={"京东物流":!0,"有货优先":!0,"货到付款":!0,"京东国际":!0,"促销商品":!0};new t.JDComponent({properties:{service:{type:Array,value:[],observer:"observerService"},filters:{type:Object,value:c},source:{type:String,value:"default"}},data:{title:"京东服务",max_size:9,radio:!1,overview_hide:!0,fold_status:!1,tags:[],checked_list:[]},ready:function(){this.PtagConstants=e.Ptag;var t=this.data.service,s=this._getDataList(),a=s;t&&(a=s.map(function(s){return s.status=-1!=t.findIndex(function(t){return t==s.id})?"checked":"","拼购商品"===s.text&&e.PtagManager.addPtagExposure(i),s})),this.setData({tags:a,checked_list:t}),this.setTagStatus()},methods:{observerService:function(t,e){0==t.length&&this.reset()},_getDataList:function(){var t=this.data.filters;t=t||c;var e=["京东物流","京尊达","有货优先","货到付款","211限时达","新品","拼购商品","京东国际","PLUS专享促销","促销商品","拍拍二手"];return Object.keys(t).forEach(function(t){-1==e.findIndex(function(e){return e==t})&&e.push(t)}),(e=e.map(function(e){if(t[e])return{id:e,text:e}})).filter(function(t){return t})},reset:function(){var t=this.data.tags;t=t.map(function(t){return t.status="",t}),this.setData({selected_text:"",checked_list:[],tags:t})},setTagStatus:function(){var t=this.data,e=t.tags,s=t.radio,a=t.max_size,i=e.filter(function(t){return"checked"==t.status}),r=!1;!s&&i.length>=a&&(r=!0);var n=i.map(function(t){return t.text}).join("，");e.forEach(function(t){"checked"!=t.status&&(t.status=r?"disable":"")}),this.setData({selected_text:n,checked_list:i,tags:e})},onCheckItem:function(t){var e=t.currentTarget.dataset,i=e.index,c=e.text,u=this.data,o=u.tags,h=u.radio,d=u.checked_list,f=u.max_size;if("拼购商品"===c&&this.$report(a),"checked"==o[i].status)o[i].status="","艺术品"==c&&this.$report(r),"拍拍二手"==c&&this.$report(n);else if(h)o.forEach(function(t){t.status=""}),o[i].status="checked";else{if(d.length>=f)return void this.toast.show({icon:this.toast.ICON.WARNING,content:"筛选个数不能超过"+f+"个哦~"});o[i].status="checked",s.FilterStatusPtag.reportServicePtag(c,this.data.source,"serviceNameList")}this.setTagStatus();var l=this.getSelectedResult();this.triggerEvent("filterPanel",{service:l})},onChangeFold:function(){this.setData({fold_status:!this.data.fold_status})},getSelectedResult:function(){var t=this.data.checked_list;return t.length?t.map(function(t){return t.id}):[]}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/filter-panel/index.js'});require("pages/search/components_old/filter-panel/index.js");$gwx29_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_32 || [];
function gz$gwx29_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_32=true;
var x=['./pages/search/components_old/filter-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/filter-price/index.wxml'] = [$gwx29_XC_32, './pages/search/components_old/filter-price/index.wxml'];else __wxAppCode__['pages/search/components_old/filter-price/index.wxml'] = $gwx29_XC_32( './pages/search/components_old/filter-price/index.wxml' );
	;__wxRoute = "pages/search/components_old/filter-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/filter-price/index.js";define("pages/search/components_old/filter-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){var r=void 0;switch(t){case"default":r=a[e];break;case"sales":r="lower"==e?"FILTER_PRICE_SALES_INPUT_START":"FILTER_PRICE_SALES_INPUT_END";break;case"coupon":r="lower"==e?"FILTER_PRICE_COUPON_INPUT_START":"FILTER_PRICE_COUPON_INPUT_END";break;default:r=a[e]}return r}var e=require("../../../../bases/component.js"),r=require("../../path.js"),a={active1:"FILTER_PRICE_FIRST_ACTIVE",active2:"FILTER_PRICE_SECOND_ACTIVE",active3:"FILTER_PRICE_THIRD_ACTIVE",inactive1:"FILTER_PRICE_FIRST_INACTIVE",inactive2:"FILTER_PRICE_SECOND_INACTIVE",inactive3:"FILTER_PRICE_THIRD_INACTIVE",lower:"FILTER_PRICE_INPUT_START",upper:"FILTER_PRICE_INPUT_END"};new e.JDComponent({properties:{intervals:{type:Array,value:[]},price:{type:Object,value:{lower:0,upper:0}},source:{type:String,value:"default"}},ready:function(){this.PtagConstants=r.Ptag},actions:{onInputPrice:function(t){var e=t.detail.value,r=t.target.dataset.type,a=this.data.price,n=void 0===a?{}:a;n[r]=""===e?null:+e;var i=this._getMatchInterval(),I=this._getIntervalsStatus(i,!0);this.triggerEvent("inputPrice",{price:n,intervals:I})},onTapInterval:function(t){var e=t.currentTarget.dataset,r=e.start,n=e.end,i=e.index,I=i+1,s=void 0,_=void 0,c=this._getSelectedIntervalIndex();c>=0&&c==i?(s="inactive"+I,_=!1):(_=!0,s="active"+I),this.$report(a[s]);var v=this._getPrice(i,r,n),u=this._getIntervalsStatus(i,_);this.triggerEvent("tapInterval",{price:v,intervals:u})},onReportPtag:function(e){var r=e.target.dataset.type,a=t(this.data.source,r);this.$report(a)}},methods:{_getMatchInterval:function(){var t=this.data,e=t.price;return t.intervals.findIndex(function(t){return t.start==e.lower&&t.end==e.upper})},_getIntervalByIndex:function(t){var e=this.data.intervals;return e&&e[t]||{}},_getPrice:function(t,e,r){return this._getIntervalByIndex(t).active?{}:{upper:+r,lower:+e}},_getIntervalsStatus:function(t,e){return this.data.intervals.map(function(r,a){return r.active=a==t&&e,r})},_getSelectedIntervalIndex:function(){return this.data.intervals.findIndex(function(t){return t.active})}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/filter-price/index.js'});require("pages/search/components_old/filter-price/index.js");$gwx29_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_33 || [];
function gz$gwx29_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'dropdown']],[3,'visible']])
Z([3,'onHideDropdown'])
Z([3,'filter-dropdown'])
Z([[6],[[7],[3,'dropdown']],[3,'style']])
Z([[2,'=='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'sort']])
Z([[2,'=='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'category']])
Z([[2,'=='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'price']])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'sort']],[[2,'!='],[[6],[[7],[3,'dropdown']],[3,'type']],[1,'category']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_33=true;
var x=['./pages/search/components_old/filter-sort/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_33_1()
var eVN=_v()
_(r,eVN)
if(_oz(z,0,e,s,gg)){eVN.wxVkey=1
var bWN=_mz(z,'view',['bind:tap',1,'class',1,'style',2],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,4,e,s,gg)){oXN.wxVkey=1
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,5,e,s,gg)){xYN.wxVkey=1
}
var oZN=_v()
_(bWN,oZN)
if(_oz(z,6,e,s,gg)){oZN.wxVkey=1
}
var f1N=_v()
_(bWN,f1N)
if(_oz(z,7,e,s,gg)){f1N.wxVkey=1
}
oXN.wxXCkey=1
xYN.wxXCkey=1
oZN.wxXCkey=1
f1N.wxXCkey=1
_(eVN,bWN)
}
eVN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/filter-sort/index.wxml'] = [$gwx29_XC_33, './pages/search/components_old/filter-sort/index.wxml'];else __wxAppCode__['pages/search/components_old/filter-sort/index.wxml'] = $gwx29_XC_33( './pages/search/components_old/filter-sort/index.wxml' );
	;__wxRoute = "pages/search/components_old/filter-sort/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/filter-sort/index.js";define("pages/search/components_old/filter-sort/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t={min:"",max:"",text:"",value:""},i=(e||"").match(/(?:L(\d+))?(?:M(\d+))?/);return i&&(t.min=i[2]||"",t.max=i[1]||""),t.max&&t.min?(t.value="L"+t.max+"M"+t.min,t.text=t.min+"-"+t.max+"元"):!t.max||t.min&&0!=t.min?!t.max&&t.min&&(t.value="M"+t.min,t.text="多于"+t.min+"元"):(t.value="L"+t.max,t.text="0-"+t.max+"元"),t}var t=require("../../../../bases/component.js"),i=require("../../list/managers/report.manager.js"),a=getApp().event,r=[{name:"综合排序",value:"default",tab:"综合排序"},{name:"销量从高到低",value:"sales",tab:"销量排序"},{name:"价格从低到高",value:"price_asc",tab:"价格升序"},{name:"价格从高到低",value:"price_desc",tab:"价格降序"},{name:"评论数从高到低",value:"commentcount_desc",tab:"评论数"}],n={};r.forEach(function(e){n[e.value]=e.tab}),new t.JDComponent({properties:{ptag:{type:Object,value:{category:"",sort:"",price:"",filter:"",default:"",sales:"",price_asc:"",price_desc:"",commentcount_desc:"",price_item:"",price_min:"",price_max:""}},maidian:{type:Object,value:{filter:""}},filter:{type:Object,value:{}},key:{type:String,value:""},pageId:{type:String,value:""}},data:{filterValue:{},sortTextMap:n,category:[],price:[],priceValue:{min:"",max:""},dropdown:{visible:!1,type:"",list:[],cid2:"",cid3:"",cid3s:[],style:"height: 700px;"}},observers:{filter:function(t){if(t){var i=t.panel||{},a=t.value||{},r={cid2:"",cid3:"",cid3s:[{name:"全部分类",id:""}]},n=a.catid||{},o=(i.category||[]).map(function(e){var t=e.childs||[],i=t.find(function(e){return e&&n.id===e.id});return i&&(r.cid2=e.id,r.cid3=i.id,r.cid3s=t),e});o.unshift({name:"全部分类",id:"",childs:[{name:"全部分类",id:""}]});var d=(i.price||[]).map(function(e){return e.max&&e.min?(e.value="L"+e.max+"M"+e.min,e.name=e.min+"-"+e.max+"元"):!e.max||e.min&&0!=e.min?!e.max&&e.min&&(e.value="M"+e.min,e.name="多于"+e.min+"元"):(e.value="L"+e.max,e.name="0-"+e.max+"元"),e});d.length>0&&d.unshift({value:"",name:"全部"});var c=e(a.price);this.setData({filterValue:a,price:d,priceValue:c,category:o,"dropdown.cid2":r.cid2,"dropdown.cid3":r.cid3,"dropdown.cid3s":r.cid3s})}}},methods:{onMoreFilter:function(){this.onHideDropdown(),this.triggerEvent("jump"),(0,i.reportClick)(this.data.ptag.filter,{}),(0,i.reportClick)(this.data.maidian.filter,{},{eparam:{keyword:this.data.key},pageId:this.data.pageId})},onToggleDropdown:function(e){var t=(e.currentTarget.dataset||{}).type;if((this.data.dropdown||{}).type!==t){var n=[];"sort"===t?n=r:"category"===t?n=this.data.category||[]:"price"===t&&(n=this.data.price||[]),this.setData({"dropdown.visible":!0,"dropdown.type":t,"dropdown.list":n}),a.emit("overflow-hidden");var o=this.data.ptag||{};(0,i.reportClick)(o[t])}else this.onHideDropdown()},onHideDropdown:function(){var t=this.data||{},i=t.dropdown,r=void 0===i?{}:i,n=t.filterValue,o=void 0===n?{}:n,d={"dropdown.visible":!1,"dropdown.type":"","dropdown.list":[]};"price"===r.type&&(d.priceValue=e(o.price)),this.setData(d),a.emit("overflow-visible")},onCategoryLv2:function(e){var t=(e.currentTarget.dataset||{}).value,i=(this.data.category||[]).find(function(e){return e.id===t});this.setData({"dropdown.cid2":i.id,"dropdown.cid3s":i.childs})},onChangePrice:function(t){var i=t.detail.value;i=parseInt(i)||"";var a=t.currentTarget.dataset.type,r=this.data.priceValue||{},n="min"==a?i:r.min;n=n?"M"+n:"";var o="max"==a?i:r.max;o=o?"L"+o:"",this.setData({priceValue:e(""+o+n)})},onPriceInputFocus:function(e){var t=e.currentTarget.dataset.type,a=this.data.ptag||{},r="min"===t?a.price_min:a.price_max;(0,i.reportClick)(r)},onToggle:function(e){var t=e.currentTarget.dataset||{},a=t.type,r=t.value,n=t.name,o=this.data.ptag||{};if("sort"===a){this.triggerEvent("filter",{cmd:"check",type:a,value:r,name:n}),this.triggerEvent("filter",{cmd:"confirm"}),this.onHideDropdown();var d=o[r]||"";(0,i.reportClick)(d,{},{eparam:n})}else if("category"===a)this.triggerEvent("filter",{cmd:"check",type:a,value:r,name:n}),this.triggerEvent("filter",{cmd:"confirm"}),this.onHideDropdown();else if("price"===a){this.triggerEvent("filter",{cmd:"check",type:a,value:r,name:n}),this.triggerEvent("filter",{cmd:"confirm"}),this.onHideDropdown();var c=o.price_item||"";(0,i.reportClick)(c)}},onReset:function(){"price"===(this.data||{}).dropdown.type&&this.setData({priceValue:e("")})},onConfirm:function(){if("price"===(this.data.dropdown||{}).type){var t=this.data.priceValue||{};parseInt(t.min)>parseInt(t.max)&&(t=e("L"+t.min+"M"+t.max),this.setData({priceValue:t})),this.triggerEvent("filter",{cmd:"check",type:"price",value:t.value})}this.triggerEvent("filter",{cmd:"confirm"}),this.onHideDropdown()},onStopPropagation:function(){}},ready:function(){var e=getCurrentPages();this.$page=e[e.length-1]},attached:function(){var e=this,t=this.createSelectorQuery();t.selectViewport().boundingClientRect(),t.select(".filter-bar").boundingClientRect(),t.exec(function(t){var i=(t=t||[])[0],a=t[1];i&&a&&e.setData({"dropdown.style":"height: "+(i.height-a.bottom)+"px;"})}),a.on("dropdown-hide",function(){e.onHideDropdown()})},detached:function(){a.off("dropdown-hide")}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/filter-sort/index.js'});require("pages/search/components_old/filter-sort/index.js");$gwx29_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_34 || [];
function gz$gwx29_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_34=true;
var x=['./pages/search/components_old/gift-panel/index.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_34_1()
var h3N=e_[x[0]].i
_ai(h3N,x[1],e_,x[0],49,2)
var o4N=_v()
_(r,o4N)
var c5N=_oz(z,1,e,s,gg)
var o6N=_gd(x[0],c5N,e_,d_)
if(o6N){
var l7N=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o4N.wxXCkey=3
o6N(l7N,l7N,o4N,gg)
gg.f=cur_globalf
}
else _w(c5N,x[0],50,14)
h3N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/gift-panel/index.wxml'] = [$gwx29_XC_34, './pages/search/components_old/gift-panel/index.wxml'];else __wxAppCode__['pages/search/components_old/gift-panel/index.wxml'] = $gwx29_XC_34( './pages/search/components_old/gift-panel/index.wxml' );
	;__wxRoute = "pages/search/components_old/gift-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/gift-panel/index.js";define("pages/search/components_old/gift-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}function a(t,a){return t=(t/100).toFixed(2),a?t.split("."):t}var e=require("../../../../bases/component.js"),i=t(require("../../../../common/fe_helper.js")),n=t(require("../../../../common/toast/toast.js")),s=require("../../list/managers/report.manager.js"),r=t(require("../../models_old/search_sales.js")),o=require("../../path.js"),d=getApp().debug("促销搜索 - 赠品选择"),h={DISCOUNT:1,GIFT:2,"3C":3},u={UNCHECKED:1,CHECKED:2,DISABLED:3,LIMITED:4};new e.JDComponent({properties:{unfold:{type:Boolean,value:!1},prevParams:{type:Object,value:{actId:0,gifts:{canSelectedGiftNum:0,manGiftSkus:[]},tips:"",type:0,promoType:-1,sip:"",promotionTag:""}},cartTotal:{type:Object,value:{factPrice:"0.00",totalPrice:"0.00",promoTitle:"",manGiftSkus:[],mzsuit:{}},observer:"observerCartTotalChange"}},data:{loading:!1,firstShowPanel:!1,renderNum:0,TYPE:h,STATUS:u,type:0,d:{manGiftSkus:[]},num:0,soldOut:{},checkInfo:{},limited:{}},ready:function(){this.PtagConstants=o.Ptag,this.initComponent()},methods:{observerCartTotalChange:function(t,a){0!=Object.keys(t).length&&0!=t.manGiftSkus.length&&this.updateManGiftSkus(t)},initComponent:function(){this.onTapItem=i.throttle(this.onTapItem,500),this.onConfirm=i.throttle(this.onConfirm,500);var t=this.data.prevParams.actId;this.pid=t},updateStock:function(t){var a=this;o.searchResult.getStockPrice(t,function(t,e){if(e){var i=e.stock,n=void 0===i?{}:i,s={};for(var r in n)s[r]="无货"==n[r].status;a.setData({soldOut:s})}})},updateCheckedNum:function(){var t=this.data.checkInfo,a={},e=0;if(this.data.type==h["3C"])for(var i in t)for(var n in t[i])t[i][n]==u.CHECKED&&e++;else{for(var s in t)t[s]==u.CHECKED&&e++;var r=this.data.d.canSelectedGiftNum;if(e==r&&r>1)for(var o in t)t[o]!=u.CHECKED&&(a[o]=!0)}this.setData({num:e,limited:a})},updateManGiftSkus:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(0!=Object.keys(t).length){var e=this.data.checkInfo,n=[],s=this.data.prevParams.promotionTag,r=void 0===s?"":s;t.mzsuit.manGiftSkus.forEach(function(t){t.image_=i.getImg(t.image,150),t.price_=a(t.promoPrice,!0),e[t.id]=t.giftSelectState,n.push(t.id)}),this.data.prevParams.type==h.DISCOUNT&&n.length&&this.updateStock(n);var o=!(1!=t.mzsuit.isAchieved||1!=t.mzsuit.checkType||"2"==r),d=this.data.renderNum,u=this.data.firstShowPanel;o&&(this.data.firstShowPanel&&2==d?(o=!1,d=2):(u=!0,d+=1)),this.setData({firstShowPanel:u,renderNum:d,checkInfo:e,unfold:o,d:{canSelectedGiftNum:t.mzsuit.canSelectedGiftNum,manGiftSkus:t.mzsuit.manGiftSkus}}),this.updateCheckedNum()}},setLoadingState:function(t){this.setData({loading:t})},onCheck:function(t){},onTapItem:function(t){var a=t.currentTarget.dataset,e=a.sku,i=a.status;if(i!=u.DISABLED&&!this.data.soldOut[e]){var n=this.data.checkInfo;if(this.data.type!=h["3C"]){var r=this.data.d.canSelectedGiftNum;if(i!=u.LIMITED){if(n[e]==u.CHECKED)n[e]=u.UNCHECKED,(0,s.reportClick)("CLICK_SP_COUNT_MODAL_UNSELECT");else if(1==r){(0,s.reportClick)("CLICK_SP_COUNT_MODAL_SELECT");for(var o in n)n[o]==u.CHECKED&&(n[o]=u.UNCHECKED,(0,s.reportClick)("CLICK_SP_COUNT_MODAL_UNSELECT"));n[e]=u.CHECKED}else r>1&&(n[e]=u.CHECKED);this.setData({checkInfo:n}),this.updateCheckedNum()}}}},onConfirm:function(t){var a=this,e=this.data.checkInfo,i=function(t){return a.setLoadingState(0),n.show({icon:n.ICON.WARNING,content:t.toString()})},o=function(t){d("addCmdy / rmvCmdy",t),a.setLoadingState(!1)},c=function(t){d("addCmdy / rmvCmdy",t),a.setLoadingState(!1),(0,s.reportClick)("CLICK_SP_COUNT_MODAL_CONFIRM"),getApp().event.emit("updataSalesSubTotalView",t),a.setData({unfold:!1})};if(this.data.type==h["3C"]);else{if(this.data.num>0){this.setLoadingState(!0);var f=[];for(var C in e)e[C]==u.CHECKED&&f.push([C,0,1,C,15,this.pid,0].join(","));var m=this.data.prevParams.promotionTag||"";return f.length?r.addGiftToCart(this.pid,f.join("$"),this.data.prevParams.sip,"",m,"1").then(c).catch(i):o()}var p=[],l=0;this.data.d.manGiftSkus.forEach(function(t){t.giftSelectState==u.CHECKED&&(l+=1,p.push([t.id,0,1,t.id,16,a.pid,0].join(",")))});var v=1===l&&this.data&&this.data.prevParams&&"1"===this.data.prevParams.sip?"1":"";if(p.length){this.setLoadingState(!0);var S=this.data.prevParams.promotionTag||"";r.rmGiftToCart(this.pid,p.join("$"),this.data.prevParams.sip,v,"",S,"1").then(c).catch(i)}else this.setData({unfold:!1}),o()}},onTapClose:function(){(0,s.reportClick)("CLICK_SP_COUNT_MODAL_CLOSE"),this.setData({unfold:!1}),this.onConfirm()}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/gift-panel/index.js'});require("pages/search/components_old/gift-panel/index.js");$gwx29_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_35 || [];
function gz$gwx29_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'good-count_bottom'])
Z([[2,'&&'],[[7],[3,'isPlus']],[[7],[3,'showDisclaimerPopup']]])
Z([[2,'&&'],[[7],[3,'newDescription']],[[2,'>'],[[6],[[7],[3,'newDescription']],[3,'length']],[1,0]]])
Z([[7],[3,'isPlus']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_35=true;
var x=['./pages/search/components_old/good-count/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_35_1()
var t9N=_n('view')
_rz(z,t9N,'class',0,e,s,gg)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,1,e,s,gg)){e0N.wxVkey=1
}
var bAO=_v()
_(t9N,bAO)
if(_oz(z,2,e,s,gg)){bAO.wxVkey=1
var oBO=_v()
_(bAO,oBO)
if(_oz(z,3,e,s,gg)){oBO.wxVkey=1
}
oBO.wxXCkey=1
}
e0N.wxXCkey=1
bAO.wxXCkey=1
_(r,t9N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/good-count/index.wxml'] = [$gwx29_XC_35, './pages/search/components_old/good-count/index.wxml'];else __wxAppCode__['pages/search/components_old/good-count/index.wxml'] = $gwx29_XC_35( './pages/search/components_old/good-count/index.wxml' );
	;__wxRoute = "pages/search/components_old/good-count/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/good-count/index.js";define("pages/search/components_old/good-count/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../path.js"),e=require("../../../../bases/component.js"),a=require("../../list/managers/report.manager"),i=require("../../constants/constant.js"),r=getApp();new e.JDComponent({properties:{PtagMap:{type:Object,value:{close:"CLICK_SC_COUNT_CLOSE",check:"CLICK_SC_COUNT_CHECKED",uncheck:"CLICK_SC_COUNT_UNCHECKED",fold:"CLICK_SC_COUNT_FOLD",unfold:"CLICK_SC_COUNT_UNFOLD",cart:"CLICK_SC_COUNT_CART",pay:"CLICK_SC_COUNT_PAY",apay:"CLICK_SC_COUNT_APAY",back:"CLICK_SC_COUNT_BACK",oversea:"CLICK_SC_COUNT_OVERSEA",normal:"CLICK_SC_COUNT_NORMAL"}},maidianMap:{type:Object,value:{cart:""}},pageId:{type:String,value:""},isPlusCoupon:{type:Boolean,value:!1,observer:"observeIsPlus"},batch:{type:String,value:""},from:{type:String,value:""},kind:{type:String,value:""},discountInfo:{type:Object,value:{quota:0,discount:0}},venderId:{type:String,value:""},isZhekou:{type:Boolean,value:!1},zhekouInfo:{type:Array,value:[]},isInitCart:{type:Object,value:{status:!1,exec:!1},observer:"observerIsInitCart"},usable:{type:Boolean,value:!0}},data:{unfold:!1,factPrice:"￥0",isFirstLoad:!0,description:[],newDescription:"",showDisclaimerPopup:!1,isPlus:!1},ready:function(){},attached:function(){r.event.on("updateCouponCartNum",this.initCart.bind(this)),this._count=1},detached:function(){r.event.off("updateCouponCartNum")},pageLifetimes:{show:function(){this.observerIsInitCart(this.data.isInitCart)},hide:function(){}},methods:{toggleDisclaimers:function(t){var e=t.currentTarget.dataset.type;this.setData({showDisclaimerPopup:e})},observeIsPlus:function(t,e){t!=e&&this.setData({isPlus:t})},observerIsInitCart:function(t,e){1==this._count&&this._count++,t.status&&t.exec&&this.getCartData()},showError:function(t){var e=t.errCode,a=t.errMsg;this.setData({_status:"error"}),this.toast.show({icon:this.toast.ICON.WARNING,content:void 0===e?"网络不佳，请稍后重试":a+"("+e+")"})},onUnfold:function(t){var e=t.currentTarget.dataset.type,i=this.data.unfold;this.setData({unfold:!i}),"close"==e?(0,a.reportClick)(this.data.PtagMap.close):i?(0,a.reportClick)(this.data.PtagMap.fold):(0,a.reportClick)(this.data.PtagMap.unfold)},getCartData:function(){this.initCart()},newCouponBar:function(t,e){if(t)return this.showError(t),void this._resetData();if(0==e.errId){var a=/<F([¥1-9]\d*(\.\d{1,2})?)F>\s*|<F(¥0(\.\d{1,2})?)F>\s*/,i=null,r="",o="",s=e.promotionTotalT;s&&(s.match(a)&&s.match(a).length>0&&(i=s.split(a))&&(r=i[i.length-1])&&(o=i[1]),this.setData({newDescription:r,factPrice:o}))}},initCart:function(){var e=this,a=this.data,i=a.venderId,r=a.batch,o=a.kind;t.searchCoupon.getCartData(r,i,o,function(t,a){e.newCouponBar(t,a)})},_resetData:function(){this.setData({factPrice:"￥0",newDescription:""})},gotoCart:function(){this.$goto("/pages/cart/cart/index",{sourceType:i.SOURCE_TYPE}),(0,a.reportClick)(this.data.PtagMap.cart),(0,a.reportClick)(this.data.maidianMap.cart,null,{pageId:this.data.pageId})}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/good-count/index.js'});require("pages/search/components_old/good-count/index.js");$gwx29_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_36 || [];
function gz$gwx29_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_36=true;
var x=['./pages/search/components_old/header-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_36_1()
var oDO=_n('slot')
_(r,oDO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/header-container/index.wxml'] = [$gwx29_XC_36, './pages/search/components_old/header-container/index.wxml'];else __wxAppCode__['pages/search/components_old/header-container/index.wxml'] = $gwx29_XC_36( './pages/search/components_old/header-container/index.wxml' );
	;__wxRoute = "pages/search/components_old/header-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/header-container/index.js";define("pages/search/components_old/header-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js");(function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);r.default=e})(require("../../../../common/localStorage.js")),require("../../list/managers/report.manager.js"),require("../../constants/sf");new e.JDComponent({properties:{height:{type:String,value:"88px"},backgroundValue:{type:String,value:"background-color: white"},noBg:{type:Boolean,value:!1},viewType:{type:String,value:"0"}},data:{focus:!1,cursor:0},ready:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/header-container/index.js'});require("pages/search/components_old/header-container/index.js");$gwx29_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_37 || [];
function gz$gwx29_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'\x27search_bar\x27 '],[[2,'?:'],[[7],[3,'noBg']],[1,'transparentBg'],[1,'whiteBg']]])
Z([3,'onTapSearchBar'])
Z([3,'search_bar_box'])
Z([[2,'||'],[[7],[3,'isFocus']],[[2,'!'],[[7],[3,'key']]]])
Z([3,'input-area'])
Z([[7],[3,'isFocus']])
Z([[2,'!'],[[7],[3,'isFocus']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFocus']]],[[7],[3,'key']]])
Z([[2,'!'],[[7],[3,'isSupportNav']]])
Z(z[5])
Z([[2,'=='],[[7],[3,'type']],[1,'cart']])
Z([3,'gotoCart'])
Z([3,'search_bar__cart'])
Z([[7],[3,'cartMark']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_37=true;
var x=['./pages/search/components_old/search-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_37_1()
var cFO=_n('view')
_rz(z,cFO,'class',0,e,s,gg)
var oHO=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,3,e,s,gg)){cIO.wxVkey=1
var lKO=_n('view')
_rz(z,lKO,'class',4,e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,5,e,s,gg)){aLO.wxVkey=1
}
var tMO=_v()
_(lKO,tMO)
if(_oz(z,6,e,s,gg)){tMO.wxVkey=1
}
aLO.wxXCkey=1
tMO.wxXCkey=1
_(cIO,lKO)
}
var oJO=_v()
_(oHO,oJO)
if(_oz(z,7,e,s,gg)){oJO.wxVkey=1
}
cIO.wxXCkey=1
oJO.wxXCkey=1
_(cFO,oHO)
var hGO=_v()
_(cFO,hGO)
if(_oz(z,8,e,s,gg)){hGO.wxVkey=1
var eNO=_v()
_(hGO,eNO)
if(_oz(z,9,e,s,gg)){eNO.wxVkey=1
}
else{eNO.wxVkey=2
var bOO=_v()
_(eNO,bOO)
if(_oz(z,10,e,s,gg)){bOO.wxVkey=1
var oPO=_mz(z,'view',['bind:tap',11,'class',1],[],e,s,gg)
var xQO=_v()
_(oPO,xQO)
if(_oz(z,13,e,s,gg)){xQO.wxVkey=1
}
xQO.wxXCkey=1
_(bOO,oPO)
}
bOO.wxXCkey=1
}
eNO.wxXCkey=1
}
hGO.wxXCkey=1
_(r,cFO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/search-bar/index.wxml'] = [$gwx29_XC_37, './pages/search/components_old/search-bar/index.wxml'];else __wxAppCode__['pages/search/components_old/search-bar/index.wxml'] = $gwx29_XC_37( './pages/search/components_old/search-bar/index.wxml' );
	;__wxRoute = "pages/search/components_old/search-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/search-bar/index.js";define("pages/search/components_old/search-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}var e=require("../../../../bases/component.js"),a=t(require("../../../../common/localStorage.js")),r=t(require("./commands.js")),i=require("../../list/managers/report.manager.js"),n=require("../../constants/sf");new e.JDComponent({properties:{PtagMap:{type:Object,value:{focus:"CLICK_SMARTBOX_FOCUS",search:"CLICK_SMARTBOX_SEARCH",cancel:"CLICK_SMARTBOX_CANCEL",clear:"CLICK_SMARTBOX_CLEAR",size:"CLICK_BAR_MODE_CHANGE"}},maidianMap:{type:Object,value:{click:""}},placeholder:{type:String,value:"搜索京东商品"},floorKeys:{type:Array,value:[]},type:{type:String,value:"search"},key:{type:String,value:""},mode:{type:Boolean,value:!1},cartMark:{type:Boolean,value:!1},isFocus:{type:Boolean,value:!1},isSupportNav:{type:Boolean,value:!1},addMark:{type:Object,value:{status:!1,exec:!1},observer:"observerAddMark"},noBg:{type:Boolean,value:!1},pageId:{type:String,value:""}},data:{focus:!1,cursor:0},observers:{addMark:function(t){t.status&&t.exec&&this._addMark()},key:function(t){this.setData({cursor:t.length})}},ready:function(){this._openid=null,this._getUserInfo()},methods:{_setFocus:function(){this.data.isFocus||(this.triggerEvent("inputFocus",{isFocus:{status:!0,exec:!0}}),(0,i.reportClick)(this.data.maidianMap.click,{},{eparam:{keyword:this.data.key},pageId:this.data.pageId}))},_getUserInfo:function(){var t=this;a.get("gUserData").then(function(e){t._openid=e.open_id})},_searchKey:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=this.data,a=e.placeholder,i=e.type;if(!/^搜索.+商品$/.test(a)&&!t)return this.triggerEvent("toSearch",{value:a}),void this.triggerEvent("updateSf",{sf:n.SF_SEARCH_NAME});t=t.trim(),"search"==i?t&&(r.isCommandCode(t)||/^\/\/goto\s(http|https:\/\/\w+)/.test(t)?r.cmdProcessHandle(t):(this.triggerEvent("toSearch",{value:t}),this.triggerEvent("updateSf",{sf:n.SF_SEARCH_BAR}))):this.triggerEvent("toSearch",{value:t})},_addMark:function(){this.data.cartMark||this.setData({cartMark:!0})},onTapSearchTag:function(){var t=this.data,e=t.key,a=t.floorKeys;this._setFocus(),a=a.map(function(t){return t.name}),this.triggerEvent("searchKeyChange",{value:e+" "+a.join(" ")})},onTapSearchDel:function(t){var e=t.currentTarget.dataset,a=e.type,r=e.name,n=e.id,s=e.value;this.triggerEvent("searchFloorKeyDete",{type:a,name:r,id:n,value:s}),(0,i.reportClick)(this.data.PtagMap.delete)},onFocus:function(){(0,i.reportClick)(this.data.PtagMap.focus)},onBlur:function(){this.triggerEvent("inputBlur")},onSearchConfirm:function(t){var e=t.detail.value;(0,i.reportClick)(this.data.PtagMap.search,{},{eparam:"2"}),this._searchKey(e)},onTapSearchBar:function(){this._setFocus()},onTapSearchBtn:function(){var t=this.data.key;(0,i.reportClick)(this.data.PtagMap.search,{},{eparam:"1"}),this._searchKey(t)},onTapSearchCancel:function(){(0,i.reportClick)(this.data.PtagMap.cancel),this.triggerEvent("searchCancel")},onSearchInput:function(t){var e=t.detail.value;this.triggerEvent("searchKeyChange",{value:e})},onTapSearchClear:function(t){t.currentTarget.dataset.type;this.data.floorKeys.length,this.triggerEvent("toSearch",{value:""}),(0,i.reportClick)(this.data.PtagMap.clear)},gotoCart:function(){this.$goto("/pages/cart/cart/cart","switchTab"),this.setData({cartMark:!1}),(0,i.reportClick)(this.data.PtagMap.cart)}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/search-bar/index.js'});require("pages/search/components_old/search-bar/index.js");$gwx29_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_38 || [];
function gz$gwx29_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clockBody'])
Z([a,[[7],[3,'overflowHide']],[3,' '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'silver-hair-body'],[1,'']],[3,' ']])
Z([[2,'&&'],[[7],[3,'isTopicGray']],[[6],[[7],[3,'searchbar']],[3,'isActive']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'resultTopicData']],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[3,'length']],[1,2]]],[[2,'!'],[[6],[[7],[3,'searchbar']],[3,'isActive']]]])
Z([[7],[3,'isSupportNav']])
Z([3,'onSetNavInfo'])
Z([3,'onNavBack'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'isTopicGray']],[[6],[[7],[3,'searchbar']],[3,'isActive']]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'resultTopicData']],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[3,'length']],[1,2]]],[[2,'!'],[[6],[[7],[3,'searchbar']],[3,'isActive']]]]],[[7],[3,'navBarDataNew']],[[7],[3,'navBarData']]])
Z([3,'onSearchBarActive'])
Z([3,'onExtraKeyRemove'])
Z([3,'onHotWordReady'])
Z([3,'onMidTopicGray'])
Z([3,'onKeywordChange'])
Z([3,'onSearch'])
Z([3,'onVersionChange'])
Z([[6],[[7],[3,'searchbar']],[3,'category']])
Z([[6],[[7],[3,'searchbar']],[3,'darkList']])
Z([[7],[3,'darkWords']])
Z([[6],[[7],[3,'searchbar']],[3,'extraKeys']])
Z([1,true])
Z([[6],[[7],[3,'searchbar']],[3,'isActive']])
Z([[7],[3,'is_o2o']])
Z([[7],[3,'isTopicGray']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'resultTopicData']],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[3,'length']],[1,2]]])
Z([[7],[3,'keyword']])
Z([[7],[3,'navBarHeight']])
Z([[7],[3,'openSilverHair']])
Z([[7],[3,'scene']])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'header']],[3,'fixed']]],[[2,'!'],[[6],[[7],[3,'searchbar']],[3,'isActive']]]],[[6],[[7],[3,'searchbar']],[3,'specialStyle']],[1,'']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'resultTopicData']],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[3,'length']],[1,2]]],[[2,'!'],[[6],[[7],[3,'searchbar']],[3,'isActive']]]])
Z([[7],[3,'bbtf']])
Z(z[24])
Z(z[25])
Z([[7],[3,'resultTopicData']])
Z([[7],[3,'topicParams']])
Z([[2,'?:'],[[6],[[7],[3,'header']],[3,'fixed']],[1,'header-fixed'],[1,'']])
Z([3,'search-header'])
Z([[2,'+'],[[6],[[7],[3,'header']],[3,'style']],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'resultTopicData']],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[3,'length']],[1,2]]],[[2,'!'],[[6],[[7],[3,'header']],[3,'fixed']]]],[1,''],[[2,'+'],[[2,'+'],[1,'margin-top:'],[[7],[3,'navBarHeight']]],[1,'px;']]]])
Z([[2,'||'],[[2,'!'],[[7],[3,'isSupportNav']]],[[7],[3,'isSimplified']]])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([1,false])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[2,'?:'],[[7],[3,'isSimplified']],[[2,'+'],[[7],[3,'navBarHeight']],[1,44]],[1,0]])
Z(z[26])
Z(z[27])
Z(z[28])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'header']],[3,'prelude']],[[2,'!'],[[7],[3,'activeExtraTab']]]],[[2,'!'],[[7],[3,'hideTopArea']]]])
Z([3,'top-area'])
Z(z[26])
Z([[6],[[7],[3,'prelude1']],[3,'shop_ad']])
Z(z[26])
Z([[2,'||'],[[6],[[7],[3,'prelude1']],[3,'shop_loop']],[[6],[[7],[3,'prelude1']],[3,'shop_plain']]])
Z(z[26])
Z([[6],[[7],[3,'prelude1']],[3,'writer']])
Z(z[26])
Z([[6],[[7],[3,'prelude1']],[3,'portal']])
Z([[6],[[7],[3,'prelude1']],[3,'banner_jingang']])
Z([[2,'&&'],[[7],[3,'isReady']],[[2,'!='],[[7],[3,'scene']],[1,1]]])
Z([3,'onFilter'])
Z([3,'onShowFilterPanel'])
Z([3,'onAddCar'])
Z([3,'onManageCar'])
Z([3,'onPartialPanel'])
Z([3,'onTab'])
Z([[7],[3,'extraTabs']])
Z([[7],[3,'filterPanel']])
Z(z[24])
Z([[7],[3,'carMtaInfo']])
Z(z[26])
Z(z[4])
Z([[2,'!'],[[6],[[7],[3,'searchbar']],[3,'isActive']]])
Z([1,'W_jdgwxcx_searchresult'])
Z([1,360])
Z(z[72])
Z([3,'onHideFilterPanel'])
Z(z[76])
Z(z[79])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[7],[3,'filterPanelVisible']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'header']],[3,'fixed']],[[2,'!'],[[7],[3,'overflowHide']]]],[[2,'!'],[[2,'&&'],[[2,'&&'],[[7],[3,'resultTopicData']],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'resultTopicData']],[3,'wareInfo']],[3,'length']],[1,2]]]]])
Z([[2,'!'],[[7],[3,'activeExtraTab']]])
Z([[2,'==='],[[6],[[7],[3,'prelude2']],[3,'categoryType']],[1,'cateGoryNew']])
Z([3,'onTopFilter'])
Z([3,'onTopSearch'])
Z([[6],[[7],[3,'prelude2']],[3,'category']])
Z(z[24])
Z([[2,'&&'],[[7],[3,'searchTips']],[[6],[[7],[3,'searchTips']],[3,'type']]])
Z([3,'search-tips'])
Z([[2,'=='],[[6],[[7],[3,'searchTips']],[3,'type']],[1,'replace']])
Z([[2,'=='],[[6],[[7],[3,'searchTips']],[3,'type']],[1,'suggest']])
Z([[2,'=='],[[6],[[7],[3,'searchTips']],[3,'type']],[1,'hidden']])
Z([[2,'=='],[[6],[[7],[3,'searchTips']],[3,'type']],[1,'recommend']])
Z([[2,'&&'],[[6],[[7],[3,'searchTips']],[3,'others']],[[6],[[6],[[7],[3,'searchTips']],[3,'others']],[3,'length']]])
Z([[2,'=='],[[6],[[7],[3,'searchTips']],[3,'type']],[1,'fallback']])
Z(z[72])
Z(z[79])
Z(z[24])
Z(z[26])
Z([[7],[3,'activitySort']])
Z(z[30])
Z([3,'onAddCart'])
Z([3,'onMidFilter'])
Z([3,'onMidSearch'])
Z([3,'onShowSkuSwitch'])
Z([[7],[3,'carInfo']])
Z(z[79])
Z([[2,'<='],[[2,'/'],[[6],[[7],[3,'pageInfo']],[3,'page']],[[6],[[7],[3,'pageInfo']],[3,'span']]],[1,1]])
Z([[7],[3,'head']])
Z([[7],[3,'interlude']])
Z(z[24])
Z([[7],[3,'viewList']])
Z([[7],[3,'listMode']])
Z([[7],[3,'longImgMode']])
Z(z[26])
Z([[7],[3,'pseudoItem']])
Z([[7],[3,'sortType']])
Z([[7],[3,'supplyItem']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'loaded']]],[[2,'>='],[[6],[[7],[3,'pageInfo']],[3,'page']],[[6],[[7],[3,'pageInfo']],[3,'pageCount']]]],[[7],[3,'list']]],[[6],[[7],[3,'list']],[3,'length']]],[[2,'!'],[[2,'&&'],[[7],[3,'relatedKeys']],[[6],[[7],[3,'relatedKeys']],[3,'length']]]]])
Z([[7],[3,'loading']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'||'],[[2,'=='],[[2,'%'],[[6],[[7],[3,'pageInfo']],[3,'page']],[[6],[[7],[3,'pageInfo']],[3,'span']]],[1,0]],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'pageInfo']],[3,'page']],[1,1]],[[2,'>='],[[6],[[7],[3,'pageInfo']],[3,'page']],[[6],[[7],[3,'pageInfo']],[3,'pageCount']]]]]])
Z([[6],[[7],[3,'pageInfo']],[3,'bigPageSize']])
Z([3,'onPageChange'])
Z(z[26])
Z([[6],[[7],[3,'pageInfo']],[3,'page']])
Z([[6],[[7],[3,'pageInfo']],[3,'pageSize']])
Z([[6],[[7],[3,'pageInfo']],[3,'resultCount']])
Z([[6],[[7],[3,'searchError']],[3,'status']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchError']],[3,'status']]],[[2,'!'],[[7],[3,'loading']]]],[[7],[3,'loaded']]],[[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'!'],[[6],[[7],[3,'list']],[3,'length']]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isMedicineSearch']],[[2,'!'],[[6],[[7],[3,'searchError']],[3,'status']]]],[[2,'!'],[[7],[3,'loading']]]],[[7],[3,'loaded']]],[[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'!'],[[6],[[7],[3,'list']],[3,'length']]]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'relatedKeys']]],[[6],[[7],[3,'relatedKeys']],[3,'length']]])
Z([[2,'==='],[[7],[3,'activeExtraTab']],[1,'hour-reach']])
Z(z[21])
Z(z[24])
Z(z[27])
Z([[2,'!=='],[[7],[3,'activeExtraTab']],[1,'hour-reach']])
Z([3,'little-horn'])
Z([[7],[3,'littleHornData']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'cartInfo']],[3,'canShow']],[[6],[[7],[3,'cartInfo']],[3,'count']]],[[2,'!'],[[7],[3,'activeExtraTab']]]],[[7],[3,'isSupportNav']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'loaded']],[[2,'||'],[[2,'!'],[[7],[3,'isNewSearch']]],[[2,'!'],[[7],[3,'loading']]]]],[[2,'!'],[[7],[3,'activeExtraTab']]]],[[7],[3,'isSupportNav']]])
Z([[7],[3,'showBackToTop']])
Z([3,'onHideSkuSwitch'])
Z([[6],[[7],[3,'skuSwitch']],[3,'item']])
Z(z[24])
Z(z[25])
Z([[6],[[7],[3,'skuSwitch']],[3,'similar']])
Z([[6],[[7],[3,'skuSwitch']],[3,'visible']])
Z([[7],[3,'showSupermarket']])
Z([3,'closeSupermaketFloat'])
Z([[7],[3,'supermarketConponInfo']])
Z([3,'supermarket'])
Z(z[26])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_38=true;
var x=['./pages/search/list/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_38_1()
var fSO=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var cTO=_v()
_(fSO,cTO)
if(_oz(z,2,e,s,gg)){cTO.wxVkey=1
}
var hUO=_v()
_(fSO,hUO)
if(_oz(z,3,e,s,gg)){hUO.wxVkey=1
}
var oVO=_v()
_(fSO,oVO)
if(_oz(z,4,e,s,gg)){oVO.wxVkey=1
var f7O=_mz(z,'nav-bar',['bindgetnavinfo',5,'bindtriggernavback',1,'navBarData',2],[],e,s,gg)
var c8O=_mz(z,'search-bar',['bind:active',8,'bind:extra-key-remove',1,'bind:hot-word-ready',2,'bind:isMidTopicGray',3,'bind:keyword-change',4,'bind:search',5,'bind:version-change',6,'category',7,'darkList',8,'darkWords',9,'extraKeys',10,'inNav',11,'isActive',12,'isO2o',13,'isTopicGray',14,'isTopicListGray',15,'keyword',16,'navHeight',17,'openSilverHair',18,'scene',19,'specialStyle',20],[],e,s,gg)
_(f7O,c8O)
_(oVO,f7O)
}
var cWO=_v()
_(fSO,cWO)
if(_oz(z,29,e,s,gg)){cWO.wxVkey=1
var h9O=_mz(z,'search-topic',['bbtf',30,'keyword',1,'navHeight',2,'resultTopicData',3,'topicParams',4],[],e,s,gg)
_(cWO,h9O)
}
var o0O=_mz(z,'view',['class',35,'id',1,'style',2],[],e,s,gg)
var cAP=_v()
_(o0O,cAP)
if(_oz(z,38,e,s,gg)){cAP.wxVkey=1
var aDP=_mz(z,'search-bar',['bind:active',39,'bind:extra-key-remove',1,'bind:hot-word-ready',2,'bind:isMidTopicGray',3,'bind:keyword-change',4,'bind:search',5,'bind:version-change',6,'category',7,'darkList',8,'darkWords',9,'extraKeys',10,'inNav',11,'isActive',12,'isO2o',13,'isTopicGray',14,'isTopicListGray',15,'keyword',16,'navHeight',17,'openSilverHair',18,'scene',19,'specialStyle',20],[],e,s,gg)
_(cAP,aDP)
}
var oBP=_v()
_(o0O,oBP)
if(_oz(z,60,e,s,gg)){oBP.wxVkey=1
var tEP=_n('view')
_rz(z,tEP,'class',61,e,s,gg)
var eFP=_mz(z,'top-adshop',['openSilverHair',62,'shop',1],[],e,s,gg)
_(tEP,eFP)
var bGP=_mz(z,'top-shop',['openSilverHair',64,'shops',1],[],e,s,gg)
_(tEP,bGP)
var oHP=_mz(z,'top-writer',['openSilverHair',66,'writer',1],[],e,s,gg)
_(tEP,oHP)
var xIP=_mz(z,'top-portal',['openSilverHair',68,'portal',1],[],e,s,gg)
_(tEP,xIP)
var oJP=_n('top-banner')
_rz(z,oJP,'banner',70,e,s,gg)
_(tEP,oJP)
_(oBP,tEP)
}
var lCP=_v()
_(o0O,lCP)
if(_oz(z,71,e,s,gg)){lCP.wxVkey=1
var fKP=_mz(z,'filter-bar',['bind:filter',72,'bind:more-filter',1,'bind:onAddCar',2,'bind:onManageCar',3,'bind:partial-panel',4,'bind:tab',5,'extraTabs',6,'filterPanel',7,'keyword',8,'mtaInfo',9,'openSilverHair',10],[],e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,83,e,s,gg)){cLP.wxVkey=1
}
cLP.wxXCkey=1
_(lCP,fKP)
}
cAP.wxXCkey=1
cAP.wxXCkey=3
oBP.wxXCkey=1
oBP.wxXCkey=3
lCP.wxXCkey=1
lCP.wxXCkey=3
_(fSO,o0O)
var oXO=_v()
_(fSO,oXO)
if(_oz(z,84,e,s,gg)){oXO.wxVkey=1
var hMP=_mz(z,'launch-app',['pageId',85,'posTop',1],[],e,s,gg)
_(oXO,hMP)
}
var oNP=_mz(z,'filter-panel',['bind:filter',87,'bind:hide',1,'bind:partial-panel',2,'filterPanel',3,'keyword',4,'navHeight',5,'openSilverHair',6,'visible',7],[],e,s,gg)
_(fSO,oNP)
var lYO=_v()
_(fSO,lYO)
if(_oz(z,95,e,s,gg)){lYO.wxVkey=1
}
var aZO=_v()
_(fSO,aZO)
if(_oz(z,96,e,s,gg)){aZO.wxVkey=1
var cOP=_v()
_(aZO,cOP)
if(_oz(z,97,e,s,gg)){cOP.wxVkey=1
var oXP=_mz(z,'top-category-new',['bind:top-filter',98,'bind:top-search',1,'category',2,'keyword',3],[],e,s,gg)
_(cOP,oXP)
}
var oPP=_v()
_(aZO,oPP)
if(_oz(z,102,e,s,gg)){oPP.wxVkey=1
var fYP=_n('view')
_rz(z,fYP,'class',103,e,s,gg)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,104,e,s,gg)){cZP.wxVkey=1
}
var h1P=_v()
_(fYP,h1P)
if(_oz(z,105,e,s,gg)){h1P.wxVkey=1
}
var o2P=_v()
_(fYP,o2P)
if(_oz(z,106,e,s,gg)){o2P.wxVkey=1
}
var c3P=_v()
_(fYP,c3P)
if(_oz(z,107,e,s,gg)){c3P.wxVkey=1
var l5P=_v()
_(c3P,l5P)
if(_oz(z,108,e,s,gg)){l5P.wxVkey=1
}
l5P.wxXCkey=1
}
var o4P=_v()
_(fYP,o4P)
if(_oz(z,109,e,s,gg)){o4P.wxVkey=1
}
cZP.wxXCkey=1
h1P.wxXCkey=1
o2P.wxXCkey=1
c3P.wxXCkey=1
o4P.wxXCkey=1
_(oPP,fYP)
}
var a6P=_mz(z,'filter-act',['bind:filter',110,'filterPanel',1,'keyword',2,'openSilverHair',3],[],e,s,gg)
_(aZO,a6P)
var t7P=_mz(z,'goods-list',['activitySort',114,'bbtf',1,'bind:add-cart',2,'bind:mid-filter',3,'bind:mid-search',4,'bind:sku-switch',5,'carInfo',6,'filterPanel',7,'hasInterlude',8,'head',9,'interlude',10,'keyword',11,'list',12,'listMode',13,'longImgMode',14,'openSilverHair',15,'pseudoItem',16,'sortType',17,'supplyItem',18],[],e,s,gg)
_(aZO,t7P)
var lQP=_v()
_(aZO,lQP)
if(_oz(z,133,e,s,gg)){lQP.wxVkey=1
}
var aRP=_v()
_(aZO,aRP)
if(_oz(z,134,e,s,gg)){aRP.wxVkey=1
}
var tSP=_v()
_(aZO,tSP)
if(_oz(z,135,e,s,gg)){tSP.wxVkey=1
var e8P=_mz(z,'pagination',['bigPageSize',136,'bind:page-change',1,'openSilverHair',2,'page',3,'pageSize',4,'resultCount',5],[],e,s,gg)
_(tSP,e8P)
}
var eTP=_v()
_(aZO,eTP)
if(_oz(z,142,e,s,gg)){eTP.wxVkey=1
}
var bUP=_v()
_(aZO,bUP)
if(_oz(z,143,e,s,gg)){bUP.wxVkey=1
}
var oVP=_v()
_(aZO,oVP)
if(_oz(z,144,e,s,gg)){oVP.wxVkey=1
}
var xWP=_v()
_(aZO,xWP)
if(_oz(z,145,e,s,gg)){xWP.wxVkey=1
}
cOP.wxXCkey=1
cOP.wxXCkey=3
oPP.wxXCkey=1
lQP.wxXCkey=1
aRP.wxXCkey=1
tSP.wxXCkey=1
tSP.wxXCkey=3
eTP.wxXCkey=1
bUP.wxXCkey=1
oVP.wxXCkey=1
xWP.wxXCkey=1
}
var t1O=_v()
_(fSO,t1O)
if(_oz(z,146,e,s,gg)){t1O.wxVkey=1
var b9P=_mz(z,'hour-reach',['is_o2o',147,'keyword',1,'scene',2],[],e,s,gg)
_(t1O,b9P)
}
var e2O=_v()
_(fSO,e2O)
if(_oz(z,150,e,s,gg)){e2O.wxVkey=1
var o0P=_mz(z,'little-horn',['id',151,'littleHornData',1],[],e,s,gg)
_(e2O,o0P)
}
var b3O=_v()
_(fSO,b3O)
if(_oz(z,153,e,s,gg)){b3O.wxVkey=1
}
var o4O=_v()
_(fSO,o4O)
if(_oz(z,154,e,s,gg)){o4O.wxVkey=1
}
var x5O=_v()
_(fSO,x5O)
if(_oz(z,155,e,s,gg)){x5O.wxVkey=1
}
var xAQ=_mz(z,'sku-switch',['catch:hide',156,'item',1,'keyword',2,'navHeight',3,'similar',4,'visible',5],[],e,s,gg)
_(fSO,xAQ)
var o6O=_v()
_(fSO,o6O)
if(_oz(z,162,e,s,gg)){o6O.wxVkey=1
var oBQ=_mz(z,'supermarket-bubble',['bind:close-supermarket',163,'conponInfo',1,'id',2,'openSilverHair',3],[],e,s,gg)
_(o6O,oBQ)
}
var fCQ=_n('modal')
_(fSO,fCQ)
var cDQ=_n('privacy-popup')
_(fSO,cDQ)
cTO.wxXCkey=1
hUO.wxXCkey=1
oVO.wxXCkey=1
oVO.wxXCkey=3
cWO.wxXCkey=1
cWO.wxXCkey=3
oXO.wxXCkey=1
oXO.wxXCkey=3
lYO.wxXCkey=1
aZO.wxXCkey=1
aZO.wxXCkey=3
t1O.wxXCkey=1
t1O.wxXCkey=3
e2O.wxXCkey=1
e2O.wxXCkey=3
b3O.wxXCkey=1
o4O.wxXCkey=1
x5O.wxXCkey=1
o6O.wxXCkey=1
o6O.wxXCkey=3
_(r,fSO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/list/list.wxml'] = [$gwx29_XC_38, './pages/search/list/list.wxml'];else __wxAppCode__['pages/search/list/list.wxml'] = $gwx29_XC_38( './pages/search/list/list.wxml' );
	;__wxRoute = "pages/search/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/list/list.js";define("pages/search/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){var r={};for(var i in e)t.indexOf(i)>=0||Object.prototype.hasOwnProperty.call(e,i)&&(r[i]=e[i]);return r}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},r=function(){function e(e,t){var r=[],i=!0,s=!1,a=void 0;try{for(var o,n=e[Symbol.iterator]();!(i=(o=n.next()).done)&&(r.push(o.value),!t||r.length!==t);i=!0);}catch(e){s=!0,a=e}finally{try{!i&&n.return&&n.return()}finally{if(s)throw a}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=require("../../../common/wqvue/indexv1.2"),s=require("../address/api"),a=require("../constants/sf.js"),o=require("../common/js/base.js"),n=require("../common/js/utils.js"),c=require("../common/js/refer.js"),h=require("./managers/ppms.manager.js"),d=require("./managers/report.manager.js"),u=require("./stores/search.store.js"),l=require("./stores/filter.store.js"),p=require("./stores/smartbox.store.js"),f=require("./stores/prelude.store.js"),v=require("./stores/interlude.store.js"),_=require("./stores/pseudo_item.store.js"),y=require("./stores/header.store.js"),g=require("./stores/hour_reach.store.js"),m=require("./stores/supermarket.store.js"),S=function(e){return e&&e.__esModule?e:{default:e}}(require("../common/js/index.weapp")),k=require("../../../common/subscriber.js"),w=require("../constants/constant.js"),x=require("../../../common/global_config.js"),T=require("../model/search-model.js"),b="",E=!1,j={sort_winsdate_desc:"2",sort_commentcount_desc:"1",sort_totalsales15_desc:"5",sort_dredisprice_asc:"4",sort_dredisprice_desc:"3"},C={store:function(){var e={state:{ptag:"",scene:"",isBybtFilter:"",keyword:"",searchKey:"",darkWords:{},unitEntrance:"",is_o2o:!1,showSmartList:!1,navBarData:{pageKey:"search",isShowCapsule:!1,isHalfCapsule:!0,isCustom:!0,title:"搜索",backgroundOpacity:"1",isCustomNavBack:!0},navBarDataNew:{pageKey:"search",isShowCapsule:!1,isHalfCapsule:!0,isCustom:!0,title:"搜索",isCustomNavBack:!0,backgroundValue:"rgba(255, 255, 255, 0)"},isTopicGray:!1,midHeadImg:"",navBarHeight:64,isSupportNav:!0,isSimplified:!1,skuSwitch:{visible:!1,item:{},similar:""},overflowHide:"",hideTopArea:!1,isReady:!1,filterPanelVisible:!1,littleHornData:{pageKey:"search_list",isHideLittleHorn:!0,floatingZIndex:9,marketType:"1,2,3,4,5"},cartInfo:{canShow:!1,count:0},showBackToTop:!1,jumpType:"text",sortType:"0",activitySort:"1",topicText:"",isReportedPv:!1,canSubscribe:!1,hitGraySubscribe:!1,openSilverHair:!1,firstLoad:!0,jumpToCar:!1},actions:{}};return[u.store,l.store,p.store,f.store,v.store,_.store,y.store,g.store,m.store].forEach(function(t){Object.assign(e.state,t.state),Object.assign(e.actions,t.actions)}),e},computed:{showSupermarket:function(){return!this.searchbar.isActive&&!this.activeExtraTab&&!this.hideSupermaket&&this.supermarketConponInfo&&Object.values(this.supermarketConponInfo).length},viewList:function(){var e=Object.assign([],this.list),t=Object.assign([],this.pseudoItem).sort(function(e,t){return e.order>t.order?-1:1});return this.pageInfo.page/this.pageInfo.span<=1&&t.length&&t.forEach(function(t){t.order<=e.length&&e.splice(t.order-1,0,t)}),e}},watch:{"searchbar.isActive":function(e){e&&(this.isReportedPv=!1)}},onLoad:function(){console.log("%c-> ","color: #dd4a68","wqvue search onLoad: ",this.$query);var e=this.$query,t={key:(0,n.decode)((e.key||"").trim()),darkText:(0,n.decode)((e.searchname||"").trim()),sf:e.sf||"",as:e.as||"",mtest:e.mtest||"",version:e.version||"",sort_type:e.sort_type||"",filt_type:e.filt_type||"",expression_key:e.expression_key||"",multi_select:e.multi_select||"",qp_disable:e.qp_disable||"no",qp_exclude:e.qp_exclude||"",unitEntrance:e.unitEntrance||"",catid:e.catid||"",cid1:e.cid1||""};this.isBybtFilter=e.isBybtFilter,this.scene=e.scene,this.is_o2o=!(!e.is_o2o||"1"!=e.is_o2o),this.jumpType=e.jumpType||"text",this.unitEntrance=e.unitEntrance||"",this._syncAddrFromQuery(e),this._initSearch(t),this.manualJDReportPV=!0,this.cancelUnifyReport=!0,this._meridianReport=(0,d.getMeridian)();try{(0,c.initReferAndSourceType)(e.sourceType)}catch(e){console.log(e)}try{(0,S.default)({channel:"search-applets-new",actionType:"search"},[],{})}catch(e){console.log(e)}try{this.subscriberFun()}catch(e){console.log(e)}},created_xcx:function(e){var t=this;console.log("xcx created ............",e);var r=this.createSelectorQuery().selectViewport();o.event.on("overflow-hidden",function(){(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).hideTopArea&&(t.hideTopArea=!0),E=!0,t.$nextTick(function(){r.scrollOffset(function(e){b=e.scrollTop,(0,o.pageScrollTo)({scrollTop:0,duration:0}),t.overflowHide="overflow-hidden"}).exec()})});var i=null;o.event.on("overflow-visible",function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.hideTopArea=!1,t.overflowHide="",t.$nextTick(function(){e.isRefresh&&(b=0,t._scrollHeader(0)),(0,o.pageScrollTo)({scrollTop:b,duration:0}),t.$clearTimeout(i),i=t.$setTimeout(function(){E=!1},100)})})},created_vue:function(){console.log("vue created ............")},onShow:function(){this.jumpToCar&&(this.jumpToCar=!1,this._search({key:this.keyword,page:1,unitEntrance:this.unitEntrance,activitySort:"0"})),this.firstLoad||this.getSilverHair(),o.event.emit("page-show");var e="button"===this.jumpType,t="text"===this.jumpType,r=e&&this.searchKey;if(r||e&&!this.searchKey&&this.keyword||t&&this.keyword){try{(0,d.reportMeridianPv)({pageId:"W_jdgwxcx_searchresult_views",pparam:{keyWord:(r?this.searchKey:this.keyword)||"",SubPage:"ProductList",resouceid:this.topicParams.resouceid||"",aihotspot_id:"1104"==this.topicParams.entrance?this.topicParams.customId:""}})}catch(e){console.log(e)}this.isReportedPv=!0}},onHide:function(){(0,d.reportItemExposureToMeridian)(),(0,d.reportStoreItemExposureToMeridian)()},onUnload:function(){console.log("wqvue search unload ............"),(0,d.reportItemExposureToMeridian)(),o.event.off("list-rendered"),o.event.off("store-rendered"),o.event.off("overflow-hidden"),o.event.off("overflow-visible"),o.event.off("search-bar-active"),o.event.off("search-refresh"),o.event.off("page-show")},isNotScrollThrottle:!0,onPageScroll:function(e){if(!E){var t=e.scrollTop;this.showSupermarket&&this.closeSupermaketFloat(),1!=this.scene&&this._scrollHeader(t),t>800?!this.showBackToTop&&(this.showBackToTop=!0):this.showBackToTop&&(this.showBackToTop=!1);var r=this.selectComponent("#little-horn");r&&r.onPageScroll(e)}},onReachBottom:function(){this._nextScrollPage()},methods:{_initSearch:function(i){var a=this,n=i.key,c=void 0===n?"":n,d=i.darkText,u=i.unitEntrance,l=e(i,["key","darkText","unitEntrance"]);this._setKeyword(c,l);var p=this._handleDarkText(d),f=(p&&p[0]||{}).searchKey;this.searchKey=f,this.darkWords=p;"text"!==this.jumpType&&(c||f)||this._initSmartbox(c)&&o.event.emit("overflow-hidden");var v=(0,h.initPPMS)();Promise.all([(0,s.getSearchAddress)(this.is_o2o),(0,T.getSilverHairPromise)()]).then(function(e){var i=r(e,2)[1];if(a.firstLoad=!1,a.openSilverHair=i,1==a.scene)return a._initExtraTabs({hourReachTab:!0}),a._toggleExtraTab({cmd:"check",type:"hour-reach"});if("button"!==a.jumpType||!f)return a._refresh(t({key:c,unitEntrance:u},l),"",v);var s=p&&p[0]||{},o=s.entrance,n=s.customId,h=s.advertId;a.onSearch({detail:{as:1,enkwd:"",filt_type:"",key:f,pps:"",projectId:"",pvid:"",sf:20,version:"",unitEntrance:u,entrance:o,customId:n,advertId:h}})}),this.isReady=!0},getSilverHair:function(){var e=this;try{var t=getApp().silverHairInfo||{};(0,x.globalConfigGet)("elderly").then(function(r){r&&r.switchs&&r.switchs.search&&"1"==t.oldVersion?e.openSilverHair=!0:e.openSilverHair=!1}).catch(function(){e.openSilverHair=!1})}catch(e){this.openSilverHair=!1}},_syncAddrFromQuery:function(e){var t=e.wqAddr,r=e.wq_addr,i=e.syncAddr,a=e.sync_addr,o=t||r||"",n=!(!i&&!a);o&&(0,s.setWqAddrLocation)(o,{syncAddr:n})},_setKeyword:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r="",i="";if(n.ENV.isXcx)t.cid1?r=t.cid1:t.catid&&(r=t.catid.split("|")[0]);else{var s=t.filt_type||"";if(s&&(i=s.match(/(cid1|cid2|catid),([^;]*)/i))[2]){var a=/L(\d+)M\d+/i,o=i[2].split("||").map(function(e){var t=e.match(a);return t&&t[1]||""}).filter(function(e){return e});o.length&&(r=o[0])}}(i=e.match(/catid_str,,(\d+)/))&&(r?e="":r=i[1]||""),this._updateCategory(i||!e?r:""),this.keyword=e},onNavBack:function(){(0,d.reportItemExposureToMeridian)(),(0,d.reportStoreItemExposureToMeridian)();try{this.searchbar.isActive?wx.navigateBack():((0,d.reportClick)("W_jdgwxcx_searchresult_BackClick",{},{pageId:"W_jdgwxcx_searchresult_views"}),this.canSubscribe&&this.hitGraySubscribe?this.callSubscribeFun():wx.navigateBack())}catch(e){console.log(e),wx.navigateBack()}},subscriberFun:function(){var e=this,t={activityId:"",templateIds:"",sourceFrom:4};(0,k.subscriber)(t).then(function(t){console.log("get subscribe result======>",t),0==t&&(e.canSubscribe=!0)}).catch(function(e){console.log(e)})},callSubscribeFun:function(){(0,k.callSubscribe)(function(e,t){wx.navigateBack(),console.log("get subscribe success=====>",e)},function(e){console.log("get subscribe fail=====>",e),wx.navigateBack()})},onSetNavInfo:function(e){var t=e.detail||{},r=t.isSupportNav,i=t.navHeight,s=t.isSimplified,a={isSupportNav:r,isSimplified:s,navBarHeight:r?i:0};s&&Object.assign(a,{"navBarData.isCustom":!1}),this.$setData(a),(0,y.initHeader)(r,s)},onSearchBarActive:function(){(0,d.reportItemExposureToMeridian)(),(0,d.reportStoreItemExposureToMeridian)(),this._showSmartbox(),this.filterPanelVisible=!1,this.skuSwitch.visible=!1,o.event.emit("search-bar-active"),o.event.emit("overflow-hidden")},onKeywordChange:function(e){this.loading||(this.keyword=e.detail.value||"",!this.showSmartList&&this.keyword&&((0,d.reportExposure)("EXPOSE_SMART_LIST",{},{eparam:{SubPage:"Smartbox",keyword:this.keyword},pageId:"W_jdgwxcx_searchresult"}),this.showSmartList=!0),this.keyword||(this.showSmartList=!1))},onVersionChange:function(e){this.searchbar.version=e.detail.version||""},onSearch:function(e){var t=e.detail,r=t.key,i=t.sf,s=t.as,a=t.projectId,n=t.pps,c=t.filter,h=void 0===c?{}:c,d=t.version,u=void 0===d?"":d,l=t.pvid,p=void 0===l?"":l,f=t.enkwd,v=void 0===f?"":f,_=t.ptag,y=void 0===_?"":_,g=t.entrance,m=t.hotWare,S=t.topicTagId,k=void 0===S?"":S,w=t.topicCid3,x=void 0===w?"":w,T=t.topicText,b=void 0===T?"":T,E=t.customId,j=t.advertId,C=this.unitEntrance;r&&(b&&(this.topicText=b),this.ptag=y,1==this.scene||this._refresh({key:r,sf:i,as:s,projectId:a,pps:n,filt_type:h.filt_type,version:u,pvid:p,enkwd:v,entrance:g,hotWare:m,unitEntrance:C,tagId:k,topicCids:x,customId:E,advertId:j},"smartbox"),this._setKeyword(b||r),this._clearExtraKeys(),this._hideSmartbox(),o.event.emit("overflow-visible",{isRefresh:!0}))},onExtraKeyRemove:function(e){var t=e.detail.index,r=this._delExtraKey(t);if(r){if("virtual"===r.type)r.cmd="edit",r.value="";else{var i=this._getFilterItem(r.type,r.value);i&&(r.cmd="uncheck",r.id=i.id)}this._filter(r),this._filter({cmd:"confirm"})}},onChangeMode:function(){this.activeExtraTab||(this.listMode=1==this.listMode?2:1,this._updateLittleHorn(this.listMode),(0,d.reportClick)("CLICK_BAR_MODE_CHANGE",{},{eparam:(1==this.listMode?"列表":"宫格")+"_"+(3+this.extraTabs.length)+"_"+(5+this.extraTabs.length)}),(0,d.reportClick)("W_jdgwxcx_searchresult_ProductListViewmode",{},{eparam:{SubPage:"ProductList",buttonstate:1==this.listMode?0:1,keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"}))},onTopFilter:function(e){var t=e.detail||{};"edit"===t.cmd&&this._addExtraKey(t),this._filter(t)},onTopSearch:function(e){var t=e.detail||{},r=t.cmd,i=t.key;"refresh"==r&&(this._refresh({key:i,unitEntrance:this.unitEntrance}),this._clearExtraKeys()),this.keyword=i},_filter:function(e){if(console.log("%c-> ","color: #dd4a68",e),this._setFilter(e),"confirm"===e.cmd){(0,o.pageScrollTo)({scrollTop:0,duration:0}),this._scrollHeader(0);var t=e.data;this._updateSelectCar(t);var r=(0,l.getFilterParams)();this.activitySort="0",this.sortType=r&&j[r.sort_type]||"0",this._search({key:this.keyword,page:1,unitEntrance:this.unitEntrance,activitySort:"0"}),this._reviewExtraKeys()}(0,d.reportClick)("W_jdgwxcx_searchresult_ProductListSearchfilter",{},{eparam:{SubPage:"ProductList",keyWord:this.keyword,buttonstate:"0"},pageId:"W_jdgwxcx_searchresult"})},onFilter:function(e){var t=e.detail||{};this._filter(t)},onTab:function(e){var t=this;(0,d.reportItemExposureToMeridian)();var r=e.detail||{};this._toggleExtraTab(r),this.$setTimeout(function(){t._calcHeader()},50)},onManageCar:function(e){var t=e.detail||{};this._updateSelectCar({}),t&&t.url&&(this.jumpToCar=!0,this.$goto(t.url+"&omitH5Params=1"))},onAddCar:function(e){var t=e.detail||{};this._updateSelectCar({}),t&&t.url&&(this.jumpToCar=!0,this.$goto(t.url+"&omitH5Params=1"))},onShowFilterPanel:function(){this.filterPanelVisible=!0},onHideFilterPanel:function(){this.filterPanelVisible=!1,o.event.emit("overflow-visible")},onPartialPanel:function(e){var t=e.detail||{};this._partialFilterPanel(t)},seckillToSearch:function(){this.unitEntrance="",this.onSearchBarActive()},onStillSearch:function(){var e=a.SF_SEARCH_REPLACE,t=this.unitEntrance;this._refresh({key:this.keyword,sf:e,qp_disable:"yes",unitEntrance:t},"noresult"),this._clearExtraKeys(),(0,d.reportClick)("CLICK_NORESULT_AUTOFIX",{status:"replace"})},onSuggestSearch:function(e){var t=e.currentTarget.dataset.key,r=this.unitEntrance,i=a.SF_SEARCH_SUGGEST;this._refresh({key:t,sf:i,unitEntrance:r},"noresult"),this._clearExtraKeys(),this._setKeyword(t),(0,d.reportClick)("CLICK_NORESULT_AUTOFIX",{status:"suggest"})},onRecommendSearch:function(e){var t=e.currentTarget.dataset,r=t.key,i=t.index,s=a.SF_SEARCH_RECOMMEND,o=this.unitEntrance;this._refresh({key:r,sf:s,unitEntrance:o},"noresult"),this._clearExtraKeys(),this._setKeyword(r),(0,d.reportClick)("CLICK_NORESULT_RECOMMAND_"+(i+1),{ss_key:this.keyword,ss_onekey:this.searchTips.key,ss_otherkey:Array.isArray(this.searchTips.others)?this.searchTips.others.join(";"):""})},onRelatedKeySearch:function(e){var t=e.currentTarget.dataset.key,r=this.unitEntrance,i=a.SF_RELATED_WORD;this._refresh({key:t,sf:i,unitEntrance:r},"noresult"),this._clearExtraKeys(),this._setKeyword(t)},onToMedicine:function(){(0,d.reportClick)("CLICK_NORESULT_TO_YIYAO"),(0,o.toMiniProgram)({appId:"wx862d8e26109609cb",path:"pages/searchlist/searchlist?name="+this.keyword})},onAddCart:function(e){var t=e.detail;this.cartInfo.count=1*t.cart.mainSkuNum||0,this.cartInfo.canShow&&this.cartInfo.count&&!this.activeExtraTab&&this.isSupportNav&&(0,d.reportExposure)("W_jdgwxcx_searchresult_ProductListCartexpo",{},{eparam:{SubPage:"ProductList",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"})},onRetry:function(){this._search(this.searchError.reqParams)},onShowSkuSwitch:function(e){var t=e.detail||{},r=t.item,i=t.similar;this.skuSwitch={visible:!0,item:r,similar:i}},onHideSkuSwitch:function(){this.skuSwitch.visible=!1},onMidSearch:function(e){var t=e.detail||{},r=t.cmd,i=t.key,s=t.ptag;this.ptag=s,"refresh"==r?(this._refresh({key:i,unitEntrance:this.unitEntrance}),this._clearExtraKeys()):this._search({key:i,page:1,unitEntrance:this.unitEntrance}),this.keyword=i},onMidFilter:function(e){var t=e.detail||{};"edit"===t.cmd&&this._addExtraKey(t),this._filter(t)},onPageChange:function(e){var t=(e.detail||{}).index;if(t){var r=this.pageInfo.span;this._search({key:this.keyword,page:(t-1)*r+1,isReset:!0,unitEntrance:this.unitEntrance})}},_nextScrollPage:function(){if("hour-reach"===this.activeExtraTab);else{var e=this.pageInfo.page;if(e>=this.pageInfo.pageCount)return;if(e%this.pageInfo.span==0)return;this._search({key:this.keyword,page:e+1,unitEntrance:this.unitEntrance})}},onBackToTop:function(){(0,o.pageScrollTo)({scrollTop:0,duration:0}),(0,d.reportClick)("W_jdgwxcx_searchresult_ProductListGoTOP",{},{eparam:{SubPage:"ProductList",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"})},onToCart:function(){(0,o.xgoto)({xcx:"/pages/cart/cart/cart?sourceType="+w.SOURCE_TYPE,h5:"//p.m.jd.com/cart/cart.action?fromnav=1&sourceType="+w.SOURCE_TYPE}),(0,d.reportClick)("W_jdgwxcx_searchresult_ProductListCart",{},{eparam:{SubPage:"ProductList",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"})},onToFootprint:function(){(0,o.xgoto)({h5:"https://wqs.jd.com/search/searchfootprint.shtml?ptag=7429.6.32#level1=1"}),(0,d.reportClick)("W_jdgwxcx_searchresult_ProductListViewHistory",{},{eparam:{SubPage:"ProductList",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"})},onShareAppMessage:function(){var e=this.pageInfo.resultCount||0;e>9999&&(e=(e/1e4).toFixed(1)+"万");var t=this.searchbar.category,r=t.id?t.name:this.keyword;return r&&e?this._getSearchShare(r,e):this._getIndexShare()},_getSearchShare:function(e,t){var r=e&&t?"搜索到"+t+"件“"+e+"”相关的京东优质商品":"京东购物，多·快·好·省",i=(0,l.getFilterParams)(),s=Object.assign({key:encodeURIComponent(e)},i),a=[];for(var o in s)s[o]&&a.push(o+"="+s[o]);return{title:r,path:"/pages/search/list/list"+(a.length?"?"+a.join("&"):"")}},_getIndexShare:function(){return{title:"京东购物，多·快·好·省",desc:"京东(JD.COM) - 正品低价、品质保障、配送及时、轻松购物！",path:"/pages/index/index"}},clockBody:function(e){this.showSupermarket&&e&&e.target&&"supermarket"!==e.target.id&&this.closeSupermaketFloat()},onMidTopicGray:function(e){this.isTopicGray=!0,this.midHeadImg=e&&e.detail&&e.detail.headImg}}};new i.WqVue(C);
},{isPage:true,isComponent:true,currentFile:'pages/search/list/list.js'});require("pages/search/list/list.js");$gwx29_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_39 || [];
function gz$gwx29_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'addr_container'])
Z([[7],[3,'addressId']])
Z([[7],[3,'areaId']])
Z([3,'onHideAddress'])
Z([[7],[3,'isVisible']])
Z([1,false])
Z(z[5])
Z([1,true])
Z([[7],[3,'token']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_39=true;
var x=['./pages/search/subPackages/address/address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_39_1()
var oFQ=_n('view')
_rz(z,oFQ,'class',0,e,s,gg)
var cGQ=_mz(z,'address-layer',['isDIYLayout',-1,'loadAddressList',-1,'adid',1,'areaid',1,'bind:closeAddress',2,'showAddressLayerFlag',3,'showBack',4,'showClose',5,'showOverseaTabBar',6,'token',7],[],e,s,gg)
_(oFQ,cGQ)
var oHQ=_n('privacy-popup')
_(oFQ,oHQ)
_(r,oFQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/address/address.wxml'] = [$gwx29_XC_39, './pages/search/subPackages/address/address.wxml'];else __wxAppCode__['pages/search/subPackages/address/address.wxml'] = $gwx29_XC_39( './pages/search/subPackages/address/address.wxml' );
	;__wxRoute = "pages/search/subPackages/address/address";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/address/address.js";define("pages/search/subPackages/address/address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../bases/page.js"),s=require("../../constants/constant.js");new a.JDPage({data:{isVisible:!1,addressId:"",areaId:"",token:s.ADDRESS_TOEKN},onLoad:function(a){var s=a||{},e=s.addressId,d=void 0===e?"":e,i=s.areaId,r=void 0===i?"":i;this.setData({isVisible:!0,addressId:d,areaId:r})},onHideAddress:function(){wx.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/address/address.js'});require("pages/search/subPackages/address/address.js");$gwx29_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_40 || [];
function gz$gwx29_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'brand_header'])
Z([1,false])
Z([[2,'!'],[[6],[[7],[3,'selected']],[3,'length']]])
Z([[2,'>'],[[6],[[7],[3,'selected_text']],[3,'length']],[1,20]])
Z([[2,'=='],[[7],[3,'type']],[1,'brand']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'brand']],[[2,'=='],[[7],[3,'modType']],[1,0]]])
Z([3,'bindscroll'])
Z([a,[3,'brand_list '],[[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,'brand']],[1,'skin'],[1,'']]])
Z([[7],[3,'top']])
Z([3,'true'])
Z(z[5])
Z([3,'i'])
Z([3,'code'])
Z([[7],[3,'letterList']])
Z([[2,'!='],[[7],[3,'i']],[1,0]])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'letter']],[[7],[3,'code']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'brand']],[[2,'=='],[[7],[3,'modType']],[1,0]]],[[2,'>='],[[6],[[7],[3,'list']],[3,'length']],[1,10]]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_40=true;
var x=['./pages/search/subPackages/brand/brand.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_40_1()
var aJQ=e_[x[0]].i
_ai(aJQ,x[1],e_,x[0],1,1)
var oNQ=_n('view')
_rz(z,oNQ,'class',0,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,1,e,s,gg)){xOQ.wxVkey=1
var fQQ=_v()
_(xOQ,fQQ)
if(_oz(z,2,e,s,gg)){fQQ.wxVkey=1
}
fQQ.wxXCkey=1
}
var oPQ=_v()
_(oNQ,oPQ)
if(_oz(z,3,e,s,gg)){oPQ.wxVkey=1
}
xOQ.wxXCkey=1
oPQ.wxXCkey=1
_(r,oNQ)
var tKQ=_v()
_(r,tKQ)
if(_oz(z,4,e,s,gg)){tKQ.wxVkey=1
}
var eLQ=_v()
_(r,eLQ)
if(_oz(z,5,e,s,gg)){eLQ.wxVkey=1
}
var cRQ=_mz(z,'scroll-view',['bindscroll',6,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var hSQ=_v()
_(cRQ,hSQ)
if(_oz(z,10,e,s,gg)){hSQ.wxVkey=1
var oTQ=_v()
_(hSQ,oTQ)
var cUQ=function(lWQ,oVQ,aXQ,gg){
var eZQ=_v()
_(aXQ,eZQ)
if(_oz(z,14,lWQ,oVQ,gg)){eZQ.wxVkey=1
}
var b1Q=_v()
_(aXQ,b1Q)
var o2Q=function(o4Q,x3Q,f5Q,gg){
var h7Q=_v()
_(f5Q,h7Q)
if(_oz(z,18,o4Q,x3Q,gg)){h7Q.wxVkey=1
}
h7Q.wxXCkey=1
return f5Q
}
b1Q.wxXCkey=2
_2z(z,17,o2Q,lWQ,oVQ,gg,b1Q,'item','idx','')
eZQ.wxXCkey=1
return aXQ
}
oTQ.wxXCkey=2
_2z(z,13,cUQ,e,s,gg,oTQ,'code','i','')
}
else{hSQ.wxVkey=2
}
hSQ.wxXCkey=1
_(r,cRQ)
var bMQ=_v()
_(r,bMQ)
if(_oz(z,19,e,s,gg)){bMQ.wxVkey=1
}
var o8Q=_v()
_(r,o8Q)
var c9Q=_oz(z,21,e,s,gg)
var o0Q=_gd(x[0],c9Q,e_,d_)
if(o0Q){
var lAR=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
o8Q.wxXCkey=3
o0Q(lAR,lAR,o8Q,gg)
gg.f=cur_globalf
}
else _w(c9Q,x[0],62,14)
tKQ.wxXCkey=1
eLQ.wxXCkey=1
bMQ.wxXCkey=1
aJQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/brand/brand.wxml'] = [$gwx29_XC_40, './pages/search/subPackages/brand/brand.wxml'];else __wxAppCode__['pages/search/subPackages/brand/brand.wxml'] = $gwx29_XC_40( './pages/search/subPackages/brand/brand.wxml' );
	;__wxRoute = "pages/search/subPackages/brand/brand";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/brand/brand.js";define("pages/search/subPackages/brand/brand.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,s){return e in t?Object.defineProperty(t,e,{value:s,enumerable:!0,configurable:!0,writable:!0}):t[e]=s,t}var e=require("../../../../bases/page.js"),s=require("../../path.js"),i=getApp();new e.JDPage({data:{max:6,selected:[],selected_text:"",list:[],letterList:[],extendFields:[],extendIdx:0,type:"brand",modType:0,top:0,curLetter:"",displayLetter:""},onLoad:function(t){var e=t.title,i=void 0===e?"":e,n=t.list,a=void 0===n?[]:n,r=t.extendFields,l=void 0===r?[]:r,d=t.type,o=void 0===d?"brand":d,c=t.index;this.PtagConstants=s.Ptag,this._letterPos={},a.length?(this.index=c,this.initSelectedExtendList(a,l,o,c),wx.setNavigationBarTitle({title:i}),this.bindscroll=this.helper.throttle(this.bindscroll,200),/(iPhone|iPad|iPod|iOS)/i.test(getApp().systemInfo.system)||(this.bindscroll=this.helper.debounce(this.bindscroll,200)),this.isEexcScroll=!0):wx.navigateBack({delta:1})},onTapFilterMode:function(t){var e=t.currentTarget.dataset.type;this.setData({modType:e,top:0})},onTapLetter:function(t){var e=this,s=t.currentTarget.dataset.letter,i=this._letterPos[s].pos;this.isEexcScroll=!1,this.setData({curLetter:s,top:i},this.helper.debounce(function(){e.isEexcScroll=!0},500))},bindscroll:function(t){var e=this,s=this.data.letterList,i=t.detail.scrollTop,n=void 0;Object.keys(this._letterPos).some(function(t){if(e._letterPos[t].pos>i)return!0;n=t}),i<10&&Array.isArray(s)&&(n=s[0]);var a={displayLetter:n};this.isEexcScroll&&(a.curLetter=n),this.setData(a)},initSelectedExtendList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],s=this,i=arguments[2],n=arguments[3],a=[],r=[];e[n].selected.forEach(function(t){a.push(t.valuename)});var l={list:t=t.map(function(t){var e={text:t.valuename,id:t.valueid,selected:-1!=a.findIndex(function(e){return e==t.valuename})};return"brand"==i&&(r.push(t.letter),e.letter=t.letter),e}),type:i,extendFields:e,extendIdx:n};if("brand"==i){var d=0;(r=Array.from(new Set(r)).sort()).map(function(e,i){s._letterPos[e]={items:[],len:0},t.map(function(t){e==t.letter&&s._letterPos[e].items.push(t)}),s._letterPos[e].len=s._letterPos[e].items.length,s._letterPos[e].pos=45*d+32*i,d+=s._letterPos[e].items.length}),Object.assign(l,{letterList:r,curLetter:r[0],displayLetter:r[0]})}this.setData(l),this.setSelectedList()},onTapItem:function(e){var s=e.currentTarget.dataset,i=s.idx,n=s.status,a=this.data,r=a.list,l=a.selected,d=a.max,o=a.type,c=a.extendIdx,h=a.extendFields,u="个";switch(o){case"brand":u="个品牌";break;case"size":u="种尺码/尺寸";break;case"color":u="种颜色"}if(!r[i].selected&&l.length>=d||h.length>0&&h[c].selected.length>d)this.toast.show({icon:this.toast.ICON.WARNING,content:"最多选"+d+u+"哦"});else{this.setData(t({},"list["+i+"].selected",!r[i].selected));var p=this.data.list;h[c].selected=[],p.forEach(function(t){t.selected&&h[c].selected.push({valuename:t.text,valueid:t.id})}),this.setData({extendFields:h}),0==n&&"ext"==o?this.$report("SEARCH_TAB_EXTEND_CHECKED"):this.$report("SEARCH_TAB_EXTEND_CANCEL"),this.setSelectedList()}},setSelectedList:function(){var t=this.data.list.filter(function(t){return t.selected}).map(function(t){return t.text});this.setData({selected:t,selected_text:t.join("，")})},onConfirm:function(){var t=this.data.extendFields;this.$pages=getCurrentPages(),this.$pages.length>1&&(this.$prev=this.$pages[this.$pages.length-2]),i.event.emit("filter:extend",t),this.$report("SEARCH_TAB_EXTEND_CONFRIM"),wx.navigateBack({delta:1})},onReset:function(){var t=this.data,e=t.list,s=t.extendFields;s[this.index].selected=[],e.forEach(function(t){t.selected=!1}),this.setData({list:e,extendFields:s}),this.setSelectedList()}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/brand/brand.js'});require("pages/search/subPackages/brand/brand.js");$gwx29_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_41 || [];
function gz$gwx29_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'onTapCate'])
Z([a,[3,'category_item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'active']],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'sub_item'])
Z([[6],[[7],[3,'item']],[3,'childs']])
Z([[6],[[7],[3,'item']],[3,'active']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_41=true;
var x=['./pages/search/subPackages/category/category.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_41_1()
var tCR=_v()
_(r,tCR)
var eDR=function(oFR,bER,xGR,gg){
var fIR=_mz(z,'view',['bindtap',2,'class',1,'data-id',2],[],oFR,bER,gg)
var cJR=_v()
_(fIR,cJR)
var hKR=function(cMR,oLR,oNR,gg){
var aPR=_v()
_(oNR,aPR)
if(_oz(z,7,cMR,oLR,gg)){aPR.wxVkey=1
}
aPR.wxXCkey=1
return oNR
}
cJR.wxXCkey=2
_2z(z,6,hKR,oFR,bER,gg,cJR,'sub_item','index','')
_(xGR,fIR)
return xGR
}
tCR.wxXCkey=2
_2z(z,1,eDR,e,s,gg,tCR,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/category/category.wxml'] = [$gwx29_XC_41, './pages/search/subPackages/category/category.wxml'];else __wxAppCode__['pages/search/subPackages/category/category.wxml'] = $gwx29_XC_41( './pages/search/subPackages/category/category.wxml' );
	;__wxRoute = "pages/search/subPackages/category/category";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/category/category.js";define("pages/search/subPackages/category/category.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/page.js"),a=require("../../path.js"),e=getApp();new t.JDPage({data:{active_cate:"",sub_cate:"",list:[]},onLoad:function(t){var e=t.list,i=void 0===e?[]:e,s=t.id,n=void 0===s?"":s;i.length?(this.setList(i,n),wx.setNavigationBarTitle({title:"分类"}),this.PtagConstants=a.Ptag):wx.navigateBack({delta:1})},setList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments[1];a?t=t.map(function(t){return t.active=!!t.childs.find(function(t){return t.id==a}),t}):t[0]&&(t[0].active=!0),this.setData({sub_cate:a,list:t})},onTapCate:function(t){var a=t.currentTarget.dataset.id,e=this.data.list;e=e.map(function(t){return t.id==a?t.active=!t.active:t.active=!1,t}),this.setData({list:e})},onTapSubCate:function(t){var a=t.currentTarget.dataset,i=a.id,s=a.name;if(this.$report("FILTER_SERVICE_DEFAULT_IN_CHECK"),this.data.sub_cate==i)return wx.navigateBack({delta:1});this.$pages=getCurrentPages(),e.event.emit("filter:cate",{id:i,name:s}),this.setData({sub_cate:i}),wx.navigateBack({delta:1})}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/category/category.js'});require("pages/search/subPackages/category/category.js");$gwx29_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_42 || [];
function gz$gwx29_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'wrap '],[[7],[3,'overflowHide']]])
Z([[7],[3,'loading']])
Z([[7],[3,'isSupportNav']])
Z([3,'onSetNavInfo'])
Z([[7],[3,'navBarData']])
Z([[2,'!'],[[7],[3,'isSimplified']]])
Z([[7],[3,'SEARCH_BAR_PTAG']])
Z([[7],[3,'addMark']])
Z([3,'onInputBlur'])
Z([3,'onInputFocus'])
Z([3,'onSearchKeyChange'])
Z([3,'onToSearch'])
Z([[6],[[7],[3,'isFocus']],[3,'status']])
Z(z[2])
Z([[6],[[7],[3,'keyInfo']],[3,'value']])
Z([[7],[3,'SEARCH_BAR_MAIDIAN']])
Z([3,'W_jdgwxcx_CouponSearch'])
Z([3,'搜索该优惠券适用商品'])
Z([3,'cart'])
Z([3,'onFixedFilter'])
Z([3,'onMoreFilter'])
Z([3,'filter-sort'])
Z([[7],[3,'filter']])
Z(z[14])
Z([[7],[3,'FIXED_FILTER_MAIDIAN']])
Z(z[16])
Z([[7],[3,'FIXED_FILTER_PTAG']])
Z([[7],[3,'venderId']])
Z(z[27])
Z([[7],[3,'tips']])
Z([[2,'!='],[[7],[3,'_status']],[1,'empty']])
Z([3,'list__wrapper'])
Z([3,'page_num'])
Z([3,'page_list'])
Z([[7],[3,'list']])
Z([3,'i'])
Z([3,'item'])
Z([[7],[3,'page_list']])
Z([3,'img'])
Z([3,'onTapGoodsItem'])
Z([[12],[[6],[[7],[3,'utils']],[3,'visitStyle']],[[5],[[5],[[6],[[7],[3,'item']],[3,'id']]],[[7],[3,'_last_visited']]]])
Z([[7],[3,'i']])
Z([[7],[3,'page_num']])
Z([[2,'+'],[1,'goods-item-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'goods_item_cover'])
Z([[6],[[7],[3,'item']],[3,'seckill']])
Z([[6],[[7],[3,'item']],[3,'adHotIconImg']])
Z([3,'goods_item_info'])
Z([3,'ttag'])
Z([[6],[[7],[3,'item']],[3,'titlePrefix']])
Z([3,'src'])
Z([[6],[[6],[[7],[3,'ttag']],[3,'size']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'attrs']])
Z(z[52])
Z([3,'goods_item_price'])
Z([3,'goods_item_price_amount'])
Z([[6],[[7],[3,'item']],[3,'yuyueHiddenPrice']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'yuyue']],[[6],[[6],[[7],[3,'item']],[3,'yuyue']],[1,1]]])
Z([[2,'||'],[[2,'>'],[[2,'*'],[[6],[[6],[[7],[3,'item']],[3,'price']],[1,0]],[1,1]],[1,0]],[[2,'>'],[[2,'*'],[[6],[[6],[[7],[3,'item']],[3,'price']],[1,1]],[1,1]],[1,0]]])
Z([[2,'<'],[[2,'-'],[[2,'*'],[[6],[[6],[[7],[3,'item']],[3,'price']],[1,0]],[1,1]],[1,10000]],[1,0]])
Z([3,'goods_item_price_mark'])
Z([[6],[[7],[3,'item']],[3,'isPingou']])
Z([3,'mark'])
Z([[6],[[7],[3,'item']],[3,'priceAffix']])
Z([3,'name'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'mark']],[3,'type']],[1,'image']],[[2,'>'],[[6],[[6],[[7],[3,'mark']],[3,'size']],[1,0]],[1,0]]])
Z([[12],[[6],[[7],[3,'utils']],[3,'getPriceAffixType']],[[5],[[5],[[6],[[7],[3,'mark']],[3,'name']]],[[4],[[5],[[5],[[5],[[5],[1,'专属价']],[1,'山姆价']],[1,'学生价']],[1,'PLUS价']]]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'mark']],[3,'size']],[1,0]],[1,0]])
Z(z[36])
Z([[6],[[7],[3,'mark']],[3,'items']])
Z(z[36])
Z([[12],[[6],[[7],[3,'utils']],[3,'getPriceAffixType']],[[5],[[5],[[6],[[7],[3,'mark']],[3,'name']]],[[4],[[5],[[5],[1,'券促销']],[1,'满减详细']]]]])
Z([3,'ctag'])
Z([[6],[[7],[3,'item']],[3,'commentPrefix']])
Z(z[50])
Z([[2,'>'],[[6],[[6],[[7],[3,'ctag']],[3,'size']],[1,0]],[1,0]])
Z([[6],[[7],[3,'item']],[3,'showCart']])
Z([[6],[[7],[3,'item']],[3,'isAd']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'_currentScreen']],[[7],[3,'max_screen']]],[[7],[3,'isFinished']]])
Z([[12],[[6],[[7],[3,'utils']],[3,'isDisplayPageMod']],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'list']]],[[7],[3,'max_page']]],[[7],[3,'_currentScreen']]],[[7],[3,'MAX_PAGE_SCREEN']]],[[7],[3,'_isDisplayPage']]],[[7],[3,'max_screen']]]])
Z([[7],[3,'showBack']])
Z([[7],[3,'COUPON_COUNT_PTAG']])
Z([[7],[3,'batch']])
Z([3,'onInitCart'])
Z([[7],[3,'discountInfo']])
Z([[7],[3,'from']])
Z([[7],[3,'isInitCart']])
Z([[7],[3,'isPlusCoupon']])
Z([[7],[3,'isZhekou']])
Z([[7],[3,'kind']])
Z([[7],[3,'COUPON_COUNT_MAIDIAN']])
Z(z[16])
Z([[7],[3,'usable']])
Z(z[27])
Z([[7],[3,'zhekouInfo']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_42=true;
var x=['./pages/search/subPackages/coupon/coupon.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_42_1()
var eRR=e_[x[0]].i
_ai(eRR,x[1],e_,x[0],3,2)
var bSR=_n('view')
_rz(z,bSR,'class',0,e,s,gg)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,1,e,s,gg)){oTR.wxVkey=1
}
else{oTR.wxVkey=2
var xUR=_v()
_(oTR,xUR)
if(_oz(z,2,e,s,gg)){xUR.wxVkey=1
var hYR=_mz(z,'nav-bar',['bindgetnavinfo',3,'navBarData',1],[],e,s,gg)
var oZR=_v()
_(hYR,oZR)
if(_oz(z,5,e,s,gg)){oZR.wxVkey=1
var c1R=_mz(z,'search-bar',['PtagMap',6,'addMark',1,'bind:inputBlur',2,'bind:inputFocus',3,'bind:searchKeyChange',4,'bind:toSearch',5,'isFocus',6,'isSupportNav',7,'key',8,'maidianMap',9,'pageId',10,'placeholder',11,'type',12],[],e,s,gg)
_(oZR,c1R)
}
oZR.wxXCkey=1
oZR.wxXCkey=3
_(xUR,hYR)
}
var o2R=_mz(z,'filter-sort',['bind:filter',19,'bind:jump',1,'class',2,'filter',3,'key',4,'maidian',5,'pageId',6,'ptag',7],[],e,s,gg)
_(oTR,o2R)
var oVR=_v()
_(oTR,oVR)
if(_oz(z,27,e,s,gg)){oVR.wxVkey=1
var l3R=_n('exhibition')
_rz(z,l3R,'venderId',28,e,s,gg)
_(oVR,l3R)
}
var fWR=_v()
_(oTR,fWR)
if(_oz(z,29,e,s,gg)){fWR.wxVkey=1
}
var cXR=_v()
_(oTR,cXR)
if(_oz(z,30,e,s,gg)){cXR.wxVkey=1
var t5R=_n('view')
_rz(z,t5R,'class',31,e,s,gg)
var o8R=_v()
_(t5R,o8R)
var x9R=function(fAS,o0R,cBS,gg){
var oDS=_v()
_(cBS,oDS)
var cES=function(lGS,oFS,aHS,gg){
var eJS=_mz(z,'view',['bindtap',39,'class',1,'data-index',2,'data-page',3,'id',4],[],lGS,oFS,gg)
var bKS=_n('view')
_rz(z,bKS,'class',44,lGS,oFS,gg)
var oLS=_v()
_(bKS,oLS)
if(_oz(z,45,lGS,oFS,gg)){oLS.wxVkey=1
}
var xMS=_v()
_(bKS,xMS)
if(_oz(z,46,lGS,oFS,gg)){xMS.wxVkey=1
}
oLS.wxXCkey=1
xMS.wxXCkey=1
_(eJS,bKS)
var oNS=_n('view')
_rz(z,oNS,'class',47,lGS,oFS,gg)
var oRS=_v()
_(oNS,oRS)
var cSS=function(lUS,oTS,aVS,gg){
var eXS=_v()
_(aVS,eXS)
if(_oz(z,51,lUS,oTS,gg)){eXS.wxVkey=1
}
eXS.wxXCkey=1
return aVS
}
oRS.wxXCkey=2
_2z(z,49,cSS,lGS,oFS,gg,oRS,'ttag','index','src')
var fOS=_v()
_(oNS,fOS)
if(_oz(z,52,lGS,oFS,gg)){fOS.wxVkey=1
var bYS=_v()
_(fOS,bYS)
if(_oz(z,53,lGS,oFS,gg)){bYS.wxVkey=1
}
bYS.wxXCkey=1
}
var oZS=_n('view')
_rz(z,oZS,'class',54,lGS,oFS,gg)
var x1S=_n('view')
_rz(z,x1S,'class',55,lGS,oFS,gg)
var o2S=_v()
_(x1S,o2S)
if(_oz(z,56,lGS,oFS,gg)){o2S.wxVkey=1
}
else if(_oz(z,57,lGS,oFS,gg)){o2S.wxVkey=2
}
else{o2S.wxVkey=3
var f3S=_v()
_(o2S,f3S)
if(_oz(z,58,lGS,oFS,gg)){f3S.wxVkey=1
var c4S=_v()
_(f3S,c4S)
if(_oz(z,59,lGS,oFS,gg)){c4S.wxVkey=1
}
c4S.wxXCkey=1
}
else{f3S.wxVkey=2
}
f3S.wxXCkey=1
}
o2S.wxXCkey=1
_(oZS,x1S)
var h5S=_n('view')
_rz(z,h5S,'class',60,lGS,oFS,gg)
var o6S=_v()
_(h5S,o6S)
if(_oz(z,61,lGS,oFS,gg)){o6S.wxVkey=1
}
var c7S=_v()
_(h5S,c7S)
var o8S=function(a0S,l9S,tAT,gg){
var bCT=_v()
_(tAT,bCT)
if(_oz(z,65,a0S,l9S,gg)){bCT.wxVkey=1
}
var oDT=_v()
_(tAT,oDT)
if(_oz(z,66,a0S,l9S,gg)){oDT.wxVkey=1
var xET=_v()
_(oDT,xET)
if(_oz(z,67,a0S,l9S,gg)){xET.wxVkey=1
}
xET.wxXCkey=1
}
var oFT=_v()
_(tAT,oFT)
var fGT=function(hIT,cHT,oJT,gg){
var oLT=_v()
_(oJT,oLT)
if(_oz(z,71,hIT,cHT,gg)){oLT.wxVkey=1
}
oLT.wxXCkey=1
return oJT
}
oFT.wxXCkey=2
_2z(z,69,fGT,a0S,l9S,gg,oFT,'item','index','item')
bCT.wxXCkey=1
oDT.wxXCkey=1
return tAT
}
c7S.wxXCkey=2
_2z(z,63,o8S,lGS,oFS,gg,c7S,'mark','index','name')
o6S.wxXCkey=1
_(oZS,h5S)
_(oNS,oZS)
var lMT=_v()
_(oNS,lMT)
var aNT=function(ePT,tOT,bQT,gg){
var xST=_v()
_(bQT,xST)
if(_oz(z,75,ePT,tOT,gg)){xST.wxVkey=1
}
xST.wxXCkey=1
return bQT
}
lMT.wxXCkey=2
_2z(z,73,aNT,lGS,oFS,gg,lMT,'ctag','index','src')
var cPS=_v()
_(oNS,cPS)
if(_oz(z,76,lGS,oFS,gg)){cPS.wxVkey=1
}
var hQS=_v()
_(oNS,hQS)
if(_oz(z,77,lGS,oFS,gg)){hQS.wxVkey=1
}
fOS.wxXCkey=1
cPS.wxXCkey=1
hQS.wxXCkey=1
_(eJS,oNS)
_(aHS,eJS)
return aHS
}
oDS.wxXCkey=2
_2z(z,37,cES,fAS,o0R,gg,oDS,'item','i','img')
return cBS
}
o8R.wxXCkey=2
_2z(z,34,x9R,e,s,gg,o8R,'page_list','page_num','')
var e6R=_v()
_(t5R,e6R)
if(_oz(z,78,e,s,gg)){e6R.wxVkey=1
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,79,e,s,gg)){b7R.wxVkey=1
}
e6R.wxXCkey=1
b7R.wxXCkey=1
_(cXR,t5R)
var a4R=_v()
_(cXR,a4R)
if(_oz(z,80,e,s,gg)){a4R.wxVkey=1
}
a4R.wxXCkey=1
}
else{cXR.wxVkey=2
}
var oTT=_mz(z,'good-count',['PtagMap',81,'batch',1,'bind:initCart',2,'discountInfo',3,'from',4,'isInitCart',5,'isPlusCoupon',6,'isZhekou',7,'kind',8,'maidianMap',9,'pageId',10,'usable',11,'venderId',12,'zhekouInfo',13],[],e,s,gg)
_(oTR,oTT)
xUR.wxXCkey=1
xUR.wxXCkey=3
oVR.wxXCkey=1
oVR.wxXCkey=3
fWR.wxXCkey=1
cXR.wxXCkey=1
}
var fUT=_n('privacy-popup')
_(bSR,fUT)
oTR.wxXCkey=1
oTR.wxXCkey=3
_(r,bSR)
var cVT=_v()
_(r,cVT)
var hWT=_oz(z,96,e,s,gg)
var oXT=_gd(x[0],hWT,e_,d_)
if(oXT){
var cYT=_1z(z,95,e,s,gg) || {}
var cur_globalf=gg.f
cVT.wxXCkey=3
oXT(cYT,cYT,cVT,gg)
gg.f=cur_globalf
}
else _w(hWT,x[0],178,14)
eRR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/coupon/coupon.wxml'] = [$gwx29_XC_42, './pages/search/subPackages/coupon/coupon.wxml'];else __wxAppCode__['pages/search/subPackages/coupon/coupon.wxml'] = $gwx29_XC_42( './pages/search/subPackages/coupon/coupon.wxml' );
	;__wxRoute = "pages/search/subPackages/coupon/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/coupon/coupon.js";define("pages/search/subPackages/coupon/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function i(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}var a=function(){function e(e,t){var i=[],a=!0,s=!1,r=void 0;try{for(var o,n=e[Symbol.iterator]();!(a=(o=n.next()).done)&&(i.push(o.value),!t||i.length!==t);a=!0);}catch(e){s=!0,r=e}finally{try{!a&&n.return&&n.return()}finally{if(s)throw r}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),s=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},r=require("../../../../bases/page.js"),o=require("../../common/js/base.js"),n=t(require("../../../../libs/emitter.js")),c=e(require("../../../../common/fe_helper.js")),u=e(require("../../models_old/search_coupon")),d=require("../../list/managers/report.manager.js"),l=require("../../common/js/utils"),h=require("../../common/js/refer.js"),p=require("../../list_old/sopMark.js"),_=require("./api.js"),g=require("./compute"),f=t(require("../../common/js/index.weapp")),C=require("../../../../common/fe_report/drasdk.js"),m=(require("../../common/js/runtime.js"),getApp().event),v=void 0,S=void 0,T={category:"CLICK_SC_BAR_CATEGORY",sort:"CLICK_SC_BAR_SORT",price:"CLICK_SC_BAR_PRICE",default:"CLICK_SC_DROP_SORT_DEFAULT",sales:"CLICK_SC_DROP_SORT_SALE",price_asc:"CLICK_SC_DROP_SORT_PRICE_ASC",price_desc:"CLICK_SC_DROP_SORT_PRICE_DESC",commentcount_desc:"CLICK_SC_DROP_SORT_COMMENT",price_item:"CLICK_SC_DROP_PRICE_ITEM",price_min:"CLICK_SC_DROP_PRICE_INPUT_MIN",price_max:"CLICK_SC_DROP_PRICE_INPUT_MAX"},I={filter:"W_jdgwxcx_CouponSearch_Tab"},y={cart:"CLICK_SC_SMARTBOX_CART",focus:"CLICK_SC_SMARTBOX_FOCUS",search:"CLICK_SC_SMARTBOX_SEARCH",cancel:"CLICK_SC_SMARTBOX_CANCEL",delete:"CLICK_SC_SMARTBOX_DELETE",clear:"CLICK_SC_SMARTBOX_DELETE"},P={click:"W_jdgwxcx_CouponSearch_SearchBoxClick"},k={close:"CLICK_SC_COUNT_CLOSE",check:"CLICK_SC_COUNT_CHECKED",uncheck:"CLICK_SC_COUNT_UNCHECKED",fold:"CLICK_SC_COUNT_FOLD",unfold:"CLICK_SC_COUNT_UNFOLD",cart:"CLICK_SC_COUNT_CART",pay:"CLICK_SC_COUNT_PAY",apay:"CLICK_SC_COUNT_APAY",back:"CLICK_SC_COUNT_BACK",oversea:"CLICK_SC_COUNT_OVERSEA",normal:"CLICK_SC_COUNT_NORMAL"},O={cart:"W_jdgwxcx_CouponSearch_GoToCart"},D="W_jdgwxcx_CouponSearch",L="W_jdgwxcx_CouponSearch_CardExpo";new r.JDPage({model:function(){return{from:"",keyInfo:{value:"",isSearch:!1},addMark:{status:!1,exec:!1},isFocus:{status:!1,exec:!1},isInitCart:{status:!1,exec:!1},reportInfo:{ss_mtest:"",ss_hccid1s:"",ss_hccid2s:"",ss_hccid3s:""}}},data:{exposureArr:[],navBarData:{pageKey:"search_coupon",isShowCapsule:!1,isHalfCapsule:!0,isCustom:!0,title:"券购搜索",backgroundOpacity:"1"},navBarHeight:64,isSupportNav:!0,isSimplified:!1,SEARCH_BAR_PTAG:y,SEARCH_BAR_MAIDIAN:P,overflowHide:"",filter:{sort:"default",panel:{},value:{}},FIXED_FILTER_PTAG:T,FIXED_FILTER_MAIDIAN:I,tips:"",validityTips:[],timer:["00","00","00"],loading:!1,showBack:!1,venderId:"",isZhekou:!1,zhekouInfo:[],discountInfo:{quota:0,discount:0},usable:!0,max_page:1,max_screen:1,list:[],pageArray:[],isFinished:!1,errCode:"",_last_visited:"",_status:"normal",_currentScreen:1,_isDisplayPage:!1,MAX_PAGE_SCREEN:10,COUPON_COUNT_PTAG:k,COUPON_COUNT_MAIDIAN:O,isPlusCoupon:!1},onLoad:function(e){this.emitter=new n.default,this._initEvent(),this._loading=!1,this._currentPage=1,this._priceTagObj={},this.tempListData=[],this.pageSize=this._getPageSize(),this.emitter.on("search:filter",this.onFilterPanel.bind(this)),this._observer=(0,d.observer)(),this.initSearch(e),this.manualJDReportPV=!0,this.cancelUnifyReport=!0,this._meridianReport=(0,d.getMeridian)();try{(0,h.initReferAndSourceType)(e.sourceType)}catch(e){console.log(e)}try{(0,f.default)({channel:"search-applets-new",actionType:"coupon"},[],{})}catch(e){console.log(e)}},onUnload:function(){(0,d.reportsubPagesItemExposureToMeridian)(this.data,D,L),m.off("overflow-hidden"),m.off("overflow-visible"),this.$clearTimeout(this._timerTimeout),this._observer.clear()},onReady:function(){this.onTapGoodsItem=this.helper.throttle(this.onTapGoodsItem,1e3),this.onPickerChange=this.helper.throttle(this.onPickerChange,300),this.onPageScroll=this.helper.throttle(this.onPageScroll,100)},onShow:function(){try{var e=getCurrentPages(),t=e&&e[e.length-1]||{},i=t.pageParams&&t.pageParams.batch,a=t.pageParams&&t.pageParams.sourceType,s={batch:i||"",sourceType:a||""};(0,d.reportMeridianPv)({pageId:"W_jdgwxcx_CouponSearch",pparam:JSON.stringify(s),url:"pages/search/subPackages/coupon/coupon"})}catch(e){console.log(e)}this._initValidityTips()},onHide:function(){(0,d.reportsubPagesItemExposureToMeridian)(this.data,D,L)},_initEvent:function(){var e=this,t=this.createSelectorQuery().selectViewport();m.on("overflow-hidden",function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];S=!0,e.$setTimeout(function(){t.scrollOffset(function(t){v=t.scrollTop,wx.pageScrollTo({scrollTop:0,duration:0}),e.setData({overflowHide:"overflow-hidden"})}).exec()},0)});var i=null;m.on("overflow-visible",function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];e.setData({overflowHide:""},function(){wx.pageScrollTo({scrollTop:v,duration:0}),e.$clearTimeout(i),i=e.$setTimeout(function(){S=!1},100)})})},_getPageSize:function(){var e=getApp();return/(iPhone|iPad|iPod|iOS)/i.test(e.systemInfo.system)&&"wifi"==e.networkType?20:10},onSetNavInfo:function(e){var t=e.detail,i=t.isSupportNav,a=t.navHeight,s=t.isSimplified,r={isSupportNav:i,isSimplified:s,navBarHeight:i?a:0};s&&Object.assign(r,{"navBarData.isCustom":!1}),this.setData(r)},onPageScroll:function(e){if(!S){var t=e.scrollTop>800;t!=this.data.showBack&&this.setData({showBack:t})}},onReachBottom:function(){this._loading||this._getNextPage()},_getNextPage:function(){var e=this.data,t=e.list,i=e.max_page,a=e.MAX_PAGE_SCREEN,s=e._currentScreen,r=e.keyInfo.value,o=this._currentPage;t.length!=a&&i!=(s-1)*a+t.length&&this.getSearchList(r,{tag:!0,page:o,sku:this.data.sku||""})},onPickerChange:function(e){var t=this.data,i=t.max_page,a=t.MAX_PAGE_SCREEN,s=t._currentScreen,r=this._currentPage,o=e.detail.value,n=e.currentTarget.dataset.type;if(o=parseInt(o),"change"==n)s=o+1,r=o*a+1;else if("prev"==n){if(r<=1)return;r=((s-=1)-1)*a+1}else if("next"==n){if(r>i)return;r=s*a+1,s+=1}this._currentPage=r;var c=[],u=s-1;this.tempListData[u]&&this.tempListData[u].length>0&&(c=this.tempListData[u],this.onBack2Top()),this.setData({list:c,_currentScreen:s}),this.getSearchList(this.data.keyInfo.value,{tag:!0,page:this._currentPage,sku:this.data.sku||""},this.onBack2Top)},initSearch:function(e){var t=e.batch,i=e.kind,a=e.key,s=void 0===a?"":a,r=e.from,o=e.sku,n=void 0===o?"":o;if(!t)return wx.navigateBack({delta:1});var c={batch:t,sku:n};r&&(c.from=r),i&&(c.kind=i);var u=s.trim();u&&(c["keyInfo.value"]=u),this.searchKey(u,{coupon_kind:i,coupon_batch:t,from:r,sku:n},!0),this.setData(c)},searchKey:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments[2],a=this.data.keyInfo.value,s=void 0===a?"":a;this.setData({"filter.sort":"default","filter.value":{}}),this._currentPage=1;var r=e||s,o=Object.assign(t,{isFirstLoad:!0});this.getSearchList(r,o,this.onBack2Top,i)},_initTips:function(e,t){var i=this;u.getCouponInfo(e).then(function(e){e=e||{},i._limitType=e.limitType,i._addDays=e.addDays,i._beginTime=e.beginTime||0,i._endTime=e.endTime||0;var a=i.initPlusCoupon(t,e);!a&&i._initValidityTips();var s=(0,g.handleCoupon)(e,a),r=s.tips,o=s.isInitCart,n=s.venderId,c=s.isZhekou,u=s.zhekouInfo,d=s.discountInfo;i.setData({tips:r,isInitCart:o,venderId:n,isZhekou:c,zhekouInfo:u,discountInfo:d,isPlusCoupon:a})})},_initValidityTips:function(){var e=this._limitType,t=this._beginTime,i=this._endTime;1==e||(0==e?this._setValidityTips(0,i):5==e&&this._setValidityTips(t,i))},_setValidityTips:function(e,t){var i=c.getServerTime(),a={validityTips:[],usable:!0};if(e>0&&i<e){a.usable=!1;var s=parseInt((e-i)/1e3);s<259200?(a.validityTips=["，","该优惠券","{timer}","后生效"],this._setTimer(s)):a.validityTips=["，","该优惠券",(0,l.formatDate)(e,"yyyy年MM月dd日h时"),"生效"]}else if(t>0&&i>t)a.usable=!1,a.validityTips=["，","该优惠券已过期"];else if(t>0){var r=parseInt((t-i)/1e3);r<259200&&(a.validityTips=["，","该优惠券","{timer}","后过期"],this._setTimer(r))}this.setData(a)},_setTimer:function(e){var t=this;if(e){var i=function(e){var t=e%60,i=parseInt(e/60),a=i%60;return[parseInt(i/60),a,t].map(function(e){return("0"+e).slice(-2)})};this.$clearTimeout(this._timerTimeout),function a(){t._timerTimeout=t.$setTimeout(function(){e-=1,t.setData({timer:i(e)}),a()},1e3)}()}},onTapGoodsItem:function(e){var t=e.currentTarget.dataset,i=t.page,a=t.index,r=this.data.list[i][a],n=r.id,c=r.isPingou,u=r.img,l=r.title,h=r.price,p=r.isjx,_=r.yuyue,g=r.recipe,f=r.sign,C=r.type,m=r.openEmbedded,v=r.catid,S=r.isAd,T=r.click_url,I=r.csid,y=r.adClickOpId,P=this.data.reportInfo;if(S&&T)try{(0,d.reportAd)(T,{csid:I},{bizId:759,opId:y,draOpId:7})}catch(e){console.log("【广告点击异常】",e)}this.setData({_last_visited:n});var k={isPingou:c,isJx:p,useH5:_&&"预售"==_[0]||g||f},O=s({sf:0,skuid:n,pos:a+1,hasPvReport:!0},P),D=Array.isArray(h)&&h.join(".")||"";if("embedded"==C){var L=m&&m.jumpUrl||"https://m.healthjd.com/s/EvaluationManage/DoctorDetail?hy_entry=MiniJD_Search&skuId=";(0,o.toHalfProgram)({appId:m&&m.appId||"wx86d0797d34f56442",path:"/pages/login/wv-common/wv-common?h5_url="+encodeURIComponent(L)+n,errorMsg:"当前微信版本过低，无法支持跳转，请在微信搜索“京东互联网医院”进入小程序购买"})}else this.$gotoItem({sku:n,cover:u,name:l,price:D,isCouponSearch:!0},k);var x=getCurrentPages(),b=x&&x[x.length-1]||{},E=b.pageParams&&b.pageParams.sourceType||"";(0,d.reportClick)("CLICK_SC_ITEM",O),(0,d.reportClick)("W_jdgwxcx_CouponSearch_Card",null,{eparam:{skuid:n,third_category_id:v,price:D,sourceType:E},pageId:"W_jdgwxcx_CouponSearch"})},addToCart:function(e){var t=this,i=e.currentTarget.dataset,a=i.id,s=i.price,r=i.catid;try{(0,C.draCustomInitReport)({opId:5})}catch(e){console.log("【烛笼异常上报失败】",e)}u.couponAddCart({skuId:a},function(e,i){if(e){try{var a=e||{},s=a.code,r=void 0===s?"-1":s,o=a.message,n=void 0===o?"":o,c=a.errMsg,u=void 0===c?"":c;(0,C.draCustomErrorReport)({opId:5,code:r,message:n,errMsg:u})}catch(e){console.log("【烛笼异常上报失败】",e)}t.toast.show({icon:t.toast.ICON.INFO,content:e&&e.cartJson&&e.cartJson.resultMsg||"添加失败"})}else if(i){t.toast.show({icon:t.toast.ICON.SUCCESS,content:"添加成功"});var d={addMark:{status:!0,exec:!0},isInitCart:{status:!0,exec:!0}};t.setData(d)}});var o=getCurrentPages(),n=o&&o[o.length-1]||{},c=n.pageParams&&n.pageParams.sourceType||"";(0,d.reportClick)("CLICK_SC_ITEM_CART",{sku_id:a});var l=Array.isArray(s)&&s.join(".")||"";(0,d.reportClick)("W_jdgwxcx_CouponSearch_AddToCart",{},{eparam:{skuid:a,third_category_id:r,price:l,sourceType:c},pageId:"W_jdgwxcx_CouponSearch"})},getGoodsListDetails:function(e,t,r,o,n,c,u){var d=this,l=getCurrentPages(),h=l&&l[l.length-1]||{},f=h.pageParams&&h.pageParams.sourceType||"",C=u||{},m="0"===C.comment_degrade,v="0"===C.presale_degrade;console.log("isCommentDegrade",m,"isPresaleDegrade",v,u,"priceStockSwitch",c),Promise.all([(0,_.getStockPriceList)(c?[]:e),(0,_.getCommentsList)(m?[]:e),(0,_.getYuYueTag)(r,o,n,v),(0,_.getYuYueHiddenPrice)(v?[]:r)]).then(function(e){var r=a(e,4),o=r[0],n=o.stock,l=void 0===n?{}:n,h=o.price,C=void 0===h?{}:h,m=r[1],v=r[2],S=r[3],T=d.data.list[t];if(Array.isArray(T)&&0!=T.length){var I=(0,g.handleExtraSkuInfo)(T,{stock:l,price:C,comments:m,yuyue:v,yuyueHiddenList:S,priceStockSwitch:c,degradeSet:u},{priceTagObj:d._priceTagObj}),y=I.list,P=I.skuInfo,k=I.priceTagObj;d._priceTagObj=k,(0,_.getLocalStoreList)(P).then(function(e){y.forEach(function(t){if(-1!=e.findIndex(function(e){return e==t.id})){var i="//img11.360buyimg.com/jdphoto/s68x28_jfs/t7507/91/1460204614/1824/e64a9c4b/599cf570Ncd27b2f9.png",a=(0,p.getJfsImgSize)(i);t.commentPrefix.push({src:i,size:a}),t.commentPrefix=t.commentPrefix.slice(0,2)}}),d.setData(i({},"list["+t+"]",y),function(){setTimeout(function(){try{y.forEach(function(e){d._observer.add(d,"#goods-item-"+e.id,s({},e,{sourceType:f}),d.data)})}catch(e){console.log(e)}},1e3)})})}})},setSearchList:function(e){var t=this,i=e.itemList,a=e.pageCount,s=e.pageIndex,r=e.isPlusMember,o=e.priceStockSwitch,n=e.degradeSet;a=parseInt(a),s=parseInt(s);var c=this.data,u=c._currentScreen,d=c.MAX_PAGE_SCREEN,l=(0,g.handleSkuList)(i,s,{priceTagObj:this._priceTagObj,isPlusMember:r}),h=l.list,p=l.skuIds,_=l.yuYueSkuIds,f=l.yushouSkusIds,C=l.yuyueSkusIds,m=l.priceTagObj;if(this._priceTagObj=m,0!=h.length||0!=s){var v={max_page:a},S=this.data.list.some(function(e){return!e}),T=this.data.list.map(function(e){return e||[]});S?(T[s-1]=h,v.list=T):v["list["+(s=s-1-(u-1)*d)+"]"]=h,this.getGoodsListDetails(p,s,_,C,f,o,n);var I=u-1;this.tempListData[I]?this.tempListData[I].push(h):this.tempListData[I]=[h],this.setData(v,function(){t.setData({_isDisplayPage:!0})})}else this.setData({"list[0]":h,max_page:a})},initPlusCoupon:function(e,t){var i=t||{},a=i.couponType,s=i.couponStyle,r=i.couponKind;return!(!e||!e.batchExtMap||"100-1"!=e.batchExtMap[31]||"224"!=e.batchExtMap[32]||0!=s||1!=a||1!=r)},getSearchList:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=this,a=arguments[2],s=arguments[3];if(!this._loading){var r={_status:"loading",_isDisplayPage:!1},o=this.data,n=o.MAX_PAGE_SCREEN,c=o.batch,u=o.kind,l=o.reportInfo,h=t.isFirstLoad;h&&(this.tempListData=[],this._currentPage=1,r=Object.assign(r,{list:[],isFinished:!1,_currentScreen:1})),this.setData(r);var p=this.pageSize,g=this.data.filter.sort||"default",f=this.data.filter.value||{};t=Object.assign({sortType:g,size:p},f,t);try{this.data.exposureArr.length&&(0,d.reportsubPagesItemExposureToMeridian)(this.data,D,L)}catch(e){console.log(e)}this._loading=!0,(0,_.getSearchData)(e,c,u,t).then(function(e){i._loading=!1;var r=(e||{}).hourCoupon;if(r&&r.jumpUrl)i.$goto(r.jumpUrl,"redirectTo");else{var o=e.pageCount,c=e.pageIndex,u=e.mtest,d=void 0===u?"":u,p=e.HcCid1s,_=void 0===p?"":p,g=e.HcCid2s,f=void 0===g?"":g,C=e.HcCid3s,m=void 0===C?"":C,v=e.truePromotion,S=void 0===v?{}:v;s&&i._initTips(t.coupon_batch,S),i._currentPage+=1;var T={_isDisplayPage:!1};if(h&&i.setFilterData(e),!e.itemList.length&&!t.hasOwnProperty("tag"))return i.setNoResult(),T=Object.assign(T,{max_page:1,max_screen:1}),void i.setData(T);if(o==c&&(T.isFinished=!0),h){for(var I=[],y=Math.ceil(parseInt(o)/n),P=1;P<=y;P++)I.push("第"+P+"页");(T=Object.assign(T,{pageArray:I,max_screen:y,reportInfo:Object.assign(l,{ss_mtest:d,ss_hccid1s:_.join(";"),ss_hccid2s:f.join(";"),ss_hccid3s:m.join(";")})})).pageArray=I,T.max_screen=y}T.status="normal",i.setData(T),i.setSearchList(e),a&&a.call(i,"goTop")}},function(e){i._loading=!1,i.showError(e)})}},setFilterData:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,_.getFilterItem)(this.data.batch).then(function(i){var a=i.comonList,s=void 0===a?[]:a,r=i.cid2List,o=void 0===r?[]:r,n=i.price,c=void 0===n?[]:n;e.setData({"filter.panel":{extendFields:s.filter(function(e){return e}).slice(0,10),category:o,price:c,filter:t.filter}})}).catch(function(){})},setNoResult:function(){this.setData({_status:"empty"})},showError:function(e){var t=e.code,i=void 0===t?"":t;this.setData({_status:"error",errCode:i})},onAddMark:function(e){var t=e.detail.addMark;this.setData({addMark:t})},onReachBottomEvent:function(e){var t=e.detail.isReachBottom;this.setData({isReachBottom:t})},onToSearch:function(e){var t=e.detail.value;this.setData({keyInfo:{value:t,isSearch:!0},isFocus:{status:!1,exec:!1}});var i={sku:this.data.sku||""};this.searchKey(t,i),m.emit("dropdown-hide")},onSearchKeyChange:function(e){var t=e.detail.value;this.setData({keyInfo:{value:t,isSearch:!1}})},onInputFocus:function(e){var t=e.detail.isFocus.status;this.setData({isFocus:{status:t,exec:!1}}),m.emit("dropdown-hide")},onInputBlur:function(){this.setData({isFocus:{status:!1,exec:!1}})},onFilterPanel:function(e){this.setData({"filter.value":JSON.parse(JSON.stringify(e))}),this._currentPage=1,this.getSearchList(this.data.keyInfo.value,{isFirstLoad:!0,sku:this.data.sku||""},this.onBack2Top)},onFixedFilter:function(e){var t=e.detail||{},i=t.cmd,a=t.type,s=t.value,r=t.name;"confirm"===i&&this.getSearchList(this.data.keyInfo.value,{isFirstLoad:!0,sku:this.data.sku||""},this.onBack2Top);var o="";switch(a){case"sort":this.setData({"filter.sort":s});break;case"category":this.setData({"filter.value.catid":{id:s,name:r}});break;case"price":o="reset"===i?"":s,this.setData({"filter.value.price":o})}},onMoreFilter:function(){var e=this.data.filter.panel||{},t=this.data.filter.value||{};Object.keys(e).length&&this.$goto("/pages/search/subPackages/filter/index",{data:e,service:t.service||[],extendFields:t.extendFields,catid:t.catid||{},price:t.price,key:this.data.keyInfo.value||"",source:"coupon",reportMap:{confirm:"CLICK_SC_FILTER_CONFIRM",reset:"CLICK_SC_FILTER_RESET"}})},onRetrySearch:function(){this.setData({_status:"loading"});var e={page:this.data.list.length+1,filtered:{},sku:this.data.sku||""};Object.keys(this.data.filter.panel).length||(e.isFirstLoad=!0),this.getSearchList(this.data.keyInfo.value,e)},onBack2Top:function(e){wx.pageScrollTo({scrollTop:0}),"goTop"!=e&&(0,d.reportClick)("CLICK_SC_OTHER_BACK_TOP")}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/coupon/coupon.js'});require("pages/search/subPackages/coupon/coupon.js");$gwx29_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_43 || [];
function gz$gwx29_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'loading']])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'exchange'])
Z([3,'onScrollBottom'])
Z([3,'exchange__wrap'])
Z([3,'true'])
Z([3,'110'])
Z([3,'false'])
Z(z[9])
Z([[7],[3,'itemList']])
Z([3,'wareid'])
Z([3,'exchange__list_item'])
Z([3,'onToItem'])
Z([3,'exchange__list_item_img'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'wareid']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'stock']]])
Z(z[16])
Z([3,'exchange__list_item_info'])
Z(z[18])
Z(z[19])
Z([[6],[[7],[3,'item']],[3,'stock']])
Z([3,'exchange__list_item_price'])
Z([[6],[[6],[[7],[3,'item']],[3,'eredisprice']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'showDredisprice']])
Z([[7],[3,'showLayer']])
Z([[7],[3,'checkGoodsList']])
Z(z[19])
Z([3,'checkGoodsWithList'])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z(z[18])
Z(z[19])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_43=true;
var x=['./pages/search/subPackages/exchange/index.wxml','/common/modal/modal.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_43_1()
var l1T=e_[x[0]].i
_ai(l1T,x[1],e_,x[0],2,2)
_ai(l1T,x[2],e_,x[0],3,2)
var e4T=_v()
_(r,e4T)
var b5T=_oz(z,1,e,s,gg)
var o6T=_gd(x[0],b5T,e_,d_)
if(o6T){
var x7T=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
e4T.wxXCkey=3
o6T(x7T,x7T,e4T,gg)
gg.f=cur_globalf
}
else _w(b5T,x[0],4,14)
var o8T=_v()
_(r,o8T)
var f9T=_oz(z,3,e,s,gg)
var c0T=_gd(x[0],f9T,e_,d_)
if(c0T){
var hAU=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
o8T.wxXCkey=3
c0T(hAU,hAU,o8T,gg)
gg.f=cur_globalf
}
else _w(f9T,x[0],5,14)
var a2T=_v()
_(r,a2T)
if(_oz(z,4,e,s,gg)){a2T.wxVkey=1
}
var t3T=_v()
_(r,t3T)
if(_oz(z,5,e,s,gg)){t3T.wxVkey=1
var oBU=_n('view')
_rz(z,oBU,'class',6,e,s,gg)
var oDU=_mz(z,'scroll-view',['bindscrolltolower',7,'class',1,'enableBackToTop',2,'lowerThreshold',3,'scrollX',4,'scrollY',5],[],e,s,gg)
var lEU=_v()
_(oDU,lEU)
var aFU=function(eHU,tGU,bIU,gg){
var xKU=_n('view')
_rz(z,xKU,'class',15,eHU,tGU,gg)
var oLU=_mz(z,'view',['bind:tap',16,'class',1,'data-idx',2,'data-sku',3],[],eHU,tGU,gg)
var fMU=_v()
_(oLU,fMU)
if(_oz(z,20,eHU,tGU,gg)){fMU.wxVkey=1
}
fMU.wxXCkey=1
_(xKU,oLU)
var cNU=_mz(z,'view',['bind:tap',21,'class',1,'data-idx',2,'data-sku',3],[],eHU,tGU,gg)
var hOU=_v()
_(cNU,hOU)
if(_oz(z,25,eHU,tGU,gg)){hOU.wxVkey=1
var oPU=_n('view')
_rz(z,oPU,'class',26,eHU,tGU,gg)
var cQU=_v()
_(oPU,cQU)
if(_oz(z,27,eHU,tGU,gg)){cQU.wxVkey=1
}
var oRU=_v()
_(oPU,oRU)
if(_oz(z,28,eHU,tGU,gg)){oRU.wxVkey=1
}
cQU.wxXCkey=1
oRU.wxXCkey=1
_(hOU,oPU)
}
else{hOU.wxVkey=2
}
hOU.wxXCkey=1
_(xKU,cNU)
_(bIU,xKU)
return bIU
}
lEU.wxXCkey=2
_2z(z,13,aFU,e,s,gg,lEU,'item','index','wareid')
_(oBU,oDU)
var cCU=_v()
_(oBU,cCU)
if(_oz(z,29,e,s,gg)){cCU.wxVkey=1
var lSU=_v()
_(cCU,lSU)
var aTU=function(eVU,tUU,bWU,gg){
var xYU=_mz(z,'view',['bindtap',32,'class',1,'data-checked',2,'data-idx',3,'data-sku',4],[],eVU,tUU,gg)
var oZU=_v()
_(xYU,oZU)
if(_oz(z,37,eVU,tUU,gg)){oZU.wxVkey=1
}
oZU.wxXCkey=1
_(bWU,xYU)
return bWU
}
lSU.wxXCkey=2
_2z(z,30,aTU,e,s,gg,lSU,'item','index','{{ item.wareid }}')
}
cCU.wxXCkey=1
_(t3T,oBU)
}
a2T.wxXCkey=1
t3T.wxXCkey=1
l1T.pop()
l1T.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/exchange/index.wxml'] = [$gwx29_XC_43, './pages/search/subPackages/exchange/index.wxml'];else __wxAppCode__['pages/search/subPackages/exchange/index.wxml'] = $gwx29_XC_43( './pages/search/subPackages/exchange/index.wxml' );
	;__wxRoute = "pages/search/subPackages/exchange/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/exchange/index.js";define("pages/search/subPackages/exchange/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){i.toast.show({content:t.errMsg||t.errmsg||"网络错误",icon:i.toast.ICON.WARNING})}var e=require("../../../../bases/page.js"),i=require("../../path.js"),o=require("../../list/managers/report.manager.js"),a=require("../../common/js/utils"),c=(require("../../common/js/runtime.js"),getApp().debug("满件换购"));new e.JDPage({data:{navBarData:{pageKey:"exchange",isShowCapsule:!0,isCustom:!1,title:"换购商品"},sku:{id:0,img:"",name:""},loading:!0,pageCount:0,pageIndex:1,isInCart:!1,categoryId:0,itemList:[],categoryList:[],checkGoodsCount:0,checkGoodsSum:0,checkGoodsList:[],showLayer:!1},onLoad:function(t){var e=t.activityId,c=t.from,r=void 0===c?"":c,s=t.name,n=void 0===s?"":s,d=t.img,h=void 0===d?"":d,u=t.skuId,p=void 0===u?0:u;this.activityId=e,this.from=r,this.setData({sku:{name:(0,a.decode)(n||""),img:h,id:p}}),this._checkGoodsList=[],this.init(),i.helper.throttle(this.addToCart.bind(this),1e3),i.helper.throttle(this.switchCategory.bind(this),500),this.manualJDReportPV=!0,this.cancelUnifyReport=!0,this._meridianReport=(0,o.getMeridian)()},onShow:function(){try{(0,o.reportMeridianPv)({pageId:"JDS_ProExchange",pparam:this.activityId||"",url:"pages/search/subPackages/exchange/index"})}catch(t){console.log(t)}(0,o.reportExposure)("EXPOSE_EX_PAGE")},fetchCategoryData:function(t){var e={activity_id:t};return new Promise(function(t,o){i.searchCoupon.getFilterData(e,function(e,i){e?o(e):t(i)})})},fetchGoodsListData:function(t,e,o,a){var c={activity_id:t,page:e,catid:{id:o},isFirstLoad:a,path:"http://wq.jd.com/wxapp/pages/search/subPackages/exchange/index"};return new Promise(function(t,e){i.searchCoupon.getSearchResult(c,function(i,o){i?e(i):t(o)})})},popSuccModal:function(){var t=this,e=this.data,o=e.isInCart,a=e.checkGoodsCount,c=e.sku,r=void 0;"cart"!==this.from?(r=o?{title:"换购成功",content:a+"件换购商品已加入购物车",confirmColor:"#E93B3D",confirmText:"去购物车",showCancel:!0,cancelText:"返回商品详情",success:function(){t.$goto("/pages/cart/cart/cart")},fail:function(){wx.navigateBack()}}:{sku:c,checkGoodsCount:a,title:"换购成功",content:"",align:"left",confirmColor:"#E93B3D",confirmText:"去购物车",showCancel:!0,cancelText:"返回商品详情",success:function(){t.$goto("/pages/cart/cart/cart")},fail:function(){wx.navigateBack()}},i.Modal.show(r)):wx.navigateBack()},addToCart:function(){var t=this,e=this.data,a=e.sku,c=e.checkGoodsList,r=[],s=0==a.id?"":a.id;c.forEach(function(t){r.push(t.wareid)}),(0,o.reportClick)("CLICK_EX_SUBMIT",{},{eparam:r.join("#")}),r.length?i.searchCoupon.hgAddCart(s,r,function(e,o){if(e){var a=e.errMsg?e.errMsg:"加车失败";i.toast.show({icon:i.toast.ICON.WARNING,content:a+"（"+e.errCode+"）",page:t})}else o&&t.popSuccModal()}):"cart"===this.from?(0==this._checkGoodsList.length&&wx.navigateBack(),i.searchCoupon.rmvCmdy(this._checkGoodsList,this.activityId,function(t,e){t||0==e.errId&&(wx.navigateBack(),getApp().event.emit("cartrefresh"))})):i.toast.show({icon:i.toast.ICON.WARNING,content:"请选择换购商品",page:this})},showLayer:function(t){if(t){if(t.currentTarget.dataset.count>0){var e=this.data.showLayer;this.setData({showLayer:!e}),(0,o.reportClick)("CLICK_EX_COUNT_MODAL_SHOW")}}else{var i=this.data.showLayer;this.setData({showLayer:!i})}},init:function(e){var i=this,o=this.data,a=o.pageIndex,c=o.sku,r=this.activityId;0===c.id?(this.cartView("",r).then(function(){i.getGoodsList(a,"",!0,!0)}).catch(function(e){t(e)}),this.setData({isInCart:!0})):this.cartView(c.id,r).then(function(){i.getGoodsList(a,"",!0,!0)}).catch(function(t){wx.showModal({title:"提示",content:"对不起，暂无可换购商品",showCancel:!1,confirmText:"返回",confirmColor:"#e93b3d",success:function(t){wx.navigateBack()}})})},cartView:function(t,e){var o=this;return new Promise(function(a,c){i.searchCoupon.getCartview(t,e,function(e,r){if(!e){var s=!t||r.isInCart,n=r.giftSkus,d=o.data,h=d.checkGoodsList,u=d.checkGoodsSum,p=d.checkGoodsCount;return n.forEach(function(t){var e=void 0;e=t.promoPrice!=t.price,h.push({showDredisprice:e,warename:t.name,imageurl:i.helper.getImg(t.image),wareid:t.id,dredisprice:+t.price/100,eredisprice:(+t.promoPrice/100).toFixed(2).split("."),price:(+t.promoPrice/100).toFixed(2),checked:!0}),u+=Number((+t.promoPrice/100).toFixed(2))}),p=h.length,u=parseFloat(u).toFixed(2),o.setData({isInCart:s,checkGoodsList:h,checkGoodsSum:u,checkGoodsCount:p}),a()}return c(e)})})},checkGift:function(t){var e=this.data.checkGoodsList;this._checkGoodsList=e.map(function(t){return t.wareid}),t.forEach(function(t){e.forEach(function(e){t.wareid===e.wareid&&(t.checked=!0)})})},getGoodsList:function(t,e,o,a){var r=this,s=this.activityId;this.getGoodFlag=!0,this.fetchGoodsListData(s,t,e,a).then(function(e){var a;if(c("【满件换购】fetchGoodsListData",e),1==t&&r.setData({loading:!1}),r.getGoodFlag=!1,e.cid2List&&e.cid2List.length){var s=e.cid2List[0].childs;s.unshift({id:0,name:"全部"}),r.categoryList=s,r.setData({categoryList:s})}var n=+e.pageCount,d=[],h=[],u=r.data.itemList;o&&(u=[]),t++,e.itemList.forEach(function(t){h.push(t.wareid);var e=void 0;t.eredisprice=Number(t.eredisprice||0).toFixed(2),e=!(t.dredisprice<=t.eredisprice),+t.dredisprice<=0&&(t.dredisprice=""),+t.eredisprice<=0&&(t.eredisprice="暂无定价"),d.push({showDredisprice:e,warename:t.Content.warename,imageurl:i.helper.getImg(t.Content.imageurl),wareid:t.wareid,dredisprice:t.dredisprice,eredisprice:t.eredisprice.split("."),price:Number(t.eredisprice),checked:!1,stock:!0})}),r.checkGift(d),(a=u).push.apply(a,d),r.setData({itemList:u,pageCount:n,pageIndex:t});try{h.length&&i.searchResult.getStockPrice(h,function(t,e){if(e){var i=e.stock,o=void 0===i?{}:i,a=e.price,c=void 0===a?{}:a;u.forEach(function(t){"无货"==o[t.wareid].status&&(t.stock=!1),c[t.wareid]&&(t.dredisprice=c[t.wareid].p,t.showDredisprice=t.dredisprice>t.price)}),r.setData({itemList:u})}})}catch(t){console.log(t)}}).catch(function(e){1==t&&r.setData({loading:!1}),i.toast.show({icon:i.toast.ICON.WARNING,content:e.errMsg||"网络错误，请稍后重试~"}),console.log("【满件换购】fetchGoodsListData",e)})},onScrollBottom:function(){var t=this.data,e=t.pageIndex,i=t.pageCount,o=t.categoryId;e>i||this.getGoodFlag||this.getGoodsList(e,o)},switchCategory:function(t){var e=t.currentTarget.dataset,i=e.id,a=e.name,c=0==i;this.setData({categoryId:i}),this.getGoodsList(1,c?"":i,!0,c),(0,o.reportClick)("CLICK_EX_CATEGORY",{},{eparam:a})},onCheckGoods:function(t){var e=t.currentTarget.dataset,i=e.checked,a=e.idx;if(e.stock){var c=this.data,r=c.itemList,s=c.checkGoodsCount,n=c.checkGoodsSum,d=c.checkGoodsList;r[a].checked=!i,n=+n;var h=r[a].wareid;if(i){s--,n-=r[a].price||0;for(var u=void 0,p=0,g=d.length;p<g;p++)if(d[p].wareid===h){u=p;break}d.splice(u,1)}else s++,n+=r[a].price||0,d.push(r[a]);n=parseFloat(n).toFixed(2),this.setData({itemList:r,checkGoodsCount:s,checkGoodsSum:n,checkGoodsList:d}),(0,o.reportClick)("CLICK_EX_ITEM_TOGGLE",{},{eparam:(i?"1":"0")+"_"+h})}},onToItem:function(t){var e=t.currentTarget.dataset.idx,i=this.data.itemList[e];i&&((0,o.reportClick)("CLICK_EX_ITEM",{sku:i.wareid,price:i.dredisprice}),this.$gotoItem({sku:i.wareid,cover:i.imageurl,name:i.warename,price:i.dredisprice}))},comfirm:function(t){"close"===(t.currentTarget.dataset||{}).type?(0,o.reportClick)("CLICK_EX_COUNT_MODAL_HIDE"):(0,o.reportClick)("CLICK_EX_COUNT_MODAL_CONFIRM"),this.showLayer();var e=this.data.checkGoodsList;e=e.filter(function(t){return t.checked}),this.setData({checkGoodsList:e})},checkGoodsWithList:function(t){var e=t.currentTarget.dataset.idx,i=this.data,a=i.itemList,c=i.checkGoodsList,r=i.checkGoodsSum,s=i.checkGoodsCount,n=!c[e].checked;c[e].checked=n,r=+r;var d=c[e].wareid;n?(s++,r+=+c[e].price):(s--,r-=+c[e].price);for(var h=0,u=0,p=a.length;u<p;u++)if(a[u].wareid===d){h=u;break}a[h].checked=n,r=parseFloat(r).toFixed(2),this.setData({itemList:a,checkGoodsCount:s,checkGoodsSum:r,checkGoodsList:c}),(0,o.reportClick)("CLICK_EX_COUNT_MODAL_TOGGLE",{},{eparam:(n?"0":"1")+"_"+d})}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/exchange/index.js'});require("pages/search/subPackages/exchange/index.js");$gwx29_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_44 || [];
function gz$gwx29_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-box'])
Z([3,'xlist'])
Z([3,'onFilterPanel'])
Z([[7],[3,'filters']])
Z([[7],[3,'service']])
Z([[7],[3,'source']])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'extendFields']])
Z([[7],[3,'idx']])
Z([[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'valueitem']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'selected']],[3,'length']],[1,0]]])
Z([3,'xlist_group--items'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'selected']],[3,'length']],[1,2]])
Z([3,'j'])
Z([3,'jitem'])
Z([[6],[[7],[3,'item']],[3,'valueitem']])
Z([[7],[3,'j']])
Z([[2,'<'],[[7],[3,'j']],[1,9]])
Z([3,'onCheckValueItem'])
Z([a,[3,'xlist_items__info line1 '],[[12],[[7],[3,'getExtendFiledsLastStyle']],[[5],[[5],[[7],[3,'j']]],[[6],[[7],[3,'item']],[3,'valueitem']]]],[3,' '],[[12],[[7],[3,'getSelectedStyle']],[[5],[[5],[[5],[[5],[[6],[[7],[3,'item']],[3,'selected']]],[[7],[3,'jitem']]],[[7],[3,'j']]],[[6],[[6],[[7],[3,'item']],[3,'valueitem']],[3,'length']]]]])
Z(z[9])
Z(z[16])
Z([[2,'<'],[[7],[3,'j']],[1,8]])
Z([[2,'=='],[[7],[3,'j']],[1,8]])
Z([3,'onConfirm'])
Z([3,'btn_confirm'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'search']],[[2,'!'],[[7],[3,'totalError']]]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_44=true;
var x=['./pages/search/subPackages/filter/index.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_44_1()
var c2U=e_[x[0]].i
_ai(c2U,x[1],e_,x[0],1,1)
var h3U=_n('view')
_rz(z,h3U,'class',0,e,s,gg)
var o4U=_mz(z,'scroll-view',['scrollY',-1,'class',1],[],e,s,gg)
var c5U=_mz(z,'filter-panel',['bind:filterPanel',2,'filters',1,'service',2,'source',3],[],e,s,gg)
_(o4U,c5U)
var o6U=_v()
_(o4U,o6U)
var l7U=function(t9U,a8U,e0U,gg){
var oBV=_v()
_(e0U,oBV)
if(_oz(z,10,t9U,a8U,gg)){oBV.wxVkey=1
var xCV=_n('view')
_rz(z,xCV,'class',11,t9U,a8U,gg)
var oDV=_v()
_(xCV,oDV)
if(_oz(z,12,t9U,a8U,gg)){oDV.wxVkey=1
}
var fEV=_v()
_(xCV,fEV)
var cFV=function(oHV,hGV,cIV,gg){
var lKV=_v()
_(cIV,lKV)
if(_oz(z,17,oHV,hGV,gg)){lKV.wxVkey=1
var aLV=_mz(z,'view',['bindtap',18,'class',1,'data-item-index',2,'data-valueitem-index',3],[],oHV,hGV,gg)
var tMV=_v()
_(aLV,tMV)
if(_oz(z,22,oHV,hGV,gg)){tMV.wxVkey=1
}
var eNV=_v()
_(aLV,eNV)
if(_oz(z,23,oHV,hGV,gg)){eNV.wxVkey=1
}
tMV.wxXCkey=1
eNV.wxXCkey=1
_(lKV,aLV)
}
lKV.wxXCkey=1
return cIV
}
fEV.wxXCkey=2
_2z(z,15,cFV,t9U,a8U,gg,fEV,'jitem','j','{{j}}')
oDV.wxXCkey=1
_(oBV,xCV)
}
oBV.wxXCkey=1
return e0U
}
o6U.wxXCkey=2
_2z(z,8,l7U,e,s,gg,o6U,'item','idx','{{idx}}')
_(h3U,o4U)
var bOV=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var oPV=_v()
_(bOV,oPV)
if(_oz(z,26,e,s,gg)){oPV.wxVkey=1
}
oPV.wxXCkey=1
_(h3U,bOV)
_(r,h3U)
var xQV=_v()
_(r,xQV)
var oRV=_oz(z,28,e,s,gg)
var fSV=_gd(x[0],oRV,e_,d_)
if(fSV){
var cTV=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
xQV.wxXCkey=3
fSV(cTV,cTV,xQV,gg)
gg.f=cur_globalf
}
else _w(oRV,x[0],114,14)
c2U.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/filter/index.wxml'] = [$gwx29_XC_44, './pages/search/subPackages/filter/index.wxml'];else __wxAppCode__['pages/search/subPackages/filter/index.wxml'] = $gwx29_XC_44( './pages/search/subPackages/filter/index.wxml' );
	;__wxRoute = "pages/search/subPackages/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/filter/index.js";define("pages/search/subPackages/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/page.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../libs/emitter.js")),i=require("../../path.js"),r=require("../../../../api/Ptag/Ptag_utils"),a=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../../common/user_info.js")),s=require("../../components_old/filter_status_ptag.js"),n=require("../../list/managers/report.manager"),o=getApp(),d=i.Ptag;new e.JDPage({data:{virtual:[],service:[],price:{lower:"",upper:""},cate_id:"",cate_text:"",addressId:"",areaId:"",addressName:"",extendFields:[],priceIntervals:[],source:"default",total:0,totalError:!1},onLoad:function(e){var i=e.data,r=void 0===i?{}:i,a=e.service,s=e.price,n=e.catid,d=void 0===n?{}:n,c=e.extendFields,l=e.key,h=e.type,u=void 0===h?"":h,v=e.source,p=void 0===v?"default":v,f=e.virtual,g=void 0===f?[]:f,x=e.filter,m=void 0===x?{}:x,_=e.total,y=void 0===_?0:_,F=e.reportMap,I=void 0===F?{}:F;this.onConfirm=this.helper.throttle(this.onConfirm,1e3),this.onSelectAddress=this.helper.throttle(this.onSelectAddress,1e3),this.onNavtoExtend=this.helper.throttle(this.onNavtoExtend,1e3),this.onNavToCate=this.helper.throttle(this.onNavToCate,1e3),this.type=u,o.event.on("filter:cate",this.onCategoryChange.bind(this)),o.event.on("filter:extend",this.onExtendChange.bind(this)),this.emitter=new t.default,this._events={};var P=this.events;if(P)for(var w in P)this.on(w,this[P[w]]),this._events[w]=[],this._events[w].push(this[P[w]]);if(Object.keys(r).length){var b=this._formatIntervals(r.priceIntervals,s);this.setPrice(s),this.fData=r,this.service=a,this._preFilter=this.helper.deepExtend(m),this.setData({extendFields:r.extendFields,service:a,priceIntervals:b,filters:r.filter,key:l,source:p,total:y,virtual:g,type:u}),this.setCategory(d),c&&c.length>0&&this.setData({extendFields:c}),this.reportMap=I}else wx.navigateBack({delta:1})},onShow:function(){this._updateAddress()},onUnload:function(){for(var e in this._events){for(var t in this._events[e]){var i=this._events[e][t];this.emitter.off(e,i)}delete this._events[e]}o.event.off("updateCheckItemDetailAddr"),o.event.off("updateItemDetailAddr"),o.event.off("filter:extend")},emit:function(){var e;(e=this.emitter).emit.apply(e,arguments)},on:function(e,t){this.emitter.on(e,t)},onSelectAddress:function(e){var t=e.currentTarget.dataset,i=t.addressId,a=t.areaId;this.$goto("/pages/search/subPackages/address/address",{addressId:i,areaId:a}),r.PtagUtils.addPtag(d.SEARCH_FILTER_ADDRESS)},_updateAddress:function(){var e=a.getAddress();this.setData({addressId:e.addressId,areaId:e.areaId,addressName:e.addressName||(e.areaName||"").split("_").slice(0,4).filter(function(e){return e}).join("-")||""})},setPrice:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(e){var t=this._transofromPrice(e),i=t.lower,r=t.upper;this.setData({"price.upper":r,"price.lower":i})}else this.setData({price:{upper:"",lower:""}})},setCategory:function(e){var t=e.id,i=void 0===t?"":t,r=e.name,a=void 0===r?"":r,s=this.fData.category;if(i){if(!a){var n=!0,o=!1,d=void 0;try{e:for(var c,l=s[Symbol.iterator]();!(n=(c=l.next()).done);n=!0){var h=c.value;if(h.id==i){a=h.name;break}var u=!0,v=!1,p=void 0;try{for(var f,g=h.childs[Symbol.iterator]();!(u=(f=g.next()).done);u=!0){var x=f.value;if(x.id==i){a=x.name;break e}}}catch(e){v=!0,p=e}finally{try{!u&&g.return&&g.return()}finally{if(v)throw p}}}}catch(e){o=!0,d=e}finally{try{!n&&l.return&&l.return()}finally{if(o)throw d}}}this.setData({cate_id:i,cate_text:a}),this.updateExtend()}else this.setData({cate_id:"",cate_text:""})},getPriceResult:function(){var e=this.data.price||{},t=e.lower,i=e.upper;if(!t&&!i)return"";if(t&&i&&t>i){var r=[i,t];t=r[0],i=r[1],this.data.price.lower=t,this.data.price.upper=i}var a="";return i&&(a+="L"+i),t&&(a+="M"+t),a},onCategoryChange:function(e){this.setCategory(e);var t=this.data.extendFields;this.setData({extendFields:t})},onExtendChange:function(e){"search"==this.type&&this.updateExtend({extendFields:e}),this.setData({extendFields:e})},onNavToCate:function(e){if(s.FilterStatusPtag.reportServicePtag("分类",this.data.source,"btnNameList"),Array.isArray(this.fData.category)&&this.fData.category.length>0)return this.$goto("/pages/search/subPackages/category/category",{list:this.fData.category,id:this.data.cate_id});wx.showToast({icon:"none",title:"无更多分类可选"})},updateExtend:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=this.data,r=i.key,a=i.cate_id,s=i.cate_text,n=i.extendFields,o=i.virtual,d=this.getPriceResult(),c=Object.assign({extendFields:n,service:this.service,catid:{id:a,name:s},price:d,virtual:o},t);this.getSearchLinkage(r,c).then(function(i){var r=i.total,a={};if(t&&t.extendFields&&(a.extendFields=t.extendFields),void 0===r)return a.totalError=!0,e.setData(a);0===parseInt(r)&&wx.showToast({title:"抱歉，暂无合适结果，请适当缩少筛选项再尝试",icon:"none"}),a.total=r,e.setData(a)})},onCheckValueItem:function(e){var t=e.currentTarget.dataset,i=t.itemIndex,r=t.valueitemIndex,a=this.data.extendFields.concat(),s=a[i].valueitem,n=a[i].selected,o=s[r];if(0==n.length)n.push(s[r]);else{var d=n.findIndex(function(e){return e.valuename==o.valuename});-1==d?n.push(o):a[i].selected=n.slice(0,d).concat(n.slice(d+1,n.length))}a[i].selected.length>6&&(this.toast.show({icon:this.toast.ICON.WARNING,content:"最多可选6个"}),a[i].selected.pop()),this.onExtendChange(a)},onNavtoExtend:function(e){var t=e.currentTarget.dataset,i=t.title,r=t.list,a=t.index,s=t.type,n=this.data.extendFields;!n[a].isTap&&n[a].selected.length>0?(JSON.parse(JSON.stringify(n))[a].selected=[],this.$goto("/pages/search/subPackages/brand/brand",{list:n[a].valueitem,extendFields:n,index:a,type:s})):this.$goto("/pages/search/subPackages/brand/brand",{title:i,list:r,extendFields:n,index:a,type:s})},_transofromPrice:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!e)return{};var t=/(L(\d+))?(M(\d+))?/,i=void 0,r=void 0,a=e.match(t);return void 0!==a[2]&&(i=Number(a[2])),void 0!==a[4]&&(r=Number(a[4])),r<=0&&(r=null),{lower:r,upper:i}},_formatIntervals:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(!Array.isArray(e))return[];var i=this._transofromPrice(t),r=i.lower,a=i.upper,s=e.filter(function(e){return!(e.start<=0)&&(0!=e.percent&&(e.active=!1,e))}).splice(0,3),n=s.findIndex(function(e){return e.start==r&&e.end==a});return n>=0&&s[n]&&(s[n].active=!0),s},onTapInterval:function(e){var t=e.detail,i=t.price,r=t.intervals;this.setData({price:i,priceIntervals:r}),"search"==this.type&&this.updateExtend({price:this.getPriceResult(i)})},onInputPrice:function(e){var t=e.detail,i=t.price,r=void 0===i?{}:i,a=t.intervals;r.upper||0===r.upper||(r.upper=""),r.lower||0===r.lower||(r.lower=""),this.setData({price:r,priceIntervals:a}),this.updateExtend()},onFilterPanel:function(e){var t=e.detail.service;this.service=t,"search"==this.type&&this.updateExtend({service:t})},triggerFilter:function(){var e=this.data,t=e.cate_id,i=e.cate_text,r=e.extendFields,a=e.virtual,s=this.service,n=this.getPriceResult(),o={service:s||[],catid:{id:t,name:i},extendFields:r,price:n,virtual:a};this.$pages=getCurrentPages(),this.$pages.length>1&&(this.$prev=this.$pages[this.$pages.length-2]);try{this.$prev.emitter.emit("search:filter",o,!1,!0,this._preFilter)}catch(e){console.error(e)}},onConfirm:function(e){this.triggerFilter(),wx.navigateBack({delta:1}),s.FilterStatusPtag.reportServicePtag("确定",this.data.source,"btnNameList"),(0,n.reportClick)(this.reportMap.confirm)},onReset:function(){var e=this;if("search"==this.type){var t=this.data,i=t.key,r=t.priceIntervals.map(function(e){return e.active=!1,e});this.service=[];var a={service:[],catid:{id:"",name:""},extendFields:[],price:{upper:"",lower:""}};this.getSearchLinkage(i,a).then(function(t){var i=t.comonList,a=t.cid2List,s=t.total;e.fData.category=a,i.forEach(function(e){"品牌"==e.expandsortname&&(e.valueitem=e.valueitem.slice(0,100))}),e.setData({total:s,service:[],price:{upper:"",lower:""},cate_id:"",cate_text:"",extendFields:i.filter(function(e){return e}).slice(0,10),priceIntervals:r})})}else{var o=this.data.extendFields;o.forEach(function(e){e.selected=[]}),this.service=[],this.setData({service:[],price:{upper:"",lower:""},cate_id:"",cate_text:"",brand_list:[],size_list:[],color_list:[],brand_text:"",size_text:"",color_text:"",extendFields:o})}s.FilterStatusPtag.reportServicePtag("重置",this.data.source,"btnNameList"),(0,n.reportClick)(this.reportMap.reset)},getSearchLinkage:function(e,t){return new Promise(function(r,a){i.searchResult.getSearchLinkage(e,t,function(e,t){return e?a(e):r(t)})})}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/filter/index.js'});require("pages/search/subPackages/filter/index.js");$gwx29_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_45 || [];
function gz$gwx29_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'wrap '],[[7],[3,'overflowHide']]])
Z([[7],[3,'loading']])
Z([[7],[3,'headerBg']])
Z([[2,'+'],[[2,'+'],[[7],[3,'navBarHeight']],[[7],[3,'topTipH']]],[1,'px']])
Z([[7],[3,'isSupportNav']])
Z([3,'onSetNavInfo'])
Z([[7],[3,'navBarData']])
Z([[2,'!'],[[7],[3,'isSimplified']]])
Z([[7],[3,'SEARCH_BAR_PTAG']])
Z([[7],[3,'addMark']])
Z([3,'onInputBlur'])
Z([3,'onInputFocus'])
Z([3,'onSearchKeyChange'])
Z([3,'onToSearch'])
Z([[6],[[7],[3,'isFocus']],[3,'status']])
Z(z[4])
Z([[6],[[7],[3,'keyInfo']],[3,'value']])
Z([[7],[3,'SEARCH_BAR_MAIDIAN']])
Z([[2,'||'],[[2,'=='],[[7],[3,'saleType']],[1,'preSale']],[[2,'=='],[[7],[3,'saleType']],[1,'hotSale']]])
Z([3,'W_jdgwxcx_PromoSearch'])
Z([3,'搜索该促销活动适用商品'])
Z([3,'cart'])
Z(z[18])
Z([3,'onFixedFilter'])
Z([3,'onMoreFilter'])
Z([3,'filter-sort'])
Z([[7],[3,'filter']])
Z(z[16])
Z([[7],[3,'FIXED_FILTER_MAIDIAN']])
Z(z[19])
Z([[7],[3,'FIXED_FILTER_PTAG']])
Z([[2,'+'],[[2,'+'],[1,'margin-top: '],[[2,'+'],[[2,'+'],[[7],[3,'navBarHeight']],[[7],[3,'topTipH']]],[1,33]]],[1,'px;']])
Z([[2,'||'],[[2,'=='],[[7],[3,'saleType']],[1,'normal']],[[2,'=='],[[7],[3,'saleType']],[1,'']]])
Z([[2,'!='],[[7],[3,'_status']],[1,'empty']])
Z([3,'list__wrapper'])
Z([[2,'?:'],[[7],[3,'isHiddenSubtotal']],[1,'padding-bottom: 0'],[1,'padding-bottom: 50px']])
Z([3,'page_num'])
Z([3,'page_list'])
Z([[7],[3,'list']])
Z([[7],[3,'page_list']])
Z([3,'i'])
Z([3,'item'])
Z(z[39])
Z([3,'img'])
Z([3,'onTapGoodsItem'])
Z([[12],[[6],[[7],[3,'utils']],[3,'visitStyle']],[[5],[[5],[[6],[[7],[3,'item']],[3,'id']]],[[7],[3,'_last_visited']]]])
Z([[7],[3,'i']])
Z([[6],[[7],[3,'item']],[3,'isjx']])
Z([[7],[3,'page_num']])
Z([[6],[[7],[3,'item']],[3,'isRecipe']])
Z([[6],[[7],[3,'item']],[3,'isSign']])
Z([[6],[[7],[3,'item']],[3,'yuyue']])
Z([[2,'+'],[1,'goods-item-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'goods_item_cover'])
Z([[6],[[7],[3,'item']],[3,'isVideo']])
Z([[6],[[7],[3,'item']],[3,'adHotIconImg']])
Z([3,'goods_item_info'])
Z([3,'ttag'])
Z([[6],[[7],[3,'item']],[3,'titlePrefix']])
Z([3,'src'])
Z([[6],[[6],[[7],[3,'ttag']],[3,'size']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'attrs']])
Z(z[61])
Z([3,'goods_item_price'])
Z([3,'goods_item_price_amount'])
Z([[6],[[7],[3,'item']],[3,'yuyueHiddenPrice']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'yuyue']],[[6],[[6],[[7],[3,'item']],[3,'yuyue']],[1,1]]])
Z([[2,'||'],[[2,'>'],[[2,'*'],[[6],[[6],[[7],[3,'item']],[3,'price']],[1,0]],[1,1]],[1,0]],[[2,'>'],[[2,'*'],[[6],[[6],[[7],[3,'item']],[3,'price']],[1,1]],[1,1]],[1,0]]])
Z([[2,'<'],[[2,'-'],[[2,'*'],[[6],[[6],[[7],[3,'item']],[3,'price']],[1,0]],[1,1]],[1,10000]],[1,0]])
Z([3,'goods_item_price_mark'])
Z([[6],[[7],[3,'item']],[3,'isPingou']])
Z([3,'mark'])
Z([[6],[[7],[3,'item']],[3,'priceAffix']])
Z([3,'name'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'mark']],[3,'type']],[1,'image']],[[2,'>'],[[6],[[6],[[7],[3,'mark']],[3,'size']],[1,0]],[1,0]]])
Z([[12],[[6],[[7],[3,'utils']],[3,'getPriceAffixType']],[[5],[[5],[[6],[[7],[3,'mark']],[3,'name']]],[[4],[[5],[[5],[[5],[[5],[1,'专属价']],[1,'山姆价']],[1,'学生价']],[1,'PLUS价']]]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'mark']],[3,'size']],[1,0]],[1,0]])
Z(z[41])
Z([[6],[[7],[3,'mark']],[3,'items']])
Z(z[41])
Z([[12],[[6],[[7],[3,'utils']],[3,'getPriceAffixType']],[[5],[[5],[[6],[[7],[3,'mark']],[3,'name']]],[[4],[[5],[[5],[1,'券促销']],[1,'满减详细']]]]])
Z([3,'ctag'])
Z([[6],[[7],[3,'item']],[3,'commentPrefix']])
Z(z[59])
Z([[2,'>'],[[6],[[6],[[7],[3,'ctag']],[3,'size']],[1,0]],[1,0]])
Z([[6],[[7],[3,'item']],[3,'showCart']])
Z([[6],[[7],[3,'item']],[3,'isAd']])
Z([3,'list__loading'])
Z([[2,'=='],[[7],[3,'_status']],[1,'error']])
Z([[12],[[6],[[7],[3,'utils']],[3,'isDisplayLoad']],[[5],[[5],[[5],[[5],[[7],[3,'list']]],[[7],[3,'max_page']]],[[7],[3,'_loadPage']]],[[7],[3,'_max_page_screen']]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'_loadPage']],[[7],[3,'max_screen']]],[[2,'>='],[[2,'+'],[[2,'*'],[[2,'-'],[[7],[3,'_loadPage']],[1,1]],[[7],[3,'_max_page_screen']]],[[6],[[7],[3,'list']],[3,'length']]],[[7],[3,'max_page']]]])
Z([[12],[[6],[[7],[3,'utils']],[3,'isDisplayPageMod']],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'list']]],[[7],[3,'max_page']]],[[7],[3,'_loadPage']]],[[7],[3,'_max_page_screen']]],[[7],[3,'_isDisplayPage']]],[[7],[3,'max_screen']]]])
Z([[7],[3,'showBack']])
Z([1,false])
Z([[2,'=='],[[7],[3,'_status']],[1,'empty']])
Z([3,'updateHiddenSubtotal'])
Z([[7],[3,'cartTotal']])
Z([[7],[3,'isHiddenSubtotal']])
Z([[7],[3,'prevParams']])
Z([[7],[3,'promoType']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_45=true;
var x=['./pages/search/subPackages/sales/sales.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_45_1()
var oVV=e_[x[0]].i
_ai(oVV,x[1],e_,x[0],3,2)
var cWV=_n('view')
_rz(z,cWV,'class',0,e,s,gg)
var oXV=_v()
_(cWV,oXV)
if(_oz(z,1,e,s,gg)){oXV.wxVkey=1
}
else{oXV.wxVkey=2
var aZV=_mz(z,'header-container',['backgroundValue',2,'height',1],[],e,s,gg)
var t1V=_v()
_(aZV,t1V)
if(_oz(z,4,e,s,gg)){t1V.wxVkey=1
var b3V=_mz(z,'nav-bar',['bindgetnavinfo',5,'navBarData',1],[],e,s,gg)
var o4V=_v()
_(b3V,o4V)
if(_oz(z,7,e,s,gg)){o4V.wxVkey=1
var x5V=_mz(z,'search-bar',['PtagMap',8,'addMark',1,'bind:inputBlur',2,'bind:inputFocus',3,'bind:searchKeyChange',4,'bind:toSearch',5,'isFocus',6,'isSupportNav',7,'key',8,'maidianMap',9,'noBg',10,'pageId',11,'placeholder',12,'type',13],[],e,s,gg)
_(o4V,x5V)
}
o4V.wxXCkey=1
o4V.wxXCkey=3
_(t1V,b3V)
}
var e2V=_v()
_(aZV,e2V)
if(_oz(z,22,e,s,gg)){e2V.wxVkey=1
}
t1V.wxXCkey=1
t1V.wxXCkey=3
e2V.wxXCkey=1
_(oXV,aZV)
var o6V=_mz(z,'filter-sort',['bind:filter',23,'bind:jump',1,'class',2,'filter',3,'key',4,'maidian',5,'pageId',6,'ptag',7],[],e,s,gg)
_(oXV,o6V)
var f7V=_n('view')
_rz(z,f7V,'style',31,e,s,gg)
var c8V=_v()
_(f7V,c8V)
if(_oz(z,32,e,s,gg)){c8V.wxVkey=1
}
var h9V=_v()
_(f7V,h9V)
if(_oz(z,33,e,s,gg)){h9V.wxVkey=1
var cAW=_mz(z,'view',['class',34,'style',1],[],e,s,gg)
var aDW=_v()
_(cAW,aDW)
var tEW=function(bGW,eFW,oHW,gg){
var oJW=_v()
_(oHW,oJW)
if(_oz(z,39,bGW,eFW,gg)){oJW.wxVkey=1
var fKW=_v()
_(oJW,fKW)
var cLW=function(oNW,hMW,cOW,gg){
var lQW=_mz(z,'view',['bindtap',44,'class',1,'data-index',2,'data-isjx',3,'data-page',4,'data-recipe',5,'data-sign',6,'data-yuyue',7,'id',8],[],oNW,hMW,gg)
var aRW=_n('view')
_rz(z,aRW,'class',53,oNW,hMW,gg)
var tSW=_v()
_(aRW,tSW)
if(_oz(z,54,oNW,hMW,gg)){tSW.wxVkey=1
}
var eTW=_v()
_(aRW,eTW)
if(_oz(z,55,oNW,hMW,gg)){eTW.wxVkey=1
}
tSW.wxXCkey=1
eTW.wxXCkey=1
_(lQW,aRW)
var bUW=_n('view')
_rz(z,bUW,'class',56,oNW,hMW,gg)
var fYW=_v()
_(bUW,fYW)
var cZW=function(o2W,h1W,c3W,gg){
var l5W=_v()
_(c3W,l5W)
if(_oz(z,60,o2W,h1W,gg)){l5W.wxVkey=1
}
l5W.wxXCkey=1
return c3W
}
fYW.wxXCkey=2
_2z(z,58,cZW,oNW,hMW,gg,fYW,'ttag','index','src')
var oVW=_v()
_(bUW,oVW)
if(_oz(z,61,oNW,hMW,gg)){oVW.wxVkey=1
var a6W=_v()
_(oVW,a6W)
if(_oz(z,62,oNW,hMW,gg)){a6W.wxVkey=1
}
a6W.wxXCkey=1
}
var t7W=_n('view')
_rz(z,t7W,'class',63,oNW,hMW,gg)
var e8W=_n('view')
_rz(z,e8W,'class',64,oNW,hMW,gg)
var b9W=_v()
_(e8W,b9W)
if(_oz(z,65,oNW,hMW,gg)){b9W.wxVkey=1
}
else if(_oz(z,66,oNW,hMW,gg)){b9W.wxVkey=2
}
else{b9W.wxVkey=3
var o0W=_v()
_(b9W,o0W)
if(_oz(z,67,oNW,hMW,gg)){o0W.wxVkey=1
var xAX=_v()
_(o0W,xAX)
if(_oz(z,68,oNW,hMW,gg)){xAX.wxVkey=1
}
xAX.wxXCkey=1
}
else{o0W.wxVkey=2
}
o0W.wxXCkey=1
}
b9W.wxXCkey=1
_(t7W,e8W)
var oBX=_n('view')
_rz(z,oBX,'class',69,oNW,hMW,gg)
var fCX=_v()
_(oBX,fCX)
if(_oz(z,70,oNW,hMW,gg)){fCX.wxVkey=1
}
var cDX=_v()
_(oBX,cDX)
var hEX=function(cGX,oFX,oHX,gg){
var aJX=_v()
_(oHX,aJX)
if(_oz(z,74,cGX,oFX,gg)){aJX.wxVkey=1
}
var tKX=_v()
_(oHX,tKX)
if(_oz(z,75,cGX,oFX,gg)){tKX.wxVkey=1
var eLX=_v()
_(tKX,eLX)
if(_oz(z,76,cGX,oFX,gg)){eLX.wxVkey=1
}
eLX.wxXCkey=1
}
var bMX=_v()
_(oHX,bMX)
var oNX=function(oPX,xOX,fQX,gg){
var hSX=_v()
_(fQX,hSX)
if(_oz(z,80,oPX,xOX,gg)){hSX.wxVkey=1
}
hSX.wxXCkey=1
return fQX
}
bMX.wxXCkey=2
_2z(z,78,oNX,cGX,oFX,gg,bMX,'item','index','item')
aJX.wxXCkey=1
tKX.wxXCkey=1
return oHX
}
cDX.wxXCkey=2
_2z(z,72,hEX,oNW,hMW,gg,cDX,'mark','index','name')
fCX.wxXCkey=1
_(t7W,oBX)
_(bUW,t7W)
var oTX=_v()
_(bUW,oTX)
var cUX=function(lWX,oVX,aXX,gg){
var eZX=_v()
_(aXX,eZX)
if(_oz(z,84,lWX,oVX,gg)){eZX.wxVkey=1
}
eZX.wxXCkey=1
return aXX
}
oTX.wxXCkey=2
_2z(z,82,cUX,oNW,hMW,gg,oTX,'ctag','index','src')
var xWW=_v()
_(bUW,xWW)
if(_oz(z,85,oNW,hMW,gg)){xWW.wxVkey=1
}
var oXW=_v()
_(bUW,oXW)
if(_oz(z,86,oNW,hMW,gg)){oXW.wxVkey=1
}
oVW.wxXCkey=1
xWW.wxXCkey=1
oXW.wxXCkey=1
_(lQW,bUW)
_(cOW,lQW)
return cOW
}
fKW.wxXCkey=2
_2z(z,42,cLW,bGW,eFW,gg,fKW,'item','i','img')
}
oJW.wxXCkey=1
return oHW
}
aDW.wxXCkey=2
_2z(z,38,tEW,e,s,gg,aDW,'page_list','page_num','')
var b1X=_n('view')
_rz(z,b1X,'class',87,e,s,gg)
var o2X=_v()
_(b1X,o2X)
if(_oz(z,88,e,s,gg)){o2X.wxVkey=1
}
else{o2X.wxVkey=2
var x3X=_v()
_(o2X,x3X)
if(_oz(z,89,e,s,gg)){x3X.wxVkey=1
}
x3X.wxXCkey=1
}
o2X.wxXCkey=1
_(cAW,b1X)
var oBW=_v()
_(cAW,oBW)
if(_oz(z,90,e,s,gg)){oBW.wxVkey=1
}
var lCW=_v()
_(cAW,lCW)
if(_oz(z,91,e,s,gg)){lCW.wxVkey=1
}
oBW.wxXCkey=1
lCW.wxXCkey=1
_(h9V,cAW)
var o0V=_v()
_(h9V,o0V)
if(_oz(z,92,e,s,gg)){o0V.wxVkey=1
var o4X=_v()
_(o0V,o4X)
if(_oz(z,93,e,s,gg)){o4X.wxVkey=1
}
o4X.wxXCkey=1
}
o0V.wxXCkey=1
}
c8V.wxXCkey=1
h9V.wxXCkey=1
_(oXV,f7V)
var lYV=_v()
_(oXV,lYV)
if(_oz(z,94,e,s,gg)){lYV.wxVkey=1
}
lYV.wxXCkey=1
}
var f5X=_mz(z,'cart-subtotal',['bind:updateHiddenSubtotal',95,'cartTotal',1,'isHiddenSubtotal',2,'prevParams',3,'type',4],[],e,s,gg)
_(cWV,f5X)
var c6X=_n('privacy-popup')
_(cWV,c6X)
oXV.wxXCkey=1
oXV.wxXCkey=3
_(r,cWV)
var h7X=_v()
_(r,h7X)
var o8X=_oz(z,101,e,s,gg)
var c9X=_gd(x[0],o8X,e_,d_)
if(c9X){
var o0X=_1z(z,100,e,s,gg) || {}
var cur_globalf=gg.f
h7X.wxXCkey=3
c9X(o0X,o0X,h7X,gg)
gg.f=cur_globalf
}
else _w(o8X,x[0],176,14)
oVV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/subPackages/sales/sales.wxml'] = [$gwx29_XC_45, './pages/search/subPackages/sales/sales.wxml'];else __wxAppCode__['pages/search/subPackages/sales/sales.wxml'] = $gwx29_XC_45( './pages/search/subPackages/sales/sales.wxml' );
	;__wxRoute = "pages/search/subPackages/sales/sales";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/subPackages/sales/sales.js";define("pages/search/subPackages/sales/sales.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}var i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},a=function(){function e(e,t){var i=[],a=!0,r=!1,s=void 0;try{for(var o,n=e[Symbol.iterator]();!(a=(o=n.next()).done)&&(i.push(o.value),!t||i.length!==t);a=!0);}catch(e){r=!0,s=e}finally{try{!a&&n.return&&n.return()}finally{if(r)throw s}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),r=require("../../../../bases/page.js"),s=e(require("../../../../libs/emitter.js")),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../models_old/search_sales.js")),n=require("../../list/managers/report.manager.js"),c=require("./api"),l=require("../../list_old/sopMark.js"),d=require("../../common/js/utils"),u=require("../../common/js/refer.js"),p=require("../../common/js/base.js"),h=e(require("../../common/js/index.weapp")),g=require("../../models_old/search_result.js"),f=require("../../../../common/fe_report/drasdk.js"),m=(require("../../common/js/runtime.js"),getApp().event),_=void 0,v=void 0,S={category:"CLICK_SP_BAR_CATEGORY",sort:"CLICK_SP_BAR_SORT",price:"CLICK_SP_BAR_PRICE",default:"CLICK_SP_DROP_SORT_DEFAULT",sales:"CLICK_SP_DROP_SORT_SALE",price_asc:"CLICK_SP_DROP_SORT_PRICE_ASC",price_desc:"CLICK_SP_DROP_SORT_PRICE_DESC",commentcount_desc:"CLICK_SP_DROP_SORT_COMMENT",price_item:"CLICK_SP_DROP_PRICE_ITEM",price_min:"CLICK_SP_DROP_PRICE_INPUT_MIN",price_max:"CLICK_SP_DROP_PRICE_INPUT_MAX"},y={filter:"W_jdgwxcx_PromoSearch_Tab"},T={focus:"CLICK_SP_SMARTBOX_FOCUS",search:"CLICK_SP_SMARTBOX_SEARCH",cancel:"CLICK_SP_SMARTBOX_CANCEL",cart:"CLICK_SP_SMARTBOX_CART",delete:"CLICK_SP_SMARTBOX_DELETE",clear:"CLICK_SP_SMARTBOX_DELETE"},P={click:"W_jdgwxcx_PromoSearch_SearchBoxClick"},I="W_jdgwxcx_PromoSearch",C="W_jdgwxcx_PromoSearch_CardExpo";new r.JDPage({model:function(){return{keyInfo:{value:"",isSearch:!1},isReachBottom:!1,isHiddenSubtotal:!0,isFocus:{status:!1,exec:!1},scrollData:{scrollTop:0},addMark:{status:!1,exec:!1},reportInfo:{ss_mtest:"",ss_hccid1s:"",ss_hccid2s:"",ss_hccid3s:""}}},data:{exposureArr:[],navBarData:{pageKey:"search_sale",isShowCapsule:!1,isHalfCapsule:!0,isCustom:!0,title:"促销搜索",backgroundValue:"white",backgroundOpacity:"1",navigationBarTextStyle:"black"},navBarHeight:64,isSupportNav:!0,SEARCH_BAR_PTAG:T,SEARCH_BAR_MAIDIAN:P,overflowHide:"",filter:{sort:"default",panel:{},value:{}},FIXED_FILTER_PTAG:S,FIXED_FILTER_MAIDIAN:y,loading:!0,cartTotal:{},promoType:0,prevParams:{},tips:"",max_page:1,max_screen:1,list:[],mode:!1,pageArray:[],_last_visited:"",_item_index:0,_status:"normal",_showRelative:!1,_max_page_screen:10,_pageIndex:0,_loadPage:1,_isDisplayPage:!1,showBack:!1,errCode:"",topTipH:0,headerBg:"",saleType:"",tipsColor:"",tipsImg:"",tipsBg:"",endTime:"",leftTime:"",timeText:"",myTimer:null,baibubeautyTips:null},onLoad:function(e){var t=this;this.pageSize=this._getPageSize(),this.emitter=new s.default,this._initEvent(),this._observer=(0,n.observer)(),this.initSearch(e),this._priceTagObj={},this._loading=!1,m.on("updataSalesSubTotalView",function(e){t.setData({cartTotal:e})}),m.on("shieldPageContainerScrolling",function(e){var i=e?"overflow-hidden":"";t.setData({overflowHide:i}),console.log("shieldPageContainerScrolling",e)}),this.manualJDReportPV=!0,this.cancelUnifyReport=!0,this._meridianReport=(0,n.getMeridian)();try{(0,u.initReferAndSourceType)(e.sourceType)}catch(e){console.log(e)}try{(0,h.default)({channel:"search-applets-new",actionType:"sales"},[],{})}catch(e){console.log(e)}},onShow:function(){try{var e=getCurrentPages(),t=e&&e[e.length-1]||{},i=t.pageParams&&t.pageParams.actId;(0,n.reportMeridianPv)({pageId:"W_jdgwxcx_PromoSearch",pparam:{activityId:i},url:"pages/search/subPackages/sales/sales"})}catch(e){console.log(e)}},onReady:function(){this._initPageIndex=1,this.tempListData=[],this._scroll_top=0,this.onTapGoodsItem=this.helper.throttle(this.onTapGoodsItem,1e3),this.onPickerChange=this.helper.throttle(this.onPickerChange,300),this.onPageScroll=this.helper.throttle(this.onPageScroll,100),this.emitter.on("search:filter",this.onFilterPanel.bind(this))},onUnload:function(){(0,n.reportsubPagesItemExposureToMeridian)(this.data,I,C),m.off("updataSalesSubTotalView"),m.off("shieldPageContainerScrolling"),m.off("overflow-hidden"),m.off("overflow-visible"),this._observer.clear()},onHide:function(){(0,n.reportsubPagesItemExposureToMeridian)(this.data,I,C)},initCountDown:function(e,t){var i=this;if(e){this.$clearInterval(this.myTimer);var a=this.$setInterval(function(){var r=!0,s=i.data.tips,o=i.parseCountDown(e,t),n=o.timeText;o.leftTime&&(r=!1),i.data.tips&&i.data.tips.indexOf("跨店")<0&&(s="跨店"+i.data.tips);var c={timeText:n,tips:s};i.setData(c),r&&i.$clearInterval(a)},1e3);this.myTimer=a}},parseCountDown:function(e,t){var i=this._getTime(e),a=i.day,r=i.hour,s=i.minute,o=i.second,n=i.leftTime,c="";return"preSale"==t?c=a>0?"，距开始还剩"+a+"天":"，距开始还剩":"hotSale"==t&&(c=a>0?"，距结束还剩"+a+"天":"，距结束还剩"),{timeText:n>0?c+this._fomateTime(r)+":"+this._fomateTime(s)+":"+this._fomateTime(o):"",leftTime:n}},_fomateTime:function(e){return(e=""+e)?e.length<2?"0"+e:e:"00"},_getTime:function(e){var t=e-(new Date).getTime()/1e3;return{day:Math.floor(t/60/60/24)||0,hour:Math.floor(t/60/60%24)||0,minute:Math.floor(t/60%60)||0,second:Math.floor(t%60)||0,leftTime:t}},_initEvent:function(){var e=this,t=this.createSelectorQuery().selectViewport();m.on("overflow-hidden",function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];v=!0,e.$setTimeout(function(){t.scrollOffset(function(t){_=t.scrollTop,wx.pageScrollTo({scrollTop:0,duration:0}),e.setData({overflowHide:"overflow-hidden"})}).exec()},0)});var i=null;m.on("overflow-visible",function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];e.setData({overflowHide:""},function(){wx.pageScrollTo({scrollTop:_,duration:0}),e.$clearTimeout(i),i=e.$setTimeout(function(){v=!1},100)})})},_getPageSize:function(){var e=getApp();return/(iPhone|iPad|iPod|iOS)/i.test(e.systemInfo.system)&&"wifi"==e.networkType?20:10},onSetNavInfo:function(e){var t=e.detail,i=t.isSupportNav,a=t.navHeight,r=t.isSimplified,s={isSupportNav:i,isSimplified:r,navBarHeight:i?a:0};r&&Object.assign(s,{"navBarData.isCustom":!1}),this.setData(s)},onPageScroll:function(e){if(!v){var t=e.scrollTop>800;t!=this.data.showBack&&this.setData({showBack:t})}},onReachBottom:function(){this._loading||this._getNextPage()},_getNextPage:function(){if(!this.data._showRelative){var e=this.data,t=e.max_page,i=e._max_page_screen,a=e._loadPage,r=e.list;r.length!=i&&t!=(a-1)*i+r.length&&(this._initPageIndex+=1,this.getSearchList(this.key,{page:this._initPageIndex,tag:!0}))}},onPickerChange:function(e){var t=this.data,i=t._pageIndex,a=t._loadPage,r=t.max_screen,s=t._max_page_screen,o=e.currentTarget.dataset.type;if("change"==o)i=e.detail.value*s,a=e.detail.value-0+1;else if("prev"==o){if(1==a)return;i=((a-=1)-1)*s}else if("next"==o){if(r==a)return;i=((a+=1)-1)*s}this._initPageIndex=i+1;var n=[];this.tempListData[a-1]&&this.tempListData[a-1].length>0&&(n=this.tempListData[a-1],this.onBack2Top()),this.setData({_pageIndex:i,_loadPage:a,list:n}),n.length>0||this.getSearchList(this.key,{page:i+1,tag:!0},this.onBack2Top)},_initSaleTips:function(e){var t=this;if(e&&e.activityId&&e.activityType){var i=0,a=(new Date).getTime()/1e3,r=this._getSaleType(e),s={};"normal"==r?(s={saleType:r,topTipH:0,headerBg:"background: white",tipsColor:"black",tipsImg:"",tipsBg:""},Object.assign(s,{"navBarData.backgroundValue":"white","navBarData.backgroundOpacity":"1","navBarData.navigationBarTextStyle":"black"}),i=2):"preSale"==r?(s={saleType:r,topTipH:56,headerBg:"background-image: url("+(e.headImgPre||"https://img12.360buyimg.com/img/s750x288_jfs/t1/176323/8/21845/195884/624fe3c5Ee9d74ad4/ccaa262c98af5d1b.png")+")",tipsColor:""+(e.textColorPre||"white"),tipsImg:""+(e.tagImgWhite||"https://img12.360buyimg.com/img/s50x32_jfs/t1/189235/6/22156/1692/624fe347E94e9ffa9/210f34386dcab20b.png"),tipsBg:"background-image: url("+(e.imgUrlPre||"https://img12.360buyimg.com/img/s710x72_jfs/t1/186995/13/22993/66405/624fe3deE0fc1f471/9f88a4301daf80c1.png")+")"},Object.assign(s,{"navBarData.backgroundValue":"rgba(255, 255, 255, 0)","navBarData.backgroundOpacity":"0","navBarData.navigationBarTextStyle":"white"}),i=1,a=e.preEndTime):(s={saleType:r,topTipH:56,headerBg:"background-image: url("+(e.headImgFormal||"https://img12.360buyimg.com/img/s750x288_jfs/t1/185426/35/22907/223965/624fe37fE37be5b67/b8fa01c7d16d2414.png")+")",tipsColor:""+(e.textColorNormal||"white"),tipsImg:""+(e.tagImgRed||"https://img12.360buyimg.com/img/s50x32_jfs/t1/187467/32/22209/2740/624fe377E35c8134d/7e81fa253e3901d9.png"),tipsBg:"background-image: url("+(e.imgUrlNormal||"https://img12.360buyimg.com/img/s710x72_jfs/t1/186995/13/22993/66405/624fe3deE0fc1f471/9f88a4301daf80c1.png")+")"},Object.assign(s,{"navBarData.backgroundValue":"rgba(255, 255, 255, 0)","navBarData.backgroundOpacity":"0","navBarData.navigationBarTextStyle":"white"}),i=0,a=e.endTime),(0,n.reportExposure)("W_jdgwxcx_PromoSearch_BigSaleFloor",{},{eparam:{type:i},pageId:"W_jdgwxcx_PromoSearch"}),(0,n.reportExposure)("SALE_SEARCH_FLOOR_EXPOSE"),this.setData(s,function(){t.initCountDown(a,r)})}},_getSaleType:function(e){if(!e||!e.activityType||"pfc"!=e.activityType)return"normal";var t=e.preEndTime,i=e.preStartTime,a=e.endTime,r=e.startTime,s=(new Date).getTime()/1e3;return s<i||s>a?"normal":s>=i&&s<=t?"preSale":s>=r&&s<=a?"hotSale":void 0},initSearch:function(e){var t=this,i=e||{},a=i.actId,r=i.tips,s=i.key,o=void 0===s?"":s;if(!a){try{var n=getCurrentPages(),c=n&&n[n.length-1]||{},l=c.pageParams&&c.pageParams.referer;p.JD.report.umpBiz({bizid:759,operation:29,result:0,message:"actId="+a+"&refer="+l})}catch(e){console.log(e)}return this.setNoResult(),void this.setData({loading:!1})}var u=o.trim(),h={loading:!1,key:o,actId:a,"keyInfo.value":u,prevParams:e};r&&(h.tips=(0,d.decode)(r)),this.setData(h,function(){t.searchKey(u)})},searchKey:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.key=e,this.setData({"filter.sort":"default","filter.value":{}}),this.getSearchList(e,{isFirstLoad:!0},this.onBack2Top),this.getcartView(this.data.prevParams)},getSearchList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.key,t=this,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=arguments[2];if(!this._loading){var r=this.data||{},s=r.reportInfo,o=r.actId,l=r.prevParams,d=void 0===l?{}:l,u=i.isFirstLoad;i.page||this.reset();var p=this.pageSize,h=this.data.filter.sort||"default",g=this.data.filter.value||{},f=d.sku||"";i=Object.assign({sortType:h,size:p,sku:f},g,i);try{this.data.exposureArr.length&&(0,n.reportsubPagesItemExposureToMeridian)(this.data,I,C)}catch(e){console.log(e)}this._loading=!0,(0,c.getSearchData)(e,o,i).then(function(e){t._loading=!1;var r=e.mtest,o=void 0===r?"":r,n=e.HcCid1s,c=void 0===n?"":n,l=e.HcCid2s,d=void 0===l?"":l,p=e.HcCid3s,h=void 0===p?"":p,g=e.promotion,f=void 0===g?{}:g;f&&f.activeTips&&t.setData({baibubeautyTips:f.activeTips});var m={_isDisplayPage:!1};if(u&&t._initSaleTips(f),!e.itemList.length&&!i.hasOwnProperty("tag"))return t.setNoResult(),u&&t.setFilterData(e),m=Object.assign(m,{max_page:1,max_screen:1}),void t.setData(m);u&&(t.setFilterData(e),m=Object.assign(m,{reportInfo:Object.assign(s,{ss_mtest:o,ss_hccid1s:c.join(";"),ss_hccid2s:d.join(";"),ss_hccid3s:h.join(";")})})),m=Object.assign(m,{_status:"normal"}),t.setData(m),t.setSearchList(e,u),a&&a.call(t,"goTop")},function(e){t._loading=!1,t.showError(e)})}},setFilterData:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,c.getFilterItem)(this.data.actId).then(function(i){var a=i.comonList,r=void 0===a?[]:a,s=i.cid2List,o=void 0===s?[]:s,n=i.price,c=void 0===n?[]:n;e.setData({"filter.panel":{extendFields:r.filter(function(e){return e}).slice(0,10),category:o,price:c,filter:t.filter}})}).catch(function(){})},showError:function(e){var t=e.code,i=void 0===t?"":t;this.setData({_status:"error",errCode:i})},reset:function(){this.tempListData=[],this._initPageIndex=1,this._scroll_top=0,this.setData({_pageIndex:0,_loadPage:1,_last_visited:null,_status:"loading",_showRelative:!1,list:[]})},setSearchList:function(e,i){var r=this,s=e.itemList,o=e.pageCount,n=e.pageIndex,c=e.resultCount,d=e.isPlusMember,u=e.priceStockSwitch,p=e.degradeSet,h=[],g=void 0,f=this.data,m=f._max_page_screen,_=f._loadPage;if(i){if(0==s.length&&0==n)return void this.setData(t({max_page:+o},"list[0]",[]));this._total=+c;for(var v=1,S=g=Math.ceil(+o/m);v<=S;v++)h.push("第"+v+"页")}var y=[],T=[],P=[],I=[],C=s.map(function(e,t){var i=[],s=e.isbjp;1==(void 0===s?0:s)&&(i=["保健食品"]),y.push(e.wareid);var o=(0,l.sopMark)(e),c=o.commentPrefix,u=o.titlePrefix,p=o.priceTags,h=void 0===p?[]:p,g=o.yuyue,f=o.yushouSkus,m=o.yuyueSkus;r._priceTagObj[e.wareid]=h,g&&T.push(e.wareid),f&&P.push(e.wareid),m&&I.push(e.wareid);var _=!1,v=!1;e.cid1&&13314==e.cid1&&(_=!0),e.catid&&15294==e.catid&&(v=!0);var S=!0;0==n&&t<6&&(S=!1);var C=!(1==e.isPlusLimit&&!d||1==e.plusVender&&!d),x={id:e.wareid,img:r.helper.getImg(e.imageurl,240),title:e.Content.warename,price:"",comments:"",favourable:"",tempCommentPrefix:c,priceAffix:[],titlePrefix:u,wareWeight:e.wareWeight,lowestbuy:e.lowestbuy,isjx:e.productext&&0!=(8388608&e.productext),isFsku:e.isFsku,lazyLoad:S,isRecipe:_,isSign:v,isVideo:e.is_video,attrs:i,showCart:C,catid:e.catid,isAd:e.isAd||!1,exposal_url:e.exposal_url,click_url:e.click_url,eventid:e.eventid,csid:e.csid,session_id:e.session_id,adHotIconImg:e.adHotIconImg,adSaleCopyWriting:e.adSaleCopyWriting,adExpoOpId:35,adClickOpId:34,priceInfo:e.priceInfo,stockInfo:e.stockInfo,commentInfo:e.commentInfo,preSaleInfo:e.preSaleInfo,hidePresalePrice:e.hidePresalePrice};e.secKill&&(x.secKill=e.secKill.status);var b=!0,w=!1,D=void 0;try{for(var k,L=Object.entries(x)[Symbol.iterator]();!(b=(k=L.next()).done);b=!0){var O=a(k.value,2),R=O[0];O[1]||delete x[R]}}catch(e){w=!0,D=e}finally{try{!b&&L.return&&L.return()}finally{if(w)throw D}}return x}),x=t({},"list["+(n=n-1-(_-1)*m)+"]",C);g&&(x.max_screen=g,x.max_page=+o),h.length>0&&(x.pageArray=h),this.tempListData[_-1]||(this.tempListData[_-1]=[]),this.tempListData[_-1].push(C),this.setData(x),this.getGoodsListDetails(y,n+1,T,I,P,u,p)},getGoodsListDetails:function(e,i,r,s,o,n,d){var u=this,p=d||{},h="0"===p.comment_degrade,f="0"===p.presale_degrade;Promise.all([(0,c.getStockPriceList)(n?[]:e),(0,c.getCommentsList)(h?[]:e),(0,c.getYuYueTag)(r,s,o,f),(0,c.getYuYueHiddenPrice)(f?[]:r)]).then(function(e){var r=a(e,4),s=r[0],o=s.stock,d=void 0===o?{}:o,p=s.price,m=void 0===p?{}:p,_=r[1],v=r[2],S=r[3],y=u.data.list[i-1]||[],T=[];y.forEach(function(e){var t=n?e.priceInfo:m[e.id],i=n?e.stockInfo:d[e.id];if(i){var a=i.status;/无货/.test(a)?e.stock="无货":/预订/.test(a)?v[e.id]||(v[e.id]="预订"):e.lowestbuy>1&&!e.isFsku?a>0&&a<e.lowestbuy?e.stock="库存不足":e.stock=e.lowestbuy+"件起售":a>0&&a<=5&&(e.stock="仅剩"+a+"件")}var r=(0,l.priceTagHandle)(u._priceTagObj[e.id],t);if(r["PLUS价"].flag&&(e.tempCommentPrefix=e.tempCommentPrefix.filter(function(e){return"plus专属95折"!=e.name})),e.commentPrefix=e.tempCommentPrefix.slice(0,2),delete e.tempCommentPrefix,e.secKill&&1==e.secKill&&(r["秒杀"].flag=!0),r["sku直搜"].flag?e.priceAffix=[r["sku直搜"]]:e.priceAffix=Object.values(r).filter(function(e){return e.flag}).slice(0,2),t&&(t.p||t.gp)){var s=t.gp?t.gp:t.p;e.price=s.split(".")}if(f&&e.preSaleInfo){var o=(0,g.dealYuYueTag)(e.preSaleInfo);e.yuyue=o&&o.split("|")}else v[e.id]&&(e.yuyue=v[e.id]&&v[e.id].split("|"));if(f&&v[e.id]&&(e.yuyue=v[e.id].split("|")),(f&&e.hidePresalePrice||S[e.id])&&(e.yuyueHiddenPrice=!0,e.yuyueHiddenPriceText="待发布"),h&&e.commentInfo)e.comments=e.commentInfo.CommentCountStr?e.commentInfo.CommentCountStr+"条评价":"暂无评论",e.favourable=e.commentInfo.GoodRateShow?e.commentInfo.GoodRateShow+"%好评":"";else if(_[e.id]){var c=_[e.id].split("_");e.comments=c[0]&&0!=c[0]?c[0]+"条评论":"暂无评论",e.favourable=c[0]&&0!=c[0]?c[1]+"好评":""}e.wareWeight&&i&&T.push(e.id+"|"+e.wareWeight+"|"+i.d+"|"+i.e)}),(0,c.getLocalStoreList)(T).then(function(e){y.forEach(function(t){if(-1!=e.findIndex(function(e){return e==t.id})){var i="//img11.360buyimg.com/jdphoto/s68x28_jfs/t7507/91/1460204614/1824/e64a9c4b/599cf570Ncd27b2f9.png",a=(0,l.getJfsImgSize)(i);t.commentPrefix.push({src:i,size:a}),t.commentPrefix=t.commentPrefix.slice(0,2)}}),u.setData(t({_isDisplayPage:!0},"list["+(i-1)+"]",y),function(){setTimeout(function(){try{y.forEach(function(e){u._observer.add(u,"#goods-item-"+e.id,e,u.data)})}catch(e){console.log(e)}},1e3)})})})},setNoResult:function(){var e={_status:"empty"};this._total=0,this.isFiltered||(e._showRelative=!0),this.setData(e)},onTapGoodsItem:function(e){var t=e.currentTarget.dataset,a=t.page,r=t.index,s=t.yuyue,o=t.recipe,c=t.sign,l=t.isjx,d=this.data.list[a][r],u=d.id,p=d.img,h=d.title,g=d.price,f=d.isPingou,m=d.catid,_=d.isAd,v=d.click_url,S=d.csid,y=d.adClickOpId,T=this.data.reportInfo;if(_&&v)try{(0,n.reportAd)(v,{csid:S},{bizId:759,opId:y,draOpId:7})}catch(e){console.log("【广告点击异常】",e)}this.setData({_last_visited:u});var P=i({sf:0,skuid:u,pos:r+1,hasPvReport:!0},T);(0,n.reportClick)("CLICK_SP_ITEM",P);var I=Array.isArray(g)&&g.join(".")||"";(0,n.reportClick)("W_jdgwxcx_PromoSearch_Card",null,{eparam:{skuid:u,third_category_id:m,price:I},pageId:"W_jdgwxcx_PromoSearch"}),this.$goto("/pages/gold/item/pages/detail/index",{sku:u,cover:p,name:h,price:I},{isPingou:f,isJx:l,useH5:s&&"预售"==s[0]||o||c})},getcartView:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!t.actId)return this.setData({promoType:-1});var i=t.minNeedMoney,a=t.promotionTag;o.getGiftInit(t.actId,t.sip,i,a).then(function(i){e.setData({cartTotal:i}),e.setSubtotalStatus(t)}).catch(function(t){e.setData({promoType:-1})})},setSubtotalStatus:function(e){var t=e.promoType,i=void 0===t?"":t;""!==i?this.setData({promoType:i}):this.setData({promoType:-1})},addToCart:function(e){var t=e.currentTarget.dataset,i=t.id,a=t.price,r=t.catid;this._cartViewId=i,this.setData({addMark:{status:!0,exec:!0}}),this.updateCartView(),(0,n.reportClick)("CLICK_SP_ITEM_CART",{sku_id:i});var s=Array.isArray(a)&&a.join(".")||"";(0,n.reportClick)("W_jdgwxcx_PromoSearch_AddToCart",{},{eparam:{skuid:i,third_category_id:r,price:s},pageId:"W_jdgwxcx_PromoSearch"})},updateCartView:function(){var e=this,t=this.data,i=t.actId,a=t.prevParams,r=this._cartViewId,s=[r,"","1",r,"1","0","0"].join(","),n=a&&a.sip||"",c=a&&a.promotionTag||"";try{(0,f.draCustomInitReport)({opId:5})}catch(e){console.log("【烛笼异常上报失败】",e)}o.getGiftData(i,s,n,c,"0").then(function(t){e.toast.show({icon:e.toast.ICON.SUCCESS,content:"添加成功"}),e.getcartView(e.data.prevParams)}).catch(function(t){try{var i=t||{},a=i.code,r=void 0===a?"-1":a,s=i.message,o=void 0===s?"":s,n=i.errMsg,c=void 0===n?"":n;(0,f.draCustomErrorReport)({opId:5,code:r,message:o,errMsg:c})}catch(e){console.log("【烛笼异常上报失败】",e)}e.toast.show({icon:e.toast.ICON.INFO,content:t&&t.errMsg||"添加失败"}),e.setData({promoType:-1})})},updateHiddenSubtotal:function(e){var t=e.detail.isHiddenSubtotal;this.setData({isHiddenSubtotal:t})},onToSearch:function(e){var t=e.detail.value;this.setData({keyInfo:{value:t,isSearch:!0},isFocus:{status:!1,exec:!1}}),this.searchKey(t),m.emit("dropdown-hide")},onSearchKeyChange:function(e){var t=e.detail.value;this.setData({keyInfo:{value:t,isSearch:!1}})},onInputFocus:function(e){var t=e.detail.isFocus.status;this.setData({isFocus:{status:t,exec:!1}}),m.emit("dropdown-hide")},onInputBlur:function(){this.setData({isFocus:{status:!1,exec:!1}})},onFilterPanel:function(e){this.setData({"filter.value":JSON.parse(JSON.stringify(e||{}))}),this.getSearchList(this.key,{isFirstLoad:!0},this.onBack2Top)},onFixedFilter:function(e){var t=e.detail||{},i=t.cmd,a=t.type,r=t.value,s=t.name;"confirm"===i&&this.getSearchList(this.key,{isFirstLoad:!0},this.onBack2Top);var o="";switch(a){case"sort":this.setData({"filter.sort":r});break;case"category":this.setData({"filter.value.catid":{id:r,name:s}});break;case"price":o="reset"===i?"":r,this.setData({"filter.value.price":o})}},onMoreFilter:function(){var e=this.data.filter.panel||{},t=this.data.filter.value||{};Object.keys(e).length&&this.$goto("/pages/search/subPackages/filter/index",{data:e,service:t.service,extendFields:t.extendFields,catid:t.catid||{},price:t.price,key:this.key,source:"sales",reportMap:{confirm:"CLICK_SP_FILTER_CONFIRM",reset:"CLICK_SP_FILTER_RESET"}})},onRetrySearch:function(){this.setData({_status:"loading"});var e={page:this.data.list.length+1,filtered:{}};Object.keys(this.data.filter.panel).length||(e.isFirstLoad=!0),this.getSearchList(this.key,e)},onBack2Top:function(e){this._scroll_top=0,wx.pageScrollTo({scrollTop:0}),"goTop"!=e&&(0,n.reportClick)("CLICK_SP_OTHER_BACK_TOP")}});
},{isPage:true,isComponent:true,currentFile:'pages/search/subPackages/sales/sales.js'});require("pages/search/subPackages/sales/sales.js");