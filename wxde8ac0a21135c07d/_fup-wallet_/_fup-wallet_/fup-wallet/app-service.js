var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('fup-wallet/com-pgy-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/components/bubble/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/components/noticebar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/components/overlay/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/components/swiper-box/index',{"component":true,"usingComponents":{"bubble":"../bubble/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/components/walletPage/index',{"component":true,"usingComponents":{"com-pgy-modal":"../../com-pgy-modal/index","noticebar":"../../components/noticebar/index","bubble":"../../components/bubble/index","overlay":"../../components/overlay/index","swiper-box":"../../components/swiper-box/index","mt-com-divide-layer":"../../../fup-cashback/com-divide-layer/index"},"componentPlaceholder":{"mt-com-divide-layer":"view"}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/pages/h5/index',{"usingComponents":{"mt-back":"../../../index/components/mt-back/back"},"componentPlaceholder":{"mt-back":"view"}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/pages/index-v3/index',{"navigationBarTitleText":"美团钱包","navigationBarBackgroundColor":"#ffffff","usingComponents":{"wallet-page":"../../components/walletPage/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/pages/index-v4/index',{"navigationBarTitleText":"美团钱包","navigationBarBackgroundColor":"#ffffff","usingComponents":{"wallet-page":"../../components/walletPage/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/pages/index/index',{"navigationBarTitleText":"美团钱包","navigationBarBackgroundColor":"#ffffff","usingComponents":{"wallet-page":"../../components/walletPage/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-wallet/pages/verification/preauth',{"usingComponents":{}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx91 || [];
__WXML_GLOBAL__.ops_set.$gwx91=z;
__WXML_GLOBAL__.ops_init.$gwx91=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx91();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/com-pgy-modal/pgyUtils/pgyTools.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),a=require("../../pgy").tools,o=require("../../utils/url"),n=o.isWaiMai,i=o.isPinHaoFan,t=o.converDynamicPageUrl,c=require("../../utils/util").isHalfStatus;module.exports={jumpView:function(o){var r=o.url,s=o.jumpType,p=void 0===s?2:s,u=o.appId;console.log("params",r,p,u);var l=+p;switch(console.log("type",l),l){case 1:var d=a.getLoginInfoSync(),g=d.userId,v=d.token;console.log(g,v);var m=function(e,a,o){var n=e.indexOf("?"),i=e.indexOf("#");return-1===n?-1===i?"".concat(e,"?token=").concat(o,"&userid=").concat(a,"&userId=").concat(a):"".concat(e.slice(0,i),"?token=").concat(o,"&userid=").concat(a,"&userId=").concat(a).concat(e.slice(i)):"".concat(e.slice(0,n+1),"token=").concat(o,"&userid=").concat(a,"&userId=").concat(a,"&").concat(e.slice(n+1))}(r,g,v);console.log("jumpView",m),n()?e.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&webviewUrl=".concat(encodeURIComponent(m))}):i()?e.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&needLogin=1&onHideRemain=1&webviewUrl=".concat(encodeURIComponent(m))}):(console.log("mt navigateTo"),e.navigateTo({url:"/index/pages/h5/h5?&weburl="+encodeURIComponent(m)}));break;case 2:var w=t(r);e.navigateTo({url:w});break;case 3:e.navigateToMiniProgram({appId:u,path:r});break;case 4:c()?e.openEmbeddedMiniProgram({appId:u,path:r}):e.navigateToMiniProgram({appId:u,path:r});break;default:e.navigateTo({url:r})}}};
},{isPage:false,isComponent:false,currentFile:'fup-wallet/com-pgy-modal/pgyUtils/pgyTools.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/monitor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/createClass"),o=require("./utils/url"),i=require("../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),n=new(function(){function n(){var t=this;r(this,n),this.pushError=function(r,t,o,i){e&&e.error.pushError({content:JSON.stringify(r),category:t,sec_category:o,level:"error",tags:i},!0)},this.reportPageLoad=function(){if(e)try{e.resetPv(),e.pageSpeed.pageLoad()}catch(e){console.log("page onload error:"+e.stack||e)}},this.reportLoad=function(r){if(t.loadReported)console.log("已上报Load");else if(e){var o=i.getPerformance(),n=o.now();setTimeout((function(){var t=o.getEntriesByName("route","navigation");if(t&&t.length>0){var i=t[t.length-1];e.pageSpeed.addPoint({position:17,duration:n-i.navigationStart}),e.pageSpeed.addPoint({position:r.options.fupPreFetch?19:18,duration:n-i.navigationStart})}}),1e3),t.loadReported=!0}},this.reportTTI=function(r){if(t.ttiReported)console.log("已上报TTI");else if(e){var o=i.getPerformance(),n=o.now();setTimeout((function(){var t=o.getEntriesByName("route","navigation");if(t&&t.length>0){var i=t[t.length-1];e.pageSpeed.addPoint({position:20,duration:n-i.navigationStart}),e.pageSpeed.addPoint({position:r.options.fupPreFetch?22:21,duration:n-i.navigationStart}),setTimeout((function(){e.pageSpeed.report()}),1e3)}}),1e3),t.ttiReported=!0}},this.isDev=-1===["production","prod"].indexOf((0,o.getEnv)())}return t(n,[{key:"init",value:function(r){if(this.ttiReported=!1,this.loadReported=!1,!e)try{var t=getApp(),i=Object.assign({project:"com.sankuai.fup.wxminiprogram.wallet",devMode:-1===["production","prod"].indexOf((0,o.getEnv)()),page:{sample:1},resource:{sample:1,delay:0},error:{memory:!1}},r);e=new t.owl.OWL(i),console.log("owl 初始化成功")}catch(e){console.error("owl 初始化失败"),console.error(e)}}},{key:"reportAjaxError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1?arguments[1]:void 0,t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.pushError(e,"ajaxError",r||"请求错误",t)}},{key:"reportJsError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1?arguments[1]:void 0,t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.pushError(e,"jsError",r||"jsError",t)}},{key:"reportMetric",value:function(r,t,o){e&&e.setMetric(r,t||0,o)}},{key:"reportApi",value:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e&&e.resource.addApi({name:r.name,responseTime:r.responseTime})}}]),n}());module.exports={monitor:n};
},{isPage:false,isComponent:false,currentFile:'fup-wallet/monitor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'fup-wallet/mtpt-async-entry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/pages/index-v4/basePage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.basePage=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../utils/lx"),o=["whitePageFrom"],n=getApp(),c=require("../../monitor").monitor,u=require("../../utils/injections"),s=u.wx,d=u.lxSDK,l=require("../../utils/url"),f=l.getGrayRedirectConfig,h=l.getUserId,m=l.isMeituan,p=l.isWaiMai,g=l.isPinHaoFan,v=l.getAppName,b=l.getAppVersion,y=require("../../utils/util"),w=(y.isObject,y.getToken),x=require("./prefetchApi").preFetch;exports.basePage=function(){return{data:{loading:!0,isRedirect:!1,haveInit:!1,cashbackLayer:"",from:"",utm_source:"",overlayFrom:"",traceId:"",mainPageData:{}},onLoad:function(e){var t=this;c.init(),c.reportPageLoad(),(0,i.setCtx)(this),this.setData({cashbackLayer:m()&&e.cashbackLayer||"",from:e.from||"-999",utm_source:e.utm_source||"-999",overlayFrom:e.overlay_from||"-999"});var a=e.redirect?decodeURIComponent(e.redirect):"",n=!!a&&m();if(this.setData({isRedirect:n,haveInit:!1}),n){var u=function(e){t.setData({isRedirect:!1})},d={url:a,success:u,fail:u};this.commonLogin((function(){var e=f();s.request({url:e,method:"GET",success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=h(),i=e.data,n=void 0===i?{}:i,c=n.whitePageFrom,u=void 0===c?[]:c,l=r(n,o),f=!1;try{var m=u.find((function(e){return a.indexOf(e)>-1}));if(m){var p=l[m];if(p){var g=p.whiteUserId,v=void 0===g?[]:g,b=p.blackUserId,y=void 0===b?[]:b,w=p.userIdSuffix,x=void 0===w?[]:w,T=y.indexOf(t)>-1;if(!T){var I=v.indexOf(t)>-1,_=x.find((function(e){return t.endsWith(e)}));(I||_)&&(f=!0)}}}}catch(e){console.error(e)}setTimeout((function(){f?s.navigateTo(d):s.redirectTo(d)}),300)},fail:function(e){setTimeout((function(){s.redirectTo(d)}),300)}})}))}},onShow:function(){var e=getCurrentPages(),t=e&&e.length>0?e[e.length-1].options:{},a=this.data,r=a.isRedirect,i=a.haveInit;if(!r){i||(this.data.from=t.from,this.commonLogin(this.getOptionsFun,t.from),s.loadFontFace({family:"MEITUANDIGITALTYPE-SEMIBOLD",source:'url("https://s3plus.meituan.net/v1/mss_e2821d7f0cfe4ac1bf9202ecf9590e67/cdn-prod/file:b57b762c/MeituanDigitalType-SemiBold.TTF")'})),this.setData({haveInit:!0,loading:!1}),this.commonLogin(this.pageLoad);var o={"wechatmini-waimai":"c_fup_9q0za6ps","wechatmini-group":"c_fup_buocyhft","wechatmini-pinhaofan":"c_fup_31uxqyia"}[v()]||"c_fup_buocyhft";d.pageView(o,{custom:{from:t.from?t.from:"-999",utm_source:t.utm_source?t.utm_source:"-999"}},{category:"fup"})}},onPullDownRefresh:function(){this.pageLoad()},commonLogin:function(e,t,a){p()||g()?a?n.mmb.login().then((function(){e&&e(t)})):n.mmb.silentLogin().then((function(){e&&e(t)})):n.login().then((function(){e&&e(t)})).catch((function(e){console.error(e)}))},pageLoad:function(){var e=this;return a(t().mark((function a(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c.reportLoad(e),t.t0={"content-type":"application/x-www-form-urlencoded"},t.t1=v(),t.t2=e.data.overlayFrom,t.next=6,w();case 6:t.t3=t.sent,t.t4=b(),t.t5={nb_app:t.t1,overlayFrom:t.t2,token:t.t3,nb_appversion:t.t4},r={url:"https://npay.meituan.com/conch/walletv3/wechat-mainpage",method:"POST",header:t.t0,data:t.t5},x.request(e,r).then((function(t){var a=t.header["M-Traceid"]||t.header["M-TraceId"]||t.header["m-traceid"]||"";if(t.data&&"fail"===t.data.status)c.reportAjaxError(t.data,r.url,{data:r.data,method:r.method,traceId:a}),[10101,10102,401,101050].includes(t.data.error.code)&&e.commonLogin(null,null,!0);else{var i={mainPageData:t.data.data,traceId:a};e.perfFMP?e.perfFMP(i):e.setData(i),c.reportTTI(e)}})).catch((function(e){c.reportAjaxError(e,r.url,{data:r.data,method:r.method})})).finally((function(){s.stopPullDownRefresh()}));case 11:case"end":return t.stop()}}),a)})))()},getOptionsFun:function(e){if(e){var t={meizhiPublicAccounts_newuserpush_001:this.bindUserInfo};t[e]&&t[e]()}},bindUserInfo:function(){var e={url:"/conch/growactivity/wx/portal/fup-login-notify",successCallBack:function(e){console.log("绑定成功！",e)}};this.request(e)},request:function(r){var i=this;return a(t().mark((function a(){var o,n,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,w();case 2:o=t.sent,n="https://npay.meituan.com".concat(r.url),r.method=r.method||"POST",u=e({token:o},r.data),s.request({url:n,method:r.method,data:u,header:{"content-type":"application/x-www-form-urlencoded"},success:function(e){var t=e.header["M-Traceid"]||e.header["M-TraceId"]||e.header["m-traceid"]||"";e.data&&"fail"===e.data.status&&c.reportAjaxError(e.data,n,{data:u,method:r.method,traceId:t}),e.data&&"fail"===e.data.status&&e.data.error&&[10101,10102,401,101050].includes(e.data.error.code)?(i.commonLogin(null,null,!0),r.failCallBack&&r.failCallBack(e.data.error)):r.successCallBack&&r.successCallBack(e.data,t)},fail:function(e){c.reportAjaxError(e,n,{data:u,method:r.method}),r.failCallBack&&r.failCallBack(e)}});case 7:case"end":return t.stop()}}),a)})))()},onSetTag:function(e){d.setTagWithCtx&&d.setTagWithCtx(this,"fup",e.detail)}}};
},{isPage:false,isComponent:false,currentFile:'fup-wallet/pages/index-v4/basePage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/pages/index-v4/prefetchApi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.preFetch=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/createClass"),t=require("../../../@babel/runtime/helpers/classCallCheck"),s=require("../../monitor").monitor,n=require("../../utils/injections").wx,u=r((function r(){t(this,r),this.request=function(r,t){var u=t||{},o=u.url,i=u.method,c=u.data,a=u.header,p=Date.now();return new Promise((function(u,l){function f(){n.request({url:o,method:i,data:c,header:a,success:function(e){u(e)},fail:function(e){l(e)}})}var h=r.getOpenerEventChannel();if("1"===r.options.fupPreFetch&&h){var d=!1;h.on("fupPreFetchApi",(function(n){var o=n.status,i=n.data,c=void 0===i?{}:i,a=n.options,l=n.time,h=function(e){return Object.keys(e||{}).sort().join(",")},_=h(a.data),v=h(t.data);if(a.url===t.url&&_===v){var b=e({url:a.url},r.options);s.reportMetric("fup_prefetch_"+o,Date.now()-l.start,b),"start"===o&&s.reportMetric("fup_prefetch_channel_start",Date.now()-p,b),"success"===o&&(u(c),s.reportMetric("fup_prefetch_channel_success",Date.now()-l.success,b)),"fail"===o&&f()}else d||(s.reportMetric("fup_prefetch_error",1,{preUrl:a.url,curUrl:t.url,preKeys:_,curKeys:v}),f(),d=!0)})),r.options.fupPreFetch="2"}else f()}))}}));exports.preFetch=new u;
},{isPage:false,isComponent:false,currentFile:'fup-wallet/pages/index-v4/prefetchApi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/pgy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../@babel/runtime/helpers/defineProperty"),e=require("../@babel/runtime/helpers/objectWithoutProperties"),a=require("../@babel/runtime/helpers/classCallCheck"),i=require("../@babel/runtime/helpers/createClass");require("../@babel/runtime/helpers/Arrayincludes");var r=require("../@babel/runtime/helpers/regeneratorRuntime"),n=require("../@babel/runtime/helpers/objectSpread2"),o=require("../@babel/runtime/helpers/asyncToGenerator"),s=["bid"],d=["bid"],c=require("../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1});var u=getApp(),l=function(){return"waimai_wxapp"===u.globalData.mpContainer},p=function(){return"pinhaofan_wxapp"===u.globalData.waimai_ctype},g=function(){return l()?"15":p()?"17":"12"},m=function(){return l()?"wechatmini-waimai":p()?"wechatmini-pinhaofan":"wechatmini-group"},h=function(t){if(t.__esModule)return t;var e=t.default;if("function"==typeof e){var a=function t(){return this instanceof t?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};a.prototype=e.prototype}else a={};return Object.defineProperty(a,"__esModule",{value:!0}),Object.keys(t).forEach((function(e){var i=Object.getOwnPropertyDescriptor(t,e);Object.defineProperty(a,e,i.get?i:{enumerable:!0,get:function(){return t[e]}})})),a}(Object.freeze({__proto__:null,getADXParams:function(){var t=u.globalData,e=t.userId,a=t.uuid,i=t.cityId,r=t.location,n=t.sysInfo,o=void 0===n?{}:n,s=o.version,d=o.model,c=o.platform,h=u.version;if(l()||p()){var y=u.store.getState().wx,f=void 0===y?{}:y;d=f.model,s=f.version,c=f.platform,r="".concat(f.latitude||0,"_").concat(f.longitude||0);var b=u.mmb&&u.mmb.getLoginInfoSync()||{};a=b.uuid,e=b.userId;var _=u.mmb&&u.mmb.getMtInfoSync()||{};i=_.cityid,h=u.globalData.waimai_wxapp}return new Promise((function(t,n){t({comSource:"SDK_AD",loginStatus:1,app:g(),platform:c,appName:m(),disableCombine:!0,noNeedCityId:!0,location:r||"0_0",osVersion:s||"",appVersion:h||"",uuid:a||"default",phoneModel:d||"",cityId:i||1,userId:e})})).catch((function(t){reject(t)}))},getAppCode:g,getAppName:m,getLoginInfoSync:function(){var t;return{token:(t=(l()||p())&&u.mmb?u.mmb.getLoginInfoSync()||{}:u.globalData||{}).token,userId:t.userId}},isPinHaoFan:p,isWaiMai:l})),y={wx:c},f={init:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};y.wx=t.wx||c},env:y},b=h.getLoginInfoSync,_=h.getADXParams,v=f.env,O=function(){var t=o(r().mark((function t(e){var a,i,o,s,d,c,u,l,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.url,i=e.data,o=e.method,s=void 0===o?"get":o,d=e.header,c=b(),u=c.userId,l=c.token,t.abrupt("return",(p={url:a,dataType:"json",data:i,method:s.toLocaleUpperCase(),header:n(n({},d),{},{UToken:l,Cookie:"userId=".concat(u,";token=").concat(l,";")})},new Promise((function(t,e){v.wx.request(n(n({},p),{},{success:function(e){t(e)},fail:function(t){e(t)}}))}))).then((function(t){return function(t){return t&&"fail"===t.status&&t.error&&[10101,10102,401,101050].includes(t.error.code)?Promise.reject(t):Promise.resolve(t.data)}(t)})).catch((function(t){return function(t){return Promise.reject(t.data||t)}(t)})));case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}(),x={request:O,getPgyAdData:function(t){return _().then((function(e){var a=Object.assign({},e,t),i="get";return Array.isArray(t.posId)&&(a=t.posId.map((function(t){return n(n({},a),{},{posId:t})})),i="post"),O({url:"https://mgm.meituan.com/marketing/unLoginapi/pgy_sdk/ad/getSdkAd",data:a,method:i})}))}},I=x.request,D="b_aogojuv7",T="b_zlij8sik",k="b_fin_idea_9pzlvcss_mc",w=function(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}({CommonStatManager:{CommonStatManager:function(){function r(t){a(this,r);var e=getApp();this.lx=t||e.mmb&&e.mmb.npm&&e.mmb.npm.Lx||e.lx,this.defaultOptions={cid:"c_fin_idea_t0ersz1h",category:"fin_idea"}}return i(r,[{key:"init",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},r=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},n=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{cid:"",category:""};this.adData=t,this.posId=e,this.utm_source=a||"-999",this.comConfig=i,this.strategyData=r,this.real_cid=n.cid,this.customOptions={category:n.category,cid:this.real_cid}}},{key:"moduleShow",value:function(t){var a,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=r.bid,o=void 0===n?"":n,d=e(r,s),c={};this.adData&&this.adData[t]&&(a=this.commonData(t),c=this.callbackReportData(t));var u=a=a||{},l=u.mv_bid,p=o||(l&&"-999"!==String(l)?l:T),g=Object.assign({},p===T?this.defaultOptions:this.customOptions,d),m=Object.assign(a,i,{jw_event_type:"show"});this.lx.moduleView(p,m,g),this.reportCallBack(1,c)}},{key:"moduleClick",value:function(a){var i,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},s=o.bid,c=void 0===s?"":s,u=e(o,d),l={};this.adData&&this.adData[a]&&(i=this.commonData(a),l=this.callbackReportData(a));var p=i=i||{},g=p.mc_bid,m=c||(g&&"-999"!==String(g)?g:D),h=Object.assign({},m===D?this.defaultOptions:this.customOptions,u),y=Object.assign(i,r,{jw_event_type:"click"});n&&this.lx.setTag(h.category,t({},h.cid,Object.assign({bid:m},y))),this.lx.moduleClick(m,y,h),this.reportCallBack(2,l)}},{key:"moduleCloseClick",value:function(t){var e,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:k,r={};this.adData&&this.adData[t]&&(e=this.commonData(t),r=this.callbackReportData(t)),e=e||{};var n=Object.assign(e,a,{jw_event_type:"close"});this.lx.moduleClick(i,n,i===k?this.defaultOptions:this.customOptions),this.reportCallBack(3,r)}},{key:"commonData",value:function(t){if(t>this.adData.length)return{};var e=this.adData[t],a=-999;e.adxUnitDTO&&e.adxUnitDTO.adTypeDTO&&(a="".concat(e.adxUnitDTO.adTypeDTO.adTypeKey,"##").concat(e.adxUnitDTO.adTypeDTO.adTypeValue));var i=-999;if(this.strategyData&&this.strategyData.config&&this.strategyData.config.length>0){var r=Object.keys(JSON.parse(this.strategyData.config));r.length>0&&(i=r[0])}var n=-999;this.utm_source&&this.utm_source+""!="from_sdk"&&this.utm_source+""!="cl_app-others-mgm_1395"&&(n=this.utm_source);var o={index:t,adx_index:e.strategyPriority&&e.strategyPriority.position||1,button_title:e.contents&&e.contents.title||-999,landing_url:e.contents&&e.contents.linkUrl||-999,campaign_id:e.campaignId||-999,adxst_unit:e.strategyPriority&&e.strategyPriority.id||-999,product_id:e.ownerId||-999,ad_type:a,position:e.id||-999,campaign_platform:"jingwan",adxst_group:e.strategyPriority&&e.strategyPriority.configGroupId||-999,bubble_id:-999,bubble_text:-999,fin_biz:this.comConfig.fin_biz||this.customOptions.category||-999,pos_id:this.posId||-999,utm_source:e.utmSource||-999,module_title:this.comConfig.module_name||-999,adxst_type:i,real_cid:this.customOptions.cid,module_type:-999,extension:-999,from_value:n,from:this.utm_source};if(e.trackingInfo&&e.trackingInfo.POSITION){var s=JSON.parse(e.trackingInfo.POSITION);Object.assign(o,s)}return o.ad_id=o.position,o.biz_id=o.product_id,delete o.val_bid,delete o.val_cid,delete o.category,delete o.realCategory,delete o.pv_cid,o}},{key:"callbackReportData",value:function(t){var e=this.adData[t];this.utm_source&&this.utm_source+""!="from_sdk"&&this.utm_source+""!="cl_app-others-mgm_1395"&&this.utm_source;var a={pos_id:this.posId||-999,utm_source:e.utmSource||-999,position:[e.id]};if(e.adxUnitDTO&&Object.keys(e.adxUnitDTO).length>0||e.strategyPriority&&Object.keys(e.strategyPriority).length>0){var i=(e.adxUnitDTO||{}).adxUnitType||-999,r=-999;if(e.strategyPriority&&e.strategyPriority.adxUnitValue)r=e.strategyPriority.adxUnitValue,i=e.strategyPriority.adxUnitType;else if(0===i)r=e.adxUnitDTO.adOwnerId||-999;else if(1===i){var n=e.adxUnitDTO.adTypeDTO||{};n.adTypeKey&&n.adTypeValue&&(r=n.adTypeKey+"##"+n.adTypeValue)}var o=e.adxTrackingDTOs&&e.adxTrackingDTOs.POSITION&&e.adxTrackingDTOs.POSITION.contributeAdOwnerId||-999,s=e.adxTrackingDTOs&&e.adxTrackingDTOs.POSITION&&e.adxTrackingDTOs.POSITION.decisionType||-999,d=e.strategyPriority||{},c={adId:e.id,decisionType:s,adxTrackingDTOs:{POSITION:{adOwnerId:e.ownerId,strategyConfigId:d.id,strategyConfigGroupId:d.configGroupId,adxUnitType:i,contributeAdOwnerId:o,adxUnitValue:r}}};if(e.showBubble&&e.bubble){var u=e.bubble;c.adxTrackingDTOs.BUBBLE={adOwnerId:e.ownerId,strategyConfigId:u.id,strategyConfigGroupId:u.configGroupId,adxUnitType:u.adxUnitType,adxUnitValue:u.adxUnitValue}}a.exposureAd=c}return a.adxCallbackInfo=e.callBackInfo,a}},{key:"reportCallBack",value:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a={};e.context&&e.context.campaignId&&(a=e.context);var i={adIds:e.position,posId:e.pos_id,utmSource:e.utm_source,event:{type:t,timestamp:Date.now()},context:a,exposureAd:e.exposureAd,adxCallbackInfo:e.adxCallbackInfo};I({url:"https://market-fin.meituan.com/ad/callback",data:i,method:"post"})}}]),r}()}.CommonStatManager,getPgyAdData:x.getPgyAdData,tools:h,init:f.init});module.exports=w;
},{isPage:false,isComponent:false,currentFile:'fup-wallet/pgy.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/utils/enum.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.JumpType=void 0;exports.JumpType={H5_0:0,H5_1:1,TIP:2,MP:3,CASTER:4,MP_HALF_PAGE:5,MP_INNER_PAGE:6,NO_JUMP:998,CLOSE:999};
},{isPage:false,isComponent:false,currentFile:'fup-wallet/utils/enum.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/utils/injections.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=require("../../dynamic/config").default.injections;
},{isPage:false,isComponent:false,currentFile:'fup-wallet/utils/injections.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/utils/lx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.setTag=exports.setCtx=void 0;var t,e=require("./injections").lxSDK;exports.setCtx=function(e){t=e},exports.setTag=function(s){e.setTagWithCtx&&e.setTagWithCtx(t,"fup",s)};
},{isPage:false,isComponent:false,currentFile:'fup-wallet/utils/lx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/utils/url.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isWaiMai=exports.isPinHaoFan=exports.isMeituan=exports.getUserId=exports.getGrayRedirectConfig=exports.getEnv=exports.getAuthUrl=exports.getAppVersion=exports.getAppName=exports.getAppCid=exports.converDynamicPageUrl=void 0;var e=require("../../@babel/runtime/helpers/slicedToArray"),t=require("./injections").apiSDK,a=getApp(),n=exports.isWaiMai=function(){return"waimai_wxapp"===a.globalData.mpContainer},i=exports.isMeituan=function(){return"group"===a.globalData.appName},o=exports.isPinHaoFan=function(){return"pinhaofan_wxapp"===a.globalData.waimai_ctype},r=exports.getAppName=function(){return{waimai_wxapp:"wechatmini-waimai",group:"wechatmini-group",pinhaofan_wxapp:"wechatmini-pinhaofan"}[a.globalData.mpContainer||a.globalData.appName||a.globalData.waimai_ctype]||"wechatmini-group"},p=(exports.getAppCid=function(){return{"wechatmini-waimai":"c_fup_9q0za6ps","wechatmini-group":"c_fup_buocyhft","wechatmini-pinhaofan":"c_fup_31uxqyia"}[r()]||"c_fup_buocyhft"},exports.getAppVersion=function(){return n()||o()?a.globalData.waimai_wxapp:a.version},exports.converDynamicPageUrl=function(t){var a=t=String(t||"");if(t.indexOf("dynamic-page/index")>-1&&(t.indexOf("|mt-wallet-index")>-1||t.indexOf("|my-bibifan"))){var i=(t||"").split("index?"),o=e(i,2),r=(o[0],(o[1]||"").split("&")),p={};r.forEach((function(t){var a=(t||"").split("="),n=e(a,2),i=n[0],o=n[1];p[i]=decodeURIComponent(o)}));var c=p.scene;if(c){var s=c.split("|"),u=e(s,2),f=u[0],d=u[1],l=n(),m={"my-bibifan":{"page-cashback-home":"/fup-cashback".concat(l?"/cashback":"","/pages/index-v3/index"),"page-cashback-home-v3":"/fup-cashback".concat(l?"/cashback":"","/pages/index-v3/index"),"page-cashback-rules":"/fup-cashback".concat(l?"/cashback":"","/pages/rules/index"),"page-cashback-bonuslist":"/fup-cashback".concat(l?"/cashback":"","/pages/bonus-list/index")},"mt-wallet-index":{index:"/fup-wallet".concat(l?"/wallet":"","/pages/index/index"),indexV3:"/fup-wallet".concat(l?"/wallet":"","/pages/index-v3/index"),indexV4:"/fup-wallet".concat(l?"/wallet":"","/pages/index-v4/index")}},g=m[d]?m[d][f]:"";if(g){delete p.scene;var x=[];Object.keys(p).forEach((function(e){var t=p[e];x.push("".concat(e,"=").concat(encodeURIComponent(t)))})),a=g+(x.length>0?"?"+x.join("&"):"")}}}return a},exports.getAuthUrl=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"-999",t="https://npay.meituan.com/fup/verification/index.html?from=".concat(e,"#/promote"),a="https://stable.pay.st.sankuai.com/fup/verification/index.html?from=".concat(e,"#/promote"),n="https://stable.pay.test.sankuai.com/fup/verification/index.html?from=".concat(e,"#/promote"),i={production:t,prod:t,st:a,staging:a,test:n,qa:n,dev:n,develop:n},o=p();return i[o]||t},exports.getGrayRedirectConfig=function(){var e="https://s3.meituan.net/v1/mss_24c1e05b968a4937bf34e2f4ff68639e/thunders/prod/mt-fup-wallet-miniprogram-config/source/index.json",t="https://s3.meituan.net/v1/mss_24c1e05b968a4937bf34e2f4ff68639e/thunders/st/mt-fup-wallet-miniprogram-config/source/index.json",a="https://msstest.sankuai.com/v1/mss_fb8af3d1775746c9a6e5465dec16d408/thunders/test/mt-fup-wallet-miniprogram-config/source/index.json";return{production:e,prod:e,st:t,staging:t,test:a,dev:a,develop:a}[p()]||e},exports.getEnv=function(){if(n()||o()){var e=a.store.getState().dev;return(void 0===e?{}:e).env||"production"}return t.config.env||"production"});exports.getUserId=function(){var e=(a.globalData||{}).userId;(n()||o())&&(e=(a.mmb&&a.mmb.getLoginInfoSync()||{}).userId);i()&&(e=(a.accountSDK.getAuthInfoSync()||{}).userId);return String(e||"")};
},{isPage:false,isComponent:false,currentFile:'fup-wallet/utils/url.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("fup-wallet/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.unObserverMV=exports.request=exports.observerMV=exports.isObject=exports.isHalfStatus=exports.getUtmSourceFromUrl=exports.getToken=exports.compareVersion=exports.bussinessPageJump=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("./url"),a=require("./injections").wx,o=getApp(),i=(exports.observerMV=function(e,t,r){var n=e.createIntersectionObserver({thresholds:[.1],observeAll:!0});return n.relativeToViewport().observe(t,(function(e){e.intersectionRatio>.1?(r(e),console.log("曝光页面====",t)):(n.disconnect(),console.log("离开页面====",t))})),n},exports.unObserverMV=function(e){e&&e.disconnect()},exports.compareVersion=function(e,t){e=e.split("."),t=t.split(".");for(var r=Math.max(e.length,t.length);e.length<r;)e.push("0");for(;t.length<r;)t.push("0");for(var n=0;n<r;n++){var a=parseInt(e[n]),o=parseInt(t[n]);if(a>o)return 1;if(a<o)return-1}return 0}),s=exports.isHalfStatus=function(){var e="";try{var t=o.globalData.sysInfo||a.getSystemInfoSync();return e=t&&t.SDKVersion,i("2.20.1",e)<=0}catch(e){return!1}},c=exports.getToken=function(){var e=r(t().mark((function e(){var r,a,i,s;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=o.globalData.token||"",!(0,n.isWaiMai)()||!o.mmb){e.next=11;break}return e.next=4,o.mmb.getLoginInfo();case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0={};case 7:a=e.t0,r=a.token,o.globalData.token=r,o.globalData.userId=a.userId;case 11:if((0,n.isPinHaoFan)()&&(i=o.mmb.getLoginInfoSync(),r=u(i)?i.token:"",o.globalData.token=r,o.globalData.userId=u(i)?i.userId:""),!(0,n.isMeituan)()){e.next=17;break}return e.next=15,o.accountSDK.getAuthInfo();case 15:s=e.sent,r=s.token;case 17:return e.abrupt("return",r);case 18:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),u=(exports.request=function(){var n=r(t().mark((function r(n){var o,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c();case 2:return o=t.sent,i="https://npay.meituan.com".concat(n.url),n.method=n.method||"POST",t.abrupt("return",new Promise((function(t,r){a.request({url:i,method:n.method,data:e({token:o},n.data),header:{"content-type":"application/x-www-form-urlencoded"},success:function(e){var r=e.header["M-Traceid"]||e.header["M-TraceId"]||e.header["m-traceid"]||"";n.successCallBack&&n.successCallBack(e.data,r),t(e.data)},fail:function(e){n.failCallBack&&n.failCallBack(e),r(e)}})})));case 6:case"end":return t.stop()}}),r)})));return function(e){return n.apply(this,arguments)}}(),exports.bussinessPageJump=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0,r=e.path,i=void 0===r?"":r,c=e.ptype,u=e.name,p=void 0===u?"":u,l=e.appid;if(i||c||p){var d=o.globalData,f=d.token,v=d.userId;if(1==+c||0==+c){if((0,n.isWaiMai)()||(0,n.isPinHaoFan)()){var b=decodeURIComponent(i),g=-1===i.indexOf("?")&&b!==i;g||(b=i);var m=b.split("#");return-1!==(b=m[0]).indexOf("?")?b+="&userid=".concat(v,"&token=").concat(f):b+="?userid=".concat(v,"&token=").concat(f),m.length>1&&(b+="#".concat(m[1])),(0,n.isWaiMai)()&&a.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&webviewUrl=".concat(encodeURIComponent(b))}),void((0,n.isPinHaoFan)()&&a.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&needLogin=1&webviewUrl=".concat(encodeURIComponent(b))}))}var h="f_token=1&f_userId=1&token=".concat(f||"","&userid=").concat(v||"","&userId=").concat(v||"");a.navigateTo({url:"/index/pages/h5/h5?"+h+"&weburl="+encodeURIComponent(i)})}if(2==+c&&t&&t.setData({showTips:!0,tipsText:p}),3==+c&&a.navigateToMiniProgram({appId:l,path:i}),4==+c){var x=(0,n.isWaiMai)()?"/packages/caster".concat(i):i;x=(0,n.converDynamicPageUrl)(x),a.navigateTo({url:x})}5==+c&&(s()?a.openEmbeddedMiniProgram({appId:l,path:i}):a.navigateToMiniProgram({appId:l,path:i})),6==+c&&a.navigateTo({url:i})}},exports.getUtmSourceFromUrl=function(e){if(!e)return"";var t=e.match(/utm_source=(\S*)/),r=(t&&t[1]||"").match(/(^.*?)(&|$)/);return r&&r[1]||""},exports.isObject=function(e){return"[Object Object]"===Object.prototype.toString.call(e)||"[object Object]"===Object.prototype.toString.call(e)});
},{isPage:false,isComponent:false,currentFile:'fup-wallet/utils/util.js'});$gwx91_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_0 || [];
function gz$gwx91_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'singleAdData']],[[7],[3,'shouldDisplay']]])
Z([3,'handleClose'])
Z([3,'true'])
Z([3,'_a _b _c _d _e _f _g'])
Z([3,'handleClick'])
Z([3,'_h _i _j _k _l _m _n'])
Z([3,'_e _f'])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_0=true;
var x=['./fup-wallet/com-pgy-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var oD=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var fE=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oD,fE)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/com-pgy-modal/index.wxml'] = [$gwx91_XC_0, './fup-wallet/com-pgy-modal/index.wxml'];else __wxAppCode__['fup-wallet/com-pgy-modal/index.wxml'] = $gwx91_XC_0( './fup-wallet/com-pgy-modal/index.wxml' );
	;__wxRoute = "fup-wallet/com-pgy-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/com-pgy-modal/index.js";define("fup-wallet/com-pgy-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../@babel/runtime/helpers/slicedToArray"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("./pgyUtils/pgyTools").jumpView,r=require("../utils/injections").wx,i=require("../pgy"),o=i.getPgyAdData,s=i.CommonStatManager,d=i.init,l=i.tools,u=require("../utils/url").getAppCid,c=require("../utils/util").request;d({wx:r});var p,h=new s;Component({properties:{posId:{type:String,observer:(p=e(t().mark((function a(e,n){return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=2;break}return a.abrupt("return");case 2:JSON.stringify(e)!==JSON.stringify(n)&&this.handlePopData();case 3:case"end":return a.stop()}}),a,this)}))),function(a,t){return p.apply(this,arguments)})},closeBid:{type:String,default:"b_fin_idea_9pzlvcss_mc"},from:{type:String,default:"-999"}},data:{singleAdData:null,adDataIndex:0,shouldDisplay:!1},methods:{queryPopWindow:function(){var a=this;return e(t().mark((function e(){var n,r,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,l.getADXParams();case 2:return n=t.sent,r={from:a.data.from,utmSource:a.data.from,nbApp:n.appName,nbAppversion:n.appVersion,nbChannel:"",cityId:n.cityId,nbDeviceid:"",nbLocation:n.location,nbOsversion:n.osVersion,nbPlatform:n.platform,nbUuid:n.uuid,nbPhonemodel:n.phoneModel},i={url:"/conch/walletv3/wechat-pop-window",data:r},t.abrupt("return",c(i));case 6:case"end":return t.stop()}}),e)})))()},handlePopData:function(){var t=this;Promise.all([this.queryPopWindow(),o({posId:this.data.posId,utm_source:this.data.from})]).then((function(e){var n=a(e,2),r=n[0],i=n[1];console.log(r,i);var o=null;if(!(r&&"success"===r.status&&r.data&&r.data.adId))throw r;if(o=r.data.adId,0===i.code&&i.data&&i.data.adData){var s={};if(i.data.adData.length>0){var d=i.data.adData.findIndex((function(a){return a.id===o}));if(d<0)throw i;s=i.data.adData[d],t.setData({singleAdData:s||{},shouldDisplay:!0,adDataIndex:d}),h.init(i.data.adData,t.data.posId,t.data.from,i.data.comConfig,i.data.strategy,{category:"fup",cid:u()}),t.handleMV()}}})).catch((function(a){console.log("handlePopData error",a)}))},handleClick:function(){if(this.data.singleAdData.contents&&this.data.singleAdData.contents.url){var a=this.data.singleAdData.contents||{};h.moduleClick(this.data.adDataIndex,{},!0),this.setData({shouldDisplay:!1}),console.log(a);try{n(a)}catch(a){console.error(a)}}},handleClose:function(){h.moduleCloseClick(this.data.adDataIndex,{},this.data.closeBid),this.setData({shouldDisplay:!1})},handleMV:function(){this.data.singleAdData&&"{}"!==JSON.stringify(this.data.singleAdData)&&h.moduleShow(this.data.adDataIndex,{})}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/com-pgy-modal/index.js'});require("fup-wallet/com-pgy-modal/index.js");$gwx91_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_1 || [];
function gz$gwx91_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_1=true;
var x=['./fup-wallet/components/bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/components/bubble/index.wxml'] = [$gwx91_XC_1, './fup-wallet/components/bubble/index.wxml'];else __wxAppCode__['fup-wallet/components/bubble/index.wxml'] = $gwx91_XC_1( './fup-wallet/components/bubble/index.wxml' );
	;__wxRoute = "fup-wallet/components/bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/components/bubble/index.js";define("fup-wallet/components/bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();Component({properties:{style:{type:String,value:""},text:{type:String,value:""}},data:{},attached:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/components/bubble/index.js'});require("fup-wallet/components/bubble/index.js");$gwx91_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_2 || [];
function gz$gwx91_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_F _Aa _t _Ba _Ca _x _Da _Ea _Fa'])
Z([3,'_Ga _Ha _Ia _A'])
Z([3,'https://p0.meituan.net/ingee/18beceaf3a53872f8efa8c7cc51454fc40355.png'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'lists']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onClick'])
Z([3,'fup-notice-content-swiper'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'_Na _Oa _Pa _A'])
Z([3,'https://p0.meituan.net/ingee/0d681e4230a9cd96e04dfbd12213ad36549.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_2=true;
var x=['./fup-wallet/components/noticebar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_2_1()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var cI=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oH,cI)
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'view',['bindtap',7,'class',1,'data-index',2,'data-item',3],[],tM,aL,gg)
var xQ=_mz(z,'image',['class',11,'src',1],[],tM,aL,gg)
_(oP,xQ)
_(eN,oP)
return eN
}
oJ.wxXCkey=4
_2z(z,5,lK,e,s,gg,oJ,'item','index','{{item.id}}')
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/components/noticebar/index.wxml'] = [$gwx91_XC_2, './fup-wallet/components/noticebar/index.wxml'];else __wxAppCode__['fup-wallet/components/noticebar/index.wxml'] = $gwx91_XC_2( './fup-wallet/components/noticebar/index.wxml' );
	;__wxRoute = "fup-wallet/components/noticebar/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/components/noticebar/index.js";define("fup-wallet/components/noticebar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../utils/util"),s=n.observerMV,r=n.unObserverMV,a=require("../../utils/injections").lxSDK;Component({properties:{notices:{type:Object,value:"",observer:function(t,e){t&&(JSON.stringify(t)!==JSON.stringify(e)?this.handleAdData(t):this.handleMV())}},utmSource:{type:String,value:""},from:{type:String,value:""}},data:{lists:[],originlist:[],current:0,animationData:{},contentY:"",orientation:"left",colorConfig:{}},methods:{handleAdData:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],s=(n.length>1?[].concat(i(n),[n[0]]):n).map((function(t,i,n){return e(e({},t),{},{_id:t.id+"-"+i,_index:i,_isLast:n.length>1&&i===n.length-1})}));this.setData({originlist:n||[],lists:s||[]}),this.startTimeInterval(),setTimeout((function(){t.handleMV()}),500)},onClick:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("click",e)},handleMV:function(){var e=this;this.data.originlist&&0!==this.data.originlist.length&&(t=s(this,".fup-notice-content-swiper",(function(t){var i=t.dataset.item;if(i&&!i._isLast){var n={biz_id:i.bizId||"-999",config_id:i.configId||"-999",from:e.data.from||"-999",sub_title:i.noticeText||"-999",title:i.title||"-999",utm_source:e.data.utmSource||"-999"};a.moduleView("b_fup_ka2yhr0i_mv",n,{category:"fup"})}})))},stopTimeAnimate:function(){this.timeId&&(clearTimeout(this.timeId),this.timeId=null),this.resetTimeout&&(clearTimeout(this.resetTimeout),this.resetTimeout=null)},startTimeInterval:function(){var t=this;this.data.lists.length>1&&(this.timeId&&clearTimeout(this.timeId),this.timeId=setTimeout((function(){t.startAnimate((function(){t.startTimeInterval()}))}),5e3))},startAnimate:function(t){var e=this,i=this.data,n=i.current,s=i.lists,r=i.originlist,a=(n+1)%s.length;this.animate(".fup-notice-content-swiper-content",[{translate:[0,62*-n+"rpx"],offset:0},{translate:[0,62*-a+"rpx"],offset:1}],500,(function(){e.setData({current:a}),a===r.length&&(e.resetTimeout&&clearTimeout(e.resetTimeout),e.resetTimeout=setTimeout((function(){e.setData({current:0}),e.animate(".fup-notice-content-swiper-content",[{translate:[0,0]}],0)}),100)),t&&t()}))},pageLifetimes:{show:function(){this.startTimeInterval()},hide:function(){this.stopTimeAnimate()}},detached:function(){r(t),this.stopTimeAnimate()}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/components/noticebar/index.js'});require("fup-wallet/components/noticebar/index.js");$gwx91_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_3 || [];
function gz$gwx91_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showOverlay']])
Z([3,'true'])
Z([3,'_b _c _d _Qa _Ra _Sa _Ta -fa'])
Z([3,'handleClickJump'])
Z([3,'-ha'])
Z([3,'-ja'])
Z([3,'widthFix'])
Z([[7],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_3=true;
var x=['./fup-wallet/components/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_3_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var hU=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oV=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(hU,oV)
_(cT,hU)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/components/overlay/index.wxml'] = [$gwx91_XC_3, './fup-wallet/components/overlay/index.wxml'];else __wxAppCode__['fup-wallet/components/overlay/index.wxml'] = $gwx91_XC_3( './fup-wallet/components/overlay/index.wxml' );
	;__wxRoute = "fup-wallet/components/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/components/overlay/index.js";define("fup-wallet/components/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");getApp();var i=require("../../utils/injections"),t=(i.wx,i.lxSDK),r=require("../../utils/url"),a=r.getAppCid,l=(r.getAppName,require("../../utils/util").bussinessPageJump),u=require("../../utils/enum").JumpType;Component({properties:{propsInfo:{type:Object,value:{},observer:function(e,i){e&&JSON.stringify(e)!==JSON.stringify(i)&&this.formatOverlayData(e)}},from:{type:String,value:""},utm_source:{type:String,value:""}},data:{showOverlay:!1,appId:null,image:null,jumpType:null,linkUrl:null},methods:{formatOverlayData:function(e){var i=e||{},r=i.appId,a=i.image,l=i.jumpType,s=i.linkUrl,o=!1;if(o=[u.NO_JUMP,u.CLOSE].includes(l)?!!a:!!(s&&l&&a),this.setData({appId:r,image:a,jumpType:l,linkUrl:s,showOverlay:o}),o){var p=this.getValLab();t.moduleView("b_fup_orohiorg_mv",p,{category:"fup"})}else this.triggerEvent("listenOverlayLoaded",{loaded:!0})},handleClickJump:function(){var i=this.data,r=i.linkUrl,s=i.jumpType;if(s!==u.CLOSE){if(s!==u.NO_JUMP&&r){var o=a(),p=this.getValLab();t&&t.setTag("fup",e({},o,Object.assign({bid:"b_fup_orohiorg_mc"},p))),t&&t.moduleClick("b_fup_orohiorg_mc",p,{category:"fup"}),this.hide(),l({path:r,ptype:s})}}else this.handleCloseOverlay()},handleCloseOverlay:function(){t&&t.moduleClick("b_fup_7acz6odg_mc",this.getValLab(),{category:"fup"}),this.hide()},hide:function(){this.setData({showOverlay:!1})},getValLab:function(){var e=(this.data.propsInfo||{}).trackingDTO,i=void 0===e?{}:e,t=i=i||{},r=t.bizId,a=t.configId;return{biz_id:r||"-999",from:this.data.from||"-999",utm_source:this.data.utm_source||"-999",config_id:a||"-999"}}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/components/overlay/index.js'});require("fup-wallet/components/overlay/index.js");$gwx91_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_4 || [];
function gz$gwx91_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_eb'])
Z([3,'onScroll'])
Z([3,'_fb _eb scrollbar'])
Z([1,false])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'serviceInfo']])
Z([[6],[[7],[3,'item']],[3,'bizId']])
Z([3,'goLink'])
Z([3,'_A _ib _jb _cb _t _x _Ya _u'])
Z([[7],[3,'index']])
Z([3,'_B _t _u _x _Ya'])
Z([3,'_kb _lb'])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z([[6],[[7],[3,'item']],[3,'bubbleText']])
Z([3,'_h _qb _rb'])
Z(z[14])
Z([[2,'>'],[[6],[[7],[3,'serviceInfo']],[3,'length']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_4=true;
var x=['./fup-wallet/components/swiper-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_4_1()
var oX=_n('view')
_rz(z,oX,'class',0,e,s,gg)
var aZ=_mz(z,'scroll-view',['scrollX',-1,'bindscroll',1,'class',1,'showScrollbar',2],[],e,s,gg)
var t1=_v()
_(aZ,t1)
var e2=function(o4,b3,x5,gg){
var f7=_mz(z,'view',['bindtap',8,'class',1,'data-index',2],[],o4,b3,gg)
var c8=_n('view')
_rz(z,c8,'class',11,o4,b3,gg)
var o0=_mz(z,'image',['class',12,'src',1],[],o4,b3,gg)
_(c8,o0)
var h9=_v()
_(c8,h9)
if(_oz(z,14,o4,b3,gg)){h9.wxVkey=1
var cAB=_mz(z,'bubble',['class',15,'text',1],[],o4,b3,gg)
_(h9,cAB)
}
h9.wxXCkey=1
h9.wxXCkey=3
_(f7,c8)
_(x5,f7)
return x5
}
t1.wxXCkey=4
_2z(z,6,e2,e,s,gg,t1,'item','index','{{item.bizId}}')
_(oX,aZ)
var lY=_v()
_(oX,lY)
if(_oz(z,17,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/components/swiper-box/index.wxml'] = [$gwx91_XC_4, './fup-wallet/components/swiper-box/index.wxml'];else __wxAppCode__['fup-wallet/components/swiper-box/index.wxml'] = $gwx91_XC_4( './fup-wallet/components/swiper-box/index.wxml' );
	;__wxRoute = "fup-wallet/components/swiper-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/components/swiper-box/index.js";define("fup-wallet/components/swiper-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../utils/injections"),a=i.wx,r=i.lxSDK,o=require("../../utils/url"),n=o.getAppCid,c=o.getAppName,s=require("../../utils/util"),u=s.bussinessPageJump,l=s.getUtmSourceFromUrl,p=s.request,f=require("../../utils/lx").setTag;Component({properties:{serviceInfo:{type:Object,value:[]},from:{type:String}},data:{activeStyle:""},methods:{formatLxData:function(e,t){var i=l(e.linkUrl),a=e.trackingInfo||{},r=a.campaignPlatform,o=a.POSITION,n={};try{n=JSON.parse(o||"{}")}catch(e){}return{biz_id:e.bizId||"-999",from:this.data.from||"-999",utm_source:i||"-999",ad_id:n.ad_id||"-999",button_name:e.name||"-999",campaign_id:n.campaign_id||"-999",campaign_platform:r||"-999",fin_biz:"fup",fly_text:e.bubbleText||"-999",jw_event_type:t,pos_id:n.pos_id||"-999"}},goLink:function(i){var a=i.currentTarget.dataset.index,o=this.data.serviceInfo[a];o.bubbleText&&p({url:"/conch/walletv3/wechat-click-service-bubble",data:{nb_app:c(),bizId:o.bizId},method:"POST"});var s=this.formatLxData(o,"click");f(e({},n(),t(t({},s),{},{bid:"b_fup_u3b6vefs_mc"}))),r.moduleClick("b_fup_u3b6vefs_mc",s,{category:"fup"}),console.log("跳转",o),u({path:o.linkUrl,ptype:o.jumpType,name:o.name,appid:o.appId})},onScroll:function(e){var t=e.detail,i=a.getSystemInfoSync().screenWidth/375,r=10*t.scrollLeft*i/(t.scrollWidth-345*i);this.setData({activeStyle:"left: ".concat(r,"px;")})},reportMv:function(){var e=this;this.data.serviceInfo&&this.data.serviceInfo.forEach((function(t){var i=e.formatLxData(t,"show");console.log(i),r.moduleView("b_fup_u3b6vefs_mv",i,{category:"fup"})}))}},attached:function(){this.reportMv()},pageLifetimes:{show:function(){this.reportMv()}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/components/swiper-box/index.js'});require("fup-wallet/components/swiper-box/index.js");$gwx91_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_5 || [];
function gz$gwx91_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'isRedirect']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'_B _C _f _D _E _F _G _H _t _u _v'])
Z([[7],[3,'overlayLoaded']])
Z([3,'b_fup_6x8b9m2q_mc'])
Z([[7],[3,'from']])
Z([3,'12406'])
Z([3,'_B _F _e _I'])
Z([[2,'&&'],[[7],[3,'noticeList']],[[2,'>'],[[6],[[7],[3,'noticeList']],[3,'length']],[1,0]]])
Z([3,'onClickNotice'])
Z(z[4])
Z([[7],[3,'noticeList']])
Z([[7],[3,'utm_source']])
Z([3,'_J _K _L _M _N _O _P _t _u _F -a'])
Z([3,'-b'])
Z([[2,'&&'],[[6],[[7],[3,'newUserInfo']],[3,'label']],[[6],[[7],[3,'newUserInfo']],[3,'labelLink']]])
Z([3,'pageJump'])
Z([3,'-d'])
Z([[6],[[7],[3,'newUserInfo']],[3,'appId']])
Z([[7],[3,'newUserInfo']])
Z([3,'ocr'])
Z([3,'b_fup_96aclgrt_mc'])
Z([[6],[[7],[3,'newUserInfo']],[3,'label']])
Z([[6],[[7],[3,'newUserInfo']],[3,'labelLink']])
Z([[6],[[7],[3,'newUserInfo']],[3,'labelJumpType']])
Z(z[22])
Z([3,'https://p0.meituan.net/ingee/4af9d95c8eb742c102754ea7e7dbc067414.png'])
Z(z[21])
Z([[2,'&&'],[[6],[[7],[3,'newUserInfo']],[3,'paySetLabel']],[[6],[[7],[3,'newUserInfo']],[3,'paySetLabelLink']]])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'pay-set'])
Z([3,'b_fup_ny5ovw7p_mc'])
Z([[6],[[7],[3,'newUserInfo']],[3,'paySetLabel']])
Z([[6],[[7],[3,'newUserInfo']],[3,'paySetLabelLink']])
Z([[6],[[7],[3,'newUserInfo']],[3,'paySetLabelJumpType']])
Z([[6],[[7],[3,'newUserInfo']],[3,'paySetLabelShowRedSpot']])
Z([3,'_J _R _t _u _S _T _U'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'assetTopList']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'bizId']],[[7],[3,'idx']]])
Z(z[15])
Z([3,'-h'])
Z([[6],[[7],[3,'item']],[3,'appId']])
Z([[7],[3,'item']])
Z([[7],[3,'idx']])
Z([3,'b_fup_n9mxteee_mc'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[6],[[7],[3,'item']],[3,'linkUrl']])
Z([[6],[[7],[3,'item']],[3,'jumpType']])
Z([a,[3,'width: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'assetTopList']],[3,'length']],[1,2]],[1,328],[1,164]],[3,'rpx']])
Z([[6],[[7],[3,'item']],[3,'bubbleText']])
Z([3,'-j'])
Z(z[53])
Z([[6],[[7],[3,'item']],[3,'unit']])
Z([[2,'&&'],[[7],[3,'assetBottomList']],[[2,'>'],[[6],[[7],[3,'assetBottomList']],[3,'length']],[1,0]]])
Z(z[39])
Z(z[40])
Z([[7],[3,'assetBottomList']])
Z(z[42])
Z(z[15])
Z([3,'-n'])
Z(z[45])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[51])
Z([3,'-o'])
Z([3,'scaleToFill'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'-r'])
Z(z[56])
Z(z[53])
Z([3,'-s _h _oa _pa'])
Z(z[53])
Z([[2,'>'],[[6],[[7],[3,'serviceInfo']],[3,'length']],[1,0]])
Z(z[4])
Z([[7],[3,'serviceInfo']])
Z([3,'_V _e _A _y'])
Z([[7],[3,'financialCards']])
Z([3,'-u _z _A'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'cardType']],[[6],[[7],[3,'finCardType']],[3,'loanCardType1']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'cardType']],[[6],[[7],[3,'finCardType']],[3,'loanCardType2']]]])
Z([3,'goLoan'])
Z([[2,'?:'],[[7],[3,'protocolChecked']],[[6],[[7],[3,'item']],[3,'agreeAppid']],[[6],[[7],[3,'item']],[3,'appId']]])
Z([[6],[[7],[3,'item']],[3,'cardType']])
Z(z[46])
Z([[7],[3,'index']])
Z([3,'b_fup_6uq1yotf_mc'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'?:'],[[7],[3,'protocolChecked']],[[6],[[7],[3,'item']],[3,'agreeLinkUrl']],[[6],[[7],[3,'item']],[3,'linkUrl']]])
Z([[2,'?:'],[[7],[3,'protocolChecked']],[[6],[[7],[3,'item']],[3,'agreeJumpType']],[[6],[[7],[3,'item']],[3,'jumpType']]])
Z([3,'rindex'])
Z(z[40])
Z([3,'*this'])
Z([3,'label'])
Z([[6],[[7],[3,'item']],[3,'labelList']])
Z([3,'index'])
Z([3,'-y'])
Z(z[72])
Z([3,'https://p0.meituan.net/ingee/cad2c091f951280fbcf51cfc12c7441f1538.png'])
Z([[6],[[7],[3,'item']],[3,'buttonName']])
Z(z[53])
Z([3,'-D'])
Z(z[53])
Z(z[104])
Z([3,'-F _t'])
Z([3,'toggleCheck'])
Z(z[46])
Z([3,'-H'])
Z([[2,'?:'],[[7],[3,'protocolChecked']],[1,'https://p0.meituan.net/ingee/76ff3a0ceaf492928b4579ce889a70671746.png'],[1,'https://s3plus.meituan.net/v1/mss_1ada830d56584ddeae1b0899c231c552/source/INGEE_SOURCEFILE/4928879/ingeetemp/1684998926172/assets/%E6%9C%AA%E9%80%89%E6%8B%A9%402x.png']])
Z([[7],[3,'showCheckTip']])
Z(z[15])
Z([3,'_aa _Y _T _F _v _A -K'])
Z(z[45])
Z(z[46])
Z(z[90])
Z(z[91])
Z(z[92])
Z(z[50])
Z(z[51])
Z(z[95])
Z(z[40])
Z(z[97])
Z(z[104])
Z(z[53])
Z([3,'_h _ea _fa -aa'])
Z(z[53])
Z(z[95])
Z(z[40])
Z([[7],[3,'nonFinancialCards']])
Z(z[97])
Z(z[15])
Z([3,'-R'])
Z(z[45])
Z(z[46])
Z(z[90])
Z([3,'b_fup_umts153r_mc'])
Z(z[92])
Z(z[50])
Z(z[51])
Z([a,[3,'nonfinancial_'],[[6],[[7],[3,'item']],[3,'bizId']]])
Z(z[95])
Z([3,'service'])
Z([[6],[[7],[3,'item']],[3,'subServiceList']])
Z(z[97])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subServiceList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subServiceList']],[3,'length']],[1,0]]])
Z(z[15])
Z([3,'-W _t _u _v'])
Z([[6],[[7],[3,'service']],[3,'appId']])
Z([[7],[3,'service']])
Z([[7],[3,'rindex']])
Z([3,'b_fup_e8yjfk1e_mc'])
Z([[6],[[7],[3,'service']],[3,'name']])
Z([[6],[[7],[3,'service']],[3,'linkUrl']])
Z([[6],[[7],[3,'service']],[3,'jumpType']])
Z([a,z[144][1],z[144][2],[3,'_'],z[154]])
Z([3,'-X'])
Z(z[72])
Z([[6],[[7],[3,'service']],[3,'icon']])
Z([[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]])
Z([[7],[3,'bannerList']])
Z(z[97])
Z(z[15])
Z([3,'_f _e -Z'])
Z(z[45])
Z(z[46])
Z([3,'b_fup_9ntraf1k_mc'])
Z(z[92])
Z([[6],[[7],[3,'item']],[3,'link']])
Z(z[51])
Z(z[72])
Z([[6],[[7],[3,'item']],[3,'image']])
Z([3,'onOverlayLoaded'])
Z(z[4])
Z([[7],[3,'bottomFloatingWindowInfo']])
Z(z[11])
Z([[2,'==='],[[7],[3,'cashbackLayer']],[1,'divide_bonus']])
Z([3,'tuanwx_mine_dkgffc'])
Z([3,'c_fup_buocyhft'])
Z(z[4])
Z([[7],[3,'cashbackLayerOrigin']])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_5=true;
var x=['./fup-wallet/components/walletPage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_5_1()
var lCB=_v()
_(r,lCB)
if(_oz(z,0,e,s,gg)){lCB.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',1,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,2,e,s,gg)){eFB.wxVkey=1
var oHB=_mz(z,'com-pgy-modal',['closeBid',3,'from',1,'posId',2],[],e,s,gg)
_(eFB,oHB)
}
var xIB=_n('view')
_rz(z,xIB,'class',6,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,7,e,s,gg)){oJB.wxVkey=1
var fKB=_mz(z,'noticebar',['bind:click',8,'from',1,'notices',2,'utmSource',3],[],e,s,gg)
_(oJB,fKB)
}
var cLB=_n('view')
_rz(z,cLB,'class',12,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',13,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,14,e,s,gg)){oNB.wxVkey=1
var oPB=_mz(z,'view',['bindtap',15,'class',1,'data-appid',2,'data-datas',3,'data-labeltype',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,24,e,s,gg)){lQB.wxVkey=1
var aRB=_n('image')
_rz(z,aRB,'src',25,e,s,gg)
_(lQB,aRB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
_(oNB,oPB)
}
else if(_oz(z,26,e,s,gg)){oNB.wxVkey=2
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,27,e,s,gg)){cOB.wxVkey=1
var tSB=_mz(z,'view',['bindtap',28,'class',1,'data-appid',2,'data-datas',3,'data-labeltype',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,37,e,s,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
_(cOB,tSB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
cOB.wxXCkey=1
_(cLB,hMB)
var bUB=_n('view')
_rz(z,bUB,'class',38,e,s,gg)
var xWB=_v()
_(bUB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_mz(z,'view',['bindtap',43,'class',1,'data-appid',2,'data-datas',3,'data-index',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8,'style',9],[],cZB,fYB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,53,cZB,fYB,gg)){o4B.wxVkey=1
var a6B=_mz(z,'bubble',['class',54,'text',1],[],cZB,fYB,gg)
_(o4B,a6B)
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,56,cZB,fYB,gg)){l5B.wxVkey=1
}
o4B.wxXCkey=1
o4B.wxXCkey=3
l5B.wxXCkey=1
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=4
_2z(z,41,oXB,e,s,gg,xWB,'item','idx','{{item.bizId || idx}}')
var oVB=_v()
_(bUB,oVB)
if(_oz(z,57,e,s,gg)){oVB.wxVkey=1
var t7B=_v()
_(oVB,t7B)
var e8B=function(o0B,b9B,xAC,gg){
var fCC=_mz(z,'view',['bindtap',62,'class',1,'data-appid',2,'data-datas',3,'data-index',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8],[],o0B,b9B,gg)
var cDC=_mz(z,'image',['class',71,'mode',1,'src',2],[],o0B,b9B,gg)
_(fCC,cDC)
var hEC=_n('view')
_rz(z,hEC,'class',74,o0B,b9B,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,75,o0B,b9B,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,76,o0B,b9B,gg)){cGC.wxVkey=1
var oHC=_mz(z,'bubble',['class',77,'text',1],[],o0B,b9B,gg)
_(cGC,oHC)
}
oFC.wxXCkey=1
cGC.wxXCkey=1
cGC.wxXCkey=3
_(fCC,hEC)
_(xAC,fCC)
return xAC
}
t7B.wxXCkey=4
_2z(z,60,e8B,e,s,gg,t7B,'item','idx','{{item.bizId || idx}}')
}
oVB.wxXCkey=1
oVB.wxXCkey=3
_(cLB,bUB)
_(xIB,cLB)
oJB.wxXCkey=1
oJB.wxXCkey=3
_(tEB,xIB)
var bGB=_v()
_(tEB,bGB)
if(_oz(z,79,e,s,gg)){bGB.wxVkey=1
var lIC=_mz(z,'swiper-box',['from',80,'serviceInfo',1],[],e,s,gg)
_(bGB,lIC)
}
var aJC=_n('view')
_rz(z,aJC,'class',82,e,s,gg)
var eLC=_v()
_(aJC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_n('view')
_rz(z,cRC,'class',84,xOC,oNC,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,85,xOC,oNC,gg)){hSC.wxVkey=1
var oTC=_mz(z,'view',['bindtap',86,'data-appid',1,'data-cardtype',2,'data-datas',3,'data-index',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8],[],xOC,oNC,gg)
var lWC=_v()
_(oTC,lWC)
var aXC=function(eZC,tYC,b1C,gg){
var x3C=_mz(z,'image',['class',101,'mode',1,'src',2],[],eZC,tYC,gg)
_(b1C,x3C)
return b1C
}
lWC.wxXCkey=4
_2z(z,99,aXC,xOC,oNC,gg,lWC,'label','index','index')
var cUC=_v()
_(oTC,cUC)
if(_oz(z,104,xOC,oNC,gg)){cUC.wxVkey=1
var o4C=_v()
_(cUC,o4C)
if(_oz(z,105,xOC,oNC,gg)){o4C.wxVkey=1
var f5C=_mz(z,'bubble',['class',106,'text',1],[],xOC,oNC,gg)
_(o4C,f5C)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
}
var oVC=_v()
_(oTC,oVC)
if(_oz(z,108,xOC,oNC,gg)){oVC.wxVkey=1
var c6C=_n('view')
_rz(z,c6C,'class',109,xOC,oNC,gg)
var o8C=_mz(z,'view',['catchtap',110,'data-datas',1],[],xOC,oNC,gg)
var c9C=_mz(z,'image',['class',112,'src',1],[],xOC,oNC,gg)
_(o8C,c9C)
_(c6C,o8C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,114,xOC,oNC,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
_(oVC,c6C)
}
cUC.wxXCkey=1
cUC.wxXCkey=3
oVC.wxXCkey=1
oVC.wxXCkey=3
_(hSC,oTC)
}
else{hSC.wxVkey=2
var o0C=_mz(z,'view',['bindtap',115,'class',1,'data-appid',2,'data-datas',3,'data-index',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8],[],xOC,oNC,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,127,xOC,oNC,gg)){lAD.wxVkey=1
var aBD=_v()
_(lAD,aBD)
if(_oz(z,128,xOC,oNC,gg)){aBD.wxVkey=1
var tCD=_mz(z,'bubble',['class',129,'text',1],[],xOC,oNC,gg)
_(aBD,tCD)
}
aBD.wxXCkey=1
aBD.wxXCkey=3
}
lAD.wxXCkey=1
lAD.wxXCkey=3
_(hSC,o0C)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
hSC.wxXCkey=3
_(oPC,cRC)
return oPC
}
eLC.wxXCkey=4
_2z(z,83,bMC,e,s,gg,eLC,'item','index','')
var eDD=_v()
_(aJC,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_mz(z,'view',['bindtap',135,'class',1,'data-appid',2,'data-datas',3,'data-index',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8,'id',9],[],xGD,oFD,gg)
var hKD=_v()
_(cJD,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_v()
_(lOD,tQD)
if(_oz(z,149,oND,cMD,gg)){tQD.wxVkey=1
var eRD=_mz(z,'view',['catchtap',150,'class',1,'data-appid',2,'data-datas',3,'data-index',4,'data-mcid',5,'data-name',6,'data-path',7,'data-ptype',8,'id',9],[],oND,cMD,gg)
var bSD=_mz(z,'image',['class',160,'mode',1,'src',2],[],oND,cMD,gg)
_(eRD,bSD)
_(tQD,eRD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
return lOD
}
hKD.wxXCkey=4
_2z(z,147,oLD,xGD,oFD,gg,hKD,'service','rindex','*this')
_(oHD,cJD)
return oHD
}
eDD.wxXCkey=4
_2z(z,133,bED,e,s,gg,eDD,'item','rindex','*this')
var tKC=_v()
_(aJC,tKC)
if(_oz(z,163,e,s,gg)){tKC.wxVkey=1
var oTD=_v()
_(tKC,oTD)
var xUD=function(fWD,oVD,cXD,gg){
var oZD=_mz(z,'swiper-item',['bindtap',166,'class',1,'data-appid',2,'data-datas',3,'data-mcid',4,'data-name',5,'data-path',6,'data-ptype',7],[],fWD,oVD,gg)
var c1D=_mz(z,'image',['mode',174,'src',1],[],fWD,oVD,gg)
_(oZD,c1D)
_(cXD,oZD)
return cXD
}
oTD.wxXCkey=4
_2z(z,164,xUD,e,s,gg,oTD,'item','index','*this')
}
tKC.wxXCkey=1
tKC.wxXCkey=3
_(tEB,aJC)
eFB.wxXCkey=1
eFB.wxXCkey=3
bGB.wxXCkey=1
bGB.wxXCkey=3
_(lCB,tEB)
}
var o2D=_mz(z,'overlay',['bind:listenOverlayLoaded',176,'from',1,'propsInfo',2,'utm_source',3],[],e,s,gg)
_(r,o2D)
var aDB=_v()
_(r,aDB)
if(_oz(z,180,e,s,gg)){aDB.wxVkey=1
var l3D=_mz(z,'mt-com-divide-layer',['channel',181,'cid',1,'from',2,'origin',3,'utmSource',4],[],e,s,gg)
_(aDB,l3D)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
aDB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/components/walletPage/index.wxml'] = [$gwx91_XC_5, './fup-wallet/components/walletPage/index.wxml'];else __wxAppCode__['fup-wallet/components/walletPage/index.wxml'] = $gwx91_XC_5( './fup-wallet/components/walletPage/index.wxml' );
	;__wxRoute = "fup-wallet/components/walletPage/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/components/walletPage/index.js";define("fup-wallet/components/walletPage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=(getApp(),require("../../utils/injections")),i=a.wx,n=a.lxSDK,r=require("../../utils/url"),o=r.isWaiMai,c=r.getAppName,d=(r.isPinHaoFan,require("../../utils/util")),u=d.bussinessPageJump,l=d.getUtmSourceFromUrl,s=(d.isObject,d.request),p={32:"loan",54:"loan",51:"creditCard"},f={newType1:1,newType2:2,oldType:3},m={loanCardType1:1,loanCardType2:2,creditCardType:3,oldCardType:4};Component({properties:{cashbackLayer:{type:String,value:""},mainPageData:{type:Object,value:{},observer:function(t,e){t&&JSON.stringify(t)!==JSON.stringify(e)&&this.handleIndexPageData(t)}},loading:{type:Boolean,value:!0},isRedirect:{type:Boolean,value:!1},haveInit:{type:Boolean,value:!1},from:{type:String,value:""},utm_source:{type:String,value:""},traceId:{type:String,value:""}},data:{userInfo:Object,bannerList:[],financialCards:[],nonFinancialCards:[],newUserInfo:{},noticeList:[],serviceInfo:[],assetTopList:[{},{},{},{}],assetBottomList:[],mainTitle:"我的钱包",loanCardType:f,finCardType:m,financialCardType:f.oldType,protocolChecked:!1,overlayLoaded:!1,showCheckTip:!1,cashbackLayerOrigin:null},attached:function(){},methods:{handleIndexPageData:function(t){var a=this,r=this.data.cashbackLayer;i.stopPullDownRefresh();var o=t.userInfo,c=t.wechatBannerInfo,d=t.cardAreaDoList,u=t.NewUserInfoArea,l=t.serviceInfoList,s=t.NewAssetArea,p=t.HangingNoticeArea,f=t.bottomFloatingWindow,_=this.getFinancialCardShowType(d||[]),b=(s||[{},{},{},{}]).filter((function(t){return!t.icon})).slice(0,4).map((function(t){var e=a.formatBalance(t.subTitle);return t.subTitle=e.amount,t.unit=e.unit||t.unit,t})),h=(s||[]).filter((function(t){return!!t.icon})).slice(0,2),y=this.handleFinancialCards(d||[],_),g=(d||[]).filter((function(t){return 1!==t.bizType})).slice(0,2),v=u.content&&u.content.slice(0,10)||"我的钱包",T=l&&"trackingInfo"in l[0]&&l||[],I=f&&"divide_bonus"!==r?e({},f):null;if(this.setData({mainTitle:v,userInfo:o,serviceInfo:T,bannerList:c||[],assetTopList:b||[{},{},{},{}],assetBottomList:h||[],financialCards:y||[],nonFinancialCards:g||[],noticeList:p||[],newUserInfo:u||{},financialCardType:_,bottomFloatingWindowInfo:I},(function(){a.createSelectorQuery().select("#nonfinancial_41_1").boundingClientRect((function(t){console.log(t),t&&a.setData({cashbackLayerOrigin:{x:t.left,y:t.top,w:t.width,h:t.height}})})).exec()})),I||"divide_bonus"===r||this.setData({overlayLoaded:!0}),b&&b.forEach((function(t){a.lxReport("b_fup_n9mxteee_mv",t,void 0,{status:a.formatBankcardStatus(t)})})),h&&h.forEach((function(t){a.lxReport("b_fup_n9mxteee_mv",t,void 0,{status:a.formatBankcardStatus(t)})})),u){var C=[];if(u.content&&C.push(this.formatUserInfoParam(u,u.content,"title")),u.label&&C.push(this.formatUserInfoParam(u,u.label,"ocr")),C.forEach((function(t){n.moduleView("b_fup_96aclgrt_mv",t,{category:"fup"})})),u.paySetLabel){var S=this.formatPaySetParam(u);n.moduleView("b_fup_ny5ovw7p_mv",S,{category:"fup"})}}y&&y.length&&y.map((function(t,e){var i=a.formatFinancialCardParam(t,e);n.moduleView("b_fup_6uq1yotf_mv",i,{category:"fup"}),t.cardType!==m.loanCardType1&&t.cardType!==m.loanCardType2||n.moduleView("b_fup_xe9611wa_mv",{biz_id:t.bizId||"",from:a.data.from||"-999",utm_source:t.utmSource||"",operation_type:0},{category:"fup"})})),g&&g.length&&g.forEach((function(t,e){a.lxReport("b_fup_umts153r_mv",t,e),t.subServiceList&&t.subServiceList.length&&t.subServiceList.forEach((function(t,e){a.lxReport("b_fup_e8yjfk1e_mv",t,e)}))})),c&&c.length&&c.map((function(t){a.lxReport("b_fup_9ntraf1k_mv",t)}))},formatBankcardStatus:function(t){if(66!==Number(t.bizId))return"-999";var e=Number(t.subTitle);return Number.isNaN(e)?"0":e>0?"1":"0"},formatUserInfoParam:function(t,e,a){var i="-999";return 1===t.certStatus?i=1===t.ocrStatus?"已实名已ocr":"已实名未ocr":2===t.certStatus&&(i="未实名"),{biz_id:("title"===a?t.bizId:t.labelBizId)||"-999",config_id:("title"===a?t.configId:t.labelConfigId)||"-999",from:this.data.from||"-999",is_authentic:i,sub_title:"title"===a?"我的钱包":e,utm_source:this.data.utm_source||"-999"}},formatPaySetParam:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t(t(t({button_name:e.paySetLabel,from:this.data.from||"-999",biz_id:e.paySetLabelBizId},"button_name",e.paySetLabel),"utm_source",this.data.utm_source||"-999"),"config_id",e.paySetLabelConfigId)},onNavbarRect:function(t){this.setData({navRect:t.detail})},onClickNotice:function(a){var i=a.detail,r={biz_id:i.bizId||"-999",config_id:i.configId||"-999",from:this.data.from||"-999",sub_title:i.noticeText||"-999",title:i.title||"-999",utm_source:this.data.utm_source||"-999"},o={"wechatmini-waimai":"c_fup_9q0za6ps","wechatmini-group":"c_fup_buocyhft","wechatmini-pinhaofan":"c_fup_31uxqyia"}[c()]||"c_fup_buocyhft";this.triggerEvent("lxSetTag",t({},o,e(e({},r),{},{bid:"b_fup_ka2yhr0i_mc"}))),n.moduleClick("b_fup_ka2yhr0i_mc",r,{category:"fup"}),u({path:i.link,ptype:i.jumpType,name:"",appid:i.appId})},onOverlayLoaded:function(t){var e=t.detail.loaded;this.setData({overlayLoaded:e})},goLoan:function(a){var i=a.currentTarget.dataset,r=i.cardtype,c=i.datas,d=i.index,u=i.mcid;if(r!==m.loanCardType2||this.data.protocolChecked)this.pageJump(a);else{this.setData({showCheckTip:!0});var l=this.formatFinancialCardParam(c,d),s=o()?"c_fup_9q0za6ps":"c_fup_buocyhft";this.triggerEvent("lxSetTag",t({},s,e(e({},l),{},{bid:u}))),n.moduleClick(u,l,{category:"fup"})}},pageJump:function(a){var i,r=a.currentTarget.dataset,o=r.path,d=r.ptype,s=r.name,p=r.datas,f=void 0===p?{}:p,m=r.mcid,_=r.index,b=r.appid,h=r.labeltype,y=void 0===h?"":h,g={"wechatmini-waimai":"c_fup_9q0za6ps","wechatmini-group":"c_fup_buocyhft","wechatmini-pinhaofan":"c_fup_31uxqyia"}[c()]||"c_fup_buocyhft";if("b_fup_96aclgrt_mc"===m)i=this.formatUserInfoParam(this.data.newUserInfo,s,y);else if("b_fup_6uq1yotf_mc"===m)i=this.formatFinancialCardParam(f,_),f.bizId&&f.bubbleText&&this.bubbleClick(f.bizId);else if("b_fup_ny5ovw7p_mc"===m)i=this.formatPaySetParam(this.data.newUserInfo);else{var v=l(f.linkUrl);if((i={biz_id:f.bizId||"-999",from:this.data.from||"-999",display_name:f.name||f.title||f.creditScoreContent||"-999",config_id:f.configId&&f.configId>0?f.configId:"-999",activity_id:f.activityId||"-999",activity_from:f.activityFrom||"-999",forward_url:o||f.linkUrl||f.link||"-999",utm_source:f.utmSource||v||this.data.utm_source||"-999",trace_id:this.data.traceId}).index=void 0===_?"-999":_,i.fly_text=f.bubbleText||"-999","b_fup_n9mxteee_mc"===m){i.status=this.formatBankcardStatus(f);var T=f.trackingDTO||f.trackingInfo||{},I=T.campaignPlatform,C=T.POSITION,S={};try{S=JSON.parse(C||"{}")}catch(t){}i.ad_id=S.ad_id||"-999",i.campaign_id=S.campaign_id||"-999",i.campaign_platform=I||"-999",i.fin_biz="fup",i.jw_event_type="click",i.pos_id=S.pos_id||"-999",f.bizId&&f.bubbleText&&this.assetBubbleClick(f.bizId)}}this.triggerEvent("lxSetTag",t({},g,e(e({},i),{},{bid:m}))),n.moduleClick(m,i,{category:"fup"}),u({path:o,ptype:d,name:s,appid:b},this)},assetBubbleClick:function(t){var e={url:"/conch/walletv3/wechat-click-asset-bubble",data:{nb_app:c(),bizId:t},method:"POST",successCallBack:function(t){console.log("气泡点消成功",t)}};s(e)},bubbleClick:function(t){var e={url:"/conch/walletv3/wechat-click-card-bubble",data:{nb_app:c(),bizId:t},method:"GET",successCallBack:function(t){console.log("气泡点消成功",t)}};s(e)},formatFinancialCardParam:function(t,e){var a=t.cardType===m.loanCardType1?t.agreeLinkUrl:t.linkUrl,i=l(a),n=t.trackingDTO||{},r=n.configId,o=n.activityId,c=n.activityFrom,d=n.campaignPlatform,u=(n.campaignId,n.POSITION),s={};try{s=JSON.parse(u||"{}")}catch(t){}return{index:void 0===e?"-999":e,fly_text:t.bubbleText||"-999",display_name:t.name||t.title||t.creditScoreContent||"-999",forward_url:a||"-999",biz_id:t.bizId||"-999",from:this.data.from||"-999",utm_source:t.utmSource||i||this.data.utm_source||"-999",config_id:r&&r>0?r:"-999",activity_id:o||"-999",activity_from:c||"-999",campaign_platform:d||"-999",campaign_id:s.campaign_id||"-999",trace_id:s.trace_id||this.data.traceId,ad_id:s.ad_id||"-999",pos_id:s.pos_id||"-999",fin_biz:"fup",check_button_status:t.cardType===m.loanCardType1||t.cardType===m.loanCardType2?this.data.protocolChecked?1:2:0}},lxReport:function(t){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2?arguments[2]:void 0,r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},o=l(a.linkUrl),c=e({biz_id:a.bizId||"-999",from:this.data.from||"-999",utm_source:a.utmSource||o||this.data.utm_source||"-999",display_name:a.name||a.title||a.creditScoreContent||"-999",config_id:a.configId&&a.configId>0?a.configId:"-999",activity_id:a.activityId||"-999",activity_from:a.activityFrom||"-999",forward_url:a.linkUrl||a.creditScoreUrl||a.link||"-999",trace_id:this.data.traceId},r);if(c.index=void 0===i?"-999":i,c.fly_text=a.bubbleText||"-999","b_fup_n9mxteee_mv"===t){var d=a.trackingDTO||a.trackingInfo||{},u=d.campaignPlatform,s=d.POSITION,p={};try{p=JSON.parse(s||"{}")}catch(t){}c.ad_id=p.ad_id||"-999",c.campaign_id=p.campaign_id||"-999",c.campaign_platform=u||"-999",c.fin_biz="fup",c.jw_event_type="show",c.pos_id=p.pos_id||"-999"}n.moduleView(t,c,{category:"fup"})},currencyFormat:function(t){return(t=t||"0.00")+""=="0"?"0.00":parseFloat((t+"").replace(/,/g,"")).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,",")},formatBalance:function(t){if(!t)return{amount:"",unit:""};if(isNaN(t))return{amount:t.replace("万",""),unit:-1!==t.indexOf("万")?"万":""};if(parseFloat(t)>=1e4){var e=parseFloat(t)/1e4;return{amount:e.toString().includes(".")&&e.toString().split(".")[1].length>2?e.toFixed(2):e,unit:"万"}}return{amount:t,unit:""}},getFinancialCardShowType:function(t){var e=t.filter((function(t){return 1===t.bizType&&p[t.bizId]&&t.content}));return e.filter((function(t){return"loan"===p[t.bizId]&&t.loanCardShowType!==f.oldType&&!t.agreementSwitch})).length>0?f.oldType:e.length>0&&e[0].loanCardShowType?e[0].loanCardShowType:f.oldType},handleFinancialCards:function(t,e){var a=this;return t.filter((function(t){return 1===t.bizType&&p[t.bizId]&&t.content})).map((function(t){var i=p[t.bizId],n=a.isNumberWithCommas(t.content);if(t.contentType=n?"number":"text",t.content=n?a.currencyFormat(t.content):t.content,t.subTitle=(t.subTitle||"").slice(0,15),"loan"===i)if(t.agreementSwitch)switch(e){case f.newType1:t.cardType=m.loanCardType1;break;case f.newType2:t.cardType=m.loanCardType2;break;default:t.cardType=m.oldCardType}else t.cardType=m.oldCardType;else t.cardType=e===f.oldType?m.oldCardType:m.creditCardType;return t}))},isNumberWithCommas:function(t){var e=String(t||"").replace(/,/g,"");return/^[-+]?[0-9]+(\.[0-9]+)?$/.test(e)},toggleCheck:function(t){var e=t.currentTarget.dataset.datas,a=void 0===e?{}:e;this.setData({protocolChecked:!this.data.protocolChecked,showCheckTip:!1}),n.moduleClick("b_fup_xe9611wa_mc",{biz_id:a.bizId||"",from:this.data.from||"-999",utm_source:a.utmSource||"",operation_type:this.data.protocolChecked?1:0},{category:"fup"})},goProtocol:function(){u({path:"https://expenses-fe.meituan.com/i/contracts/list?productNo=00001&sceneType=credit",ptype:1,name:"",appid:null})}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/components/walletPage/index.js'});require("fup-wallet/components/walletPage/index.js");$gwx91_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_6 || [];
function gz$gwx91_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_6=true;
var x=['./fup-wallet/pages/h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_6_1()
var t5D=_v()
_(r,t5D)
if(_oz(z,0,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(r,e6D)
if(_oz(z,1,e,s,gg)){e6D.wxVkey=1
var b7D=_n('mt-back')
_(e6D,b7D)
}
t5D.wxXCkey=1
e6D.wxXCkey=1
e6D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/pages/h5/index.wxml'] = [$gwx91_XC_6, './fup-wallet/pages/h5/index.wxml'];else __wxAppCode__['fup-wallet/pages/h5/index.wxml'] = $gwx91_XC_6( './fup-wallet/pages/h5/index.wxml' );
	;__wxRoute = "fup-wallet/pages/h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/pages/h5/index.js";define("fup-wallet/pages/h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../npm/@mtfe/mt-weapp-url/url.js"),a=["promptContent"],s=["title","share","weburl","f_token","f_openId","f_wxUserInfo","f_utm","f_userId","f_ci","f_pos","login_share","app_version","f_finger","f_onShowReload","f_openIdCipher","lch","appAction","appParam"],u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,p=require("../../../utils/util.js"),d=require("../../../utils/lx.js"),h=require("../../../npm/@mtfe/mt-weapp-city/index.js").getLocation,l=getApp(),f=require("../../../utils/public-report"),g=f.h5Monitor,m=f.STATE,b="1",v="0",I=function(e){return"".concat(e)===b},_=function(e){return"".concat(e)===v},w=p.canIUse;c((e="fup-wallet",{data:{url:"",showWebview:!1,canIUseWebView:w("web-view",!1)},f_onShowReload:null,onShowReloadRenderId:0,originQuery:"",onLoad:function(e){var t=this;if(this.isDenyLogin=!1,e.lch&&d.setLch&&d.setLch(e.lch),this.setShareParam(),this.originQuery=Object.keys(e).map((function(t){return"".concat(t||"","=").concat(e[t]||"")})).join("&"),(e=Object.keys(e).reduce((function(t,n){return t[n]=decodeURIComponent(e[n]),t}),{})).barcol||e.barfcol){var n=e.barfcol?"#"+e.barfcol:"#000000",r=e.barcol?"#"+e.barcol:"#ffffff";u.setNavigationBarColor({frontColor:n,backgroundColor:r})}1==e.noshare&&setTimeout((function(){return u.hideShareMenu()}),100),this.options=e;var o=e,i=o.appAction,a=o.appParam;return this.handleAppAction(i,a),this.updateConfig(e).catch((function(e){console.error("mt-group parse error: ",e)})).then((function(n){var r=e.ad_source,o=void 0===r?"":r,i={custom:{url:n||e.portm_id||e.scene||"null"}};o&&t.setData({ad_source:o}),l.lxPvReport("c_gya2akq1",i)}))},onShow:function(){if(d.clearTag(this),"string"==typeof this.f_onShowReload&&this.data.url&&this.onShowReloadRenderId){var e="".concat("/fup-wallet/pages/h5/index","?").concat(this.originQuery);u.redirectTo({url:e})}this.onShowReloadRenderId++;var t=(this.options||{}).f_token;!l.globalData.token&&this.isDenyLogin&&"0"!==t&&((getCurrentPages()||[]).length>=2?u.navigateBack():l.login())},handleAppAction:function(e,t){try{if("1"===e||"2"===e){if(!t)return;var n=JSON.parse(t)||{},r=n.promptContent,i=o(n,a);this.showEmbeddedMiniProgram(e,r,i)}}catch(e){}},showEmbeddedMiniProgram:function(e,t,n){u.showModal({content:t||"即将离开美团小程序",showCancel:!1,success:function(t){if(t.confirm){var o="release";try{o=u.getAccountInfoSync().miniProgram.envVersion}catch(e){}var i=r({envVersion:o},n);"1"===e&&u.openEmbeddedMiniProgram?u.openEmbeddedMiniProgram(i):u.navigateToMiniProgram(i)}else u.navigateBack()}})},webloaded:function(t){try{(!(t&&t.detail.src&&t.detail.src.includes("mp.weixin.qq.com"))||this.data.url&&this.data.url.includes("mp.weixin.qq.com"))&&g&&g.report("load",m.SUCC,{businessName:e})}catch(e){}},webLoadError:function(t){try{var n=t&&t.detail||{},r=n.url,o=n.errMsg,i="load",a=!1;(o="".concat(r||(r="unknown domain"),": ").concat(o||(o="no errMsg")))&&-1!==o.indexOf("web-view load failed due to not in domain list")&&(i="notInDomainListError",a=!0);var s={businessName:e};try{var u=(getCurrentPages()||[]).map((function(e){return e&&e.route?e.route:""})),c=u.length-2;Object.assign(s,{routes:u,prevRoute:c>=0&&u[c]?u[c]:"",scene:l&&l.globalData&&l.globalData.scene?l.globalData.scene:""})}catch(e){console.error(e)}g.report(i,m.FAIL,s,o,a)}catch(e){}},onShareAppMessage:function(){var e=this.data;if(e.activityId,e.ad_source,e.title,this.shareParam)return this.shareParam.path&&(this.shareParam.path="/fup-wallet/pages/h5/index"),this.shareParam},setShareParam:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.options||{};if(e){if("never"===e)return void u.hideShareMenu();var n=Object.assign({},e);n.path||(n.path="/".concat(this.route||this.__route__,"?").concat(Object.keys(t).map((function(e){return"".concat(e,"=").concat(encodeURIComponent(t[e]))})).join("&"))),n.title||(n.title=this.title),this.shareParam=n}},getWxUserInfo:function(){return Promise.resolve({})},getPortmConfig:function(e){var t=Object.assign({},e),r=t.portm_id,o=t.scene,i=r||o;return i?p.request("https://s3plus.meituan.net/mpoperation/weapp/group/webview/".concat(i)).then((function(e){var r=e&&e.data;return"object"===n(r)?Object.assign(t,r):p.request("https://portal-portm.meituan.com/weapp/group/webview?portm_id=".concat(i)).then((function(e){var n=e&&e.data;return Object.assign(t,n)}))})):Promise.resolve(t)},updateConfig:function(e){var t=this,n=e.needForm,r=void 0!==n&&n;return(e.forceLogin?l.login():Promise.resolve()).then().then((function(){return t.getPortmConfig(e).then((function(e){return t.parseConfig(e)})).then((function(e){return e.length,t.setData({needForm:r,url:e,showWebview:!r}),e}))}))},parseConfig:function(e){var t=e.title,n=e.share,r=e.weburl,a=e.f_token,c=e.f_openId,p=e.f_wxUserInfo,f=e.f_utm,g=e.f_userId,m=e.f_ci,b=e.f_pos,v=e.login_share,w=e.app_version,y=e.f_finger,P=e.f_onShowReload,C=e.f_openIdCipher,j=e.lch,O=(e.appAction,e.appParam,o(e,s));e.hash,t&&(this.title=t,u.setNavigationBarTitle({title:t})),j&&d.setLch&&d.setLch(j),this.setShareParam(n);var q=r&&-1===r.indexOf("https://")?decodeURIComponent(r):r,x=(0,i.urlParse)(q),k=l.globalData,S=[],R={};x.query.uuid||(R.uuid=k.openId,R.uuid||S.push(new Promise((function(e,t){l.getOpenId((function(t){R.uuid=t,e()}),t)})))),P&&(this.f_onShowReload=P),I(v)&&!k.token&&setTimeout((function(){return u.hideShareMenu()}),100),I(a)||I(g)?(this.isDenyLogin=!0,S.push(l.login().then((function(){I(a)&&(R.token=k.token),I(g)&&(R.userId=k.userId,R.userid=k.userId)})))):(_(a)||_(g))&&S.push(l.getAuthInfo().then((function(){_(a)&&k.token&&(R.token=k.token),_(g)&&k.userId&&(R.userId=k.userId,R.userid=k.userId)}))),I(c)?(R.openId=k.openId,R.openId||S.push(new Promise((function(e,t){l.getOpenId((function(t){R.openId=t,e()}),t)})))):_(c)&&(R.openId=k.openId),I(C)?k.openIdCipher?R.openIdCipher=k.openIdCipher:S.push(l.accountSDK.getWxIds().then((function(e){R.openIdCipher=e.openIdCipher}))):_(C)&&k.openIdCipher&&(R.openIdCipher=k.openIdCipher);var M=k.userInfo&&k.userInfo.userInfo;if(I(p)?M?Object.assign(R,M):S.push(this.getWxUserInfo().then((function(e){Object.assign(R,e.userInfo)}))):_(p)&&Object.assign(R,M),I(f)){var D=d.get("utm");D&&Object.assign(R,D)}var L=l.globalData.cityInfo;I(m)?S.push(l.getCityInfo({useIpGeo:!0}).then((function(e){Object.assign(R,{cityId:e.id,cityid:e.id,ci:e.id})}))):_(m)&&L&&Object.assign(R,{cityId:L.id,cityid:L.id,ci:L.id}),(I(y)||_(y))&&S.push(new Promise((function(e,t){l.finger.then((function(t){return e(t.finger.d())})).catch((function(e){return t(e)}))})).then((function(e){Object.assign(R,{finger:e})})));var A=l.globalData.location;return I(b)?S.push(h({useIpGeo:!0,latest:!0}).then((function(e){Object.assign(R,{lat:e.latitude,lng:e.longitude})}))):_(b)&&A&&Object.assign(R,{lat:A.latitude,lng:A.longitude}),R.mina_name="mt-weapp",(I(w)||_(w))&&(R.app_version=l.version),Promise.all(S).then((function(){R.__lxsdk_params=d.setURLEnv({withEnvKeys:["ch","net","ct"]})})).then((function(){delete x.query.__lxsdk_params,delete x.query._lx_tag,delete x.query._lx_ver,Object.assign(R,O),Object.assign(x.query,R);var e=x.format();return e=e.replace(encodeURIComponent(R.__lxsdk_params),R.__lxsdk_params),console.log("打开h5页：".concat(e)),e}))},getMessage:function(e){console.log(e);var n,r=e.detail.data,o=t(r);try{for(o.s();!(n=o.n()).done;){var i=n.value;"share"===i.type&&(this.shareParam=i.data),i.mtlm&&d.setUTM({utm_term:i.mtlm},!0)}}catch(e){o.e(e)}finally{o.f()}}}));
},{isPage:true,isComponent:true,currentFile:'fup-wallet/pages/h5/index.js'});require("fup-wallet/pages/h5/index.js");$gwx91_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_7 || [];
function gz$gwx91_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSetTag'])
Z([[7],[3,'cashbackLayer']])
Z([[7],[3,'from']])
Z([[7],[3,'haveInit']])
Z([[7],[3,'isRedirect']])
Z([[7],[3,'loading']])
Z([[7],[3,'mainPageData']])
Z([[7],[3,'traceId']])
Z([[7],[3,'utm_source']])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_7=true;
var x=['./fup-wallet/pages/index-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_7_1()
var x9D=_mz(z,'wallet-page',['bindlxSetTag',0,'cashbackLayer',1,'from',1,'haveInit',2,'isRedirect',3,'loading',4,'mainPageData',5,'traceId',6,'utm_source',7],[],e,s,gg)
_(r,x9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/pages/index-v3/index.wxml'] = [$gwx91_XC_7, './fup-wallet/pages/index-v3/index.wxml'];else __wxAppCode__['fup-wallet/pages/index-v3/index.wxml'] = $gwx91_XC_7( './fup-wallet/pages/index-v3/index.wxml' );
	;__wxRoute = "fup-wallet/pages/index-v3/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/pages/index-v3/index.js";define("fup-wallet/pages/index-v3/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)((0,require("../index-v4/basePage").basePage)());
},{isPage:true,isComponent:true,currentFile:'fup-wallet/pages/index-v3/index.js'});require("fup-wallet/pages/index-v3/index.js");$gwx91_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_8 || [];
function gz$gwx91_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSetTag'])
Z([[7],[3,'cashbackLayer']])
Z([[7],[3,'from']])
Z([[7],[3,'haveInit']])
Z([[7],[3,'isRedirect']])
Z([[7],[3,'loading']])
Z([[7],[3,'mainPageData']])
Z([[7],[3,'traceId']])
Z([[7],[3,'utm_source']])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_8=true;
var x=['./fup-wallet/pages/index-v4/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_8_1()
var fAE=_mz(z,'wallet-page',['bindlxSetTag',0,'cashbackLayer',1,'from',1,'haveInit',2,'isRedirect',3,'loading',4,'mainPageData',5,'traceId',6,'utm_source',7],[],e,s,gg)
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/pages/index-v4/index.wxml'] = [$gwx91_XC_8, './fup-wallet/pages/index-v4/index.wxml'];else __wxAppCode__['fup-wallet/pages/index-v4/index.wxml'] = $gwx91_XC_8( './fup-wallet/pages/index-v4/index.wxml' );
	;__wxRoute = "fup-wallet/pages/index-v4/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/pages/index-v4/index.js";define("fup-wallet/pages/index-v4/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)((0,require("./basePage").basePage)());
},{isPage:true,isComponent:true,currentFile:'fup-wallet/pages/index-v4/index.js'});require("fup-wallet/pages/index-v4/index.js");$gwx91_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_9 || [];
function gz$gwx91_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSetTag'])
Z([[7],[3,'cashbackLayer']])
Z([[7],[3,'from']])
Z([[7],[3,'haveInit']])
Z([[7],[3,'isRedirect']])
Z([[7],[3,'loading']])
Z([[7],[3,'mainPageData']])
Z([[7],[3,'traceId']])
Z([[7],[3,'utm_source']])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_9=true;
var x=['./fup-wallet/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_9_1()
var hCE=_mz(z,'wallet-page',['bindlxSetTag',0,'cashbackLayer',1,'from',1,'haveInit',2,'isRedirect',3,'loading',4,'mainPageData',5,'traceId',6,'utm_source',7],[],e,s,gg)
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/pages/index/index.wxml'] = [$gwx91_XC_9, './fup-wallet/pages/index/index.wxml'];else __wxAppCode__['fup-wallet/pages/index/index.wxml'] = $gwx91_XC_9( './fup-wallet/pages/index/index.wxml' );
	;__wxRoute = "fup-wallet/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/pages/index/index.js";define("fup-wallet/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)((0,require("../index-v4/basePage").basePage)());
},{isPage:true,isComponent:true,currentFile:'fup-wallet/pages/index/index.js'});require("fup-wallet/pages/index/index.js");$gwx91_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_10 || [];
function gz$gwx91_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_10=true;
var x=['./fup-wallet/pages/verification/preauth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/pages/verification/preauth.wxml'] = [$gwx91_XC_10, './fup-wallet/pages/verification/preauth.wxml'];else __wxAppCode__['fup-wallet/pages/verification/preauth.wxml'] = $gwx91_XC_10( './fup-wallet/pages/verification/preauth.wxml' );
	;__wxRoute = "fup-wallet/pages/verification/preauth";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/pages/verification/preauth.js";define("fup-wallet/pages/verification/preauth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=getApp(),r=require("../../utils/injections").wx,i=require("../../utils/url"),c=i.isWaiMai,s=i.isPinHaoFan,l=i.getAppName,u=i.getAppVersion,d=i.getAuthUrl,p=require("../../utils/util").getToken;console.log(r.env),a({data:{from:"",modelId:"",link:"",requestId:"",nextPage:"",isFirst:!0},onLoad:function(e){console.log(n);var o=decodeURIComponent(e.modeId||e.modelId);this.setData({from:decodeURIComponent(e.from),modelId:o}),this.loadAuthPage(o)},onShow:function(){if(!this.data.isFirst)return"ocr"===this.data.nextPage?(this.setData({nextPage:""}),void this.gotoVerifyUpdatePage()):void this.loadAuthResult()},loadAuthPage:function(e){var a=this;return t(o().mark((function t(){var i;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return r.showLoading({title:""}),o.next=3,p();case 3:i=o.sent,a.request({url:"/conch/verify/queryLink",data:{modelId:e},successCallBack:function(e){console.log(e);var o=e||{},t=o.status,u=o.result,d=o.error;if("success"===t){var p=u.link,g=u.modelId,f=u.requestId;a.setData({link:p,modelId:g,requestId:f});var w="0_0",m="",v="",h="",b="";switch(l()){case"wechatmini-waimai":var I=n.store.getState(),k=I.wx,_=void 0===k?{}:k,C=I.dev,R=void 0===C?{}:C;w="".concat(_.orig_latitude||0,"_").concat(_.orig_longitude||0),m=-1,h=n.globalData.appid,b=R?R.uuid:"",v=n.globalData.openId;break;case"wechatmini-group":w="0_0",m=214,h=n.globalData.appid,b=n.globalData.uuid,v=n.globalData.openId;break;case"wechatmini-pinhaofan":var x=n.store.getState(),y=x.wx,U=void 0===y?{}:y,q=x.dev,D=void 0===q?{}:q;w="".concat(U.orig_latitude||0,"_").concat(U.orig_longitude||0),m=-1,h="wxfd2e340553ce980d",b=D?D.uuid:"",v=n.globalData.openId}var E="".concat(p,"&uuid=").concat(b,"&app=").concat(m,"&platform=").concat("wx-miniprogram","&location=").concat(w,"&wechatAppId=").concat(h,"&openId=").concat(v,"&token=").concat(i);E=c()?"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&webviewUrl=".concat(encodeURIComponent(E)):s()?"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&needLogin=1&webviewUrl=".concat(encodeURIComponent(E)):"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(E)),a.setData({isFirst:!1}),console.log(E),r.navigateTo({url:E})}else a.onError(d?d.message:"请求失败，请稍后重试")},failCallBack:function(e){a.onError("请求失败，请稍后重试")}});case 5:case"end":return o.stop()}}),t)})))()},gotoVerifyUpdatePage:function(){var e,o=this.data.from;e=c()?"/pages/web-view/web-view?type=DIRECT&wxapp_force_login=1&webviewUrl=".concat(encodeURIComponent(d(o))):s()?"/pages/web-view/web-view?type=DIRECT&wxapp_force_login=1&needLogin=1&webviewUrl=".concat(encodeURIComponent(d(o))):"/index/pages/h5/h5?f_token=1&f_userId=1&f_onShowReload=1&weburl=".concat(encodeURIComponent(d(o))),console.log(e),r.redirectTo({url:e})},loadOcrStatus:function(){var e=this;this.request({url:"/conch/verify/queryVerifyStatus",data:{certifyItem:3},successCallBack:function(o){console.log(o);var t,a=o||{},n=a.status,i=a.result,l=void 0===i?{}:i;a.error;"success"===n&&"-1"==l.status&&l.link?(t=c()||s()?"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&wxapp_force_login=1&needLogin=1&webviewUrl=".concat(encodeURIComponent(l.link)):"/index/pages/h5/h5?f_token=1&f_userId=1&weburl=".concat(encodeURIComponent(l.link)),console.log(t),e.setData({nextPage:"ocr"}),r.navigateTo({url:t})):e.gotoVerifyUpdatePage()},failCallBack:function(o){e.gotoVerifyUpdatePage()}})},loadAuthResult:function(){var e=this,o=this.data,t=o.modelId,a=o.requestId;o.from;this.request({url:"/conch/verify/doVerifyQuery",data:{modelId:t,requestId:a},successCallBack:function(o){console.log(o);var t=o||{},a=t.status,n=t.result,r=void 0===n?{}:n,i=t.error;if("success"===a)switch(r.status){case 1:e.loadOcrStatus();break;case 0:e.onError("认证中，请稍等");break;case-1:e.onError("认证失败，请稍后重试");break;default:e.onError("认证失败，请稍后重试")}else e.onError(i?i.message:"请求失败，请稍后重试")},failCallBack:function(o){e.onError("请求失败，请稍后重试")}})},onError:function(e){r.hideLoading({}),r.showToast({title:e,icon:"none"}),setTimeout((function(){r.navigateBack({delta:1})}),1e3)},request:function(a){return t(o().mark((function t(){var n,i;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return o.next=2,p();case 2:n=o.sent,i="https://npay.meituan.com".concat(a.url),a.method=a.method||"POST",r.request({url:i,method:a.method,data:e({token:n,nb_app:l(),nb_appversion:u(),nb_ci:"0",nb_location:"0_0",nb_osversion:"0",nb_uuid:"0",nb_platform:"0",nb_device_model:"0"},a.data),header:{"content-type":"application/x-www-form-urlencoded"},success:function(e){a.successCallBack&&a.successCallBack(e.data)},fail:function(e){console.log("接口".concat(a.url,"请求失败"),e),a.failCallBack&&a.failCallBack(e)}});case 6:case"end":return o.stop()}}),t)})))()}});
},{isPage:true,isComponent:true,currentFile:'fup-wallet/pages/verification/preauth.js'});require("fup-wallet/pages/verification/preauth.js");